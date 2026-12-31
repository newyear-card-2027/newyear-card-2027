var kp=0,gf=1,Vp=2;var id=1,yh=2,Yi=3,ws=0,Jn=1,ve=2;var Ms=0,Hr=1,_f=2,yf=3,xf=4,Wp=5,Zs=100,Xp=101,qp=102,vf=103,Ef=104,Yp=200,Zp=201,Jp=202,$p=203,Rl=204,Al=205,Kp=206,Qp=207,jp=208,t0=209,e0=210,n0=211,i0=212,s0=213,r0=214,o0=0,a0=1,c0=2,Ua=3,l0=4,h0=5,f0=6,u0=7,pc=0,d0=1,p0=2,bs=0,m0=1,g0=2,_0=3,y0=4,x0=5,v0=6;var sd=300,Br=301,Gr=302,Cl=303,Pl=304,mc=306,Ll=1e3,Pi=1001,Il=1002,ei=1003,Mf=1004;var Xc=1005;var vi=1006,E0=1007;var bo=1008;var Ss=1009,M0=1010,b0=1011,xh=1012,rd=1013,xs=1014,vs=1015,So=1016,od=1017,ad=1018,$s=1020,S0=1021,Li=1023,T0=1024,w0=1025,Ks=1026,kr=1027,R0=1028,cd=1029,A0=1030,ld=1031,hd=1033,qc=33776,Yc=33777,Zc=33778,Jc=33779,bf=35840,Sf=35841,Tf=35842,wf=35843,fd=36196,Rf=37492,Af=37496,Cf=37808,Pf=37809,Lf=37810,If=37811,Uf=37812,Df=37813,Nf=37814,Hf=37815,Of=37816,Ff=37817,zf=37818,Bf=37819,Gf=37820,kf=37821,$c=36492,Vf=36494,Wf=36495,C0=36283,Xf=36284,qf=36285,Yf=36286;var Da=2300,Na=2301,Kc=2302,Zf=2400,Jf=2401,$f=2402;var ud=3e3,Qs=3001,P0=3200,L0=3201,vh=0,I0=1,Ei="",ke="srgb",$i="srgb-linear",Eh="display-p3",gc="display-p3-linear",Ha="linear",qe="srgb",Oa="rec709",Fa="p3";var ur=7680;var Kf=519,U0=512,D0=513,N0=514,dd=515,H0=516,O0=517,F0=518,z0=519,Ul=35044;var Qf="300 es",Dl=1035,Ji=2e3,za=2001,Rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,Or=Math.PI/180,To=180/Math.PI;function Fi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function An(n,t,e){return Math.max(t,Math.min(e,n))}function Mh(n,t){return(n%t+t)%t}function B0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function G0(n,t,e){return n!==t?(e-n)/(t-n):0}function yo(n,t,e){return(1-e)*n+e*t}function k0(n,t,e,i){return yo(n,t,1-Math.exp(-e*i))}function V0(n,t=1){return t-Math.abs(Mh(n,t*2)-t)}function W0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function X0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function q0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Y0(n,t){return n+Math.random()*(t-n)}function Z0(n){return n*(.5-Math.random())}function J0(n){n!==void 0&&(jf=n);let t=jf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $0(n){return n*Or}function K0(n){return n*To}function Nl(n){return(n&n-1)===0&&n!==0}function Q0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ba(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function j0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pd={DEG2RAD:Or,RAD2DEG:To,generateUUID:Fi,clamp:An,euclideanModulo:Mh,mapLinear:B0,inverseLerp:G0,lerp:yo,damp:k0,pingpong:V0,smoothstep:W0,smootherstep:X0,randInt:q0,randFloat:Y0,randFloatSpread:Z0,seededRandom:J0,degToRad:$0,radToDeg:K0,isPowerOfTwo:Nl,ceilPowerOfTwo:Q0,floorPowerOfTwo:Ba,setQuaternionFromProperEuler:j0,normalize:Oe,denormalize:Oi},pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(An(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],x=s[1],y=s[4],v=s[7],C=s[2],w=s[5],P=s[8];return r[0]=o*_+a*x+c*C,r[3]=o*p+a*y+c*w,r[6]=o*m+a*v+c*P,r[1]=l*_+h*x+d*C,r[4]=l*p+h*y+d*w,r[7]=l*m+h*v+d*P,r[2]=u*_+f*x+g*C,r[5]=u*p+f*y+g*w,r[8]=u*m+f*v+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qc.makeScale(t,e)),this}rotate(t){return this.premultiply(Qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new me;function md(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tm(){let n=wo("canvas");return n.style.display="block",n}var tu={};function xo(n){n in tu||(tu[n]=!0,console.warn(n))}var eu=new me().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nu=new me().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ko={[$i]:{transfer:Ha,primaries:Oa,toReference:n=>n,fromReference:n=>n},[ke]:{transfer:qe,primaries:Oa,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[gc]:{transfer:Ha,primaries:Fa,toReference:n=>n.applyMatrix3(nu),fromReference:n=>n.applyMatrix3(eu)},[Eh]:{transfer:qe,primaries:Fa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(nu),fromReference:n=>n.applyMatrix3(eu).convertLinearToSRGB()}},em=new Set([$i,gc]),Fe={enabled:!0,_workingColorSpace:$i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!em.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Ko[t].toReference,s=Ko[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Ko[n].primaries},getTransfer:function(n){return n===Ei?Ha:Ko[n].transfer}};function Fr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var dr,Ga=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{dr===void 0&&(dr=wo("canvas")),dr.width=t.width,dr.height=t.height;let i=dr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=dr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fr(e[i]/255)*255):e[i]=Fr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Fi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tl(s[o].image)):r.push(tl(s[o]))}else r=tl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function tl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ga.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var im=0,pi=class n extends Rs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=vi,o=bo,a=Li,c=Ss,l=n.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Fi(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(xo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Qs?ke:Ei),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ll:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ll:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return xo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ke?Qs:ud}set encoding(t){xo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Qs?ke:Ei}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=sd;pi.DEFAULT_ANISOTROPY=1;var Cn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(f+1)/2,C=(m+1)/2,w=(h+u)/4,P=(d+_)/4,U=(g+p)/4;return y>v&&y>C?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=P/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=U/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=P/r,s=U/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends Rs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Cn(0,0,t,e),this.scissorTest=!1,this.viewport=new Cn(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(xo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Qs?ke:Ei),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new pi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ka(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ki=class extends Hl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Va=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ol=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let p=1-a,m=c*u+l*f+h*g+d*_,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let C=Math.sqrt(y),w=Math.atan2(C,m*x);p=Math.sin(p*w)/C,a=Math.sin(a*w)/C}let v=a*x;if(c=c*p+u*v,l=l*p+f*v,h=h*p+g*v,d=d*p+_*v,p===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=C,l*=C,h*=C,d*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(An(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(An(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new S,iu=new ri,Mi=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),jo.subVectors(this.max,co),pr.subVectors(t.a,co),mr.subVectors(t.b,co),gr.subVectors(t.c,co),ps.subVectors(mr,pr),ms.subVectors(gr,mr),Vs.subVectors(pr,gr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Vs.z,Vs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Vs.z,0,-Vs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Vs.y,Vs.x,0];return!nl(e,pr,mr,gr,jo)||(e=[1,0,0,0,1,0,0,0,1],!nl(e,pr,mr,gr,jo))?!1:(ta.crossVectors(ps,ms),e=[ta.x,ta.y,ta.z],nl(e,pr,mr,gr,jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ki=[new S,new S,new S,new S,new S,new S,new S,new S],Ri=new S,Qo=new Mi,pr=new S,mr=new S,gr=new S,ps=new S,ms=new S,Vs=new S,co=new S,jo=new S,ta=new S,Ws=new S;function nl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ws.fromArray(n,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),c=t.dot(Ws),l=e.dot(Ws),h=i.dot(Ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var sm=new Mi,lo=new S,il=new S,Qi=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lo.subVectors(t,this.center);let e=lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lo.copy(t.center).add(il)),this.expandByPoint(lo.copy(t.center).sub(il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vi=new S,sl=new S,ea=new S,gs=new S,rl=new S,na=new S,ol=new S,Vr=class{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sl.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(sl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ea),a=gs.dot(this.direction),c=-gs.dot(ea),l=gs.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sl).addScaledVector(ea,u),f}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){rl.subVectors(e,t),na.subVectors(i,t),ol.crossVectors(rl,na);let o=this.direction.dot(ol),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,t);let c=a*this.direction.dot(na.crossVectors(gs,na));if(c<0)return null;let l=a*this.direction.dot(rl.cross(gs));if(l<0||c+l>o)return null;let h=-a*gs.dot(ol);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(t,e,i,s,r,o,a,c,l,h,d,u,f,g,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,u,f,g,_,p)}set(t,e,i,s,r,o,a,c,l,h,d,u,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,om)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),_s.crossVectors(i,ui),_s.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),_s.crossVectors(i,ui)),_s.normalize(),ia.crossVectors(ui,_s),s[0]=_s.x,s[4]=ia.x,s[8]=ui.x,s[1]=_s.y,s[5]=ia.y,s[9]=ui.y,s[2]=_s.z,s[6]=ia.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],x=i[3],y=i[7],v=i[11],C=i[15],w=s[0],P=s[4],U=s[8],M=s[12],T=s[1],O=s[5],Y=s[9],$=s[13],L=s[2],F=s[6],X=s[10],V=s[14],Q=s[3],G=s[7],q=s[11],j=s[15];return r[0]=o*w+a*T+c*L+l*Q,r[4]=o*P+a*O+c*F+l*G,r[8]=o*U+a*Y+c*X+l*q,r[12]=o*M+a*$+c*V+l*j,r[1]=h*w+d*T+u*L+f*Q,r[5]=h*P+d*O+u*F+f*G,r[9]=h*U+d*Y+u*X+f*q,r[13]=h*M+d*$+u*V+f*j,r[2]=g*w+_*T+p*L+m*Q,r[6]=g*P+_*O+p*F+m*G,r[10]=g*U+_*Y+p*X+m*q,r[14]=g*M+_*$+p*V+m*j,r[3]=x*w+y*T+v*L+C*Q,r[7]=x*P+y*O+v*F+C*G,r[11]=x*U+y*Y+v*X+C*q,r[15]=x*M+y*$+v*V+C*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*d-s*l*d-r*a*u+i*l*u+s*a*f-i*c*f)+_*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+p*(+e*l*d-e*a*f-r*o*d+i*o*f+r*a*h-i*l*h)+m*(-s*a*h-e*c*d+e*a*u+s*o*d-i*o*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],x=d*p*l-_*u*l+_*c*f-a*p*f-d*c*m+a*u*m,y=g*u*l-h*p*l-g*c*f+o*p*f+h*c*m-o*u*m,v=h*_*l-g*d*l+g*a*f-o*_*f-h*a*m+o*d*m,C=g*d*c-h*_*c-g*a*u+o*_*u+h*a*p-o*d*p,w=e*x+i*y+s*v+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return t[0]=x*P,t[1]=(_*u*r-d*p*r-_*s*f+i*p*f+d*s*m-i*u*m)*P,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*m+i*c*m)*P,t[3]=(d*c*r-a*u*r-d*s*l+i*u*l+a*s*f-i*c*f)*P,t[4]=y*P,t[5]=(h*p*r-g*u*r+g*s*f-e*p*f-h*s*m+e*u*m)*P,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*P,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*P,t[8]=v*P,t[9]=(g*d*r-h*_*r-g*i*f+e*_*f+h*i*m-e*d*m)*P,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*m+e*a*m)*P,t[11]=(h*a*r-o*d*r-h*i*l+e*d*l+o*i*f-e*a*f)*P,t[12]=C*P,t[13]=(h*_*s-g*d*s+g*i*u-e*_*u-h*i*p+e*d*p)*P,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*p-e*a*p)*P,t[15]=(o*d*s-h*a*s+h*i*c-e*d*c-o*i*u+e*a*u)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,p=o*d,m=a*d,x=c*l,y=c*h,v=c*d,C=i.x,w=i.y,P=i.z;return s[0]=(1-(_+m))*C,s[1]=(f+v)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(u+m))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(g+y)*P,s[9]=(p-x)*P,s[10]=(1-(u+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ai.copy(this);let l=1/r,h=1/o,d=1/a;return Ai.elements[0]*=l,Ai.elements[1]*=l,Ai.elements[2]*=l,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,e.setFromRotationMatrix(Ai),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ji){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,g;if(a===Ji)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===za)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ji){let c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(o-r),u=(e+t)*l,f=(i+s)*h,g,_;if(a===Ji)g=(o+r)*d,_=-2*d;else if(a===za)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_r=new S,Ai=new ze,rm=new S(0,0,0),om=new S(1,1,1),_s=new S,ia=new S,ui=new S,su=new ze,ru=new ri,ji=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-An(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-An(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(An(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,ou=new S,yr=new ri,Wi=new ze,sa=new S,ho=new S,cm=new S,lm=new ri,au=new S(1,0,0),cu=new S(0,1,0),lu=new S(0,0,1),hm={type:"added"},fm={type:"removed"},pn=class n extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new S,e=new ji,i=new ri,s=new S(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new me}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sa.copy(t):sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(ho,sa,this.up):Wi.lookAt(sa,ho,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Wi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(hm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new S(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new S,Xi=new S,al=new S,qi=new S,xr=new S,vr=new S,hu=new S,cl=new S,ll=new S,hl=new S,ra=!1,Es=class n{constructor(t=new S,e=new S,i=new S){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),Xi.subVectors(i,e),al.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(Xi),c=Ci.dot(al),l=Xi.dot(Xi),h=Xi.dot(al),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getUV(t,e,i,s,r,o,a,c){return ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ra=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),Xi.subVectors(t,e),Ci.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Ci.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return ra===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ra=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,i),vr.subVectors(r,i),cl.subVectors(t,i);let c=xr.dot(cl),l=vr.dot(cl);if(c<=0&&l<=0)return e.copy(i);ll.subVectors(t,s);let h=xr.dot(ll),d=vr.dot(ll);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(xr,o);hl.subVectors(t,r);let f=xr.dot(hl),g=vr.dot(hl);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(vr,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return hu.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(hu,a);let m=1/(p+_+u);return o=_*m,a=u*m,e.copy(i).addScaledVector(xr,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},oa={h:0,s:0,l:0};function fl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Fe.workingColorSpace){if(t=Mh(t,1),e=An(e,0,1),i=An(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fl(o,r,t+1/3),this.g=fl(o,r,t),this.b=fl(o,r,t-1/3)}return Fe.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=gd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}copyLinearToSRGB(t){return this.r=jc(t.r),this.g=jc(t.g),this.b=jc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Fe.fromWorkingColorSpace(Zn.copy(this),t),Math.round(An(Zn.r*255,0,255))*65536+Math.round(An(Zn.g*255,0,255))*256+Math.round(An(Zn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.fromWorkingColorSpace(Zn.copy(this),e);let i=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=ke){Fe.fromWorkingColorSpace(Zn.copy(this),t);let e=Zn.r,i=Zn.g,s=Zn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(oa);let i=yo(ys.h,oa.h,e),s=yo(ys.s,oa.s,e),r=yo(ys.l,oa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new te;te.NAMES=gd;var um=0,Ii=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Hr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Al,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(i.blending=this.blending),this.side!==ws&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rl&&(i.blendSrc=this.blendSrc),this.blendDst!==Al&&(i.blendDst=this.blendDst),this.blendEquation!==Zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ua&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},de=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dn=new S,aa=new pt,Pn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=vs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}};var Wa=class extends Pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xa=class extends Pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Pn{constructor(t,e,i){super(new Float32Array(t),e,i)}};var dm=0,xi=new ze,ul=new pn,Er=new S,di=new Mi,fo=new Mi,Rn=new S,le=class n extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Xa:Wa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new S,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(di.min,fo.min),di.expandByPoint(Rn),Rn.addVectors(di.max,fo.max),di.expandByPoint(Rn)):(di.expandByPoint(fo.min),di.expandByPoint(fo.max))}di.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Rn.fromBufferAttribute(a,l),c&&(Er.fromBufferAttribute(t,l),Rn.add(Er)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new S,h[T]=new S;let d=new S,u=new S,f=new S,g=new pt,_=new pt,p=new pt,m=new S,x=new S;function y(T,O,Y){d.fromArray(s,T*3),u.fromArray(s,O*3),f.fromArray(s,Y*3),g.fromArray(o,T*2),_.fromArray(o,O*2),p.fromArray(o,Y*2),u.sub(d),f.sub(d),_.sub(g),p.sub(g);let $=1/(_.x*p.y-p.x*_.y);isFinite($)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(f,-_.y).multiplyScalar($),x.copy(f).multiplyScalar(_.x).addScaledVector(u,-p.x).multiplyScalar($),l[T].add(m),l[O].add(m),l[Y].add(m),h[T].add(x),h[O].add(x),h[Y].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let T=0,O=v.length;T<O;++T){let Y=v[T],$=Y.start,L=Y.count;for(let F=$,X=$+L;F<X;F+=3)y(i[F+0],i[F+1],i[F+2])}let C=new S,w=new S,P=new S,U=new S;function M(T){P.fromArray(r,T*3),U.copy(P);let O=l[T];C.copy(O),C.sub(P.multiplyScalar(P.dot(O))).normalize(),w.crossVectors(U,O);let $=w.dot(h[T])<0?-1:1;c[T*4]=C.x,c[T*4+1]=C.y,c[T*4+2]=C.z,c[T*4+3]=$}for(let T=0,O=v.length;T<O;++T){let Y=v[T],$=Y.start,L=Y.count;for(let F=$,X=$+L;F<X;F+=3)M(i[F+0]),M(i[F+1]),M(i[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new S,r=new S,o=new S,a=new S,c=new S,l=new S,h=new S,d=new S;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new Pn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new ze,Xs=new Vr,ca=new Qi,uu=new S,Mr=new S,br=new S,Sr=new S,dl=new S,la=new S,ha=new pt,fa=new pt,ua=new pt,du=new S,pu=new S,mu=new S,da=new S,pa=new S,At=class extends pn{constructor(t=new le,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(dl.fromBufferAttribute(d,t),o?la.addScaledVector(dl,h):la.addScaledVector(dl.sub(e),h))}e.add(la)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(ca.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(ca,uu)===null||Xs.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(fu),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,C=y;v<C;v+=3){let w=a.getX(v),P=a.getX(v+1),U=a.getX(v+2);s=ma(this,m,t,i,l,h,d,w,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=ma(this,o,t,i,l,h,d,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,C=y;v<C;v+=3){let w=v,P=v+1,U=v+2;s=ma(this,m,t,i,l,h,d,w,P,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=p,y=p+1,v=p+2;s=ma(this,o,t,i,l,h,d,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function pm(n,t,e,i,s,r,o,a){let c;if(t.side===Jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ws,a),c===null)return null;pa.copy(a),pa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(pa);return l<e.near||l>e.far?null:{distance:l,point:pa.clone(),object:n}}function ma(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Mr),n.getVertexPosition(c,br),n.getVertexPosition(l,Sr);let h=pm(n,t,e,i,Mr,br,Sr,da);if(h){s&&(ha.fromBufferAttribute(s,a),fa.fromBufferAttribute(s,c),ua.fromBufferAttribute(s,l),h.uv=Es.getInterpolation(da,Mr,br,Sr,ha,fa,ua,new pt)),r&&(ha.fromBufferAttribute(r,a),fa.fromBufferAttribute(r,c),ua.fromBufferAttribute(r,l),h.uv1=Es.getInterpolation(da,Mr,br,Sr,ha,fa,ua,new pt),h.uv2=h.uv1),o&&(du.fromBufferAttribute(o,a),pu.fromBufferAttribute(o,c),mu.fromBufferAttribute(o,l),h.normal=Es.getInterpolation(da,Mr,br,Sr,du,pu,mu,new S),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new S,materialIndex:0};Es.getNormal(Mr,br,Sr,d.normal),h.face=d}return h}var Me=class n extends le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function g(_,p,m,x,y,v,C,w,P,U,M){let T=v/P,O=C/U,Y=v/2,$=C/2,L=w/2,F=P+1,X=U+1,V=0,Q=0,G=new S;for(let q=0;q<X;q++){let j=q*O-$;for(let ft=0;ft<F;ft++){let J=ft*T-Y;G[_]=J*x,G[p]=j*y,G[m]=L,l.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[m]=w>0?1:-1,h.push(G.x,G.y,G.z),d.push(ft/P),d.push(1-q/U),V+=1}}for(let q=0;q<U;q++)for(let j=0;j<P;j++){let ft=u+j+F*q,J=u+j+F*(q+1),rt=u+(j+1)+F*(q+1),Et=u+(j+1)+F*q;c.push(ft,J,Et),c.push(J,rt,Et),Q+=6}a.addGroup(f,Q,M),f+=Q,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Wr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ti(n){let t={};for(let e=0;e<n.length;e++){let i=Wr(n[e]);for(let s in i)t[s]=i[s]}return t}function mm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _d(n){return n.getRenderTarget()===null?n.outputColorSpace:Fe.workingColorSpace}var gm={clone:Wr,merge:ti},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qa=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=class extends qa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Or*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Tr=-90,wr=1,Fl=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(Tr,wr,t,e);s.layers=this.layers,this.add(s);let r=new ni(Tr,wr,t,e);r.layers=this.layers,this.add(r);let o=new ni(Tr,wr,t,e);o.layers=this.layers,this.add(o);let a=new ni(Tr,wr,t,e);a.layers=this.layers,this.add(a);let c=new ni(Tr,wr,t,e);c.layers=this.layers,this.add(c);let l=new ni(Tr,wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ya=class extends pi{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Br,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zl=class extends Ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(xo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Qs?ke:Ei),this.texture=new Ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:Ms});r.uniforms.tEquirect.value=e;let o=new At(s,r),a=e.minFilter;return e.minFilter===bo&&(e.minFilter=vi),new Fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pl=new S,xm=new S,vm=new me,Zi=class{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pl.subVectors(i,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vm.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new Qi,ga=new S,Ao=class{constructor(t=new Zi,e=new Zi,i=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ji){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],x=s[13],y=s[14],v=s[15];if(i[0].setComponents(c-r,u-l,p-f,v-m).normalize(),i[1].setComponents(c+r,u+l,p+f,v+m).normalize(),i[2].setComponents(c+o,u+h,p+g,v+x).normalize(),i[3].setComponents(c-o,u-h,p-g,v-x).normalize(),i[4].setComponents(c-a,u-d,p-_,v-y).normalize(),e===Ji)i[5].setComponents(c+a,u+d,p+_,v+y).normalize();else if(e===za)i[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){return qs.center.set(0,0,0),qs.radius=.7071067811865476,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Em(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let d=l.array,u=l.usage,f=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,u),l.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,l),f.count===-1&&g.length===0&&n.bufferSubData(d,0,u),g.length!==0){for(let _=0,p=g.length;_<p;_++){let m=g[_];e?n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=i.get(l);(!u||u.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Te=class n extends le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let x=m*u-o;for(let y=0;y<l;y++){let v=y*d-r;g.push(v,-x,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let y=x+l*m,v=x+l*(m+1),C=x+1+l*(m+1),w=x+1+l*m;f.push(y,v,w),f.push(v,C,w)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Xm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,tg=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,mg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Eg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Mg=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ag=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Og=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,a1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p1=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,m1=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,C1=`#define DISTANCE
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
}`,P1=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N1=`#include <common>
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
}`,H1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,O1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,z1=`#define MATCAP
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
}`,B1=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,G1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,V1=`#define PHONG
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
}`,W1=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,X1=`#define STANDARD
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
}`,q1=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Y1=`#define TOON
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
}`,Z1=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,J1=`uniform float size;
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
}`,$1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,K1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Q1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,t2=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fe={alphahash_fragment:Mm,alphahash_pars_fragment:bm,alphamap_fragment:Sm,alphamap_pars_fragment:Tm,alphatest_fragment:wm,alphatest_pars_fragment:Rm,aomap_fragment:Am,aomap_pars_fragment:Cm,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Im,beginnormal_vertex:Um,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Bm,color_fragment:Gm,color_pars_fragment:km,color_pars_vertex:Vm,color_vertex:Wm,common:Xm,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:$m,emissivemap_pars_fragment:Km,colorspace_fragment:Qm,colorspace_pars_fragment:jm,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:mg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:og,fog_fragment:ag,fog_pars_fragment:cg,gradientmap_pars_fragment:lg,lightmap_fragment:hg,lightmap_pars_fragment:fg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:_g,lights_phong_fragment:yg,lights_phong_pars_fragment:xg,lights_physical_fragment:vg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Mg,lights_fragment_maps:bg,lights_fragment_end:Sg,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Ag,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Dg,morphcolor_vertex:Ng,morphnormal_vertex:Hg,morphtarget_pars_vertex:Og,morphtarget_vertex:Fg,normal_fragment_begin:zg,normal_fragment_maps:Bg,normal_pars_fragment:Gg,normal_pars_vertex:kg,normal_vertex:Vg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:$g,premultiplied_alpha_fragment:Kg,project_vertex:Qg,dithering_fragment:jg,dithering_pars_fragment:t1,roughnessmap_fragment:e1,roughnessmap_pars_fragment:n1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:s1,shadowmap_vertex:r1,shadowmask_pars_fragment:o1,skinbase_vertex:a1,skinning_pars_vertex:c1,skinning_vertex:l1,skinnormal_vertex:h1,specularmap_fragment:f1,specularmap_pars_fragment:u1,tonemapping_fragment:d1,tonemapping_pars_fragment:p1,transmission_fragment:m1,transmission_pars_fragment:g1,uv_pars_fragment:_1,uv_pars_vertex:y1,uv_vertex:x1,worldpos_vertex:v1,background_vert:E1,background_frag:M1,backgroundCube_vert:b1,backgroundCube_frag:S1,cube_vert:T1,cube_frag:w1,depth_vert:R1,depth_frag:A1,distanceRGBA_vert:C1,distanceRGBA_frag:P1,equirect_vert:L1,equirect_frag:I1,linedashed_vert:U1,linedashed_frag:D1,meshbasic_vert:N1,meshbasic_frag:H1,meshlambert_vert:O1,meshlambert_frag:F1,meshmatcap_vert:z1,meshmatcap_frag:B1,meshnormal_vert:G1,meshnormal_frag:k1,meshphong_vert:V1,meshphong_frag:W1,meshphysical_vert:X1,meshphysical_frag:q1,meshtoon_vert:Y1,meshtoon_frag:Z1,points_vert:J1,points_frag:$1,shadow_vert:K1,shadow_frag:Q1,sprite_vert:j1,sprite_frag:t2},Tt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Hi={basic:{uniforms:ti([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:ti([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:ti([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:ti([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:ti([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new te(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:ti([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:ti([Tt.points,Tt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:ti([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:ti([Tt.common,Tt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:ti([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:ti([Tt.sprite,Tt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:ti([Tt.common,Tt.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:ti([Tt.lights,Tt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Hi.physical={uniforms:ti([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var _a={r:0,b:0,g:0};function e2(n,t,e,i,s,r,o){let a=new te(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(p,m){let x=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?e:t).get(y)),y===null?_(a,c):y&&y.isColor&&(_(y,1),x=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===mc)?(h===void 0&&(h=new At(new Me(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:Wr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Fe.getTransfer(y.colorSpace)!==qe,(d!==y||u!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new At(new Te(2,2),new Ui({name:"BackgroundMaterial",uniforms:Wr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(y.colorSpace)!==qe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,m){p.getRGB(_a,_d(n)),i.buffers.color.setClear(_a.r,_a.g,_a.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:g}}function n2(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function d(L,F,X,V,Q){let G=!1;if(o){let q=_(V,X,F);l!==q&&(l=q,f(l.object)),G=m(L,V,X,Q),G&&x(L,V,X,Q)}else{let q=F.wireframe===!0;(l.geometry!==V.id||l.program!==X.id||l.wireframe!==q)&&(l.geometry=V.id,l.program=X.id,l.wireframe=q,G=!0)}Q!==null&&e.update(Q,n.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,U(L,F,X,V),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,F,X){let V=X.wireframe===!0,Q=a[L.id];Q===void 0&&(Q={},a[L.id]=Q);let G=Q[F.id];G===void 0&&(G={},Q[F.id]=G);let q=G[V];return q===void 0&&(q=p(u()),G[V]=q),q}function p(L){let F=[],X=[],V=[];for(let Q=0;Q<s;Q++)F[Q]=0,X[Q]=0,V[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:V,object:L,attributes:{},index:null}}function m(L,F,X,V){let Q=l.attributes,G=F.attributes,q=0,j=X.getAttributes();for(let ft in j)if(j[ft].location>=0){let rt=Q[ft],Et=G[ft];if(Et===void 0&&(ft==="instanceMatrix"&&L.instanceMatrix&&(Et=L.instanceMatrix),ft==="instanceColor"&&L.instanceColor&&(Et=L.instanceColor)),rt===void 0||rt.attribute!==Et||Et&&rt.data!==Et.data)return!0;q++}return l.attributesNum!==q||l.index!==V}function x(L,F,X,V){let Q={},G=F.attributes,q=0,j=X.getAttributes();for(let ft in j)if(j[ft].location>=0){let rt=G[ft];rt===void 0&&(ft==="instanceMatrix"&&L.instanceMatrix&&(rt=L.instanceMatrix),ft==="instanceColor"&&L.instanceColor&&(rt=L.instanceColor));let Et={};Et.attribute=rt,rt&&rt.data&&(Et.data=rt.data),Q[ft]=Et,q++}l.attributes=Q,l.attributesNum=q,l.index=V}function y(){let L=l.newAttributes;for(let F=0,X=L.length;F<X;F++)L[F]=0}function v(L){C(L,0)}function C(L,F){let X=l.newAttributes,V=l.enabledAttributes,Q=l.attributeDivisors;X[L]=1,V[L]===0&&(n.enableVertexAttribArray(L),V[L]=1),Q[L]!==F&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,F),Q[L]=F)}function w(){let L=l.newAttributes,F=l.enabledAttributes;for(let X=0,V=F.length;X<V;X++)F[X]!==L[X]&&(n.disableVertexAttribArray(X),F[X]=0)}function P(L,F,X,V,Q,G,q){q===!0?n.vertexAttribIPointer(L,F,X,Q,G):n.vertexAttribPointer(L,F,X,V,Q,G)}function U(L,F,X,V){if(i.isWebGL2===!1&&(L.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let Q=V.attributes,G=X.getAttributes(),q=F.defaultAttributeValues;for(let j in G){let ft=G[j];if(ft.location>=0){let J=Q[j];if(J===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let rt=J.normalized,Et=J.itemSize,Pt=e.get(J);if(Pt===void 0)continue;let wt=Pt.buffer,kt=Pt.type,Zt=Pt.bytesPerElement,Nt=i.isWebGL2===!0&&(kt===n.INT||kt===n.UNSIGNED_INT||J.gpuType===rd);if(J.isInterleavedBufferAttribute){let Xt=J.data,D=Xt.stride,_t=J.offset;if(Xt.isInstancedInterleavedBuffer){for(let nt=0;nt<ft.locationSize;nt++)C(ft.location+nt,Xt.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let nt=0;nt<ft.locationSize;nt++)v(ft.location+nt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let nt=0;nt<ft.locationSize;nt++)P(ft.location+nt,Et/ft.locationSize,kt,rt,D*Zt,(_t+Et/ft.locationSize*nt)*Zt,Nt)}else{if(J.isInstancedBufferAttribute){for(let Xt=0;Xt<ft.locationSize;Xt++)C(ft.location+Xt,J.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Xt=0;Xt<ft.locationSize;Xt++)v(ft.location+Xt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let Xt=0;Xt<ft.locationSize;Xt++)P(ft.location+Xt,Et/ft.locationSize,kt,rt,Et*Zt,Et/ft.locationSize*Xt*Zt,Nt)}}else if(q!==void 0){let rt=q[j];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(ft.location,rt);break;case 3:n.vertexAttrib3fv(ft.location,rt);break;case 4:n.vertexAttrib4fv(ft.location,rt);break;default:n.vertexAttrib1fv(ft.location,rt)}}}}w()}function M(){Y();for(let L in a){let F=a[L];for(let X in F){let V=F[X];for(let Q in V)g(V[Q].object),delete V[Q];delete F[X]}delete a[L]}}function T(L){if(a[L.id]===void 0)return;let F=a[L.id];for(let X in F){let V=F[X];for(let Q in V)g(V[Q].object),delete V[Q];delete F[X]}delete a[L.id]}function O(L){for(let F in a){let X=a[F];if(X[L.id]===void 0)continue;let V=X[L.id];for(let Q in V)g(V[Q].object),delete V[Q];delete X[L.id]}}function Y(){$(),h=!0,l!==c&&(l=c,f(l.object))}function $(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:$,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:O,initAttributes:y,enableAttribute:v,disableUnusedAttributes:w}}function i2(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,d){n.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,u){if(u===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),e.update(d,r,u)}function l(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function s2(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=u>0,v=o||t.has("OES_texture_float"),C=y&&v,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:v,floatVertexTextures:C,maxSamples:w}}function r2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Zi,a=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let x=r?0:i,y=x*4,v=m.clippingState||null;c.value=v,v=h(g,u,y,f);for(let C=0;C!==y;++C)v[C]=e[C];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function o2(n){let t=new WeakMap;function e(o,a){return a===Cl?o.mapping=Br:a===Pl&&(o.mapping=Gr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cl||a===Pl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new zl(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Za=class extends qa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ur=4,gu=[.125,.215,.35,.446,.526,.582],Js=20,ml=new Za,_u=new te,gl=null,_l=0,yl=0,Ys=(1+Math.sqrt(5))/2,Rr=1/Ys,yu=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,Ys,Rr),new S(0,Ys,-Rr),new S(Rr,0,Ys),new S(-Rr,0,Ys),new S(Ys,Rr,0),new S(-Ys,Rr,0)],Ja=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gl,_l,yl),t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Br||t.mapping===Gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:So,format:Li,colorSpace:$i,depthBuffer:!1},s=xu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a2(r)),this._blurMaterial=c2(r,t,e)}return s}_compileMaterial(t){let e=new At(this._lodPlanes[0],t);this._renderer.compile(e,ml)}_sceneToCubeUV(t,e,i,s){let a=new ni(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(_u),h.toneMapping=bs,h.autoClear=!1;let f=new de({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),g=new At(new Me,f),_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(_u),_=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let y=this._cubeSize;ya(s,x*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Br||t.mapping===Gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ya(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yu[(s-1)%yu.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new At(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Js-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Js;p>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Js}`);let m=[],x=0;for(let P=0;P<Js;++P){let U=P/_,M=Math.exp(-U*U/2);m.push(M),P===0?x+=M:P<p&&(x+=2*M)}for(let P=0;P<m.length;P++)m[P]=m[P]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;let v=this._sizeLods[s],C=3*v*(s>y-Ur?s-y+Ur:0),w=4*(this._cubeSize-v);ya(e,C,w,3*v,2*v),c.setRenderTarget(e),c.render(d,ml)}};function a2(n){let t=[],e=[],i=[],s=n,r=n-Ur+1+gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Ur?c=gu[o-n+Ur-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,p=2,m=1,x=new Float32Array(_*g*f),y=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let w=0;w<f;w++){let P=w%3*2/3-1,U=w>2?0:-1,M=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];x.set(M,_*g*w),y.set(u,p*g*w);let T=[w,w,w,w,w,w];v.set(T,m*g*w)}let C=new le;C.setAttribute("position",new Pn(x,_)),C.setAttribute("uv",new Pn(y,p)),C.setAttribute("faceIndex",new Pn(v,m)),t.push(C),s>Ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function xu(n,t,e){let i=new Ki(n,t,e);return i.texture.mapping=mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ya(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function c2(n,t,e){let i=new Float32Array(Js),s=new S(0,1,0);return new Ui({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function vu(){return new Ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Eu(){return new Ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function l2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Cl||c===Pl,h=c===Br||c===Gr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new Ja(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new Ja(n));let u=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function h2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function f2(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let _=u.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],n.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(f!==null){let x=f.array;_=f.version;for(let y=0,v=x.length;y<v;y+=3){let C=x[y+0],w=x[y+1],P=x[y+2];u.push(C,w,w,P,P,C)}}else if(g!==void 0){let x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let C=y+0,w=y+1,P=y+2;u.push(C,w,w,P,P,C)}}else return;let p=new(md(u)?Xa:Wa)(u,1);p.version=_;let m=r.get(d);m&&t.remove(m),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function u2(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function h(f,g){n.drawElements(r,g,a,f*c),e.update(g,r,1)}function d(f,g,_){if(_===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,f*c,_),e.update(g,r,_)}function u(f,g,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<_;m++)this.render(f[m]/c,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let m=0;for(let x=0;x<_;x++)m+=g[x];e.update(m,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function d2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function p2(n,t){return n[0]-t[0]}function m2(n,t){return Math.abs(t[1])-Math.abs(n[1])}function g2(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Cn,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let L=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();let x=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],U=0;x===!0&&(U=1),y===!0&&(U=2),v===!0&&(U=3);let M=h.attributes.position.count*U,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let O=new Float32Array(M*T*4*g),Y=new Va(O,M,T,g);Y.type=vs,Y.needsUpdate=!0;let $=U*4;for(let F=0;F<g;F++){let X=C[F],V=w[F],Q=P[F],G=M*T*4*F;for(let q=0;q<X.count;q++){let j=q*$;x===!0&&(o.fromBufferAttribute(X,q),O[G+j+0]=o.x,O[G+j+1]=o.y,O[G+j+2]=o.z,O[G+j+3]=0),y===!0&&(o.fromBufferAttribute(V,q),O[G+j+4]=o.x,O[G+j+5]=o.y,O[G+j+6]=o.z,O[G+j+7]=0),v===!0&&(o.fromBufferAttribute(Q,q),O[G+j+8]=o.x,O[G+j+9]=o.y,O[G+j+10]=o.z,O[G+j+11]=Q.itemSize===4?o.w:1)}}_={count:g,texture:Y,size:new pt(M,T)},r.set(h,_),h.addEventListener("dispose",L)}let p=0;for(let x=0;x<u.length;x++)p+=u[x];let m=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let f=u===void 0?0:u.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let y=0;y<f;y++)g[y]=[y,0];i[h.id]=g}for(let y=0;y<f;y++){let v=g[y];v[0]=y,v[1]=u[y]}g.sort(m2);for(let y=0;y<8;y++)y<f&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(p2);let _=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let v=a[y],C=v[0],w=v[1];C!==Number.MAX_SAFE_INTEGER&&w?(_&&h.getAttribute("morphTarget"+y)!==_[C]&&h.setAttribute("morphTarget"+y,_[C]),p&&h.getAttribute("morphNormal"+y)!==p[C]&&h.setAttribute("morphNormal"+y,p[C]),s[y]=w,m+=w):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let x=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",x),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function _2(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var $a=class extends pi{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Ks,h!==Ks&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ks&&(i=xs),i===void 0&&h===kr&&(i=$s),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ei,this.minFilter=c!==void 0?c:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xd=new pi,vd=new $a(1,1);vd.compareFunction=dd;var Ed=new Va,Md=new Ol,bd=new Ya,Mu=[],bu=[],Su=new Float32Array(16),Tu=new Float32Array(9),wu=new Float32Array(4);function $r(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function En(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _c(n,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function y2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function x2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2fv(this.addr,t),Mn(e,t)}}function v2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;n.uniform3fv(this.addr,t),Mn(e,t)}}function E2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4fv(this.addr,t),Mn(e,t)}}function M2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(En(e,i))return;wu.set(i),n.uniformMatrix2fv(this.addr,!1,wu),Mn(e,i)}}function b2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(En(e,i))return;Tu.set(i),n.uniformMatrix3fv(this.addr,!1,Tu),Mn(e,i)}}function S2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(En(e,i))return;Su.set(i),n.uniformMatrix4fv(this.addr,!1,Su),Mn(e,i)}}function T2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2iv(this.addr,t),Mn(e,t)}}function R2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3iv(this.addr,t),Mn(e,t)}}function A2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4iv(this.addr,t),Mn(e,t)}}function C2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function P2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2uiv(this.addr,t),Mn(e,t)}}function L2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3uiv(this.addr,t),Mn(e,t)}}function I2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4uiv(this.addr,t),Mn(e,t)}}function U2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?vd:xd;e.setTexture2D(t||r,s)}function D2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Md,s)}function N2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bd,s)}function H2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ed,s)}function O2(n){switch(n){case 5126:return y2;case 35664:return x2;case 35665:return v2;case 35666:return E2;case 35674:return M2;case 35675:return b2;case 35676:return S2;case 5124:case 35670:return T2;case 35667:case 35671:return w2;case 35668:case 35672:return R2;case 35669:case 35673:return A2;case 5125:return C2;case 36294:return P2;case 36295:return L2;case 36296:return I2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return H2}}function F2(n,t){n.uniform1fv(this.addr,t)}function z2(n,t){let e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function B2(n,t){let e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function G2(n,t){let e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function k2(n,t){let e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function V2(n,t){let e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function W2(n,t){let e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function X2(n,t){n.uniform1iv(this.addr,t)}function q2(n,t){n.uniform2iv(this.addr,t)}function Y2(n,t){n.uniform3iv(this.addr,t)}function Z2(n,t){n.uniform4iv(this.addr,t)}function J2(n,t){n.uniform1uiv(this.addr,t)}function $2(n,t){n.uniform2uiv(this.addr,t)}function K2(n,t){n.uniform3uiv(this.addr,t)}function Q2(n,t){n.uniform4uiv(this.addr,t)}function j2(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xd,r[o])}function t_(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Md,r[o])}function e_(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bd,r[o])}function n_(n,t,e){let i=this.cache,s=t.length,r=_c(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ed,r[o])}function i_(n){switch(n){case 5126:return F2;case 35664:return z2;case 35665:return B2;case 35666:return G2;case 35674:return k2;case 35675:return V2;case 35676:return W2;case 5124:case 35670:return X2;case 35667:case 35671:return q2;case 35668:case 35672:return Y2;case 35669:case 35673:return Z2;case 5125:return J2;case 36294:return $2;case 36295:return K2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}var Bl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=O2(e.type)}},Gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i_(e.type)}},kl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},xl=/(\w+)(\])?(\[|\.)?/g;function Ru(n,t){n.seq.push(t),n.map[t.id]=t}function s_(n,t,e){let i=n.name,s=i.length;for(xl.lastIndex=0;;){let r=xl.exec(i),o=xl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ru(e,l===void 0?new Bl(a,n,t):new Gl(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new kl(a),Ru(e,d)),e=d}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);s_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Au(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var r_=37297,o_=0;function a_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function c_(n){let t=Fe.getPrimaries(Fe.workingColorSpace),e=Fe.getPrimaries(n),i;switch(t===e?i="":t===Fa&&e===Oa?i="LinearDisplayP3ToLinearSRGB":t===Oa&&e===Fa&&(i="LinearSRGBToLinearDisplayP3"),n){case $i:case gc:return[i,"LinearTransferOETF"];case ke:case Eh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Cu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+a_(n.getShaderSource(t),o)}else return s}function l_(n,t){let e=c_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function h_(n,t){let e;switch(t){case m0:e="Linear";break;case g0:e="Reinhard";break;case _0:e="OptimizedCineon";break;case y0:e="ACESFilmic";break;case v0:e="AgX";break;case x0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function f_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Dr).join(`
`)}function u_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Dr).join(`
`)}function d_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function p_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Dr(n){return n!==""}function Pu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(n){return n.replace(m_,__)}var g_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function __(n,t){let e=fe[t];if(e===void 0){let i=g_.get(t);if(i!==void 0)e=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(n){return n.replace(y_,x_)}function x_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function v_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function E_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Br:case Gr:t="ENVMAP_TYPE_CUBE";break;case mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gr&&(t="ENVMAP_MODE_REFRACTION"),t}function b_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case d0:t="ENVMAP_BLENDING_MIX";break;case p0:t="ENVMAP_BLENDING_ADD";break}return t}function S_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function T_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=v_(e),l=E_(e),h=M_(e),d=b_(e),u=S_(e),f=e.isWebGL2?"":f_(e),g=u_(e),_=d_(r),p=s.createProgram(),m,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Dr).join(`
`),m.length>0&&(m+=`
`),x=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Dr).join(`
`),x.length>0&&(x+=`
`)):(m=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),x=[f,Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bs?"#define TONE_MAPPING":"",e.toneMapping!==bs?fe.tonemapping_pars_fragment:"",e.toneMapping!==bs?h_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,l_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=Vl(o),o=Pu(o,e),o=Lu(o,e),a=Vl(a),a=Pu(a,e),a=Lu(a,e),o=Iu(o),a=Iu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=y+m+o,C=y+x+a,w=Au(s,s.VERTEX_SHADER,v),P=Au(s,s.FRAGMENT_SHADER,C);s.attachShader(p,w),s.attachShader(p,P),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function U(Y){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(w).trim(),F=s.getShaderInfoLog(P).trim(),X=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,P);else{let Q=Cu(s,w,"vertex"),G=Cu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+Q+`
`+G)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(L===""||F==="")&&(V=!1);V&&(Y.diagnostics={runnable:X,programLog:$,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:x}})}s.deleteShader(w),s.deleteShader(P),M=new zr(s,p),T=p_(s,p)}let M;this.getUniforms=function(){return M===void 0&&U(this),M};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,r_)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=P,this}var w_=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xl(t),e.set(t,i)),i}},Xl=class{constructor(t){this.id=w_++,this.code=t,this.usedTimes=0}};function R_(n,t,e,i,s,r,o){let a=new Ro,c=new Wl,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,T,O,Y,$){let L=Y.fog,F=$.geometry,X=M.isMeshStandardMaterial?Y.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),Q=V&&V.mapping===mc?V.image.height:null,G=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=q!==void 0?q.length:0,ft=0;F.morphAttributes.position!==void 0&&(ft=1),F.morphAttributes.normal!==void 0&&(ft=2),F.morphAttributes.color!==void 0&&(ft=3);let J,rt,Et,Pt;if(G){let wn=Hi[G];J=wn.vertexShader,rt=wn.fragmentShader}else J=M.vertexShader,rt=M.fragmentShader,c.update(M),Et=c.getVertexShaderID(M),Pt=c.getFragmentShaderID(M);let wt=n.getRenderTarget(),kt=$.isInstancedMesh===!0,Zt=$.isBatchedMesh===!0,Nt=!!M.map,Xt=!!M.matcap,D=!!V,_t=!!M.aoMap,nt=!!M.lightMap,gt=!!M.bumpMap,tt=!!M.normalMap,Ut=!!M.displacementMap,Rt=!!M.emissiveMap,A=!!M.metalnessMap,b=!!M.roughnessMap,W=M.anisotropy>0,dt=M.clearcoat>0,ht=M.iridescence>0,lt=M.sheen>0,Z=M.transmission>0,ut=W&&!!M.anisotropyMap,bt=dt&&!!M.clearcoatMap,Dt=dt&&!!M.clearcoatNormalMap,Ot=dt&&!!M.clearcoatRoughnessMap,ct=ht&&!!M.iridescenceMap,re=ht&&!!M.iridescenceThicknessMap,Yt=lt&&!!M.sheenColorMap,qt=lt&&!!M.sheenRoughnessMap,Vt=!!M.specularMap,Ht=!!M.specularColorMap,oe=!!M.specularIntensityMap,xe=Z&&!!M.transmissionMap,Ge=Z&&!!M.thicknessMap,ae=!!M.gradientMap,Mt=!!M.alphaMap,H=M.alphaTest>0,Ct=!!M.alphaHash,St=!!M.extensions,Jt=!!F.attributes.uv1,jt=!!F.attributes.uv2,He=!!F.attributes.uv3,Le=bs;return M.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(Le=n.toneMapping),{isWebGL2:h,shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:rt,defines:M.defines,customVertexShaderID:Et,customFragmentShaderID:Pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Zt,instancing:kt,instancingColor:kt&&$.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:$i,map:Nt,matcap:Xt,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:Q,aoMap:_t,lightMap:nt,bumpMap:gt,normalMap:tt,displacementMap:u&&Ut,emissiveMap:Rt,normalMapObjectSpace:tt&&M.normalMapType===I0,normalMapTangentSpace:tt&&M.normalMapType===vh,metalnessMap:A,roughnessMap:b,anisotropy:W,anisotropyMap:ut,clearcoat:dt,clearcoatMap:bt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Ot,iridescence:ht,iridescenceMap:ct,iridescenceThicknessMap:re,sheen:lt,sheenColorMap:Yt,sheenRoughnessMap:qt,specularMap:Vt,specularColorMap:Ht,specularIntensityMap:oe,transmission:Z,transmissionMap:xe,thicknessMap:Ge,gradientMap:ae,opaque:M.transparent===!1&&M.blending===Hr,alphaMap:Mt,alphaTest:H,alphaHash:Ct,combine:M.combine,mapUv:Nt&&_(M.map.channel),aoMapUv:_t&&_(M.aoMap.channel),lightMapUv:nt&&_(M.lightMap.channel),bumpMapUv:gt&&_(M.bumpMap.channel),normalMapUv:tt&&_(M.normalMap.channel),displacementMapUv:Ut&&_(M.displacementMap.channel),emissiveMapUv:Rt&&_(M.emissiveMap.channel),metalnessMapUv:A&&_(M.metalnessMap.channel),roughnessMapUv:b&&_(M.roughnessMap.channel),anisotropyMapUv:ut&&_(M.anisotropyMap.channel),clearcoatMapUv:bt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&_(M.sheenRoughnessMap.channel),specularMapUv:Vt&&_(M.specularMap.channel),specularColorMapUv:Ht&&_(M.specularColorMap.channel),specularIntensityMapUv:oe&&_(M.specularIntensityMap.channel),transmissionMapUv:xe&&_(M.transmissionMap.channel),thicknessMapUv:Ge&&_(M.thicknessMap.channel),alphaMapUv:Mt&&_(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||W),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Jt,vertexUv2s:jt,vertexUv3s:He,pointsUvs:$.isPoints===!0&&!!F.attributes.uv&&(Nt||Mt),fog:!!L,useFog:M.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:$.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ft,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Nt&&M.map.isVideoTexture===!0&&Fe.getTransfer(M.map.colorSpace)===qe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ve,flipSided:M.side===Jn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:St&&M.extensions.derivatives===!0,extensionFragDepth:St&&M.extensions.fragDepth===!0,extensionDrawBuffers:St&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:St&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:St&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)T.push(O),T.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(x(T,M),y(T,M),T.push(n.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function x(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function y(M,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function v(M){let T=g[M.type],O;if(T){let Y=Hi[T];O=gm.clone(Y.uniforms)}else O=M.uniforms;return O}function C(M,T){let O;for(let Y=0,$=l.length;Y<$;Y++){let L=l[Y];if(L.cacheKey===T){O=L,++O.usedTimes;break}}return O===void 0&&(O=new T_(n,T,M,r),l.push(O)),O}function w(M){if(--M.usedTimes===0){let T=l.indexOf(M);l[T]=l[l.length-1],l.pop(),M.destroy()}}function P(M){c.remove(M)}function U(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:P,programs:l,dispose:U}}function A_(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function C_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Du(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,g,_,p){let m=n[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},n[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),t++,m}function a(d,u,f,g,_,p){let m=o(d,u,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(d,u,f,g,_,p){let m=o(d,u,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||C_),i.length>1&&i.sort(u||Du),s.length>1&&s.sort(u||Du)}function h(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function P_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Nu,n.set(i,[o])):s>=r.length?(o=new Nu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function L_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new te};break;case"SpotLight":e={position:new S,direction:new S,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new S,halfWidth:new S,halfHeight:new S};break}return n[t.id]=e,e}}}function I_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var U_=0;function D_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function N_(n,t){let e=new L_,i=I_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new S);let r=new S,o=new ze,a=new ze;function c(h,d){let u=0,f=0,g=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let _=0,p=0,m=0,x=0,y=0,v=0,C=0,w=0,P=0,U=0,M=0;h.sort(D_);let T=d===!0?Math.PI:1;for(let Y=0,$=h.length;Y<$;Y++){let L=h[Y],F=L.color,X=L.intensity,V=L.distance,Q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*X*T,f+=F.g*X*T,g+=F.b*X*T;else if(L.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(L.sh.coefficients[G],X);M++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity*T),L.castShadow){let q=L.shadow,j=i.get(L);j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,s.directionalShadow[_]=j,s.directionalShadowMap[_]=Q,s.directionalShadowMatrix[_]=L.shadow.matrix,v++}s.directional[_]=G,_++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(F).multiplyScalar(X*T),G.distance=V,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,s.spot[m]=G;let q=L.shadow;if(L.map&&(s.spotLightMap[P]=L.map,P++,q.updateMatrices(L),L.castShadow&&U++),s.spotLightMatrix[m]=q.matrix,L.castShadow){let j=i.get(L);j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,s.spotShadow[m]=j,s.spotShadowMap[m]=Q,w++}m++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(F).multiplyScalar(X),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),s.rectArea[x]=G,x++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity*T),G.distance=L.distance,G.decay=L.decay,L.castShadow){let q=L.shadow,j=i.get(L);j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,s.pointShadow[p]=j,s.pointShadowMap[p]=Q,s.pointShadowMatrix[p]=L.shadow.matrix,C++}s.point[p]=G,p++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(X*T),G.groundColor.copy(L.groundColor).multiplyScalar(X*T),s.hemi[y]=G,y++}}x>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_FLOAT_1,s.rectAreaLTC2=Tt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Tt.LTC_HALF_1,s.rectAreaLTC2=Tt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==_||O.pointLength!==p||O.spotLength!==m||O.rectAreaLength!==x||O.hemiLength!==y||O.numDirectionalShadows!==v||O.numPointShadows!==C||O.numSpotShadows!==w||O.numSpotMaps!==P||O.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=x,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=w+P-U,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=M,O.directionalLength=_,O.pointLength=p,O.spotLength=m,O.rectAreaLength=x,O.hemiLength=y,O.numDirectionalShadows=v,O.numPointShadows=C,O.numSpotShadows=w,O.numSpotMaps=P,O.numLightProbes=M,s.version=U_++)}function l(h,d){let u=0,f=0,g=0,_=0,p=0,m=d.matrixWorldInverse;for(let x=0,y=h.length;x<y;x++){let v=h[x];if(v.isDirectionalLight){let C=s.directional[u];C.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),u++}else if(v.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let C=s.rectArea[_];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),a.identity(),o.copy(v.matrixWorld),o.premultiply(m),a.extractRotation(o),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let C=s.point[f];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let C=s.hemi[p];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:s}}function Hu(n,t){let e=new N_(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function c(d){e.setup(i,d)}function l(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function H_(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Hu(n,t),e.set(r,[c])):o>=a.length?(c=new Hu(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var ql=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`;function z_(n,t,e){let i=new Ao,s=new pt,r=new pt,o=new Cn,a=new ql({depthPacking:L0}),c=new Yl,l={},h=e.maxTextureSize,d={[ws]:Jn,[Jn]:ws,[ve]:ve},u=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:O_,fragmentShader:F_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new At(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let m=this.type;this.render=function(w,P,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),T=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Ms),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let $=m!==Yi&&this.type===Yi,L=m===Yi&&this.type!==Yi;for(let F=0,X=w.length;F<X;F++){let V=w[F],Q=V.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let G=Q.getFrameExtents();if(s.multiply(G),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,Q.mapSize.y=r.y)),Q.map===null||$===!0||L===!0){let j=this.type!==Yi?{minFilter:ei,magFilter:ei}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ki(s.x,s.y,j),Q.map.texture.name=V.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let q=Q.getViewportCount();for(let j=0;j<q;j++){let ft=Q.getViewport(j);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),Y.viewport(o),Q.updateMatrices(V,j),i=Q.getFrustum(),v(P,U,Q.camera,V,this.type)}Q.isPointLightShadow!==!0&&this.type===Yi&&x(Q,U),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(M,T,O)};function x(w,P){let U=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ki(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(P,null,U,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(P,null,U,f,_,null)}function y(w,P,U,M){let T=null,O=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)T=O;else if(T=U.isPointLight===!0?c:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let Y=T.uuid,$=P.uuid,L=l[Y];L===void 0&&(L={},l[Y]=L);let F=L[$];F===void 0&&(F=T.clone(),L[$]=F,P.addEventListener("dispose",C)),T=F}if(T.visible=P.visible,T.wireframe=P.wireframe,M===Yi?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:d[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=n.properties.get(T);Y.light=U}return T}function v(w,P,U,M,T){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Yi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let $=t.update(w),L=w.material;if(Array.isArray(L)){let F=$.groups;for(let X=0,V=F.length;X<V;X++){let Q=F[X],G=L[Q.materialIndex];if(G&&G.visible){let q=y(w,G,M,T);w.onBeforeShadow(n,w,P,U,$,q,Q),n.renderBufferDirect(U,null,$,q,w,Q),w.onAfterShadow(n,w,P,U,$,q,Q)}}}else if(L.visible){let F=y(w,L,M,T);w.onBeforeShadow(n,w,P,U,$,F,null),n.renderBufferDirect(U,null,$,F,w,null),w.onAfterShadow(n,w,P,U,$,F,null)}}let Y=w.children;for(let $=0,L=Y.length;$<L;$++)v(Y[$],P,U,M,T)}function C(w){w.target.removeEventListener("dispose",C);for(let U in l){let M=l[U],T=w.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}function B_(n,t,e){let i=e.isWebGL2;function s(){let H=!1,Ct=new Cn,St=null,Jt=new Cn(0,0,0,0);return{setMask:function(jt){St!==jt&&!H&&(n.colorMask(jt,jt,jt,jt),St=jt)},setLocked:function(jt){H=jt},setClear:function(jt,He,Le,un,wn){wn===!0&&(jt*=un,He*=un,Le*=un),Ct.set(jt,He,Le,un),Jt.equals(Ct)===!1&&(n.clearColor(jt,He,Le,un),Jt.copy(Ct))},reset:function(){H=!1,St=null,Jt.set(-1,0,0,0)}}}function r(){let H=!1,Ct=null,St=null,Jt=null;return{setTest:function(jt){jt?Zt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(jt){Ct!==jt&&!H&&(n.depthMask(jt),Ct=jt)},setFunc:function(jt){if(St!==jt){switch(jt){case o0:n.depthFunc(n.NEVER);break;case a0:n.depthFunc(n.ALWAYS);break;case c0:n.depthFunc(n.LESS);break;case Ua:n.depthFunc(n.LEQUAL);break;case l0:n.depthFunc(n.EQUAL);break;case h0:n.depthFunc(n.GEQUAL);break;case f0:n.depthFunc(n.GREATER);break;case u0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=jt}},setLocked:function(jt){H=jt},setClear:function(jt){Jt!==jt&&(n.clearDepth(jt),Jt=jt)},reset:function(){H=!1,Ct=null,St=null,Jt=null}}}function o(){let H=!1,Ct=null,St=null,Jt=null,jt=null,He=null,Le=null,un=null,wn=null;return{setTest:function(Ie){H||(Ie?Zt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Ie){Ct!==Ie&&!H&&(n.stencilMask(Ie),Ct=Ie)},setFunc:function(Ie,an,Xn){(St!==Ie||Jt!==an||jt!==Xn)&&(n.stencilFunc(Ie,an,Xn),St=Ie,Jt=an,jt=Xn)},setOp:function(Ie,an,Xn){(He!==Ie||Le!==an||un!==Xn)&&(n.stencilOp(Ie,an,Xn),He=Ie,Le=an,un=Xn)},setLocked:function(Ie){H=Ie},setClear:function(Ie){wn!==Ie&&(n.clearStencil(Ie),wn=Ie)},reset:function(){H=!1,Ct=null,St=null,Jt=null,jt=null,He=null,Le=null,un=null,wn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,_=[],p=null,m=!1,x=null,y=null,v=null,C=null,w=null,P=null,U=null,M=new te(0,0,0),T=0,O=!1,Y=null,$=null,L=null,F=null,X=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,G=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(q)[1]),Q=G>=1):q.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Q=G>=2);let j=null,ft={},J=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),Et=new Cn().fromArray(J),Pt=new Cn().fromArray(rt);function wt(H,Ct,St,Jt){let jt=new Uint8Array(4),He=n.createTexture();n.bindTexture(H,He),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<St;Le++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ct,0,n.RGBA,1,1,Jt,0,n.RGBA,n.UNSIGNED_BYTE,jt):n.texImage2D(Ct+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,jt);return He}let kt={};kt[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(kt[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Zt(n.DEPTH_TEST),c.setFunc(Ua),Rt(!1),A(gf),Zt(n.CULL_FACE),tt(Ms);function Zt(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Nt(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function Xt(H,Ct){return f[H]!==Ct?(n.bindFramebuffer(H,Ct),f[H]=Ct,i&&(H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ct),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ct)),!0):!1}function D(H,Ct){let St=_,Jt=!1;if(H)if(St=g.get(Ct),St===void 0&&(St=[],g.set(Ct,St)),H.isWebGLMultipleRenderTargets){let jt=H.texture;if(St.length!==jt.length||St[0]!==n.COLOR_ATTACHMENT0){for(let He=0,Le=jt.length;He<Le;He++)St[He]=n.COLOR_ATTACHMENT0+He;St.length=jt.length,Jt=!0}}else St[0]!==n.COLOR_ATTACHMENT0&&(St[0]=n.COLOR_ATTACHMENT0,Jt=!0);else St[0]!==n.BACK&&(St[0]=n.BACK,Jt=!0);Jt&&(e.isWebGL2?n.drawBuffers(St):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(St))}function _t(H){return p!==H?(n.useProgram(H),p=H,!0):!1}let nt={[Zs]:n.FUNC_ADD,[Xp]:n.FUNC_SUBTRACT,[qp]:n.FUNC_REVERSE_SUBTRACT};if(i)nt[vf]=n.MIN,nt[Ef]=n.MAX;else{let H=t.get("EXT_blend_minmax");H!==null&&(nt[vf]=H.MIN_EXT,nt[Ef]=H.MAX_EXT)}let gt={[Yp]:n.ZERO,[Zp]:n.ONE,[Jp]:n.SRC_COLOR,[Rl]:n.SRC_ALPHA,[e0]:n.SRC_ALPHA_SATURATE,[jp]:n.DST_COLOR,[Kp]:n.DST_ALPHA,[$p]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[t0]:n.ONE_MINUS_DST_COLOR,[Qp]:n.ONE_MINUS_DST_ALPHA,[n0]:n.CONSTANT_COLOR,[i0]:n.ONE_MINUS_CONSTANT_COLOR,[s0]:n.CONSTANT_ALPHA,[r0]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(H,Ct,St,Jt,jt,He,Le,un,wn,Ie){if(H===Ms){m===!0&&(Nt(n.BLEND),m=!1);return}if(m===!1&&(Zt(n.BLEND),m=!0),H!==Wp){if(H!==x||Ie!==O){if((y!==Zs||w!==Zs)&&(n.blendEquation(n.FUNC_ADD),y=Zs,w=Zs),Ie)switch(H){case Hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _f:n.blendFunc(n.ONE,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _f:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,C=null,P=null,U=null,M.set(0,0,0),T=0,x=H,O=Ie}return}jt=jt||Ct,He=He||St,Le=Le||Jt,(Ct!==y||jt!==w)&&(n.blendEquationSeparate(nt[Ct],nt[jt]),y=Ct,w=jt),(St!==v||Jt!==C||He!==P||Le!==U)&&(n.blendFuncSeparate(gt[St],gt[Jt],gt[He],gt[Le]),v=St,C=Jt,P=He,U=Le),(un.equals(M)===!1||wn!==T)&&(n.blendColor(un.r,un.g,un.b,wn),M.copy(un),T=wn),x=H,O=!1}function Ut(H,Ct){H.side===ve?Nt(n.CULL_FACE):Zt(n.CULL_FACE);let St=H.side===Jn;Ct&&(St=!St),Rt(St),H.blending===Hr&&H.transparent===!1?tt(Ms):tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),a.setMask(H.colorWrite);let Jt=H.stencilWrite;l.setTest(Jt),Jt&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),W(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Zt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(H){Y!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),Y=H)}function A(H){H!==kp?(Zt(n.CULL_FACE),H!==$&&(H===gf?n.cullFace(n.BACK):H===Vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),$=H}function b(H){H!==L&&(Q&&n.lineWidth(H),L=H)}function W(H,Ct,St){H?(Zt(n.POLYGON_OFFSET_FILL),(F!==Ct||X!==St)&&(n.polygonOffset(Ct,St),F=Ct,X=St)):Nt(n.POLYGON_OFFSET_FILL)}function dt(H){H?Zt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function ht(H){H===void 0&&(H=n.TEXTURE0+V-1),j!==H&&(n.activeTexture(H),j=H)}function lt(H,Ct,St){St===void 0&&(j===null?St=n.TEXTURE0+V-1:St=j);let Jt=ft[St];Jt===void 0&&(Jt={type:void 0,texture:void 0},ft[St]=Jt),(Jt.type!==H||Jt.texture!==Ct)&&(j!==St&&(n.activeTexture(St),j=St),n.bindTexture(H,Ct||kt[H]),Jt.type=H,Jt.texture=Ct)}function Z(){let H=ft[j];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ut(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ot(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qt(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ht(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(H){Et.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Et.copy(H))}function xe(H){Pt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Pt.copy(H))}function Ge(H,Ct){let St=d.get(Ct);St===void 0&&(St=new WeakMap,d.set(Ct,St));let Jt=St.get(H);Jt===void 0&&(Jt=n.getUniformBlockIndex(Ct,H.name),St.set(H,Jt))}function ae(H,Ct){let Jt=d.get(Ct).get(H);h.get(Ct)!==Jt&&(n.uniformBlockBinding(Ct,Jt,H.__bindingPointIndex),h.set(Ct,Jt))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,ft={},f={},g=new WeakMap,_=[],p=null,m=!1,x=null,y=null,v=null,C=null,w=null,P=null,U=null,M=new te(0,0,0),T=0,O=!1,Y=null,$=null,L=null,F=null,X=null,Et.set(0,0,n.canvas.width,n.canvas.height),Pt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Zt,disable:Nt,bindFramebuffer:Xt,drawBuffers:D,useProgram:_t,setBlending:tt,setMaterial:Ut,setFlipSided:Rt,setCullFace:A,setLineWidth:b,setPolygonOffset:W,setScissorTest:dt,activeTexture:ht,bindTexture:lt,unbindTexture:Z,compressedTexImage2D:ut,compressedTexImage3D:bt,texImage2D:Vt,texImage3D:Ht,updateUBOMapping:Ge,uniformBlockBinding:ae,texStorage2D:Yt,texStorage3D:qt,texSubImage2D:Dt,texSubImage3D:Ot,compressedTexSubImage2D:ct,compressedTexSubImage3D:re,scissor:oe,viewport:xe,reset:Mt}}function G_(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):wo("canvas")}function _(A,b,W,dt){let ht=1;if((A.width>dt||A.height>dt)&&(ht=dt/Math.max(A.width,A.height)),ht<1||b===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let lt=b?Ba:Math.floor,Z=lt(ht*A.width),ut=lt(ht*A.height);d===void 0&&(d=g(Z,ut));let bt=W?g(Z,ut):d;return bt.width=Z,bt.height=ut,bt.getContext("2d").drawImage(A,0,0,Z,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Z+"x"+ut+")."),bt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function p(A){return Nl(A.width)&&Nl(A.height)}function m(A){return a?!1:A.wrapS!==Pi||A.wrapT!==Pi||A.minFilter!==ei&&A.minFilter!==vi}function x(A,b){return A.generateMipmaps&&b&&A.minFilter!==ei&&A.minFilter!==vi}function y(A){n.generateMipmap(A)}function v(A,b,W,dt,ht=!1){if(a===!1)return b;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt=b;if(b===n.RED&&(W===n.FLOAT&&(lt=n.R32F),W===n.HALF_FLOAT&&(lt=n.R16F),W===n.UNSIGNED_BYTE&&(lt=n.R8)),b===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(lt=n.R8UI),W===n.UNSIGNED_SHORT&&(lt=n.R16UI),W===n.UNSIGNED_INT&&(lt=n.R32UI),W===n.BYTE&&(lt=n.R8I),W===n.SHORT&&(lt=n.R16I),W===n.INT&&(lt=n.R32I)),b===n.RG&&(W===n.FLOAT&&(lt=n.RG32F),W===n.HALF_FLOAT&&(lt=n.RG16F),W===n.UNSIGNED_BYTE&&(lt=n.RG8)),b===n.RGBA){let Z=ht?Ha:Fe.getTransfer(dt);W===n.FLOAT&&(lt=n.RGBA32F),W===n.HALF_FLOAT&&(lt=n.RGBA16F),W===n.UNSIGNED_BYTE&&(lt=Z===qe?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function C(A,b,W){return x(A,W)===!0||A.isFramebufferTexture&&A.minFilter!==ei&&A.minFilter!==vi?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){return A===ei||A===Mf||A===Xc?n.NEAREST:n.LINEAR}function P(A){let b=A.target;b.removeEventListener("dispose",P),M(b),b.isVideoTexture&&h.delete(b)}function U(A){let b=A.target;b.removeEventListener("dispose",U),O(b)}function M(A){let b=i.get(A);if(b.__webglInit===void 0)return;let W=A.source,dt=u.get(W);if(dt){let ht=dt[b.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&T(A),Object.keys(dt).length===0&&u.delete(W)}i.remove(A)}function T(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let W=A.source,dt=u.get(W);delete dt[b.__cacheKey],o.memory.textures--}function O(A){let b=A.texture,W=i.get(A),dt=i.get(b);if(dt.__webglTexture!==void 0&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(W.__webglFramebuffer[ht]))for(let lt=0;lt<W.__webglFramebuffer[ht].length;lt++)n.deleteFramebuffer(W.__webglFramebuffer[ht][lt]);else n.deleteFramebuffer(W.__webglFramebuffer[ht]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[ht])}else{if(Array.isArray(W.__webglFramebuffer))for(let ht=0;ht<W.__webglFramebuffer.length;ht++)n.deleteFramebuffer(W.__webglFramebuffer[ht]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let ht=0;ht<W.__webglColorRenderbuffer.length;ht++)W.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[ht]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ht=0,lt=b.length;ht<lt;ht++){let Z=i.get(b[ht]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(b[ht])}i.remove(b),i.remove(A)}let Y=0;function $(){Y=0}function L(){let A=Y;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function F(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function X(A,b){let W=i.get(A);if(A.isVideoTexture&&Ut(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){let dt=A.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Et(W,A,b);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+b)}function V(A,b){let W=i.get(A);if(A.version>0&&W.__version!==A.version){Et(W,A,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+b)}function Q(A,b){let W=i.get(A);if(A.version>0&&W.__version!==A.version){Et(W,A,b);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+b)}function G(A,b){let W=i.get(A);if(A.version>0&&W.__version!==A.version){Pt(W,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+b)}let q={[Ll]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},j={[ei]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[Xc]:n.NEAREST_MIPMAP_LINEAR,[vi]:n.LINEAR,[E0]:n.LINEAR_MIPMAP_NEAREST,[bo]:n.LINEAR_MIPMAP_LINEAR},ft={[U0]:n.NEVER,[z0]:n.ALWAYS,[D0]:n.LESS,[dd]:n.LEQUAL,[N0]:n.EQUAL,[F0]:n.GEQUAL,[H0]:n.GREATER,[O0]:n.NOTEQUAL};function J(A,b,W){if(W?(n.texParameteri(A,n.TEXTURE_WRAP_S,q[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,q[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,q[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,j[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,j[b.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==Pi||b.wrapT!==Pi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,w(b.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==ei&&b.minFilter!==vi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let dt=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===ei||b.minFilter!==Xc&&b.minFilter!==bo||b.type===vs&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===So&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(A,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function rt(A,b){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",P));let dt=b.source,ht=u.get(dt);ht===void 0&&(ht={},u.set(dt,ht));let lt=F(b);if(lt!==A.__cacheKey){ht[lt]===void 0&&(ht[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ht[lt].usedTimes++;let Z=ht[A.__cacheKey];Z!==void 0&&(ht[A.__cacheKey].usedTimes--,Z.usedTimes===0&&T(b)),A.__cacheKey=lt,A.__webglTexture=ht[lt].texture}return W}function Et(A,b,W){let dt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(dt=n.TEXTURE_3D);let ht=rt(A,b),lt=b.source;e.bindTexture(dt,A.__webglTexture,n.TEXTURE0+W);let Z=i.get(lt);if(lt.version!==Z.__version||ht===!0){e.activeTexture(n.TEXTURE0+W);let ut=Fe.getPrimaries(Fe.workingColorSpace),bt=b.colorSpace===Ei?null:Fe.getPrimaries(b.colorSpace),Dt=b.colorSpace===Ei||ut===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Ot=m(b)&&p(b.image)===!1,ct=_(b.image,Ot,!1,s.maxTextureSize);ct=Rt(b,ct);let re=p(ct)||a,Yt=r.convert(b.format,b.colorSpace),qt=r.convert(b.type),Vt=v(b.internalFormat,Yt,qt,b.colorSpace,b.isVideoTexture);J(dt,b,re);let Ht,oe=b.mipmaps,xe=a&&b.isVideoTexture!==!0&&Vt!==fd,Ge=Z.__version===void 0||ht===!0,ae=C(b,ct,re);if(b.isDepthTexture)Vt=n.DEPTH_COMPONENT,a?b.type===vs?Vt=n.DEPTH_COMPONENT32F:b.type===xs?Vt=n.DEPTH_COMPONENT24:b.type===$s?Vt=n.DEPTH24_STENCIL8:Vt=n.DEPTH_COMPONENT16:b.type===vs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Ks&&Vt===n.DEPTH_COMPONENT&&b.type!==xh&&b.type!==xs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=xs,qt=r.convert(b.type)),b.format===kr&&Vt===n.DEPTH_COMPONENT&&(Vt=n.DEPTH_STENCIL,b.type!==$s&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=$s,qt=r.convert(b.type))),Ge&&(xe?e.texStorage2D(n.TEXTURE_2D,1,Vt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Vt,ct.width,ct.height,0,Yt,qt,null));else if(b.isDataTexture)if(oe.length>0&&re){xe&&Ge&&e.texStorage2D(n.TEXTURE_2D,ae,Vt,oe[0].width,oe[0].height);for(let Mt=0,H=oe.length;Mt<H;Mt++)Ht=oe[Mt],xe?e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ht.width,Ht.height,Yt,qt,Ht.data):e.texImage2D(n.TEXTURE_2D,Mt,Vt,Ht.width,Ht.height,0,Yt,qt,Ht.data);b.generateMipmaps=!1}else xe?(Ge&&e.texStorage2D(n.TEXTURE_2D,ae,Vt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,Yt,qt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,ct.width,ct.height,0,Yt,qt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&Ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Vt,oe[0].width,oe[0].height,ct.depth);for(let Mt=0,H=oe.length;Mt<H;Mt++)Ht=oe[Mt],b.format!==Li?Yt!==null?xe?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,Ht.width,Ht.height,ct.depth,Yt,Ht.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,Vt,Ht.width,Ht.height,ct.depth,0,Ht.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,Ht.width,Ht.height,ct.depth,Yt,qt,Ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,Vt,Ht.width,Ht.height,ct.depth,0,Yt,qt,Ht.data)}else{xe&&Ge&&e.texStorage2D(n.TEXTURE_2D,ae,Vt,oe[0].width,oe[0].height);for(let Mt=0,H=oe.length;Mt<H;Mt++)Ht=oe[Mt],b.format!==Li?Yt!==null?xe?e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,Ht.width,Ht.height,Yt,Ht.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,Vt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ht.width,Ht.height,Yt,qt,Ht.data):e.texImage2D(n.TEXTURE_2D,Mt,Vt,Ht.width,Ht.height,0,Yt,qt,Ht.data)}else if(b.isDataArrayTexture)xe?(Ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Vt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Yt,qt,ct.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,ct.width,ct.height,ct.depth,0,Yt,qt,ct.data);else if(b.isData3DTexture)xe?(Ge&&e.texStorage3D(n.TEXTURE_3D,ae,Vt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Yt,qt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,ct.width,ct.height,ct.depth,0,Yt,qt,ct.data);else if(b.isFramebufferTexture){if(Ge)if(xe)e.texStorage2D(n.TEXTURE_2D,ae,Vt,ct.width,ct.height);else{let Mt=ct.width,H=ct.height;for(let Ct=0;Ct<ae;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Vt,Mt,H,0,Yt,qt,null),Mt>>=1,H>>=1}}else if(oe.length>0&&re){xe&&Ge&&e.texStorage2D(n.TEXTURE_2D,ae,Vt,oe[0].width,oe[0].height);for(let Mt=0,H=oe.length;Mt<H;Mt++)Ht=oe[Mt],xe?e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Yt,qt,Ht):e.texImage2D(n.TEXTURE_2D,Mt,Vt,Yt,qt,Ht);b.generateMipmaps=!1}else xe?(Ge&&e.texStorage2D(n.TEXTURE_2D,ae,Vt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Yt,qt,ct)):e.texImage2D(n.TEXTURE_2D,0,Vt,Yt,qt,ct);x(b,re)&&y(dt),Z.__version=lt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Pt(A,b,W){if(b.image.length!==6)return;let dt=rt(A,b),ht=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+W);let lt=i.get(ht);if(ht.version!==lt.__version||dt===!0){e.activeTexture(n.TEXTURE0+W);let Z=Fe.getPrimaries(Fe.workingColorSpace),ut=b.colorSpace===Ei?null:Fe.getPrimaries(b.colorSpace),bt=b.colorSpace===Ei||Z===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ot=b.image[0]&&b.image[0].isDataTexture,ct=[];for(let Mt=0;Mt<6;Mt++)!Dt&&!Ot?ct[Mt]=_(b.image[Mt],!1,!0,s.maxCubemapSize):ct[Mt]=Ot?b.image[Mt].image:b.image[Mt],ct[Mt]=Rt(b,ct[Mt]);let re=ct[0],Yt=p(re)||a,qt=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),Ht=v(b.internalFormat,qt,Vt,b.colorSpace),oe=a&&b.isVideoTexture!==!0,xe=lt.__version===void 0||dt===!0,Ge=C(b,re,Yt);J(n.TEXTURE_CUBE_MAP,b,Yt);let ae;if(Dt){oe&&xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,Ht,re.width,re.height);for(let Mt=0;Mt<6;Mt++){ae=ct[Mt].mipmaps;for(let H=0;H<ae.length;H++){let Ct=ae[H];b.format!==Li?qt!==null?oe?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,0,0,Ct.width,Ct.height,qt,Ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,Ht,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,0,0,Ct.width,Ct.height,qt,Vt,Ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H,Ht,Ct.width,Ct.height,0,qt,Vt,Ct.data)}}}else{ae=b.mipmaps,oe&&xe&&(ae.length>0&&Ge++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,Ht,ct[0].width,ct[0].height));for(let Mt=0;Mt<6;Mt++)if(Ot){oe?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ct[Mt].width,ct[Mt].height,qt,Vt,ct[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Ht,ct[Mt].width,ct[Mt].height,0,qt,Vt,ct[Mt].data);for(let H=0;H<ae.length;H++){let St=ae[H].image[Mt].image;oe?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,0,0,St.width,St.height,qt,Vt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,Ht,St.width,St.height,0,qt,Vt,St.data)}}else{oe?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,qt,Vt,ct[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Ht,qt,Vt,ct[Mt]);for(let H=0;H<ae.length;H++){let Ct=ae[H];oe?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,0,0,qt,Vt,Ct.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,H+1,Ht,qt,Vt,Ct.image[Mt])}}}x(b,Yt)&&y(n.TEXTURE_CUBE_MAP),lt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function wt(A,b,W,dt,ht,lt){let Z=r.convert(W.format,W.colorSpace),ut=r.convert(W.type),bt=v(W.internalFormat,Z,ut,W.colorSpace);if(!i.get(b).__hasExternalTextures){let Ot=Math.max(1,b.width>>lt),ct=Math.max(1,b.height>>lt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,lt,bt,Ot,ct,b.depth,0,Z,ut,null):e.texImage2D(ht,lt,bt,Ot,ct,0,Z,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),tt(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,ht,i.get(W).__webglTexture,0,gt(b)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,ht,i.get(W).__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(A,b,W){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let dt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(W||tt(b)){let ht=b.depthTexture;ht&&ht.isDepthTexture&&(ht.type===vs?dt=n.DEPTH_COMPONENT32F:ht.type===xs&&(dt=n.DEPTH_COMPONENT24));let lt=gt(b);tt(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,dt,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,dt,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,dt,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let dt=gt(b);W&&tt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,n.DEPTH24_STENCIL8,b.width,b.height):tt(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let dt=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ht=0;ht<dt.length;ht++){let lt=dt[ht],Z=r.convert(lt.format,lt.colorSpace),ut=r.convert(lt.type),bt=v(lt.internalFormat,Z,ut,lt.colorSpace),Dt=gt(b);W&&tt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,bt,b.width,b.height):tt(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,bt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,bt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let dt=i.get(b.depthTexture).__webglTexture,ht=gt(b);if(b.depthTexture.format===Ks)tt(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(b.depthTexture.format===kr)tt(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Nt(A){let b=i.get(A),W=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Zt(b.__webglFramebuffer,A)}else if(W){b.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[dt]),b.__webglDepthbuffer[dt]=n.createRenderbuffer(),kt(b.__webglDepthbuffer[dt],A,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),kt(b.__webglDepthbuffer,A,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(A,b,W){let dt=i.get(A);b!==void 0&&wt(dt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Nt(A)}function D(A){let b=A.texture,W=i.get(A),dt=i.get(b);A.addEventListener("dispose",U),A.isWebGLMultipleRenderTargets!==!0&&(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=b.version,o.memory.textures++);let ht=A.isWebGLCubeRenderTarget===!0,lt=A.isWebGLMultipleRenderTargets===!0,Z=p(A)||a;if(ht){W.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(a&&b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[ut]=[];for(let bt=0;bt<b.mipmaps.length;bt++)W.__webglFramebuffer[ut][bt]=n.createFramebuffer()}else W.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)W.__webglFramebuffer[ut]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(lt)if(s.drawBuffers){let ut=A.texture;for(let bt=0,Dt=ut.length;bt<Dt;bt++){let Ot=i.get(ut[bt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&tt(A)===!1){let ut=lt?b:[b];W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let bt=0;bt<ut.length;bt++){let Dt=ut[bt];W.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[bt]);let Ot=r.convert(Dt.format,Dt.colorSpace),ct=r.convert(Dt.type),re=v(Dt.internalFormat,Ot,ct,Dt.colorSpace,A.isXRRenderTarget===!0),Yt=gt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,re,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,W.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),J(n.TEXTURE_CUBE_MAP,b,Z);for(let ut=0;ut<6;ut++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)wt(W.__webglFramebuffer[ut][bt],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,bt);else wt(W.__webglFramebuffer[ut],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);x(b,Z)&&y(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){let ut=A.texture;for(let bt=0,Dt=ut.length;bt<Dt;bt++){let Ot=ut[bt],ct=i.get(Ot);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),J(n.TEXTURE_2D,Ot,Z),wt(W.__webglFramebuffer,A,Ot,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,0),x(Ot,Z)&&y(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?ut=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ut,dt.__webglTexture),J(ut,b,Z),a&&b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)wt(W.__webglFramebuffer[bt],A,b,n.COLOR_ATTACHMENT0,ut,bt);else wt(W.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ut,0);x(b,Z)&&y(ut),e.unbindTexture()}A.depthBuffer&&Nt(A)}function _t(A){let b=p(A)||a,W=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let dt=0,ht=W.length;dt<ht;dt++){let lt=W[dt];if(x(lt,b)){let Z=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ut=i.get(lt).__webglTexture;e.bindTexture(Z,ut),y(Z),e.unbindTexture()}}}function nt(A){if(a&&A.samples>0&&tt(A)===!1){let b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],W=A.width,dt=A.height,ht=n.COLOR_BUFFER_BIT,lt=[],Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(A),bt=A.isWebGLMultipleRenderTargets===!0;if(bt)for(let Dt=0;Dt<b.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Dt=0;Dt<b.length;Dt++){lt.push(n.COLOR_ATTACHMENT0+Dt),A.depthBuffer&&lt.push(Z);let Ot=ut.__ignoreDepthValues!==void 0?ut.__ignoreDepthValues:!1;if(Ot===!1&&(A.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),bt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[Dt]),Ot===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Z]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Z])),bt){let ct=i.get(b[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,W,dt,0,0,W,dt,ht,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Dt=0;Dt<b.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[Dt]);let Ot=i.get(b[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}}function gt(A){return Math.min(s.maxSamples,A.samples)}function tt(A){let b=i.get(A);return a&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ut(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Rt(A,b){let W=A.colorSpace,dt=A.format,ht=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Dl||W!==$i&&W!==Ei&&(Fe.getTransfer(W)===qe?a===!1?t.has("EXT_sRGB")===!0&&dt===Li?(A.format=Dl,A.minFilter=vi,A.generateMipmaps=!1):b=Ga.sRGBToLinear(b):(dt!==Li||ht!==Ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}this.allocateTextureUnit=L,this.resetTextureUnits=$,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Xt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=tt}function k_(n,t,e){let i=e.isWebGL2;function s(r,o=Ei){let a,c=Fe.getTransfer(o);if(r===Ss)return n.UNSIGNED_BYTE;if(r===od)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ad)return n.UNSIGNED_SHORT_5_5_5_1;if(r===M0)return n.BYTE;if(r===b0)return n.SHORT;if(r===xh)return n.UNSIGNED_SHORT;if(r===rd)return n.INT;if(r===xs)return n.UNSIGNED_INT;if(r===vs)return n.FLOAT;if(r===So)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===S0)return n.ALPHA;if(r===Li)return n.RGBA;if(r===T0)return n.LUMINANCE;if(r===w0)return n.LUMINANCE_ALPHA;if(r===Ks)return n.DEPTH_COMPONENT;if(r===kr)return n.DEPTH_STENCIL;if(r===Dl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===R0)return n.RED;if(r===cd)return n.RED_INTEGER;if(r===A0)return n.RG;if(r===ld)return n.RG_INTEGER;if(r===hd)return n.RGBA_INTEGER;if(r===qc||r===Yc||r===Zc||r===Jc)if(c===qe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===qc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Yc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Jc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===qc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Yc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Jc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bf||r===Sf||r===Tf||r===wf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===bf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Tf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Rf||r===Af)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Rf)return c===qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Af)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Cf||r===Pf||r===Lf||r===If||r===Uf||r===Df||r===Nf||r===Hf||r===Of||r===Ff||r===zf||r===Bf||r===Gf||r===kf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Cf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Lf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===If)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Df)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Nf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Of)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ff)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kf)return c===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$c||r===Vf||r===Wf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===$c)return c===qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===C0||r===Xf||r===qf||r===Yf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===$c)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Xf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===qf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$s?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Zl=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},k=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},V_={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new k,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new k,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new k,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new k;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Jl=class extends Rs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,_=e.getContextAttributes(),p=null,m=null,x=[],y=[],v=new pt,C=null,w=new ni;w.layers.enable(1),w.viewport=new Cn;let P=new ni;P.layers.enable(2),P.viewport=new Cn;let U=[w,P],M=new Zl;M.layers.enable(1),M.layers.enable(2);let T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let rt=x[J];return rt===void 0&&(rt=new vo,x[J]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(J){let rt=x[J];return rt===void 0&&(rt=new vo,x[J]=rt),rt.getGripSpace()},this.getHand=function(J){let rt=x[J];return rt===void 0&&(rt=new vo,x[J]=rt),rt.getHandSpace()};function Y(J){let rt=y.indexOf(J.inputSource);if(rt===-1)return;let Et=x[rt];Et!==void 0&&(Et.update(J.inputSource,J.frame,l||o),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",L);for(let J=0;J<x.length;J++){let rt=y[J];rt!==null&&(y[J]=null,x[J].disconnect(rt))}T=null,O=null,t.setRenderTarget(p),f=null,u=null,d=null,s=null,m=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",$),s.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let rt={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Ki(f.framebufferWidth,f.framebufferHeight,{format:Li,type:Ss,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let rt=null,Et=null,Pt=null;_.depth&&(Pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?kr:Ks,Et=_.stencil?$s:xs);let wt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),m=new Ki(u.textureWidth,u.textureHeight,{format:Li,type:Ss,depthTexture:new $a(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let kt=t.properties.get(m);kt.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(J){for(let rt=0;rt<J.removed.length;rt++){let Et=J.removed[rt],Pt=y.indexOf(Et);Pt>=0&&(y[Pt]=null,x[Pt].disconnect(Et))}for(let rt=0;rt<J.added.length;rt++){let Et=J.added[rt],Pt=y.indexOf(Et);if(Pt===-1){for(let kt=0;kt<x.length;kt++)if(kt>=y.length){y.push(Et),Pt=kt;break}else if(y[kt]===null){y[kt]=Et,Pt=kt;break}if(Pt===-1)break}let wt=x[Pt];wt&&wt.connect(Et)}}let F=new S,X=new S;function V(J,rt,Et){F.setFromMatrixPosition(rt.matrixWorld),X.setFromMatrixPosition(Et.matrixWorld);let Pt=F.distanceTo(X),wt=rt.projectionMatrix.elements,kt=Et.projectionMatrix.elements,Zt=wt[14]/(wt[10]-1),Nt=wt[14]/(wt[10]+1),Xt=(wt[9]+1)/wt[5],D=(wt[9]-1)/wt[5],_t=(wt[8]-1)/wt[0],nt=(kt[8]+1)/kt[0],gt=Zt*_t,tt=Zt*nt,Ut=Pt/(-_t+nt),Rt=Ut*-_t;rt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Rt),J.translateZ(Ut),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let A=Zt+Ut,b=Nt+Ut,W=gt-Rt,dt=tt+(Pt-Rt),ht=Xt*Nt/b*A,lt=D*Nt/b*A;J.projectionMatrix.makePerspective(W,dt,ht,lt,A,b),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function Q(J,rt){rt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(rt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;M.near=P.near=w.near=J.near,M.far=P.far=w.far=J.far,(T!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,O=M.far);let rt=J.parent,Et=M.cameras;Q(M,rt);for(let Pt=0;Pt<Et.length;Pt++)Q(Et[Pt],rt);Et.length===2?V(M,w,P):M.projectionMatrix.copy(w.projectionMatrix),G(J,M,rt)};function G(J,rt,Et){Et===null?J.matrix.copy(rt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(rt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=To*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)};let q=null;function j(J,rt){if(h=rt.getViewerPose(l||o),g=rt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(m,f.framebuffer),t.setRenderTarget(m));let Pt=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,Pt=!0);for(let wt=0;wt<Et.length;wt++){let kt=Et[wt],Zt=null;if(f!==null)Zt=f.getViewport(kt);else{let Xt=d.getViewSubImage(u,kt);Zt=Xt.viewport,wt===0&&(t.setRenderTargetTextures(m,Xt.colorTexture,u.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(m))}let Nt=U[wt];Nt===void 0&&(Nt=new ni,Nt.layers.enable(wt),Nt.viewport=new Cn,U[wt]=Nt),Nt.matrix.fromArray(kt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(kt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),wt===0&&(M.matrix.copy(Nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Pt===!0&&M.cameras.push(Nt)}}for(let Et=0;Et<x.length;Et++){let Pt=y[Et],wt=x[Et];Pt!==null&&wt!==void 0&&wt.update(Pt,rt,l||o)}q&&q(J,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}let ft=new yd;ft.setAnimationLoop(j),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}};function W_(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,_d(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X_(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,y){let v=y.program;i.uniformBlockBinding(x,v)}function l(x,y){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",p));let C=y.program;i.updateUBOMapping(x,C);let w=t.render.frame;r[x.id]!==w&&(u(x),r[x.id]=w)}function h(x){let y=d();x.__bindingPointIndex=y;let v=n.createBuffer(),C=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let y=s[x.id],v=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,P=v.length;w<P;w++){let U=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,T=U.length;M<T;M++){let O=U[M];if(f(O,w,M,C)===!0){let Y=O.__offset,$=Array.isArray(O.value)?O.value:[O.value],L=0;for(let F=0;F<$.length;F++){let X=$[F],V=_(X);typeof X=="number"||typeof X=="boolean"?(O.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,Y+L,O.__data)):X.isMatrix3?(O.__data[0]=X.elements[0],O.__data[1]=X.elements[1],O.__data[2]=X.elements[2],O.__data[3]=0,O.__data[4]=X.elements[3],O.__data[5]=X.elements[4],O.__data[6]=X.elements[5],O.__data[7]=0,O.__data[8]=X.elements[6],O.__data[9]=X.elements[7],O.__data[10]=X.elements[8],O.__data[11]=0):(X.toArray(O.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,y,v,C){let w=x.value,P=y+"_"+v;if(C[P]===void 0)return typeof w=="number"||typeof w=="boolean"?C[P]=w:C[P]=w.clone(),!0;{let U=C[P];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return C[P]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function g(x){let y=x.uniforms,v=0,C=16;for(let P=0,U=y.length;P<U;P++){let M=Array.isArray(y[P])?y[P]:[y[P]];for(let T=0,O=M.length;T<O;T++){let Y=M[T],$=Array.isArray(Y.value)?Y.value:[Y.value];for(let L=0,F=$.length;L<F;L++){let X=$[L],V=_(X),Q=v%C;Q!==0&&C-Q<V.boundary&&(v+=C-Q),Y.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=v,v+=V.storage}}}let w=v%C;return w>0&&(v+=C-w),x.__size=v,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){let y=x.target;y.removeEventListener("dispose",p);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Co=class{constructor(t={}){let{canvas:e=tm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this._useLegacyLights=!1,this.toneMapping=bs,this.toneMappingExposure=1;let y=this,v=!1,C=0,w=0,P=null,U=-1,M=null,T=new Cn,O=new Cn,Y=null,$=new te(0),L=0,F=e.width,X=e.height,V=1,Q=null,G=null,q=new Cn(0,0,F,X),j=new Cn(0,0,F,X),ft=!1,J=new Ao,rt=!1,Et=!1,Pt=null,wt=new ze,kt=new pt,Zt=new S,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Xt(){return P===null?V:1}let D=i;function _t(E,R){for(let z=0;z<E.length;z++){let N=E[z],B=e.getContext(N,R);if(B!==null)return B}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),D===null){let R=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&R.shift(),D=_t(R,E),D===null)throw _t(R)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let nt,gt,tt,Ut,Rt,A,b,W,dt,ht,lt,Z,ut,bt,Dt,Ot,ct,re,Yt,qt,Vt,Ht,oe,xe;function Ge(){nt=new h2(D),gt=new s2(D,nt,t),nt.init(gt),Ht=new k_(D,nt,gt),tt=new B_(D,nt,gt),Ut=new d2(D),Rt=new A_,A=new G_(D,nt,tt,Rt,gt,Ht,Ut),b=new o2(y),W=new l2(y),dt=new Em(D,gt),oe=new n2(D,nt,dt,gt),ht=new f2(D,dt,Ut,oe),lt=new _2(D,ht,dt,Ut),Yt=new g2(D,gt,A),Ot=new r2(Rt),Z=new R_(y,b,W,nt,gt,oe,Ot),ut=new W_(y,Rt),bt=new P_,Dt=new H_(nt,gt),re=new e2(y,b,W,tt,lt,u,c),ct=new z_(y,lt,gt),xe=new X_(D,Ut,gt,tt),qt=new i2(D,nt,Ut,gt),Vt=new u2(D,nt,Ut,gt),Ut.programs=Z.programs,y.capabilities=gt,y.extensions=nt,y.properties=Rt,y.renderLists=bt,y.shadowMap=ct,y.state=tt,y.info=Ut}Ge();let ae=new Jl(y,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(F,X,!1))},this.getSize=function(E){return E.set(F,X)},this.setSize=function(E,R,z=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,X=R,e.width=Math.floor(E*V),e.height=Math.floor(R*V),z===!0&&(e.style.width=E+"px",e.style.height=R+"px"),this.setViewport(0,0,E,R)},this.getDrawingBufferSize=function(E){return E.set(F*V,X*V).floor()},this.setDrawingBufferSize=function(E,R,z){F=E,X=R,V=z,e.width=Math.floor(E*z),e.height=Math.floor(R*z),this.setViewport(0,0,E,R)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(q)},this.setViewport=function(E,R,z,N){E.isVector4?q.set(E.x,E.y,E.z,E.w):q.set(E,R,z,N),tt.viewport(T.copy(q).multiplyScalar(V).floor())},this.getScissor=function(E){return E.copy(j)},this.setScissor=function(E,R,z,N){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,R,z,N),tt.scissor(O.copy(j).multiplyScalar(V).floor())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){tt.setScissorTest(ft=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){G=E},this.getClearColor=function(E){return E.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(E=!0,R=!0,z=!0){let N=0;if(E){let B=!1;if(P!==null){let et=P.texture.format;B=et===hd||et===ld||et===cd}if(B){let et=P.texture.type,yt=et===Ss||et===xs||et===xh||et===$s||et===od||et===ad,vt=re.getClearColor(),Lt=re.getClearAlpha(),Wt=vt.r,$t=vt.g,Kt=vt.b;yt?(f[0]=Wt,f[1]=$t,f[2]=Kt,f[3]=Lt,D.clearBufferuiv(D.COLOR,0,f)):(g[0]=Wt,g[1]=$t,g[2]=Kt,g[3]=Lt,D.clearBufferiv(D.COLOR,0,g))}else N|=D.COLOR_BUFFER_BIT}R&&(N|=D.DEPTH_BUFFER_BIT),z&&(N|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),bt.dispose(),Dt.dispose(),Rt.dispose(),b.dispose(),W.dispose(),lt.dispose(),oe.dispose(),xe.dispose(),Z.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",wn),ae.removeEventListener("sessionend",Ie),Pt&&(Pt.dispose(),Pt=null),an.stop()};function Mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let E=Ut.autoReset,R=ct.enabled,z=ct.autoUpdate,N=ct.needsUpdate,B=ct.type;Ge(),Ut.autoReset=E,ct.enabled=R,ct.autoUpdate=z,ct.needsUpdate=N,ct.type=B}function Ct(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function St(E){let R=E.target;R.removeEventListener("dispose",St),Jt(R)}function Jt(E){jt(E),Rt.remove(E)}function jt(E){let R=Rt.get(E).programs;R!==void 0&&(R.forEach(function(z){Z.releaseProgram(z)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,R,z,N,B,et){R===null&&(R=Nt);let yt=B.isMesh&&B.matrixWorld.determinant()<0,vt=ot(E,R,z,N,B);tt.setMaterial(N,yt);let Lt=z.index,Wt=1;if(N.wireframe===!0){if(Lt=ht.getWireframeAttribute(z),Lt===void 0)return;Wt=2}let $t=z.drawRange,Kt=z.attributes.position,Ue=$t.start*Wt,Bn=($t.start+$t.count)*Wt;et!==null&&(Ue=Math.max(Ue,et.start*Wt),Bn=Math.min(Bn,(et.start+et.count)*Wt)),Lt!==null?(Ue=Math.max(Ue,0),Bn=Math.min(Bn,Lt.count)):Kt!=null&&(Ue=Math.max(Ue,0),Bn=Math.min(Bn,Kt.count));let Xe=Bn-Ue;if(Xe<0||Xe===1/0)return;oe.setup(B,N,vt,z,Lt);let qn,Ae=qt;if(Lt!==null&&(qn=dt.get(Lt),Ae=Vt,Ae.setIndex(qn)),B.isMesh)N.wireframe===!0?(tt.setLineWidth(N.wireframeLinewidth*Xt()),Ae.setMode(D.LINES)):Ae.setMode(D.TRIANGLES);else if(B.isLine){let ne=N.linewidth;ne===void 0&&(ne=1),tt.setLineWidth(ne*Xt()),B.isLineSegments?Ae.setMode(D.LINES):B.isLineLoop?Ae.setMode(D.LINE_LOOP):Ae.setMode(D.LINE_STRIP)}else B.isPoints?Ae.setMode(D.POINTS):B.isSprite&&Ae.setMode(D.TRIANGLES);if(B.isBatchedMesh)Ae.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)Ae.renderInstances(Ue,Xe,B.count);else if(z.isInstancedBufferGeometry){let ne=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,wi=Math.min(z.instanceCount,ne);Ae.renderInstances(Ue,Xe,wi)}else Ae.render(Ue,Xe)};function He(E,R,z){E.transparent===!0&&E.side===ve&&E.forceSinglePass===!1?(E.side=Jn,E.needsUpdate=!0,fr(E,R,z),E.side=ws,E.needsUpdate=!0,fr(E,R,z),E.side=ve):fr(E,R,z)}this.compile=function(E,R,z=null){z===null&&(z=E),p=Dt.get(z),p.init(),x.push(p),z.traverseVisible(function(B){B.isLight&&B.layers.test(R.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==z&&E.traverseVisible(function(B){B.isLight&&B.layers.test(R.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights(y._useLegacyLights);let N=new Set;return E.traverse(function(B){let et=B.material;if(et)if(Array.isArray(et))for(let yt=0;yt<et.length;yt++){let vt=et[yt];He(vt,z,B),N.add(vt)}else He(et,z,B),N.add(et)}),x.pop(),p=null,N},this.compileAsync=function(E,R,z=null){let N=this.compile(E,R,z);return new Promise(B=>{function et(){if(N.forEach(function(yt){Rt.get(yt).currentProgram.isReady()&&N.delete(yt)}),N.size===0){B(E);return}setTimeout(et,10)}nt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Le=null;function un(E){Le&&Le(E)}function wn(){an.stop()}function Ie(){an.start()}let an=new yd;an.setAnimationLoop(un),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(E){Le=E,ae.setAnimationLoop(E),E===null?an.stop():an.start()},ae.addEventListener("sessionstart",wn),ae.addEventListener("sessionend",Ie),this.render=function(E,R){if(R!==void 0&&R.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(R),R=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,R,P),p=Dt.get(E,x.length),p.init(),x.push(p),wt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),J.setFromProjectionMatrix(wt),Et=this.localClippingEnabled,rt=Ot.init(this.clippingPlanes,Et),_=bt.get(E,m.length),_.init(),m.push(_),Xn(E,R,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(Q,G),this.info.render.frame++,rt===!0&&Ot.beginShadows();let z=p.state.shadowsArray;if(ct.render(z,E,R),rt===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(_,E),p.setupLights(y._useLegacyLights),R.isArrayCamera){let N=R.cameras;for(let B=0,et=N.length;B<et;B++){let yt=N[B];us(_,E,yt,yt.viewport)}}else us(_,E,R);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,R),oe.resetDefaultState(),U=-1,M=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Xn(E,R,z,N){if(E.visible===!1)return;if(E.layers.test(R.layers)){if(E.isGroup)z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(R);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){N&&Zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let yt=lt.update(E),vt=E.material;vt.visible&&_.push(E,yt,vt,z,Zt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let yt=lt.update(E),vt=E.material;if(N&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Zt.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Zt.copy(yt.boundingSphere.center)),Zt.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(vt)){let Lt=yt.groups;for(let Wt=0,$t=Lt.length;Wt<$t;Wt++){let Kt=Lt[Wt],Ue=vt[Kt.materialIndex];Ue&&Ue.visible&&_.push(E,yt,Ue,z,Zt.z,Kt)}}else vt.visible&&_.push(E,yt,vt,z,Zt.z,null)}}let et=E.children;for(let yt=0,vt=et.length;yt<vt;yt++)Xn(et[yt],R,z,N)}function us(E,R,z,N){let B=E.opaque,et=E.transmissive,yt=E.transparent;p.setupLightsView(z),rt===!0&&Ot.setGlobalState(y.clippingPlanes,z),et.length>0&&pf(B,et,R,z),N&&tt.viewport(T.copy(N)),B.length>0&&Bs(B,R,z),et.length>0&&Bs(et,R,z),yt.length>0&&Bs(yt,R,z),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function pf(E,R,z,N){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;let et=gt.isWebGL2;Pt===null&&(Pt=new Ki(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")?So:Ss,minFilter:bo,samples:et?4:0})),y.getDrawingBufferSize(kt),et?Pt.setSize(kt.x,kt.y):Pt.setSize(Ba(kt.x),Ba(kt.y));let yt=y.getRenderTarget();y.setRenderTarget(Pt),y.getClearColor($),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let vt=y.toneMapping;y.toneMapping=bs,Bs(E,z,N),A.updateMultisampleRenderTarget(Pt),A.updateRenderTargetMipmap(Pt);let Lt=!1;for(let Wt=0,$t=R.length;Wt<$t;Wt++){let Kt=R[Wt],Ue=Kt.object,Bn=Kt.geometry,Xe=Kt.material,qn=Kt.group;if(Xe.side===ve&&Ue.layers.test(N.layers)){let Ae=Xe.side;Xe.side=Jn,Xe.needsUpdate=!0,hr(Ue,z,N,Bn,Xe,qn),Xe.side=Ae,Xe.needsUpdate=!0,Lt=!0}}Lt===!0&&(A.updateMultisampleRenderTarget(Pt),A.updateRenderTargetMipmap(Pt)),y.setRenderTarget(yt),y.setClearColor($,L),y.toneMapping=vt}function Bs(E,R,z){let N=R.isScene===!0?R.overrideMaterial:null;for(let B=0,et=E.length;B<et;B++){let yt=E[B],vt=yt.object,Lt=yt.geometry,Wt=N===null?yt.material:N,$t=yt.group;vt.layers.test(z.layers)&&hr(vt,R,z,Lt,Wt,$t)}}function hr(E,R,z,N,B,et){E.onBeforeRender(y,R,z,N,B,et),E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,R,z,N,E,et),B.transparent===!0&&B.side===ve&&B.forceSinglePass===!1?(B.side=Jn,B.needsUpdate=!0,y.renderBufferDirect(z,R,N,B,E,et),B.side=ws,B.needsUpdate=!0,y.renderBufferDirect(z,R,N,B,E,et),B.side=ve):y.renderBufferDirect(z,R,N,B,E,et),E.onAfterRender(y,R,z,N,B,et)}function fr(E,R,z){R.isScene!==!0&&(R=Nt);let N=Rt.get(E),B=p.state.lights,et=p.state.shadowsArray,yt=B.state.version,vt=Z.getParameters(E,B.state,et,R,z),Lt=Z.getProgramCacheKey(vt),Wt=N.programs;N.environment=E.isMeshStandardMaterial?R.environment:null,N.fog=R.fog,N.envMap=(E.isMeshStandardMaterial?W:b).get(E.envMap||N.environment),Wt===void 0&&(E.addEventListener("dispose",St),Wt=new Map,N.programs=Wt);let $t=Wt.get(Lt);if($t!==void 0){if(N.currentProgram===$t&&N.lightsStateVersion===yt)return I(E,vt),$t}else vt.uniforms=Z.getUniforms(E),E.onBuild(z,vt,y),E.onBeforeCompile(vt,y),$t=Z.acquireProgram(vt,Lt),Wt.set(Lt,$t),N.uniforms=vt.uniforms;let Kt=N.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Kt.clippingPlanes=Ot.uniform),I(E,vt),N.needsLights=it(E),N.lightsStateVersion=yt,N.needsLights&&(Kt.ambientLightColor.value=B.state.ambient,Kt.lightProbe.value=B.state.probe,Kt.directionalLights.value=B.state.directional,Kt.directionalLightShadows.value=B.state.directionalShadow,Kt.spotLights.value=B.state.spot,Kt.spotLightShadows.value=B.state.spotShadow,Kt.rectAreaLights.value=B.state.rectArea,Kt.ltc_1.value=B.state.rectAreaLTC1,Kt.ltc_2.value=B.state.rectAreaLTC2,Kt.pointLights.value=B.state.point,Kt.pointLightShadows.value=B.state.pointShadow,Kt.hemisphereLights.value=B.state.hemi,Kt.directionalShadowMap.value=B.state.directionalShadowMap,Kt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Kt.spotShadowMap.value=B.state.spotShadowMap,Kt.spotLightMatrix.value=B.state.spotLightMatrix,Kt.spotLightMap.value=B.state.spotLightMap,Kt.pointShadowMap.value=B.state.pointShadowMap,Kt.pointShadowMatrix.value=B.state.pointShadowMatrix),N.currentProgram=$t,N.uniformsList=null,$t}function $o(E){if(E.uniformsList===null){let R=E.currentProgram.getUniforms();E.uniformsList=zr.seqWithValue(R.seq,E.uniforms)}return E.uniformsList}function I(E,R){let z=Rt.get(E);z.outputColorSpace=R.outputColorSpace,z.batching=R.batching,z.instancing=R.instancing,z.instancingColor=R.instancingColor,z.skinning=R.skinning,z.morphTargets=R.morphTargets,z.morphNormals=R.morphNormals,z.morphColors=R.morphColors,z.morphTargetsCount=R.morphTargetsCount,z.numClippingPlanes=R.numClippingPlanes,z.numIntersection=R.numClipIntersection,z.vertexAlphas=R.vertexAlphas,z.vertexTangents=R.vertexTangents,z.toneMapping=R.toneMapping}function ot(E,R,z,N,B){R.isScene!==!0&&(R=Nt),A.resetTextureUnits();let et=R.fog,yt=N.isMeshStandardMaterial?R.environment:null,vt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$i,Lt=(N.isMeshStandardMaterial?W:b).get(N.envMap||yt),Wt=N.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,$t=!!z.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Kt=!!z.morphAttributes.position,Ue=!!z.morphAttributes.normal,Bn=!!z.morphAttributes.color,Xe=bs;N.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Xe=y.toneMapping);let qn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ae=qn!==void 0?qn.length:0,ne=Rt.get(N),wi=p.state.lights;if(rt===!0&&(Et===!0||E!==M)){let vn=E===M&&N.id===U;Ot.setState(N,E,vn)}let Se=!1;N.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==wi.state.version||ne.outputColorSpace!==vt||B.isBatchedMesh&&ne.batching===!1||!B.isBatchedMesh&&ne.batching===!0||B.isInstancedMesh&&ne.instancing===!1||!B.isInstancedMesh&&ne.instancing===!0||B.isSkinnedMesh&&ne.skinning===!1||!B.isSkinnedMesh&&ne.skinning===!0||B.isInstancedMesh&&ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ne.instancingColor===!1&&B.instanceColor!==null||ne.envMap!==Lt||N.fog===!0&&ne.fog!==et||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Ot.numPlanes||ne.numIntersection!==Ot.numIntersection)||ne.vertexAlphas!==Wt||ne.vertexTangents!==$t||ne.morphTargets!==Kt||ne.morphNormals!==Ue||ne.morphColors!==Bn||ne.toneMapping!==Xe||gt.isWebGL2===!0&&ne.morphTargetsCount!==Ae)&&(Se=!0):(Se=!0,ne.__version=N.version);let si=ne.currentProgram;Se===!0&&(si=fr(N,R,B));let ds=!1,yi=!1,Gs=!1,xn=si.getUniforms(),fi=ne.uniforms;if(tt.useProgram(si.program)&&(ds=!0,yi=!0,Gs=!0),N.id!==U&&(U=N.id,yi=!0),ds||M!==E){xn.setValue(D,"projectionMatrix",E.projectionMatrix),xn.setValue(D,"viewMatrix",E.matrixWorldInverse);let vn=xn.map.cameraPosition;vn!==void 0&&vn.setValue(D,Zt.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&xn.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&xn.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,yi=!0,Gs=!0)}if(B.isSkinnedMesh){xn.setOptional(D,B,"bindMatrix"),xn.setOptional(D,B,"bindMatrixInverse");let vn=B.skeleton;vn&&(gt.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),xn.setValue(D,"boneTexture",vn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(xn.setOptional(D,B,"batchingTexture"),xn.setValue(D,"batchingTexture",B._matricesTexture,A));let ks=z.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0&&gt.isWebGL2===!0)&&Yt.update(B,z,si),(yi||ne.receiveShadow!==B.receiveShadow)&&(ne.receiveShadow=B.receiveShadow,xn.setValue(D,"receiveShadow",B.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(fi.envMap.value=Lt,fi.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),yi&&(xn.setValue(D,"toneMappingExposure",y.toneMappingExposure),ne.needsLights&&st(fi,Gs),et&&N.fog===!0&&ut.refreshFogUniforms(fi,et),ut.refreshMaterialUniforms(fi,N,V,X,Pt),zr.upload(D,$o(ne),fi,A)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(zr.upload(D,$o(ne),fi,A),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&xn.setValue(D,"center",B.center),xn.setValue(D,"modelViewMatrix",B.modelViewMatrix),xn.setValue(D,"normalMatrix",B.normalMatrix),xn.setValue(D,"modelMatrix",B.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){let vn=N.uniformsGroups;for(let Wc=0,Gp=vn.length;Wc<Gp;Wc++)if(gt.isWebGL2){let mf=vn[Wc];xe.update(mf,si),xe.bind(mf,si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return si}function st(E,R){E.ambientLightColor.needsUpdate=R,E.lightProbe.needsUpdate=R,E.directionalLights.needsUpdate=R,E.directionalLightShadows.needsUpdate=R,E.pointLights.needsUpdate=R,E.pointLightShadows.needsUpdate=R,E.spotLights.needsUpdate=R,E.spotLightShadows.needsUpdate=R,E.rectAreaLights.needsUpdate=R,E.hemisphereLights.needsUpdate=R}function it(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,R,z){Rt.get(E.texture).__webglTexture=R,Rt.get(E.depthTexture).__webglTexture=z;let N=Rt.get(E);N.__hasExternalTextures=!0,N.__hasExternalTextures&&(N.__autoAllocateDepthBuffer=z===void 0,N.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,R){let z=Rt.get(E);z.__webglFramebuffer=R,z.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(E,R=0,z=0){P=E,C=R,w=z;let N=!0,B=null,et=!1,yt=!1;if(E){let Lt=Rt.get(E);Lt.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(D.FRAMEBUFFER,null),N=!1):Lt.__webglFramebuffer===void 0?A.setupRenderTarget(E):Lt.__hasExternalTextures&&A.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);let Wt=E.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);let $t=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[R])?B=$t[R][z]:B=$t[R],et=!0):gt.isWebGL2&&E.samples>0&&A.useMultisampledRTT(E)===!1?B=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?B=$t[z]:B=$t,T.copy(E.viewport),O.copy(E.scissor),Y=E.scissorTest}else T.copy(q).multiplyScalar(V).floor(),O.copy(j).multiplyScalar(V).floor(),Y=ft;if(tt.bindFramebuffer(D.FRAMEBUFFER,B)&&gt.drawBuffers&&N&&tt.drawBuffers(E,B),tt.viewport(T),tt.scissor(O),tt.setScissorTest(Y),et){let Lt=Rt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+R,Lt.__webglTexture,z)}else if(yt){let Lt=Rt.get(E.texture),Wt=R||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,z||0,Wt)}U=-1},this.readRenderTargetPixels=function(E,R,z,N,B,et,yt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(vt=vt[yt]),vt){tt.bindFramebuffer(D.FRAMEBUFFER,vt);try{let Lt=E.texture,Wt=Lt.format,$t=Lt.type;if(Wt!==Li&&Ht.convert(Wt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Kt=$t===So&&(nt.has("EXT_color_buffer_half_float")||gt.isWebGL2&&nt.has("EXT_color_buffer_float"));if($t!==Ss&&Ht.convert($t)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!($t===vs&&(gt.isWebGL2||nt.has("OES_texture_float")||nt.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=E.width-N&&z>=0&&z<=E.height-B&&D.readPixels(R,z,N,B,Ht.convert(Wt),Ht.convert($t),et)}finally{let Lt=P!==null?Rt.get(P).__webglFramebuffer:null;tt.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.copyFramebufferToTexture=function(E,R,z=0){let N=Math.pow(2,-z),B=Math.floor(R.image.width*N),et=Math.floor(R.image.height*N);A.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,E.x,E.y,B,et),tt.unbindTexture()},this.copyTextureToTexture=function(E,R,z,N=0){let B=R.image.width,et=R.image.height,yt=Ht.convert(z.format),vt=Ht.convert(z.type);A.setTexture2D(z,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment),R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,E.x,E.y,B,et,yt,vt,R.image.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,E.x,E.y,R.mipmaps[0].width,R.mipmaps[0].height,yt,R.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,N,E.x,E.y,yt,vt,R.image),N===0&&z.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(E,R,z,N,B=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let et=E.max.x-E.min.x+1,yt=E.max.y-E.min.y+1,vt=E.max.z-E.min.z+1,Lt=Ht.convert(N.format),Wt=Ht.convert(N.type),$t;if(N.isData3DTexture)A.setTexture3D(N,0),$t=D.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)A.setTexture2DArray(N,0),$t=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Kt=D.getParameter(D.UNPACK_ROW_LENGTH),Ue=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Bn=D.getParameter(D.UNPACK_SKIP_PIXELS),Xe=D.getParameter(D.UNPACK_SKIP_ROWS),qn=D.getParameter(D.UNPACK_SKIP_IMAGES),Ae=z.isCompressedTexture?z.mipmaps[B]:z.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Ae.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ae.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,E.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,E.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,E.min.z),z.isDataTexture||z.isData3DTexture?D.texSubImage3D($t,B,R.x,R.y,R.z,et,yt,vt,Lt,Wt,Ae.data):z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D($t,B,R.x,R.y,R.z,et,yt,vt,Lt,Ae.data)):D.texSubImage3D($t,B,R.x,R.y,R.z,et,yt,vt,Lt,Wt,Ae),D.pixelStorei(D.UNPACK_ROW_LENGTH,Kt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ue),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Bn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qn),B===0&&N.generateMipmaps&&D.generateMipmap($t),tt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),tt.unbindTexture()},this.resetState=function(){C=0,w=0,P=null,tt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Eh?"display-p3":"srgb",e.unpackColorSpace=Fe.workingColorSpace===gc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ke?Qs:ud}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Qs?ke:$i}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},$l=class extends Co{};$l.prototype.isWebGL1Renderer=!0;var Ka=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Kl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jn=new S,Qa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)jn.fromBufferAttribute(this,e),jn.applyMatrix4(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)jn.fromBufferAttribute(this,e),jn.applyNormalMatrix(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)jn.fromBufferAttribute(this,e),jn.transformDirection(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Oi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},js=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar,uo=new S,Cr=new S,Pr=new S,Lr=new pt,po=new pt,Sd=new ze,xa=new S,mo=new S,va=new S,Ou=new pt,vl=new pt,Fu=new pt,Xr=class extends pn{constructor(t=new js){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Kl(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Qa(i,3,0,!1)),Ar.setAttribute("uv",new Qa(i,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),Sd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ea(xa.set(-.5,-.5,0),Pr,o,Cr,s,r),Ea(mo.set(.5,-.5,0),Pr,o,Cr,s,r),Ea(va.set(.5,.5,0),Pr,o,Cr,s,r),Ou.set(0,0),vl.set(1,0),Fu.set(1,1);let a=t.ray.intersectTriangle(xa,mo,va,!1,uo);if(a===null&&(Ea(mo.set(-.5,.5,0),Pr,o,Cr,s,r),vl.set(0,1),a=t.ray.intersectTriangle(xa,va,mo,!1,uo),a===null))return;let c=t.ray.origin.distanceTo(uo);c<t.near||c>t.far||e.push({distance:c,point:uo.clone(),uv:Es.getInterpolation(uo,xa,mo,va,Ou,vl,Fu,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ea(n,t,e,i,s,r){Lr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(po.x=r*Lr.x-s*Lr.y,po.y=s*Lr.x+r*Lr.y):po.copy(Lr),n.copy(t),n.x+=po.x,n.y+=po.y,n.applyMatrix4(Sd)}var ja=class extends Pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new ze,zu=new ze,Ma=[],Bu=new Mi,q_=new ze,go=new At,_o=new Qi,Po=class extends At{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ja(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ir),Bu.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ir),_o.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),t.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),zu.multiplyMatrices(i,Ir),go.matrixWorld=zu,go.raycast(t,Ma);for(let o=0,a=Ma.length;o<a;o++){let c=Ma[o];c.instanceId=r,c.object=this,e.push(c)}Ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ja(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ln=class extends Ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gu=new S,ku=new S,Vu=new ze,El=new Vr,ba=new Qi,oi=class extends pn{constructor(t=new le,e=new Ln){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Gu.fromBufferAttribute(e,s-1),ku.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Gu.distanceTo(ku);t.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Vu.copy(s).invert(),El.copy(t.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new S,h=new S,d=new S,u=new S,f=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let y=m,v=x-1;y<v;y+=f){let C=g.getX(y),w=g.getX(y+1);if(l.fromBufferAttribute(p,C),h.fromBufferAttribute(p,w),El.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let U=t.ray.origin.distanceTo(u);U<t.near||U>t.far||e.push({distance:U,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let y=m,v=x-1;y<v;y+=f){if(l.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),El.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let w=t.ray.origin.distanceTo(u);w<t.near||w>t.far||e.push({distance:w,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Wu=new S,Xu=new S,ts=class extends oi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Wu.fromBufferAttribute(e,s),Xu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wu.distanceTo(Xu);t.setAttribute("lineDistance",new Qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Lo=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qu=new ze,Ql=new Vr,Sa=new Qi,Ta=new S,tc=class extends pn{constructor(t=new le,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;qu.copy(s).invert(),Ql.copy(t.ray).applyMatrix4(qu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,_=f;g<_;g++){let p=l.getX(g);Ta.fromBufferAttribute(d,p),Yu(Ta,p,c,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)Ta.fromBufferAttribute(d,g),Yu(Ta,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yu(n,t,e,i,s,r,o){let a=Ql.distanceSqToPoint(n);if(a<e){let c=new S;Ql.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var zi=class extends pi{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new pt:new S);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new S,s=[],r=[],o=[],a=new S,c=new ze;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new S)}r[0]=new S,o[0]=new S;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(An(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(An(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Io=class extends bi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new pt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jl=class extends Io{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var wa=new S,Ml=new Sh,bl=new Sh,Sl=new Sh,bn=class extends bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new S){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(wa.subVectors(s[0],s[1]).add(s[0]),l=wa);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ml.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,p),bl.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,p),Sl.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),bl.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Sl.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Ml.calc(c),bl.calc(c),Sl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new S().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Y_(n,t){let e=1-n;return e*e*t}function Z_(n,t){return 2*(1-n)*n*t}function J_(n,t){return n*n*t}function Eo(n,t,e,i){return Y_(n,t)+Z_(n,e)+J_(n,i)}function $_(n,t){let e=1-n;return e*e*e*t}function K_(n,t){let e=1-n;return 3*e*e*n*t}function Q_(n,t){return 3*(1-n)*n*n*t}function j_(n,t){return n*n*n*t}function Mo(n,t,e,i,s){return $_(n,t)+K_(n,e)+Q_(n,i)+j_(n,s)}var ec=class extends bi{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},th=class extends bi{constructor(t=new S,e=new S,i=new S,s=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new S){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y),Mo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nc=class extends bi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eh=class extends bi{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends bi{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends bi{constructor(t=new S,e=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new S){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y),Eo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Zu(a,c.x,l.x,h.x,d.x),Zu(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:bn,CubicBezierCurve:ec,CubicBezierCurve3:th,EllipseCurve:Io,LineCurve:nc,LineCurve3:eh,QuadraticBezierCurve:ic,QuadraticBezierCurve3:sc,SplineCurve:rc}),nh=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new oc[s.type]().fromJSON(s))}return this}},Uo=class extends nh{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new nc(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ic(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ec(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new rc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Io(t,e,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tr=class n extends le{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=An(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new S,u=new pt,f=new S,g=new S,_=new S,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){let y=i+x*h*s,v=Math.sin(y),C=Math.cos(y);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*v,d.y=t[w].y,d.z=t[w].x*C,o.push(d.x,d.y,d.z),u.x=x/e,u.y=w/(t.length-1),a.push(u.x,u.y);let P=c[3*w+0]*v,U=c[3*w+1],M=c[3*w+0]*C;l.push(P,U,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let v=y+x*t.length,C=v,w=v+t.length,P=v+t.length+1,U=v+1;r.push(C,w,U),r.push(P,U,w)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ai=class n extends tr{constructor(t=1,e=1,i=4,s=8){let r=new Uo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},es=class n extends le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new S,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bt=class n extends le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=i/2,m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function x(){let v=new S,C=new S,w=0,P=(e-t)/i;for(let U=0;U<=r;U++){let M=[],T=U/r,O=T*(e-t)+t;for(let Y=0;Y<=s;Y++){let $=Y/s,L=$*c+a,F=Math.sin(L),X=Math.cos(L);C.x=O*F,C.y=-T*i+p,C.z=O*X,d.push(C.x,C.y,C.z),v.set(F,P,X).normalize(),u.push(v.x,v.y,v.z),f.push($,1-T),M.push(g++)}_.push(M)}for(let U=0;U<s;U++)for(let M=0;M<r;M++){let T=_[M][U],O=_[M+1][U],Y=_[M+1][U+1],$=_[M][U+1];h.push(T,O,$),h.push(O,Y,$),w+=6}l.addGroup(m,w,0),m+=w}function y(v){let C=g,w=new pt,P=new S,U=0,M=v===!0?t:e,T=v===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,p*T,0),u.push(0,T,0),f.push(.5,.5),g++;let O=g;for(let Y=0;Y<=s;Y++){let L=Y/s*c+a,F=Math.cos(L),X=Math.sin(L);P.x=M*X,P.y=p*T,P.z=M*F,d.push(P.x,P.y,P.z),u.push(0,T,0),w.x=F*.5+.5,w.y=X*.5*T+.5,f.push(w.x,w.y),g++}for(let Y=0;Y<s;Y++){let $=C+Y,L=O+Y;v===!0?h.push(L,L+1,$):h.push(L+1,L,$),U+=3}l.addGroup(m,U,v===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},De=class n extends Bt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ac=class n extends le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new S,v=new S,C=new S;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],v),f(e[w+2],C),c(y,v,C,x)}function c(x,y,v,C){let w=C+1,P=[];for(let U=0;U<=w;U++){P[U]=[];let M=x.clone().lerp(v,U/w),T=y.clone().lerp(v,U/w),O=w-U;for(let Y=0;Y<=O;Y++)Y===0&&U===w?P[U][Y]=M:P[U][Y]=M.clone().lerp(T,Y/O)}for(let U=0;U<w;U++)for(let M=0;M<2*(w-U)-1;M++){let T=Math.floor(M/2);M%2===0?(u(P[U][T+1]),u(P[U+1][T]),u(P[U][T])):(u(P[U][T+1]),u(P[U+1][T+1]),u(P[U+1][T]))}}function l(x){let y=new S;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let x=new S;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=p(x)/2/Math.PI+.5,C=m(x)/Math.PI+.5;o.push(v,1-C)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let y=o[x+0],v=o[x+2],C=o[x+4],w=Math.max(y,v,C),P=Math.min(y,v,C);w>.9&&P<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){let v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let x=new S,y=new S,v=new S,C=new S,w=new pt,P=new pt,U=new pt;for(let M=0,T=0;M<r.length;M+=9,T+=6){x.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),w.set(o[T+0],o[T+1]),P.set(o[T+2],o[T+3]),U.set(o[T+4],o[T+5]),C.copy(x).add(y).add(v).divideScalar(3);let O=p(C);_(w,T+0,x,O),_(P,T+2,y,O),_(U,T+4,v,O)}}function _(x,y,v,C){C<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=C/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},cc=class n extends ac{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ra=new S,Aa=new S,Tl=new S,Ca=new Es,qr=class extends le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Or*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:p,c:m}=Ca;if(_.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Ca.getNormal(Tl),d[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){let y=(x+1)%3,v=d[x],C=d[y],w=Ca[h[x]],P=Ca[h[y]],U=`${v}_${C}`,M=`${C}_${v}`;M in u&&u[M]?(Tl.dot(u[M].normal)<=r&&(f.push(w.x,w.y,w.z),f.push(P.x,P.y,P.z)),u[M]=null):U in u||(u[U]={index0:l[x],index1:l[y],normal:Tl.clone()})}}for(let g in u)if(u[g]){let{index0:_,index1:p}=u[g];Ra.fromBufferAttribute(a,_),Aa.fromBufferAttribute(a,p),f.push(Ra.x,Ra.y,Ra.z),f.push(Aa.x,Aa.y,Aa.z)}this.setAttribute("position",new Qt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ce=class extends Uo{constructor(t){super(t),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Uo().fromJSON(s))}return this}},ty={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Td(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,u,f;if(i&&(r=ry(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)d=n[g],u=n[g+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Do(r,o,e,a,c,f,0),o}};function Td(n,t,e,i,s){let r,o;if(s===gy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Ju(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Ju(r,n[r],n[r+1],o);return o&&yc(o,o.next)&&(Ho(o),o=o.next),o}function er(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(yc(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Do(n,t,e,i,s,r,o){if(!n)return;!o&&r&&hy(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ny(n,i,s,r):ey(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Ho(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=iy(er(n),t,e),Do(n,t,e,i,s,r,2)):o===2&&sy(n,t,e,i,s,r):Do(er(n),t,e,i,s,r,1);break}}}function ey(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Nr(s,a,r,c,o,l,g.x,g.y)&&Qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ny(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,_=a>c?a>l?a:l:c>l?c:l,p=h>d?h>u?h:u:d>u?d:u,m=ih(f,g,t,e,i),x=ih(_,p,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Nr(a,h,c,d,l,u,y.x,y.y)&&Qe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Nr(a,h,c,d,l,u,v.x,v.y)&&Qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Nr(a,h,c,d,l,u,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Nr(a,h,c,d,l,u,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function iy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!yc(s,r)&&wd(s,i,i.next,r)&&No(s,r)&&No(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Ho(i),Ho(i.next),i=n=r),i=i.next}while(i!==n);return er(i)}function sy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dy(o,a)){let c=Rd(o,a);o=er(o,o.next),c=er(c,c.next),Do(o,t,e,i,s,r,0),Do(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ry(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Td(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(uy(l));for(s.sort(oy),r=0;r<s.length;r++)e=ay(s[r],e);return e}function oy(n,t){return n.x-t.x}function ay(n,t){let e=cy(n,t);if(!e)return t;let i=Rd(e,n);return er(i,i.next),er(e,e.next)}function cy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Nr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),No(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&ly(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function ly(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function hy(n,t,e,i){let s=n;do s.z===0&&(s.z=ih(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fy(s)}function fy(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function ih(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function uy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Nr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function dy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!py(n,t)&&(No(n,t)&&No(t,n)&&my(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||yc(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function yc(n,t){return n.x===t.x&&n.y===t.y}function wd(n,t,e,i){let s=La(Qe(n,t,e)),r=La(Qe(n,t,i)),o=La(Qe(e,i,n)),a=La(Qe(e,i,t));return!!(s!==r&&o!==a||s===0&&Pa(n,e,t)||r===0&&Pa(n,i,t)||o===0&&Pa(e,n,i)||a===0&&Pa(e,t,i))}function Pa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function La(n){return n>0?1:n<0?-1:0}function py(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function No(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function my(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Rd(n,t){let e=new sh(n.i,n.x,n.y),i=new sh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ju(n,t,e,i){let s=new sh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function sh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ts=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];$u(t),Ku(i,t);let o=t.length;e.forEach($u);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ku(i,e[c]);let a=ty.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $u(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ku(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var $e=class n extends le{constructor(t=new Ce([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:_y,y,v=!1,C,w,P,U;m&&(y=m.getSpacedPoints(h),v=!0,u=!1,C=m.computeFrenetFrames(h,!1),w=new S,P=new S,U=new S),u||(p=0,f=0,g=0,_=0);let M=a.extractPoints(l),T=M.shape,O=M.holes;if(!Ts.isClockWise(T)){T=T.reverse();for(let D=0,_t=O.length;D<_t;D++){let nt=O[D];Ts.isClockWise(nt)&&(O[D]=nt.reverse())}}let $=Ts.triangulateShape(T,O),L=T;for(let D=0,_t=O.length;D<_t;D++){let nt=O[D];T=T.concat(nt)}function F(D,_t,nt){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(_t,nt)}let X=T.length,V=$.length;function Q(D,_t,nt){let gt,tt,Ut,Rt=D.x-_t.x,A=D.y-_t.y,b=nt.x-D.x,W=nt.y-D.y,dt=Rt*Rt+A*A,ht=Rt*W-A*b;if(Math.abs(ht)>Number.EPSILON){let lt=Math.sqrt(dt),Z=Math.sqrt(b*b+W*W),ut=_t.x-A/lt,bt=_t.y+Rt/lt,Dt=nt.x-W/Z,Ot=nt.y+b/Z,ct=((Dt-ut)*W-(Ot-bt)*b)/(Rt*W-A*b);gt=ut+Rt*ct-D.x,tt=bt+A*ct-D.y;let re=gt*gt+tt*tt;if(re<=2)return new pt(gt,tt);Ut=Math.sqrt(re/2)}else{let lt=!1;Rt>Number.EPSILON?b>Number.EPSILON&&(lt=!0):Rt<-Number.EPSILON?b<-Number.EPSILON&&(lt=!0):Math.sign(A)===Math.sign(W)&&(lt=!0),lt?(gt=-A,tt=Rt,Ut=Math.sqrt(dt)):(gt=Rt,tt=A,Ut=Math.sqrt(dt/2))}return new pt(gt/Ut,tt/Ut)}let G=[];for(let D=0,_t=L.length,nt=_t-1,gt=D+1;D<_t;D++,nt++,gt++)nt===_t&&(nt=0),gt===_t&&(gt=0),G[D]=Q(L[D],L[nt],L[gt]);let q=[],j,ft=G.concat();for(let D=0,_t=O.length;D<_t;D++){let nt=O[D];j=[];for(let gt=0,tt=nt.length,Ut=tt-1,Rt=gt+1;gt<tt;gt++,Ut++,Rt++)Ut===tt&&(Ut=0),Rt===tt&&(Rt=0),j[gt]=Q(nt[gt],nt[Ut],nt[Rt]);q.push(j),ft=ft.concat(j)}for(let D=0;D<p;D++){let _t=D/p,nt=f*Math.cos(_t*Math.PI/2),gt=g*Math.sin(_t*Math.PI/2)+_;for(let tt=0,Ut=L.length;tt<Ut;tt++){let Rt=F(L[tt],G[tt],gt);wt(Rt.x,Rt.y,-nt)}for(let tt=0,Ut=O.length;tt<Ut;tt++){let Rt=O[tt];j=q[tt];for(let A=0,b=Rt.length;A<b;A++){let W=F(Rt[A],j[A],gt);wt(W.x,W.y,-nt)}}}let J=g+_;for(let D=0;D<X;D++){let _t=u?F(T[D],ft[D],J):T[D];v?(P.copy(C.normals[0]).multiplyScalar(_t.x),w.copy(C.binormals[0]).multiplyScalar(_t.y),U.copy(y[0]).add(P).add(w),wt(U.x,U.y,U.z)):wt(_t.x,_t.y,0)}for(let D=1;D<=h;D++)for(let _t=0;_t<X;_t++){let nt=u?F(T[_t],ft[_t],J):T[_t];v?(P.copy(C.normals[D]).multiplyScalar(nt.x),w.copy(C.binormals[D]).multiplyScalar(nt.y),U.copy(y[D]).add(P).add(w),wt(U.x,U.y,U.z)):wt(nt.x,nt.y,d/h*D)}for(let D=p-1;D>=0;D--){let _t=D/p,nt=f*Math.cos(_t*Math.PI/2),gt=g*Math.sin(_t*Math.PI/2)+_;for(let tt=0,Ut=L.length;tt<Ut;tt++){let Rt=F(L[tt],G[tt],gt);wt(Rt.x,Rt.y,d+nt)}for(let tt=0,Ut=O.length;tt<Ut;tt++){let Rt=O[tt];j=q[tt];for(let A=0,b=Rt.length;A<b;A++){let W=F(Rt[A],j[A],gt);v?wt(W.x,W.y+y[h-1].y,y[h-1].x+nt):wt(W.x,W.y,d+nt)}}}rt(),Et();function rt(){let D=s.length/3;if(u){let _t=0,nt=X*_t;for(let gt=0;gt<V;gt++){let tt=$[gt];kt(tt[2]+nt,tt[1]+nt,tt[0]+nt)}_t=h+p*2,nt=X*_t;for(let gt=0;gt<V;gt++){let tt=$[gt];kt(tt[0]+nt,tt[1]+nt,tt[2]+nt)}}else{for(let _t=0;_t<V;_t++){let nt=$[_t];kt(nt[2],nt[1],nt[0])}for(let _t=0;_t<V;_t++){let nt=$[_t];kt(nt[0]+X*h,nt[1]+X*h,nt[2]+X*h)}}i.addGroup(D,s.length/3-D,0)}function Et(){let D=s.length/3,_t=0;Pt(L,_t),_t+=L.length;for(let nt=0,gt=O.length;nt<gt;nt++){let tt=O[nt];Pt(tt,_t),_t+=tt.length}i.addGroup(D,s.length/3-D,1)}function Pt(D,_t){let nt=D.length;for(;--nt>=0;){let gt=nt,tt=nt-1;tt<0&&(tt=D.length-1);for(let Ut=0,Rt=h+p*2;Ut<Rt;Ut++){let A=X*Ut,b=X*(Ut+1),W=_t+gt+A,dt=_t+tt+A,ht=_t+tt+b,lt=_t+gt+b;Zt(W,dt,ht,lt)}}}function wt(D,_t,nt){c.push(D),c.push(_t),c.push(nt)}function kt(D,_t,nt){Nt(D),Nt(_t),Nt(nt);let gt=s.length/3,tt=x.generateTopUV(i,s,gt-3,gt-2,gt-1);Xt(tt[0]),Xt(tt[1]),Xt(tt[2])}function Zt(D,_t,nt,gt){Nt(D),Nt(_t),Nt(gt),Nt(_t),Nt(nt),Nt(gt);let tt=s.length/3,Ut=x.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);Xt(Ut[0]),Xt(Ut[1]),Xt(Ut[3]),Xt(Ut[1]),Xt(Ut[2]),Xt(Ut[3])}function Nt(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function Xt(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yy(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oc[s.type]().fromJSON(s)),new n(i,t.options)}},_y={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pt(o,1-c),new pt(l,1-d),new pt(u,1-g),new pt(_,1-m)]:[new pt(a,1-c),new pt(h,1-d),new pt(f,1-g),new pt(p,1-m)]}};function yy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ns=class n extends ac{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Yr=class n extends le{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=t,u=(e-t)/s,f=new S,g=new pt;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let m=r+p/i*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){let p=_*(i+1);for(let m=0;m<i;m++){let x=m+p,y=x,v=x+i+1,C=x+i+2,w=x+1;a.push(y,v,w),a.push(v,C,w)}}this.setIndex(a),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},As=class n extends le{constructor(t=new Ce([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function l(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;Ts.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];Ts.isClockWise(x)===!0&&(g[p]=x.reverse())}let _=Ts.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=_.length;p<m;p++){let x=_[p],y=x[0]+d,v=x[1]+d,C=x[2]+d;i.push(y,v,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return xy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function xy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var je=class n extends le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new S,u=new S,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let x=[],y=m/i,v=0;m===0&&o===0?v=.5/e:m===i&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let w=C/e;d.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(w+v,1-y),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let y=h[m][x+1],v=h[m][x],C=h[m+1][x],w=h[m+1][x+1];(m!==0||o>0)&&f.push(y,v,w),(m!==i-1||c<Math.PI)&&f.push(v,C,w)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cn=class n extends le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new S,d=new S,u=new S;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,p=f/i*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(_,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var In=class n extends le{constructor(t=new sc(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new S,c=new S,l=new pt,h=new S,d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function _(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),x(),m()}function p(y){h=t.getPointAt(y/e,h);let v=o.normals[y],C=o.binormals[y];for(let w=0;w<=s;w++){let P=w/s*Math.PI*2,U=Math.sin(P),M=-Math.cos(P);c.x=M*v.x+U*C.x,c.y=M*v.y+U*C.y,c.z=M*v.z+U*C.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let C=(s+1)*(y-1)+(v-1),w=(s+1)*y+(v-1),P=(s+1)*y+v,U=(s+1)*(y-1)+v;g.push(C,w,U),g.push(w,P,U)}}function x(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)l.x=y/e,l.y=v/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new oc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Zr=class extends Ii{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new te(16777215),this.specular=new te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ee=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ia(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function vy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Jr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends Jr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jf:r=t,a=2*e-i;break;case $f:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Jf:o=t,c=2*i-e;break;case $f:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,x=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,y=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+x*o[l+C]+y*o[c+C]+v*o[d+C];return r}},oh=class extends Jr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},ah=class extends Jr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ia(e,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ia(t.times,Array),values:Ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case Kc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&vy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Na;var nr=class extends Di{};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Da;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends Di{};ch.prototype.ValueTypeName="color";var lh=class extends Di{};lh.prototype.ValueTypeName="number";var hh=class extends Jr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ri.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oo=class extends Di{InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.DefaultInterpolation=Na;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Di{};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Da;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends Di{};fh.prototype.ValueTypeName="vector";var Qu={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},uh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Ey=new uh,Fo=class{constructor(t){this.manager=t!==void 0?t:Ey,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var dh=class extends Fo{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Qu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=wo("img");function c(){h(),Qu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var lc=class extends Fo{constructor(t){super(t)}load(t,e,i,s){let r=new pi,o=new dh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},hc=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},fc=class extends hc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wl=new ze,ju=new S,td=new S,ph=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mh=class extends ph{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zo=class extends hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ed(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ed();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ed(){return(typeof performance>"u"?Date:performance).now()}var Th="\\[\\]\\.:\\/",My=new RegExp("["+Th+"]","g"),wh="[^"+Th+"]",by="[^"+Th.replace("\\.","")+"]",Sy=/((?:WC+[\/:])*)/.source.replace("WC",wh),Ty=/(WCOD+)?/.source.replace("WCOD",by),wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),Ay=new RegExp("^"+Sy+Ty+wy+Ry+"$"),Cy=["material","materials","bones","map"],gh=class{constructor(t,e,i){let s=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(My,"")}static parseTrackName(t){let e=Ay.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=gh;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XE=new Float32Array(1);var dc=class{constructor(t,e,i=0,s=1/0){this.ray=new Vr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return _h(t,this,i,e),i.sort(nd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)_h(t[s],this,i,e);return i.sort(nd),i}};function nd(n,t){return n.distance-t.distance}function _h(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)_h(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Sn=Math.PI,nn=(n,t={})=>new Ee({color:n,...t}),mi=(n,t,e)=>new S(n,t,e);function Ad(){let n=new k,t=new k;n.add(t);let e=nn("#fbd3bb",{emissive:"#fbcdb4",emissiveIntensity:.4}),i=nn("#f3c0a2",{emissive:"#f3c0a2",emissiveIntensity:.28}),s=nn("#f3e9d8",{emissive:"#f3e9d8",emissiveIntensity:.2}),r=nn("#d9ccb6"),o=nn("#fbf5ea",{side:ve,emissive:"#fbf5ea",emissiveIntensity:.1}),a=nn("#d9a514",{side:ve,emissive:"#d9a514",emissiveIntensity:.12}),c=nn("#3a4a72",{side:ve,emissive:"#3a4a72",emissiveIntensity:.16}),l=nn("#333a55",{emissive:"#333a55",emissiveIntensity:.12}),h=nn("#7a4a35"),d=nn("#1d1716"),u=nn("#ffffff",{emissive:"#ffffff",emissiveIntensity:.35}),f=nn("#4b2c25",{side:ve,emissive:"#4b2c25",emissiveIntensity:.18}),g=nn("#643c30",{emissive:"#643c30",emissiveIntensity:.12}),_=new Zr({color:"#cfd6de",shininess:90}),p=(I,ot,st,it=0,E=0,R=0,z=1,N=1,B=1)=>{let et=new At(ot,st);return et.position.set(it,E,R),et.scale.set(z,N,B),I.add(et),et},m=(I,ot=0,st=0,it=0)=>{let E=new k;return E.position.set(ot,st,it),I.add(E),E},x=I=>{let ot=new Ce;return I.forEach(([st,it],E)=>E?ot.lineTo(st,it):ot.moveTo(st,it)),ot.closePath(),new As(ot)},y=new je(1,24,16),v=(I,ot,st,it=16)=>new Bt(I,ot,st,it),C=(I,ot)=>{let st=0;for(;st<I.length-2&&ot>I[st+1][0];)st++;let[it,E]=[I[st],I[st+1]],R=Math.min(1,Math.max(0,(ot-it[0])/(E[0]-it[0]))),z=I.length-1,N=vt=>{let Lt=I[Math.max(0,vt-1)],Wt=I[Math.min(z,vt+1)];return(Wt[1]-Lt[1])/(Wt[0]-Lt[0])},B=E[0]-it[0],et=R*R,yt=et*R;return it[1]*(2*yt-3*et+1)+N(st)*B*(yt-2*et+R)+E[1]*(3*et-2*yt)+N(st+1)*B*(yt-et)},w=[[-.3,.29],[-.1,.335],[.08,.315],[.3,.27],[.55,.305],[.74,.35],[.86,.345],[.95,.255],[1.02,.15]],P=[[-.3,.2],[-.1,.235],[.08,.215],[.3,.19],[.55,.235],[.74,.225],[.86,.185],[.95,.145],[1.02,.125]],U=(I,ot,st=0)=>{let it=Math.cos(I),E=Math.sin(I),R=z=>Math.sign(z)*Math.pow(Math.abs(z),.9);return mi((C(w,ot)+st)*R(E),ot,(C(P,ot)+st)*R(it))},M=(I,ot)=>Math.asin(Math.min(1,Math.pow(Math.min(1,Math.abs(I)/C(w,ot)),1/.9)))*Math.sign(I),T=(I,ot,st)=>{let it=[],E=[];for(let z=0;z<=ot;z++)for(let N=0;N<=I;N++){let B=st(N/I,z/ot);it.push(B.x,B.y,B.z)}for(let z=0;z<ot;z++)for(let N=0;N<I;N++){let B=z*(I+1)+N,et=B+I+1;E.push(B,B+1,et,et,B+1,et+1)}let R=new le;return R.setAttribute("position",new Qt(it,3)),R.setIndex(E),R.computeVertexNormals(),R},O=(I,ot,st)=>I+(ot-I)*st,Y=.88,$=[[.3,.345],[.45,.336],[.62,.326],[.78,.312],[.98,.285]],L=[[.3,.25],[.45,.24],[.62,.228],[.78,.212],[.98,.185]],F=(I,ot,st=0)=>mi((C($,ot)+st)*Math.sin(I),ot,(C(L,ot)+st)*Math.cos(I)),X=p(t,T(72,34,(I,ot)=>F(I*Sn*2,O(.3,.98,ot))),c),V=X.geometry.attributes.position,Q=V.array.slice();X.frustumCulled=!1;let G=0,q=I=>{if(!(Math.abs(I-G)<1e-5)){G=I;for(let ot=0;ot<V.count;ot++){let st=Q[ot*3+1],it=Q[ot*3+2],E=Math.min(1,Math.max(0,(st-.3)/.42)),R=I*(E*E*(3-2*E)*.5+E*.5),z=Math.cos(R),N=Math.sin(R),B=st-Y;V.array[ot*3+1]=Y+B*z-it*N,V.array[ot*3+2]=B*N+it*z}V.needsUpdate=!0,X.geometry.computeVertexNormals()}};{let I=p(t,new In(new bn(Array.from({length:40},(st,it)=>F(it/40*Sn*2,.3,-.004)),!0),80,.012,8,!0),c);I.castShadow=!1;let ot=p(t,new es(1,40),nn("#26304c",{side:ve}),0,.33,0,.335,.24,1);ot.rotation.x=Sn/2}let j=new tr([[.05,.05],[.047,.1],[.056,.17],[.071,.25],[.074,.32],[.07,.4]].map(([I,ot])=>new pt(I,ot)),24);for(let I of[-1,1])p(t,j,l,I*.125,0,-.01),p(t,y,h,I*.128,.05,.07,.07,.05,.155),p(t,v(.045,.036,.085),h,I*.127,.0425,-.05);let ft=m(t,0,Y,0);p(ft,T(48,30,(I,ot)=>U(I*Sn*2,O(-.02,1.02,ot),-.022)),a),p(ft,v(.08,.094,.26,24),e,0,1.11,0);{let I=p(ft,new cn(.128,.032,12,36),a,0,.995,.004);I.rotation.x=Sn/2-.1,I.scale.set(1.05,.95,1)}let J=-.13,rt=.985,Et=.27,Pt=[[J,.045],[-.09,.012],[-.04,.003],[.1,.002],[Et,.004],[.45,.055],[.7,.115],[.86,.135],[rt,.125]],wt=nn("#f3e9d8",{side:ve,emissive:"#f3e9d8",emissiveIntensity:.2}),kt=nn("#e6d9c3",{side:ve,emissive:"#e6d9c3",emissiveIntensity:.12}),Zt=I=>M(C(Pt,I),I);p(ft,T(72,40,(I,ot)=>{let st=O(J,rt,ot),it=Zt(st);return U(O(it,Sn*2-it,I),st,.022+.018*Math.max(0,(.1-st)/.23))}),wt);let Nt=(I,ot,st,it=ft)=>p(it,new In(new bn(I),I.length*3,ot,8),st);Nt(Array.from({length:41},(I,ot)=>{let st=Zt(J);return U(O(st,Sn*2-st,ot/40),J,.034)}),.014,wt);for(let I of[-1,1]){Nt(Array.from({length:21},(st,it)=>{let E=O(J,.4,it/20);return U(I*Zt(E),E,.024+.016*Math.max(0,(.1-E)/.23))}),.011,wt);let ot=(st,it,E,R,z=20)=>{let N=(B,et)=>{let yt=O(st,it,et),vt=C(Pt,yt)-.006+E(et)*B;return U(I*M(vt,yt),yt+.03*B*et,R+.016*Math.sin(B*Sn*.9))};p(ft,T(8,z,(B,et)=>N(I>0?B:1-B,et)),kt),Nt(Array.from({length:z+1},(B,et)=>N(1,et/z)),.007,kt)};ot(Et+.03,.76,st=>.015+.125*Math.pow(st,.8),.036),ot(.775,.95,st=>O(.115,.07,st),.04,10),p(ft,T(10,3,(st,it)=>{let E=O(.13,.255,I>0?st:1-st),R=O(.045,.09,it)+.12*(E-.13);return U(I*M(E,R),R,.04)}),kt)}Nt(Array.from({length:25},(I,ot)=>{let st=O(1.45,Sn*2-1.45,ot/24);return U(st,.965,.03)}),.034,kt);for(let I of[Et,.1]){let ot=U(.05,I,.036);p(ft,v(.024,.024,.018,20),nn("#b08d57"),ot.x,ot.y,ot.z).rotation.x=Sn/2}let Xt=.42,D=.42,_t=[-1,1].map(I=>{let ot=m(ft,I*.345,.845,0),st=m(ot,0,-Xt,0),it=m(st,0,-D,0);p(ot,y,s,0,-.01,0,.122,.13,.122),p(ot,v(.12,.098,Xt,24),s,0,-Xt/2,0),p(st,y,s,0,0,0,.098,.098,.098),p(st,v(.098,.082,D-.11,24),s,0,-(D-.11)/2,0);{let z=p(st,new cn(.076,.014,8,24),s,0,-D+.115,0);z.rotation.x=Sn/2}p(st,v(.058,.055,.12),e,0,-D+.06,0),I<0&&(p(st,v(.066,.066,.045),_,0,-D+.075,0),p(st,v(.045,.045,.025),_,0,-D+.075,.068).rotation.x=Sn/2);let E=p(it,y,e,0,-.03,0,.1,.115,.075),R=p(it,new ai(.033,.07,4,10),e,-I*.085,-.02,.035);return R.rotation.z=-I*.7,{s:I,sh:ot,el:st,ha:it,palm:E}}),nt=m(_t[0].ha,0,-.1,0);for(let I of[-1,1]){let ot=m(nt,I*.035,0,0);ot.rotation.z=I*.27,p(ot,new ai(.034,.17,4,10),e,0,-.1,0)}for(let I of[-1,1])p(nt,y,i,I*.035,.045,.062,.036,.042,.03);nt.visible=!1;let gt=mi(0,-1,0),tt=mi(),Ut=mi(),Rt=mi(),A=mi(),b=new ri,W=new ri;function dt(I,ot,st,it){let E=_t[I];tt.copy(ot).sub(E.sh.position);let R=Math.min(tt.length(),Xt+D-.004);tt.setLength(R);let z=R/2,N=Math.sqrt(Math.max(0,Xt*Xt-z*z));Ut.copy(tt).normalize(),Rt.copy(st).addScaledVector(Ut,-st.dot(Ut)).normalize(),A.copy(tt).multiplyScalar(.5).addScaledVector(Rt,N),E.sh.quaternion.setFromUnitVectors(gt,Rt.copy(A).normalize()),b.copy(E.sh.quaternion).invert(),Rt.copy(tt).sub(A).normalize().applyQuaternion(b),E.el.quaternion.setFromUnitVectors(gt,Rt),W.copy(E.sh.quaternion).multiply(E.el.quaternion).invert(),E.ha.quaternion.copy(W).multiply(it)}let ht=m(_t[0].ha,0,-.05,.02);{let I=nn("#12a89d"),ot=nn("#ffffff"),st=nn("#24324f"),it=p(ht,new ai(.05,.17,4,12),st,0,-.02,0);it.rotation.z=.12,p(ht,new Me(.32,.13,.15),I,.05,.13,0),p(ht,new Me(.05,.17,.19),ot,.22,.13,0),p(ht,new Te(.15,.1),nn("#ff4b4b",{emissive:"#ff4b4b",emissiveIntensity:.9}),.247,.13,0).rotation.y=Sn/2,p(ht,new Me(.16,.02,.1),nn("#ffd34d",{emissive:"#ffd34d",emissiveIntensity:.5}),0,.2,0)}let lt=m(ft,0,1.075,.02),Z=.53,ut=.418,bt=.54,Dt=.43,Ot=.45,ct=I=>Math.sign(I)*Math.pow(Math.abs(I),.88),re=(I,ot,st)=>I+(ot-I)*st,Yt=(I,ot,st)=>(st=Math.min(1,Math.max(0,(st-I)/(ot-I))),st*st*(3-2*st)),qt=I=>I<0?1+.01*Math.sin(Sn*Math.min(1,-I/.5))-.33*Math.pow(-I,2.2):1-.03*I*I,Vt=I=>I<0?1-.3*Math.pow(-I,2):1,Ht=I=>(I-Z)/(I<Z?Dt:bt),oe=new je(1,56,40),xe=oe.attributes.position;for(let I=0;I<xe.count;I++){let ot=ct(xe.getX(I)),st=xe.getY(I),it=ct(xe.getZ(I));xe.setXYZ(I,ot*ut*qt(st),st*(st<0?Dt:bt),it*Ot*Vt(st))}oe.computeVertexNormals();{let I=e.clone();I.emissiveIntensity=.56,p(lt,oe,I,0,Z,0)}let Ge=(I,ot)=>{let st=Math.max(-.995,Math.min(.995,Ht(ot))),it=Math.sqrt(1-st*st),E=Math.pow(Math.min(1,Math.abs(I)/(ut*qt(st))),1/.88);return Math.pow(Math.sqrt(Math.max(0,it*it-E*E)),.88)*Ot*Vt(st)},ae=(I,ot,st)=>{let it=document.createElement("canvas");it.width=I,it.height=ot,st(it.getContext("2d"),I,ot);let E=new zi(it);return E.colorSpace=ke,E.anisotropy=8,E},Mt=(I,ot,st,it,E,R,z,N,B=0,et=0,yt=0)=>{let vt=new Te(it,E,32,32),Lt=vt.attributes.position;for(let $t=0;$t<Lt.count;$t++){let Kt=Lt.getX($t)+ot,Ue=Lt.getY($t)+st;Lt.setXYZ($t,Kt-B,Ue-et,Ge(Kt,Ue)+z-yt)}vt.computeVertexNormals();let Wt=p(I,vt,new Ee({map:R,emissiveMap:R,emissive:"#ffffff",emissiveIntensity:.42,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2*N,polygonOffsetUnits:-4*N}));return Wt.renderOrder=N,Wt.castShadow=Wt.receiveShadow=!1,Wt},H=1100,Ct=.02;Mt(lt,0,Z-.03,.86,.8,ae(946,880,(I,ot,st)=>{I.translate(ot/2,st/2-.03*H+Ct*H);let it=N=>N*H,E=N=>-N*H;I.lineCap="round",I.lineJoin="round";for(let N of[-1,1]){let B=I.createRadialGradient(0,0,0,0,0,1);B.addColorStop(0,"rgba(255,116,116,.4)"),B.addColorStop(.45,"rgba(255,122,118,.24)"),B.addColorStop(1,"rgba(255,130,120,0)"),I.save(),I.translate(it(N*.245),E(-.125)),I.scale(it(.11),it(.075)),I.fillStyle=B,I.beginPath(),I.arc(0,0,1,0,7),I.fill(),I.restore(),I.fillStyle="#4d342d",I.beginPath(),I.moveTo(it(N*.082),E(.152)),I.quadraticCurveTo(it(N*.078),E(.184),it(N*.108),E(.19)),I.bezierCurveTo(it(N*.17),E(.2),it(N*.24),E(.208),it(N*.306),E(.142)),I.bezierCurveTo(it(N*.24),E(.174),it(N*.17),E(.166),it(N*.108),E(.148)),I.quadraticCurveTo(it(N*.09),E(.144),it(N*.082),E(.152)),I.closePath(),I.fill()}I.strokeStyle="rgba(214,128,104,.75)",I.lineWidth=it(.0085),I.beginPath(),I.moveTo(it(-.056),E(-.088)),I.quadraticCurveTo(it(-.05),E(-.106),it(-.026),E(-.104)),I.quadraticCurveTo(0,E(-.122),it(.026),E(-.104)),I.quadraticCurveTo(it(.05),E(-.106),it(.056),E(-.088)),I.stroke();let R=-.178,z=(N,B,et)=>{I.beginPath(),I.moveTo(it(-N),E(R+B)),I.quadraticCurveTo(0,E(R+B-.052),it(N),E(R+B)),I.bezierCurveTo(it(N*.86),E(R-et*.78),it(N*.42),E(R-et),0,E(R-et)),I.bezierCurveTo(it(-N*.42),E(R-et),it(-N*.86),E(R-et*.78),it(-N),E(R+B)),I.closePath()};z(.136,.014,.112),I.fillStyle="#e0707a",I.strokeStyle="#e0707a",I.lineWidth=it(.01),I.fill(),I.stroke(),z(.124,.008,.09),I.fillStyle="#84303a",I.fill(),I.save(),I.clip(),I.fillStyle="#f0838c",I.beginPath(),I.ellipse(0,E(R-.114),it(.066),it(.034),0,0,7),I.fill(),I.fillStyle="#ffffff",I.beginPath(),I.moveTo(it(-.14),E(R+.022)),I.lineTo(it(.14),E(R+.02)),I.lineTo(it(.122),E(R-.022)),I.quadraticCurveTo(0,E(R-.094),it(-.122),E(R-.026)),I.closePath(),I.fill(),I.restore(),I.strokeStyle="#c9525f",I.lineWidth=it(.009),I.beginPath(),I.moveTo(it(-.146),E(R+.022)),I.quadraticCurveTo(0,E(R-.044),it(.146),E(R+.022)),I.stroke(),I.strokeStyle="rgba(255,210,214,.75)",I.lineWidth=it(.012),I.beginPath(),I.moveTo(it(-.03),E(R-.111)),I.quadraticCurveTo(0,E(R-.114),it(.03),E(R-.111)),I.stroke()}),.004,1);{let I=p(lt,y,e,0,Z-.095,Ge(0,Z-.095)-.012,.05,.038,.04);I.castShadow=!1}let St=Z+0,Jt=.178,jt=[];for(let I of[-1,1]){let ot=Ge(I*Jt,St),st=m(lt,I*Jt,St,ot);Mt(st,I*Jt,St,.338,.286,ae(520,440,(R,z,N)=>{R.translate(z/2,N/2+10),R.scale(I,1),R.lineCap="round",R.lineJoin="round";let et=()=>{R.beginPath(),R.moveTo(-.088*2e3,.022*2e3),R.bezierCurveTo(-.066*2e3,-.052*2e3,.046*2e3,-.094*2e3,.09*2e3,-.002*2e3),R.bezierCurveTo(.062*2e3,.042*2e3,-.042*2e3,.05*2e3,-.088*2e3,.022*2e3),R.closePath()};R.save(),et(),R.fillStyle="#fffdfb",R.fill(),R.clip();let yt=-.002*2e3,vt=-.012*2e3,Lt=R.createRadialGradient(yt,vt+.02*2e3,.008*2e3,yt,vt,.058*2e3);Lt.addColorStop(0,"#74432f"),Lt.addColorStop(.6,"#3f221a"),Lt.addColorStop(1,"#25130f"),R.fillStyle=Lt,R.beginPath(),R.arc(yt,vt,.057*2e3,0,7),R.fill(),R.fillStyle="#160b09",R.beginPath(),R.arc(yt,vt-.003*2e3,.028*2e3,0,7),R.fill(),R.fillStyle="rgba(70,35,30,.22)",R.beginPath(),R.moveTo(-.1*2e3,-.1*2e3),R.lineTo(.1*2e3,-.1*2e3),R.lineTo(.1*2e3,0),R.bezierCurveTo(.046*2e3,-.074*2e3,-.06*2e3,-.036*2e3,-.1*2e3,.03*2e3),R.fill(),R.fillStyle="#fff",R.save(),R.scale(I,1),R.beginPath(),R.arc(I*yt+.019*2e3,vt-.019*2e3,.0145*2e3,0,7),R.fill(),R.beginPath(),R.arc(I*yt-.02*2e3,vt+.02*2e3,.0075*2e3,0,7),R.fill(),R.restore(),R.restore(),R.fillStyle="#2a1613",R.beginPath(),R.moveTo(-.092*2e3,.026*2e3),R.bezierCurveTo(-.074*2e3,-.066*2e3,.05*2e3,-.112*2e3,.096*2e3,-.012*2e3),R.quadraticCurveTo(.1*2e3,-.012*2e3,.107*2e3,-.018*2e3),R.quadraticCurveTo(.104*2e3,.002*2e3,.09*2e3,.006*2e3),R.bezierCurveTo(.044*2e3,-.08*2e3,-.064*2e3,-.046*2e3,-.092*2e3,.026*2e3),R.fill(),R.strokeStyle="rgba(190,120,98,.6)",R.lineWidth=.005*2e3,R.beginPath(),R.moveTo(-.062*2e3,-.044*2e3),R.bezierCurveTo(-.03*2e3,-.088*2e3,.046*2e3,-.098*2e3,.09*2e3,-.044*2e3),R.stroke(),R.strokeStyle="rgba(120,62,50,.5)",R.lineWidth=.005*2e3,R.beginPath(),R.moveTo(-.06*2e3,.036*2e3),R.quadraticCurveTo(.03*2e3,.05*2e3,.084*2e3,.008*2e3),R.stroke()}),.006,2,I*Jt,St,ot);let it=st.children[0],E=Mt(st,I*Jt,St,.26,.2,ae(520,400,R=>{R.translate(260,200),R.lineCap="round",R.strokeStyle="#2a1613",R.lineWidth=.017*2e3,R.beginPath(),R.moveTo(-.078*2e3,.022*2e3),R.bezierCurveTo(-.045*2e3,-.04*2e3,.045*2e3,-.04*2e3,.078*2e3,.022*2e3),R.stroke()}),.006,2,I*Jt,St,ot);E.visible=!1,jt.push({scale:{get y(){return it.visible?1:.1},set y(R){it.visible=R>.5,E.visible=!it.visible}}})}let He=Z+.64,Le=-.29,un=.065,wn=ae(1024,512,(I,ot,st)=>{let it=I.createLinearGradient(0,0,0,st);it.addColorStop(0,"#2b1a17"),it.addColorStop(.16,"#38221d"),it.addColorStop(.27,"#6b4337"),it.addColorStop(.38,"#3b241f"),it.addColorStop(.7,"#331f1b"),it.addColorStop(1,"#482c25"),I.fillStyle=it,I.fillRect(0,0,ot,st);let E=7,R=()=>(E=E*16807%2147483647)/2147483647;for(let z=0;z<420;z++){let N=R()*ot,B=R();I.strokeStyle=B<.55?`rgba(30,14,11,${.1+.2*R()})`:`rgba(168,112,88,${.05+.14*R()})`,I.lineWidth=1+R()*4,I.beginPath(),I.moveTo(N,0),I.bezierCurveTo(N+6*R(),st*.3,N-6*R(),st*.6,N+8*R()-4,st),I.stroke()}}),Ie=new Ee({map:wn,emissiveMap:wn,emissive:"#ffffff",emissiveIntensity:.26,side:ve}),an=[.512,.635,.545],Xn=mi(),us=mi(),pf=I=>Z-I,Bs=(I,ot)=>{let st=Ht(I.y);if(Math.abs(st)>.98)return I;let it=Math.sqrt(1-st*st),E=Math.hypot(Math.pow(Math.abs(I.x)/(ut*qt(st)),1/.88),Math.pow(Math.abs(I.z)/(Ot*Vt(st)),1/.88))/it,R=Math.pow(E,.88);if(R<1+ot&&R>.3){let z=(1+ot)/R;I.x*=z,I.z*=z}return I},hr=(I,ot,st,it=0)=>{let R=Math.max(0,(st-.42)/.5800000000000001),z=Math.pow(1-ot,3),N=re(1.04,Sn,Math.pow(ot,.9))-.36*z*Yt(0,.6,R),B=re(.715,-.45,Math.pow(ot,.75));if(Xn.set(un*1.6,Math.sqrt(1-B*B),B).normalize(),us.set(I*Math.sin(N),0,Math.cos(N)),st<.42){let Kt=st/.42,Ue=Math.acos(Math.max(-1,Math.min(1,Xn.dot(us)))),Bn=Math.sin(Ue),Xe=Math.sin((1-Kt)*Ue)/Bn,qn=Math.sin(Kt*Ue)/Bn,Ae=1+.035*Math.sin(Sn*Math.min(1,Kt*1.6))+it,ne=mi(Xn.x*Xe+us.x*qn+I*.15*z*Math.sin(Sn*Kt),Xn.y*Xe+us.y*qn+.1*z*Math.sin(Sn*Kt),Xn.z*Xe+us.z*qn).normalize();return Bs(mi(ne.x*an[0]*Ae,Z+ne.y*an[1]*Ae,ne.z*an[2]*Ae-.02),.05+it)}let et=(st-.42)/(1-.42),yt=.5+.5*Math.sin(ot*46+1),vt=Le+.035*yt+.03*Math.pow(1-ot,2),Lt=re(Z,vt,et),Wt=1+it-.13*Yt(0,.6,et)*(1-.4*ot)+.17*Yt(.74,1,et)*(1-.35*ot)+.03*(yt-.5)*Yt(.1,.7,et)+.022*Math.sin(et*7+ot*5)*et,$t=Math.cos(N)<0?1-.22*Yt(.1,.8,et):re(1,.86,Yt(0,.6,et));return Bs(mi(Math.sin(N)*I*an[0]*Wt,Lt,Math.cos(N)*an[2]*Wt*$t-.02+(ot<.35?.05*Yt(.45,1,et)*(1-ot/.35):0)),(.05+it)*(1-Yt(.55,1,et)))};for(let I of[-1,1]){let it=[],E=[],R=[];for(let et=0;et<=54;et++)for(let yt=0;yt<=70;yt++){let vt=yt/70,Lt=et/54,Wt=hr(I,vt,Lt);it.push(Wt.x,Wt.y,Wt.z),E.push(I>0?vt*.5+.5:.5-vt*.5,1-Lt)}for(let et=0;et<54;et++)for(let yt=0;yt<70;yt++){let vt=et*71+yt,Lt=vt+70+1;I>0?R.push(vt,Lt,vt+1,Lt,Lt+1,vt+1):R.push(vt,vt+1,Lt,Lt,vt+1,Lt+1)}let z=new le;z.setAttribute("position",new Qt(it,3)),z.setAttribute("uv",new Qt(E,2)),z.setIndex(R),z.computeVertexNormals(),p(lt,z,Ie);let N=(et,yt,vt,Lt,Wt,$t,Kt)=>{let Xe=[],qn=[],Ae=[];for(let wi=0;wi<=30;wi++){let Se=wi/30,si=re(et,yt,Se),ds=re(vt,Lt,Se),yi=hr(I,si,ds,Kt),Gs=hr(I,si+.012,ds,Kt).sub(yi).normalize(),xn=mi(yi.x,0,yi.z+.02).normalize(),fi=Math.min(1,.25+Se*5)*(Se>.7?Math.pow(Math.max(0,(1-Se)/.3),.7):1);for(let ks=0;ks<=8;ks++){let vn=ks/8*Sn*2;Xe.push(yi.x+Gs.x*Math.cos(vn)*Wt*fi+xn.x*Math.sin(vn)*$t*fi,yi.y+Gs.y*Math.cos(vn)*Wt*fi,yi.z+Gs.z*Math.cos(vn)*Wt*fi+xn.z*Math.sin(vn)*$t*fi),qn.push((.5+I*(si*.5+.06*Math.cos(vn)))%1,1-ds)}}for(let wi=0;wi<30;wi++)for(let Se=0;Se<8;Se++){let si=wi*9+Se,ds=si+8+1;B(Ae,si,ds)}let ne=new le;ne.setAttribute("position",new Qt(Xe,3)),ne.setAttribute("uv",new Qt(qn,2)),ne.setIndex(Ae),ne.computeVertexNormals(),p(lt,ne,Ie)},B=(et,yt,vt)=>et.push(yt,vt,yt+1,vt,vt+1,yt+1);N(0,.012,.02,1,.05,.03,0),N(.05,.045,.03,1.03,.055,.03,.012),N(.13,.12,.05,1,.06,.028,.014),N(.22,.21,.1,1.03,.06,.026,.012),N(.33,.32,.15,1,.06,.026,.01),N(.47,.46,.2,1.03,.06,.026,.01),N(.62,.62,.2,1,.06,.026,.01),N(.8,.8,.2,1.03,.06,.026,.01)}let fr=I=>{if(I.y<J||I.y>.95)return 0;let ot=Math.atan2(I.x/C(w,I.y),I.z/C(P,I.y)),st=U(ot,I.y,.036);return Math.hypot(st.x,st.z)-Math.hypot(I.x,I.z)},$o=I=>{if(I.y<Le||I.y>He)return 0;let ot=Math.atan2(I.x,I.z+.02),st=I.y>Z?.56*Math.sqrt(Math.max(0,1-Math.pow((I.y-Z)/.62,2))):.52;return(Math.abs(ot)<1.05?Math.min(st,I.y>Z-.5?.44:.1):st)-Math.hypot(I.x,I.z+.02)};return n.userData={bend:q,skirt:X,inTorso:fr,inHair:$o,up:ft,head:lt,body:t,eyes:jt,arms:_t,reach:dt,scanner:ht,v:nt},n}var ye=Math.PI,ce={skin:"#f3c9a0",pants:"#3a4660",hairDark:"#2a2a33",hairBrown:"#5a3a2a",clothes:["#2f6fb8","#ef7a32","#2c3e8f","#1f8a99","#e2484d","#7fae3b","#ffffff"],orange:"#ef7a32",green:"#7fae3b",red:"#e2484d",blue:"#2f6fb8",yellow:"#f2c04b",teal:"#2f9e9a",navy:"#3b4f9a",ink:"#2b3550",leaf:["#5fae5a","#4f9e4c","#72bd62"],leafRound:["#4fb848","#7ccf52"],trunk:"#8a6a4a",trunkRound:"#8b5a3c",ground:"#a8d46f",sand:"#e3d5a3",seaA:"#7ea6d2",seaB:"#98b8de",sky:"#cfe6f6",chair:["#2c3e8f","#1f8a99","#ef7a32","#3fb4cf"],wood:"#e0a86c"},Cd={};function Dn(n,t){let e=n+(t?JSON.stringify(t):"");return Cd[e]||(Cd[e]=new Ee({color:n,flatShading:!0,...t||{}}))}var xc=(n,t=.5)=>Dn(n,{transparent:!0,opacity:t});function Ke(n,t,e,i,s,r,o=!0){let a=new At(n,typeof t=="string"?Dn(t):t);return a.position.set(e,i,s),o&&(a.castShadow=!0,a.receiveShadow=!0),r.add(a),a}var mt=(n,t,e,i,s,r,o,a)=>Ke(new Me(n,t,e),i,s,r+t/2,o,a),tn=(n,t,e,i,s,r,o,a,c=10)=>Ke(new Bt(n,t,e,c),i,s,r+e/2,o,a),hn=(n,t,e,i,s,r,o=10,a=8)=>Ke(new je(n,o,a),t,e,i,s,r),Un=(n,t=0,e=0,i=0,s=0,r=1)=>{let o=new k;return o.position.set(t,e,i),o.rotation.y=s,o.scale.setScalar(r),n&&n.add(o),o},ln=(n,t,e=Math.random)=>n+e()*(t-n);function Ls(n=7){let t=n;return()=>(t=t*16807%2147483647,t/2147483647)}function Kr(n,t=256,e=160){let i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);let s=new zi(i);return s.colorSpace=ke,s.userData.canvas=i,s}var sn=(n,t)=>{let e=n.userData.tick;return n.userData.tick=e?(i,s)=>{e(i,s),t(i,s)}:t,n};function Ch(n,t,e){n.traverse(i=>{i.userData.tick&&i.userData.tick(t,e)})}var Pd,Ld,Py=()=>Pd||(Pd=Kr((n,t,e)=>{n.fillStyle="#14234a",n.fillRect(0,0,t,e),n.strokeStyle="#5fe0f5",n.lineWidth=5,n.beginPath(),n.moveTo(10,120),[50,90,130,70,170,95,210,40,250,60].forEach((i,s,r)=>{s%2===0&&n.lineTo(i,r[s+1])}),n.stroke(),n.fillStyle="#7fe08a",[40,70,55,95].forEach((i,s)=>n.fillRect(20+s*30,150-i,18,i))})),Ly=()=>Ld||(Ld=Kr((n,t,e)=>{n.fillStyle="#0f1c3a",n.fillRect(0,0,t,e),n.strokeStyle="#5fe0f5",n.lineWidth=5,n.beginPath();for(let i=0;i<=10;i++){let s=110-Math.sin(i*.8)*35-i*4;i?n.lineTo(20+i*21,s):n.moveTo(20,s)}n.stroke(),n.fillStyle="#7fe08a";for(let i=0;i<5;i++)n.fillRect(24+i*44,128,26,14)}));function Ph(n,t,e,i,s,r,o=Py,a=0){let c=new At(new Te(t,e),new de({map:o()}));c.position.set(i,s,r),c.rotation.x=a,n.add(c);let l=new At(new Me(t+.06,e+.06,.04),Dn("#2b3550"));return l.position.z=-.025,c.add(l),c}var Id=1.7/1.48;function Be(n={}){let t=new k,e=(n.height||1.7)/1.7,i=Un(t,0,0,0,0,Id*e),s=n.color||ce.clothes[0],r=n.pose||"stand",o=n.swim===1?ce.skin:s,a=n.swim?ce.skin:n.pants||ce.pants,c=Un(i),l=[],h;if(r==="sit"){let u=(n.seat??.45)/(Id*e);c.position.y=u,n.swim?(tn(.22,.24,.22,s,0,0,0,c,7),tn(.2,.22,.33,o,0,.22,0,c,7)):tn(.2,.24,.55,s,0,0,0,c,7),h=.75;for(let f of[-.08,.08])mt(.11,.13,.42,a,f,u-.12,.19,i),mt(.11,u-.12,.13,a,f,0,.37,i)}else{for(let u of[-.08,.08]){let f=Un(i,u,.52,0);mt(.11,.52,.13,a,0,-.52,0,f),l.push(f)}c.position.y=.52,n.swim?(tn(.22,.24,.24,s,0,0,0,c,7),tn(.2,.22,.38,o,0,.24,0,c,7)):tn(.2,.24,.62,s,0,0,0,c,7),h=.8}if(hn(.18,ce.skin,0,h,0,c,7,5),n.arms!==!1){let u=n.swim===1?ce.skin:s,f=r==="sit"?.5:.56;t.userData.arms=[-1,1].map(g=>{let _=Un(c,g*.265,f,0);return mt(.09,.44,.1,u,0,-.44,0,_),hn(.055,ce.skin,0,-.48,0,_,6,5),_}),n.tablet&&t.userData.arms.forEach(g=>{g.rotation.x=-.9,g.rotation.z=g.position.x>0?-.35:.35})}if(n.hair&&(hn(.19,n.hair,0,h+.05,-.03,c,7,4).scale.y=.7),n.helmet&&(hn(.2,n.helmet,0,h+.08,0,c,7,4).scale.y=.55),n.tablet){let u=mt(.34,.26,.03,"#2b3550",0,.36,.27,c);u.rotation.x=-.6}if(r==="sit"&&n.chair){let u=n.seat??.45,f=Un(t);if(n.chair==="벤치"){mt(1.3,.05,.4,"#c99a62",0,u-.05,.1,f);for(let g of[-.55,.55])mt(.07,u-.05,.34,"#6b5a45",g,0,.1,f)}else{let g=n.chairColor||ce.chair[0];mt(.48,.07,.46,g,0,u-.07,.1,f),mt(.46,.46,.07,g,0,u+.1,-.33,f),mt(.07,.2,.05,"#3a3f4a",0,u-.06,-.3,f),mt(.07,.05,.2,"#3a3f4a",0,u-.06,-.2,f),tn(.03,.03,u-.13,"#3a3f4a",0,.06,.1,f,8);for(let _=0;_<5;_++){let p=Un(f,0,.03,.1);p.rotation.y=_*ye*2/5,mt(.05,.03,.3,"#3a3f4a",0,0,.15,p)}}}t.userData.legs=l,t.userData.up=c,t.userData.body=i;let d=Math.random()*6;if(r==="walk"||r==="run"){let u=r==="run",f=u?13:7,g=u?.8:.5,_=u?.06:.035;sn(t,(p,m)=>{d+=m*f*(n.speed||1);let x=Math.sin(d)*g;l[0].rotation.x=x,l[1].rotation.x=-x;let y=t.userData.arms;y&&!n.tablet&&(y[0].rotation.x=-x*.8,y[1].rotation.x=x*.8),i.position.y=Math.abs(Math.sin(d))*_})}else if(r==="bow")sn(t,u=>{let f=u%4-.5;c.rotation.x=f>0&&f<1.3?Math.sin(f/1.3*ye)*.62:0});else if(r==="sit"){let u=t.rotation.y;sn(t,f=>{i.rotation.y=Math.sin(f*.6+d)*.12})}else n.look&&sn(t,u=>{i.rotation.y=Math.sin(u*.5+d)*.45});return t}function Iy(n={}){let t=new k,e=Be({color:n.color||"#2b3550",swim:2});e.rotation.x=ye/2.2,e.position.set(0,0,-.85),t.add(e);let i=[];for(let s=0;s<4;s++)i.push(hn(.07,new de({color:"#ffffff",transparent:!0,opacity:.7}),0,0,0,t,8,6));return sn(t,s=>i.forEach((r,o)=>{let a=(s*.8+o/4)%1;r.position.set(.15,.2+a*1.3,.6-a*.1),r.material.opacity=.8*(1-a)}))}function Uy(n={}){let t=new k,e=Un(t);mt(.55,.08,2.1,n.board||ce.yellow,0,0,0,e);let i=Be({color:n.color||ce.blue,swim:1});return i.rotation.y=ye/2,i.position.y=.08,e.add(i),sn(t,s=>{e.rotation.z=Math.sin(s*1.6)*.12,e.position.y=Math.sin(s*1.3)*.05})}function Dy(n={}){let t=new k,e=n.s||1;return tn(.22,.28,1,ce.trunk,0,0,0,t,6),Ke(new De(1.3,3.2,7),Dn(n.leaf||ce.leaf[0]),0,2.6,0,t),t.scale.setScalar(e),t}function Ny(n={}){let t=new k;return tn(.18,.25,2.6,ce.trunkRound,0,0,0,t,6),Ke(new ns(1.9,0),Dn(n.leaf||ce.leafRound[0]),0,3.9,0,t).scale.set(1,1.15,1),t.scale.setScalar(n.s||1),t}function Hy(n={}){let t=n.w||30,e=n.d||30,i=new Te(t,e,Math.round(t),Math.round(e));i.rotateX(-ye/2);let s=i.attributes.position.array.slice(),r=i.attributes.position.count,o=new Float32Array(r*3),a=new te(ce.seaA),c=new te(ce.seaB),l=new te;for(let g=0;g<r;g++)l.copy(a).lerp(c,(s[g*3+2]+e/2)/e),o.set([l.r,l.g,l.b],g*3);i.setAttribute("color",new Pn(o,3));let h=new At(i,new Ee({vertexColors:!0,flatShading:!0}));h.receiveShadow=!0;let d=new k;d.add(h);let u=(g,_,p)=>.12*Math.sin(.32*g+.4*_+p*1.1)+.08*Math.cos(.27*_-p*.8+.2*g),f=-1;return sn(d,g=>{if(g-f<.04)return;f=g;let _=i.attributes.position.array;for(let p=0;p<_.length;p+=3)_[p+1]=u(s[p],s[p+2],g);i.attributes.position.needsUpdate=!0,i.computeVertexNormals()})}function Oy(n={}){let t=n.r||10,e=n.seed||1,i=new Ce;for(let a=0;a<12;a++){let c=a/12*ye*2,l=.8+.2*Math.sin(a*2.3+e),h=Math.cos(c)*t*l*1.3,d=Math.sin(c)*t*l*.82;a?i.lineTo(h,-d):i.moveTo(h,-d)}let s=new $e(i,{depth:1.3,bevelEnabled:!1});s.rotateX(-ye/2);let r=new At(s,[Dn(n.top||ce.ground),Dn(ce.sand)]);r.position.y=-.5,r.castShadow=r.receiveShadow=!0;let o=new k;return o.add(r),o}function Fy(n={}){let t=new k,e=n.r||28,i=n.h||36;return Ke(new De(e,i,7),"#b9cfe0",0,i/2,0,t),Ke(new De(e*.45,i*.45,7),"#ffffff",0,i*.775+.02,0,t),t}function zy(n={}){let t=n.r||2.5,e=Ls(n.seed||3),i=new Ce,s=6+Math.floor(e()*5);for(let c=0;c<s;c++){let l=(c+ln(-.25,.25,e))/s*ye*2,h=ln(.6,1,e);c?i.lineTo(Math.cos(l)*h,Math.sin(l)*h):i.moveTo(Math.cos(l)*h,Math.sin(l)*h)}let r=new $e(i,{depth:.28,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});r.rotateX(-ye/2);let o=new k,a=Ke(r,"#f7fbff",0,0,0,o);return a.scale.set(t,1,t),sn(o,c=>{a.position.y=Math.sin(c*1.1+t)*.06-.04})}function By(n={}){let t=new k,e=Ls(n.seed||5),i=new ns(1,1),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=ln(.8,1.12,e);s.setXYZ(r,s.getX(r)*o,Math.max(s.getY(r)*o*1.3,-.3),s.getZ(r)*o)}return i.computeVertexNormals(),Ke(i,"#d9ecf7",0,0,0,t).scale.setScalar(n.s||5),t}function Gy(){let n=new k,t=Un(n,0,0,0,-ye/2,.9),e="#f4efe1";hn(.62,e,0,.95,0,t).scale.set(1.45,.92,.92),hn(.36,e,.95,1.18,0,t),hn(.17,e,1.27,1.1,0,t),hn(.06,"#2a2a33",1.43,1.13,0,t);for(let i of[-.15,.15])hn(.045,"#2a2a33",1.18,1.3,i,t),hn(.09,e,.86,1.48,i*1.6,t);for(let[i,s]of[[.55,.3],[.55,-.3],[-.55,.3],[-.55,-.3]])tn(.16,.18,.6,e,i,0,s,t,7);return n}function ky(n={}){let t=new k,e=Ls(n.seed||11),i=new De(.07,1.5,3);i.translate(0,.75,0);let s=new De(.13,.55,5);s.translate(0,.27,0);let r=[];for(let o=0;o<9;o++){let a={a:ln(0,6.3,e),lean:ln(.12,.45,e),h:ln(.7,1.15,e),ph:ln(0,6.3,e)},c=Un(t,Math.cos(a.a)*.08,0,Math.sin(a.a)*.08),l=new At(i,Dn(o%3?"#a9b85e":"#c9bb7c"));if(l.scale.y=a.h,l.castShadow=!0,c.add(l),o<4){let h=new At(s,Dn("#a5825a"));h.position.y=1.5*a.h,c.add(h)}a.piv=c,r.push(a)}return sn(t,o=>r.forEach(a=>{let c=Math.sin(o*1.2+a.ph)*.06;a.piv.rotation.set(Math.sin(a.a)*a.lean+c,0,Math.cos(a.a)*a.lean+c*.5)}))}function Nd(n,t,e=1.3,i=.85){let s=[];for(let r=0;r<10;r++){let o=r/10*ye*2,a=n*ln(.75,1.1,t);s.push([Math.cos(o)*a*e,Math.sin(o)*a*i])}return s}function Rh(n,t,e,i,s){let r=new Ce;n.forEach(([c,l],h)=>h?r.lineTo(c,-l):r.moveTo(c,-l));let o=new $e(r,{depth:i,bevelEnabled:!1});o.rotateX(-ye/2);let a=new At(o,Array.isArray(t)?t.map(c=>Dn(c)):Dn(t));return a.position.y=e,a.receiveShadow=!0,s.add(a),a}function Vy(n={}){let t=new k;return Rh(Nd(n.r||3,Ls(n.seed||2)),"#8fae5a",0,.05,t),t}function Wy(n={}){let t=new k,e=n.r||10,i=Ls(n.seed||4);Rh(Nd(e,i,1.3,.9),["#a89a74","#8f8466"],-.3,.3,t);let s=[],r=[];for(let o=0;o<=12;o++){let a=-e*.8+o/12*e*1.5,c=Math.sin(o*.6)*e*.25,l=.5+o*.05;s.push([c-l,a]),r.unshift([c+l,a])}return Rh(s.concat(r),"#86a9d0",0,.02,t),t}function Xy(){let n=new k,t=Un(n,0,0,0,-ye/2,.45);tn(.025,.025,.9,"#3a3a3a",.08,0,0,t,4),tn(.025,.025,.9,"#3a3a3a",-.08,0,0,t,4),hn(.34,"#ffffff",0,1.08,0,t,9,7).scale.set(1.55,.82,.78),Ke(new De(.16,.5,5),"#ffffff",-.6,1.1,0,t).rotation.z=ye/2+.3;let e=Ke(new Bt(.07,.09,.55,6),"#ffffff",.48,1.32,0,t);e.rotation.z=-.7;let i=Ke(new Bt(.06,.07,.55,6),"#ffffff",.62,1.72,0,t);return i.rotation.z=.35,hn(.12,"#ffffff",.56,2,0,t,7,5),Ke(new De(.045,.5,4),"#f2c04b",.86,1.98,0,t).rotation.z=-ye/2-.1,sn(n,s=>{t.rotation.y=-ye/2+Math.sin(s*.35)*.35})}function qy(n={}){let t=new k,e=Un(t,0,.08,0,-ye/2,.45),i=n.color||"#d9534a";hn(.17,i,0,0,0,e,8,5).scale.set(1.25,.5,1);for(let s of[-1,1]){hn(.07,i,.16,.04,s*.17,e,6,4).scale.set(1.2,.8,.8);for(let r=0;r<3;r++){let o=mt(.03,.03,.14,"#7a2a1e",-.05+r*.06,-.045,s*.2,e);o.rotation.x=s*.5}}return hn(.03,"#1d2230",.12,.09,.06,e,5,4),hn(.03,"#1d2230",.12,.09,-.06,e,5,4),sn(t,s=>{let r=Math.sin(s*.7);e.position.x=r*.25,e.position.y=.08+Math.abs(Math.sin(s*9))*.01})}function Yy(){let n=new k,t=.8,e=new At(new es(.16*t,12),new de({color:"#3d2f22"}));e.rotation.x=-ye/2,e.position.y=.005,n.add(e);let i=Un(n,0,0,0,0,t);hn(.16,"#b0604a",0,0,0,i,8,6).scale.set(1,1.3,1);for(let s=0;s<6;s++){let r=s/6*ye*2,o=mt(.04,.04,.42,"#c0705a",Math.cos(r)*.16,-.16,Math.sin(r)*.16,i);o.rotation.y=-r,o.rotation.x=.9}return sn(n,s=>{let r=s*.25%1,o=r<.6?Math.sin(r/.6*ye):0;i.position.y=(-.25+o*.45)*t,i.visible=o>.05,i.rotation.y=s*.6})}var Ud={회색:["#b9c9d8","#a9b9c8"],주황:["#f08a5a","#e07a4a"],노랑:["#f2c04b","#d9a93a"],하늘:["#9fb8d0","#8fa8c0"]};function Hd(n="회색"){let[t,e]=Ud[n]||Ud.회색,i=new k,s=hn(.2,t,0,0,0,i,7,5);s.scale.set(1.9,.7,.55),Ke(new De(.14,.3,4),e,-.42,0,0,s,!1).rotation.z=ye/2;let r=new k;return i.rotation.y=-ye/2,r.add(i),r.scale.setScalar(.3),r}function Od(n={}){let t=new k,e=Hd(n.kind);return t.add(e),n.jump?sn(t,i=>{let s=i*.55%2.6,r=s<1?Math.sin(s*ye):-1;e.visible=r>0,e.position.set(0,r*.6,-.5+s*.45),e.rotation.x=-(.5-Math.min(s,1))*1.5}):sn(t,i=>{e.position.y=Math.sin(i*2)*.03,e.rotation.y=Math.sin(i*3)*.12}),t}function Fd(){let n=new k,t=Un(n,0,0,0,-ye/2,.7),e=new je(.5,14,10);Ke(e,"#24395f",0,0,0,t).scale.set(1.6,.5,.42),Ke(e,"#c9d3de",0,-.08,0,t).scale.set(1.45,.34,.38);let r=Ke(new De(.28,.5,4),"#24395f",-.92,0,0,t);r.rotation.z=ye/2,r.scale.set(1,1,.25),Ke(new De(.12,.34,3),"#24395f",.1,.26,0,t);for(let o=0;o<3;o++)mt(.06,.06,.06,"#f2c230",-.35-o*.15,.11,0,t);return sn(n,o=>{r.rotation.x=Math.sin(o*6)*.3})}function Zy(n={}){let t=new k,e=n.n||(n.tuna?14:30),i=n.r||(n.tuna?4:2.5),s=n.h||2,r=[],o=Ls(9);for(let a=0;a<e;a++){let c=n.tuna?Fd():Hd(a%3?"회색":"주황");n.tuna&&c.scale.setScalar(ln(.85,1.25,o)),t.add(c),r.push({f:c,r:ln(i*.3,i,o),y:ln(.3,s,o),w:ln(.35,.6,o)*(a%5?1:-1),ph:ln(0,6.3,o)})}return sn(t,a=>r.forEach(c=>{let l=c.ph+a*c.w;c.f.position.set(Math.cos(l)*c.r,c.y+Math.sin(a+c.ph)*.1,Math.sin(l)*c.r),c.f.rotation.y=Math.atan2(-Math.sin(l)*Math.sign(c.w),Math.cos(l)*Math.sign(c.w))}))}function Jy(n={}){let t=new k,e=n.r||10,i=Ls(n.seed||6),s=new At(new es(e,24),Dn("#e2cb8e"));s.rotation.x=-ye/2,s.receiveShadow=!0,t.add(s);for(let o=0;o<14;o++){let a=ln(0,6.3,i),c=ln(e*.45,e*.9,i);Ke(new cc(ln(.35,.8,i),0),"#8f8a80",Math.cos(a)*c,.1,Math.sin(a)*c,t).scale.y=.6}let r=[];for(let o=0;o<16;o++){let a=ln(0,6.3,i),c=ln(e*.45,e*.9,i),l=ln(1.6,3.2,i),h=Un(t,Math.cos(a)*c,0,Math.sin(a)*c);tn(.07,.12,l,o%2?"#4f9a5a":"#6fae4a",0,0,0,h,5),r.push({piv:h,ph:ln(0,6,i)})}return sn(t,o=>r.forEach(a=>{a.piv.rotation.z=Math.sin(o*.9+a.ph)*.08,a.piv.rotation.x=Math.cos(o*.7+a.ph)*.05}))}function $y(n={}){let t=new k,e=n.s||2,i=new Ee({color:"#f4f6fa",transparent:!0,opacity:.55,depthWrite:!1});return[[0,1,0,2.4],[2.4,.9,.8,2],[-2.4,.8,-.4,2.1],[1,1.2,-1.6,1.8],[-1,1,1.5,1.9],[3.8,.7,-.8,1.5],[-3.8,.6,.8,1.6]].forEach(([s,r,o,a])=>{let c=new At(new je(a*e,10,8),i);c.position.set(s*e,r*e,o*e),c.scale.y=.55,t.add(c)}),sn(t,s=>{t.position.x=Math.sin(s*.15)*e*.6})}var Bi="#ffffff";function zd(){let n=new k;return mt(1.4,.72,.75,Bi,0,0,0,n),n}function Ky(n={}){let t=new k;return mt(.5,.5,.5,n.color||ce.chair[0],0,0,0,t),t}function Bd(n={}){let t=zd();if(mt(.5,.5,.5,n.chairColor||ce.chair[1],0,0,.75,t),n.monitor!==!1&&(Ph(t,.8,.5,0,1.05,-.18),mt(.08,.2,.08,"#9aa3b0",0,.72,-.2,t)),n.worker!==!1){let e=Be({pose:"sit",seat:.5,color:n.color||ce.clothes[0]});e.position.z=.78,e.rotation.y=ye,t.add(e)}return t}function Qy(n={}){let t=new k,e=n.L||3.6,i=1.2;mt(e,.74,i,ce.wood,0,0,0,t);for(let s=-e/2+.6;s<e/2-.3;s+=1)for(let r of[-i/2-.45,i/2+.45])mt(.48,.5,.48,"#2c3e8f",s,0,r,t);return t}function jy(){let n=new k;tn(.6,.6,.72,ce.wood,0,0,0,n,14);for(let t=0;t<3;t++)mt(.5,.45,.5,"#3fb4cf",Math.cos(t*2.1)*1.05,0,Math.sin(t*2.1)*1.05,n);return n}function Gd(n={}){let t=new k,e=n.color||"#e9dfc6";return mt(.85,.42,.85,e,0,0,0,t),mt(.85,.78,.18,e,0,0,-.34,t),t}function tx(){let n=new k;return["#9a9a9e","#f0b733","#e6dccb","#bdb8ae"].forEach((e,i)=>{let s=(i-1.5)*1.15;mt(1.1,.42,.9,e,s,0,0,n),mt(1.12,.8,.22,e==="#f0b733"?"#e6dccb":e,s,0,-.4,n)}),n}function ex(n={}){let t=new k,e=n.L||2.8,i="#c9955f",s="#c9cbcf";mt(e+1.4,1.1,.1,i,0,0,-.42,t);for(let r of[-(e/2+.35),e/2+.35])mt(.7,.55,.73,i,r,0,0,t);return mt(e,.4,.73,i,0,0,0,t),mt(e,.12,.7,s,0,.4,.015,t),mt(e,.38,.2,s,0,.62,-.27,t),n.table!==!1&&(mt(1.8,.42,.65,xc("#d6eef5",.55),0,0,1.15,t),Dd(t,-.7,2.1),Dd(t,.7,2.1)),t}function Dd(n,t,e){let i=Gd();i.position.set(t,0,e),i.rotation.y=ye,n.add(i)}function nx(n={}){let t=new k,e=n.L||4,i="#c9955f",s="#2b2f36";mt(e,.06,.7,i,0,1.02,0,t),mt(e,.3,.1,i,0,1.02,-.32,t);for(let r=-e/2+.1;r<e/2;r+=1.2)mt(.07,1.02,.07,s,r,0,-.3,t);mt(e,.05,.07,s,0,.3,-.3,t);for(let r=-e/2+.45;r<e/2-.2;r+=.85)tn(.2,.2,.72,"#f7f7f5",r,0,.6,t,16);return t}function ix(n={}){let t=new k,e=n.w||2.2,i=n.d||2.2,s=Bi,r=1.6;mt(e,r,.14,s,0,0,-i/2,t),mt(.14,r,i,s,-e/2,0,0,t),mt(.14,r,i,s,e/2,0,0,t);let o=Bd({worker:n.worker!==!1});return o.position.z=-i/2+.45,t.add(o),t}function sx(){let n=new k;return mt(3,.95,.8,"#6f7681",0,0,-.2,n),mt(3,1.2,.4,"#5d6470",0,0,.4,n),mt(3.1,.05,1.3,"#f2f4f7",0,1.2,0,n),mt(.5,.32,.05,"#1d2430",0,1.29,-.2,n),n}function rx(){let n=new k,t="#efe6d6";tn(.34,.34,.06,Bi,0,.7,0,n,16),tn(.04,.04,.7,"#c9d1dc",0,0,0,n,6);for(let e of[-.75,.75]){let i=Un(n,0,0,e,e>0?ye:0);mt(.62,.55,.6,t,0,0,0,i),mt(.62,.42,.1,t,0,.41,-.28,i)}return n}function ox(n={}){let t=new k,e=n.L||3;return mt(e,.88,.65,"#f6f7f8",0,0,0,t),mt(e,.04,.67,"#e4e1da",0,.88,0,t),mt(.8,.03,.4,Dn("#8d949c"),-e/2+1.4,.9,.05,t),mt(e,.05,.3,"#f6f7f8",0,1.9,-.17,t),t}function ax(){let n=new k;return mt(.8,1.8,.75,"#5f646b",0,0,0,n),mt(.04,.7,.04,"#c9d1dc",.3,.9,.39,n),n}function cx(){let n=new k;return mt(.4,1.25,.4,"#f6f7f8",0,0,0,n),mt(.2,.08,.05,"#2f6fb8",0,.95,.21,n),n}function lx(){let n=new k;tn(.42,.42,.04,"#f6f7f8",0,.7,0,n,18),tn(.06,.06,.7,"#f6f7f8",0,0,0,n,8);for(let[t,e]of[[.75,0],[-.75,0],[0,.75],[0,-.75]])mt(.44,.06,.44,"#9aa0a8",t,.4,e,n),mt(.4,.4,.4,"#d8b88c",t,0,e,n),mt(e?.44:.06,.32,t?.44:.06,"#f6f7f8",t*1.27,.46,e*1.27,n);return n}function hx(){let n=new k;mt(4.4,3.4,.5,"#eef0e2",0,0,0,n);let t=new At(new Te(3.4,2),new de({color:"#c9b8f0"}));return t.position.set(0,2.1,.26),n.add(t),n}var Ps="#2f3540",kd="#4a5160",Qr="#aeb6bf";function fx(){let n=new k;mt(.76,.22,1.9,Ps,0,0,0,n),mt(.56,.03,1.6,kd,0,.22,.05,n);for(let t of[-.34,.34])mt(.08,1.25,.1,Qr,t,0,-.9,n);return mt(.8,.1,.35,Ps,0,1.25,-.88,n),n}function ux(){let n=new k;mt(.24,.12,1.1,Ps,0,0,0,n),mt(.12,.6,.12,Qr,0,.12,.3,n),mt(.36,.08,.45,Ps,0,.72,.27,n),mt(.12,.85,.12,Qr,0,.12,-.4,n),mt(.6,.05,.18,Ps,0,.97,-.45,n);let t=Ke(new Bt(.25,.25,.08,14),"#c94b4b",0,.35,-.1,n);return t.rotation.z=ye/2,n}function dx(){let n=new k;mt(.45,.1,1.8,Ps,0,.4,0,n);for(let t of[-.7,.7])mt(.15,.4,.1,Qr,0,0,t,n);return n}function px(){let n=new k;for(let t of[-1.45,1.45])mt(.1,2.1,2.6,Qr,t,0,0,n);mt(2.9,.06,2.6,Qr,0,2.1,0,n),mt(2.3,1.1,.5,Ps,0,0,-1,n),mt(1.2,.12,1.2,kd,0,.35,.2,n);for(let t of[-1.05,1.05])mt(.1,.05,1.8,Ps,t,1.45,.1,n);return n}function mx(){let n=new k;mt(2.4,.86,.75,Bi,0,0,0,n),mt(2.5,.05,.82,"#2b3550",0,.86,0,n);let t=Un(n,-.5,.91,0);mt(.2,.06,.2,"#2b3550",0,0,0,t),tn(.03,.03,.28,"#d0d0d0",0,.06,0,t,6).rotation.z=.3,tn(.05,.035,.15,"#2b3550",.05,.31,0,t,6),[["#e2484d",.2],["#2f9e9a",.45],["#f2c04b",.7]].forEach(([i,s])=>tn(.05,.06,.18,xc(i,.85),s,.91,0,n,8));let e=Be({color:Bi,hair:ce.hairDark});return e.position.z=.7,e.rotation.y=ye,n.add(e),n}function gx(){let n=new k;mt(1.6,.7,.8,"#5a6170",0,0,0,n),mt(1.5,.9,.7,xc("#9fd8f2",.5),0,.7,0,n);for(let e=0;e<3;e++)Ke(new De(.06,.6,4),"#4f9a6a",-.45+e*.45,1,-.1,n);let t=Od({kind:"주황"});return t.position.y=1.2,n.add(t),sn(n,e=>{t.position.x=Math.sin(e*.8)*.5,t.rotation.y=Math.cos(e*.8)>0?ye/2:-ye/2})}function Vd(n={}){let t=new k,e=.9,i=2.4,s=1.25,r=Kr((f,g,_)=>{},128,256),o=r.userData.canvas,a=o.getContext("2d"),c=()=>{a.fillStyle="#1d2740",a.fillRect(0,0,128,256);for(let f=0;f<14;f++){a.fillStyle="#2c3a5e",a.fillRect(10,8+f*17.5,108,12);for(let g=0;g<6;g++)a.fillStyle=Math.random()<.6?"#5fe0f5":"#7fe08a",a.fillRect(18+g*12,11+f*17.5,6,6)}r.needsUpdate=!0};c();let l=Dn("#1d2740"),h=Dn("#2b3550"),d=new de({map:r});if(Ke(new Me(e,i,s),[l,l,h,l,d,l],0,i/2,0,t),mt(e+.04,.1,s+.06,"#2b3550",0,i,0,t),mt(e*.32,.1,s+.06,ce.yellow,0,i+.08,0,t),n.no){let f=Kr((_,p,m)=>{_.fillStyle="#fff",_.fillRect(0,0,p,m),_.fillStyle="#1d2740",_.font='900 62px "Noto Sans KR",sans-serif',_.textAlign="center",_.textBaseline="middle",_.fillText(String(n.no).padStart(2,"0"),64,52)},128,96),g=new At(new Te(.6,.45),new de({map:f}));g.position.set(0,i-.35,s/2+.015),t.add(g)}let u=0;return sn(t,f=>{f-u>.6&&(u=f,c())})}function _x(n={}){let t=new k,e=n.n||6,i=.5,s=0;for(let[r,o]of[[-1.9,0],[1.9,ye]])for(let a=0;a<e;a++){let c=Vd({no:++s});c.position.set((a-(e-1)/2)*(.9+i),0,r),c.rotation.y=o,t.add(c)}for(let r of[-.7,0,.7]){let o=new At(new Me(e*1.4,.03,.14),new de({color:"#53d6ff"}));o.position.set(0,.02,r),t.add(o)}return t}function yx(){let n=new k;mt(4,.75,1,Bi,0,0,0,n);for(let e of[-1,1])Ph(n,1.5,.95,e,1.45,-.2,Ly),mt(.1,.5,.1,"#9aa3b0",e,.75,-.25,n);let t=Be({pose:"sit",seat:.5,color:Bi});return t.position.z=1.2,t.rotation.y=ye,n.add(t),n}function xx(n={}){let t=new k,e=Dn("#dfe4ea"),i=n.image?new lc().load(n.image):Kr((s,r,o)=>{s.fillStyle="#ffffff",s.fillRect(0,0,r,o),s.fillStyle="#2c3e8f",s.fillRect(0,0,r,220),s.fillStyle="#fff",s.font='900 58px "Noto Sans KR",sans-serif',s.fillText("기업 이름",34,130),s.fillStyle="#2c3e8f",s.font='700 36px "Noto Sans KR",sans-serif',["주요 기술","제품·서비스","실증 사례"].forEach((a,c)=>s.fillText(a,34,330+c*230)),s.fillStyle="#e6ebf2";for(let a=0;a<3;a++)s.fillRect(34,360+a*230,r-68,140);s.fillStyle="#ef7a32",s.fillRect(0,o-40,r,40)},410,1120);return i.colorSpace=ke,Ke(new Me(.82,2.24,.05),[e,e,e,e,new de({map:i}),e],0,1.3,0,t),mt(.7,.06,.36,"#9aa3b0",0,0,0,t),t}var Ah={스타트업:"#e0702a",입주기업:"#2c3e8f",입주가능:"#6fa82e",앵커기업:"#ef7a32",KMI:"#2f6fb8"};function vx(n={}){let t=new k,e=Ah[n.kind]||Ah.입주기업,i=Un(t,-.55,0,0);mt(1.1,2.15,.26,e,.55,0,0,i);for(let c of[.16,-.16])hn(.06,"#e7e9ee",.98,1.05,c,i,8,6);let s=n.label||"000 기업명",r=document.createElement("canvas");r.width=512,r.height=128;let o=r.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,128),o.fillStyle="#fff",o.font='900 56px "Noto Sans KR",sans-serif',o.textBaseline="middle",o.fillText(s,22,66);let a=new zi(r);a.colorSpace=ke;for(let[c,l]of[[.1,0],[-.1,ye]]){let h=new At(new Te(2,.5),new de({map:a}));h.position.set(.25,2.55,c),h.rotation.y=l,t.add(h)}return t.userData.open=0,sn(t,(c,l)=>{let h=n.auto?c%6<3?1:0:t.userData.open;i.userData.a=(i.userData.a||0)+(h-(i.userData.a||0))*Math.min(1,l*4),i.rotation.y=-i.userData.a*1.45})}function Ex(){let n=new k,t=2.6,e=2.2;return mt(t,2.7,e,Bi,0,0,0,n),mt(t-.9,2.1,.08,"#5d6b82",0,0,e/2,n),mt(t-1.1,2,.05,Dn("#c9d1dc"),0,.05,e/2+.05,n),mt(.02,2,.06,"#9aa3b0",0,.05,e/2+.06,n),n}function Mx(n={}){let t=new k,e=n.L||5,i=2.7,s=7,r="#cfd6e0";mt(e,.3,i,r,0,0,0,t);for(let o=0;o<s;o++){let a=-e/2+e*(o+.5)/s;mt(e/s,.3+(o+1)*.18,i/2,r,a,0,-i/4,t),mt(e/s,.3+(s-o)*.18,i/2,r,a,0,i/4,t)}return t}function bx(){let n=new k;mt(2.6,2.6,.14,"#7d8596",0,0,0,n);for(let t=1;t<4;t++)mt(2.6,.05,.18,"#c3cad6",0,t*.62,0,n);return n}function Sx(){let n=new k;return mt(1.2,1.1,.5,"#c8a46a",0,0,0,n),mt(.02,.9,.02,"#8a6a3a",0,.1,.26,n),n}function Tx(n={}){let t=new k;return mt(n.L||4,n.h||2.4,.14,Bi,0,0,0,t),t}var Ft=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),$n=ce.clothes;var YE=[Ft("person.stand","사람","서 있는 사람","미래상 · 층별 안내","키 1.7m. 옷 색을 바꿔 씀",Be,[{label:"파랑",o:{color:$n[0]}},{label:"주황",o:{color:$n[1]}},{label:"남색",o:{color:$n[2]}},{label:"청록",o:{color:$n[3]}},{label:"빨강",o:{color:$n[4]}},{label:"연두",o:{color:$n[5]}},{label:"흰색",o:{color:$n[6]}}]),Ft("person.walk","사람","걷는 사람","층별 안내","다리를 번갈아 내딛음. 장면에서는 정해진 길을 따라 이동",n=>Be({...n,pose:"walk"}),[{label:"파랑",o:{color:$n[0]}},{label:"주황",o:{color:$n[1]}},{label:"연두",o:{color:$n[5]}}]),Ft("person.run","사람","달리는 사람","층별 안내(체력단련실)","제자리 달리기",n=>Be({...n,pose:"run"}),[{label:"빨강",o:{color:$n[4]}}]),Ft("person.sit","사람","앉은 사람","미래상 · 층별 안내","앉는 높이 0.45m 기준. 몸을 조금씩 돌림. o.chair로 의자(사무 의자) · 벤치를 함께 놓음",n=>Be({...n,pose:"sit"}),[{label:"파랑",o:{color:$n[0]}},{label:"흰색",o:{color:$n[6]}},{label:"의자에 앉음",o:{color:$n[0],chair:!0}},{label:"벤치에 앉음",o:{color:$n[1],chair:"벤치"}}]),Ft("person.bow","사람","인사하는 사람","층별 안내(입주기업 문 앞)","허리 숙여 인사를 되풀이",n=>Be({...n,pose:"bow"}),[{label:"남색",o:{color:$n[2]}}]),Ft("person.worker","사람","작업자(안전모)","미래상(부두·위판장)","안전모 색을 고름",n=>Be({color:ce.orange,helmet:"#ffffff",...n}),[{label:"흰 안전모",o:{helmet:"#ffffff"}},{label:"노란 안전모",o:{helmet:ce.yellow,color:ce.yellow}}]),Ft("person.inspector","사람","검수원(태블릿)","미래상(어획량 자원관리)","노란 안전모와 태블릿",n=>Be({color:ce.navy,helmet:ce.yellow,tablet:!0,...n})),Ft("person.researcher","사람","연구원","미래상(해양바이오 연구동)","흰 옷과 머리카락",n=>Be({color:Bi,...n}),[{label:"검은 머리",o:{hair:ce.hairDark}},{label:"갈색 머리",o:{hair:ce.hairBrown}}]),Ft("person.swim","사람","수영객","미래상(해양관광)","수영복 두 가지",n=>Be({color:ce.red,...n}),[{label:"하의만",o:{swim:1}},{label:"전신",o:{swim:2,color:ce.teal}}]),Ft("person.surfer","사람","서퍼(보드 포함)","미래상(해양관광)","보드 길이 2.1m. 파도에 흔들림",Uy),Ft("person.diver","사람","다이버","미래상(해양관광)","물속 자세와 올라가는 물방울",Iy),Ft("nature.coneTree","자연","나무(원뿔형)","미래상 · 층별 안내 배경","높이 약 4.2m. 잎 색 세 가지",Dy,[{label:"초록",o:{leaf:ce.leaf[0]}},{label:"짙은 초록",o:{leaf:ce.leaf[1]}},{label:"연한 초록",o:{leaf:ce.leaf[2]}}]),Ft("nature.roundTree","자연","나무(둥근 잎)","층별 안내 조경","높이 약 6m",Ny,[{label:"초록",o:{leaf:ce.leafRound[0]}},{label:"연두",o:{leaf:ce.leafRound[1]}}]),Ft("nature.sea","자연","바다(물결)","미래상 · 층별 안내","크기를 정해 깔고 물결이 움직임. 기본 30×30m",Hy),Ft("nature.island","자연","섬","미래상","수면 위 0.8m, 옆면 모래색. 기본 반지름 10m",Oy,[{label:"작은 섬",o:{r:6,seed:1}},{label:"큰 섬",o:{r:12,seed:2}}]),Ft("nature.tidalFlat","자연","갯벌과 갯골","미래상(습지·블루카본)","갯벌 바닥과 굽은 물길",Wy),Ft("nature.saltMarsh","자연","염생식물 군락","미래상(습지)","갯벌 위 풀밭",Vy),Ft("nature.reeds","자연","갈대 덤불","미래상(습지)","높이 1.5~2m. 바람에 흔들림",ky),Ft("nature.egret","자연","백로","미래상(습지)","키 약 0.95m. 고개를 천천히 돌림",Xy),Ft("nature.crab","자연","게","미래상(갯벌)","폭 약 0.25m. 옆걸음",qy,[{label:"빨강",o:{color:"#d9534a"}},{label:"주황",o:{color:"#e07a3c"}}]),Ft("nature.octopus","자연","낙지","미래상(갯벌)","구멍을 드나듦",Yy),Ft("nature.fish","자연","물고기","미래상(양식장·습지)","길이 약 0.4m",Od,[{label:"회색",o:{kind:"회색"}},{label:"주황",o:{kind:"주황"}},{label:"노랑",o:{kind:"노랑"}},{label:"뛰어오르기",o:{kind:"하늘",jump:!0}}]),Ft("nature.school","자연","물고기 떼","미래상(양식장)","반지름 안에서 돎. 기본 30마리",Zy,[{label:"작은 물고기",o:{}},{label:"참다랑어",o:{tuna:!0}}]),Ft("nature.tuna","자연","참다랑어","입주기업 장면(아가비타)","길이 약 1.4m",Fd),Ft("nature.seabed","자연","해저면","미래상(양식장 물속)","모래 바닥 · 바위 · 흔들리는 해초",Jy),Ft("nature.fog","자연","해무","미래상(AI 해양감시)","천천히 흘러감",$y),Ft("nature.snowMountain","자연","설산","미래상(북극항로)","배경용. 기본 높이 36m",Fy),Ft("nature.iceberg","자연","빙산","미래상(북극항로)","배경용. 기본 지름 약 10m",By),Ft("nature.iceFloe","자연","유빙","미래상(북극항로)","물에 뜬 얼음 조각. 기본 지름 약 4m",zy,[{label:"모양 1",o:{seed:3}},{label:"모양 2",o:{seed:8,r:1.6}}]),Ft("nature.polarBear","자연","북극곰","미래상(북극항로)","몸길이 약 2.3m",Gy),Ft("office.desk","사무·실내","책상","층별 안내","1.4 × 0.75m, 높이 0.72m",zd),Ft("office.chair","사무·실내","간이 의자","층별 안내","0.5m 상자형. 색 네 가지",Ky,ce.chair.map((n,t)=>({label:["남색","청록","주황","하늘"][t],o:{color:n}}))),Ft("office.workDesk","사무·실내","근무 자리","미래상 · 층별 안내","책상 · 의자 · 화면 · 근무자 한 벌",Bd,[{label:"근무자 있음",o:{}},{label:"빈자리",o:{worker:!1}}]),Ft("office.cubicle","사무·실내","칸막이 자리","층별 안내(7층 KMI 셀)","높이 1.6m 칸막이, 앞쪽 트임",ix),Ft("office.meeting","사무·실내","회의 탁자","층별 안내(회의실·704호)","나무 탁자와 양쪽 의자. 기본 길이 3.6m",Qy,[{label:"3.6m",o:{L:3.6}},{label:"6m",o:{L:6}}]),Ft("office.lounge","사무·실내","라운지 탁자","층별 안내(휴게실)","둥근 탁자와 소파 의자 셋",jy),Ft("office.armChair","사무·실내","1인 소파 의자","층별 안내(코지라운지)","등받이가 뒤(-Z)",Gd),Ft("office.moduleSofa","사무·실내","모듈 소파","층별 안내(4층 코지라운지)","회색·노랑·베이지 네 칸",tx),Ft("office.builtinSofa","사무·실내","붙박이 소파","층별 안내(4층 코지라운지)","나무 상자 사이 소파, 앞에 유리 탁자와 1인 의자",ex,[{label:"탁자 포함",o:{}},{label:"소파만",o:{table:!1}}]),Ft("office.standingDesk","사무·실내","스탠딩 데스크","층별 안내(4층 창가)","상판 높이 1.02m, 높은 의자",nx),Ft("office.infoDesk","사무·실내","안내데스크","층별 안내(1층 로비)","앞이 높은 2단 카운터",sx),Ft("office.cafe","사무·실내","카페 탁자","층별 안내(1층 카페)","둥근 탁자와 의자 둘",rx),Ft("office.sink","사무·실내","탕비실 싱크대","층별 안내(탕비실)","긴 싱크대와 위 선반. 기본 3m",ox),Ft("office.fridge","사무·실내","냉장고","층별 안내(탕비실)","높이 1.8m",ax),Ft("office.purifier","사무·실내","정수기","층별 안내(탕비실)","높이 1.25m",cx),Ft("office.pantryTable","사무·실내","탕비실 탁자","층별 안내(탕비실)","둥근 탁자와 의자 넷",lx),Ft("office.led","사무·실내","대형 화면 벽","층별 안내(1층 로비)","화면 3.4 × 2.0m",hx),Ft("office.treadmill","사무·실내","러닝머신","층별 안내(체력단련실)","길이 1.9m",fx),Ft("office.bike","사무·실내","실내 자전거","층별 안내(체력단련실)","",ux),Ft("office.bench","사무·실내","운동 벤치","층별 안내(체력단련실)","",dx),Ft("office.weight","사무·실내","웨이트 기구","층별 안내(체력단련실)","틀 높이 2.1m",px),Ft("office.lab","사무·실내","실험대","미래상(해양바이오 연구동)","현미경 · 시약병 · 연구원",mx),Ft("office.tank","사무·실내","연구용 수조","미래상(해양바이오 연구동)","받침 위 수조, 물고기가 오감",gx),Ft("office.rack","사무·실내","서버 랙","미래상 · 층별 안내(전산실)","높이 2.4m. 표시등이 깜빡임",Vd,[{label:"번호 없음",o:{}},{label:"번호 01",o:{no:1}}]),Ft("office.serverRoom","사무·실내","서버실(랙 12대)","층별 안내(1층 전산실)","두 줄 마주 보기, 가운데 냉복도",_x),Ft("office.control","사무·실내","관제석","층별 안내(1층 전산실)","책상 · 화면 둘 · 근무자",yx),Ft("office.banner","사무·실내","전시 배너","층별 안내(입주기업 문 옆)","높이 약 2.4m. 기업 배너 그림을 넣어 씀",xx),Ft("office.door","사무·실내","방 문(문패)","층별 안내","문 색은 공간 종류에 따름",vx,Object.keys(Ah).map(n=>({label:n,o:{kind:n,label:n==="KMI"?"701 KMI":n==="입주가능"?"406 입주 가능":"000 "+n,auto:!0}}))),Ft("office.elevator","사무·실내","엘리베이터","층별 안내","승강로와 문",Ex),Ft("office.stairs","사무·실내","계단(꺾인 계단)","층별 안내(코어)","한쪽은 오르고 반대쪽은 내려옴",Mx),Ft("office.shutter","사무·실내","고속 셔터 문","층별 안내(1층 연구실 복도)","2.6 × 2.6m",bx),Ft("office.cabinet","사무·실내","나무 수납장","층별 안내(7층 KMI)","1.2 × 0.5m, 높이 1.1m",Sx),Ft("office.partition","사무·실내","칸막이 벽","층별 안내","두께 0.14m, 높이 2.4m",Tx,[{label:"높이 2.4m",o:{}},{label:"높이 1.6m",o:{h:1.6}}])],Si={put:Ke,B:mt,C:tn,S:hn,G:Un,rnd:ln,seeded:Ls,addTick:sn,glass:xc,tex:Kr,mat:Dn,screen:Ph};var{put:we,B:K,C:he,S:li,G:Nn,seeded:vc,addTick:Ne,tex:Bo}=Si,It=Math.PI,ii=n=>new de({color:n});function Pe(n,t,e,i=-It/2,s={}){let r=e/t,o=s.W?s.W/s.W0:r,a=s.H?s.H/s.H0:o*(s.k||1),c=new k;return n.rotation.y+=i,n.scale.multiply(new S(r,a,o)),c.add(n),c.userData.s={x:r,y:a,z:o},c.userData.scale=a,c}var Ih=(n,t)=>{let e=t.userData.s,i=Math.abs(Math.sin(n.rotation.y))>.5;return n.scale.multiply(new S(1/(i?e.z:e.x),1/e.y,1/(i?e.x:e.z))),n},sr=["#ef7a32","#2f9e9a","#3b4f9a","#f2c04b","#7fae3b","#c94c6a","#5aa7d9"],Wd={};function qd(n){return Wd[n]||(Wd[n]=new Ee({map:Bo((t,e,i)=>{t.fillStyle=n,t.fillRect(0,0,e,i),t.fillStyle="rgba(0,0,0,.13)";for(let s=4;s<128;s+=9)t.fillRect(s,0,3,64);t.fillStyle="rgba(255,255,255,.18)",t.fillRect(0,0,128,4)},128,64)}))}var wx={"20ft":[6.058,2.591,2.438],"40ft":[12.192,2.591,2.438]};function Uh(n={}){let[t,e,i]=wx[n.size||"20ft"],s=new k,r=new At(new Me(i,e,t),qd(n.color||sr[0]));return r.position.y=e/2,r.castShadow=r.receiveShadow=!0,s.add(r),s}var Dh=new Me(2.05,.86,1.12),Nh=n=>qd(sr[Math.floor(n()*sr.length)]),Rx=(()=>{let n=new Ce;return n.moveTo(-8.4,-2.3),n.lineTo(4.6,-2.3),n.quadraticCurveTo(7.6,-2.1,8.9,0),n.quadraticCurveTo(7.6,2.1,4.6,2.3),n.lineTo(-8.4,2.3),n.lineTo(-8.6,0),n.closePath(),n})();function Yd(n,t,e="#f5f5f2"){let i=(s,r,o,a=1)=>{let c=new $e(Rx,{depth:s,bevelEnabled:!1});c.rotateX(-It/2),we(c,r,0,o,0,n).scale.set(a,1,a)};i(1.3,"#2f3b55",-1),i(1.75,t,.3),i(.32,e,2.05,.985)}function Ax(n,t=-6.6,e="#f7f7f3"){K(2.6,3,3.7,e,t,2.35,0,n),K(3.1,.95,4.6,e,t+.2,5.35,0,n),K(.06,.42,4.2,"#26375e",t+1.77,5.62,0,n);for(let i of[-2.31,2.31])K(2.6,.36,.06,"#26375e",t+.2,5.65,i,n);for(let i=0;i<3;i++)K(.06,.28,3.2,"#26375e",t+1.32,2.9+i*.8,0,n)}function Cx(n="#d23b3b",t={}){let e=new k,i=vc(t.seed||5);Yd(e,n,t.stripe),Ax(e),he(.55,.65,1.7,t.funnel||n,-7.8,6.3,0,e),he(.66,.66,.32,"#f2c04b",-7.8,6.3,0,e);for(let s of[-3.3,-1.15,1,3.15,5.3])for(let r of[-1.18,0,1.18]){let o=s>4.5?r===0?2:1:(t.low?1:2)+(i()<.5?1:0);for(let a=0;a<o;a++){let c=new At(Dh,Nh(i));c.position.set(s,2.8+a*.88,r),c.castShadow=!0,e.add(c)}}if(t.icebreaker){let s=we(new De(1.25,3.2,4),"#a92e31",8.4,.35,0,e);s.rotation.set(It/4,0,-It/2),s.scale.set(1,1,.55)}if(t.sensor){li(.75,"#ffffff",-6.4,7.4,0,e),he(.08,.08,1.2,"#d0d0d0",-5.2,6.3,0,e);let s=he(.35,.35,.3,"#2f9e9a",-5.2,7.5,0,e);Ne(e,r=>{s.rotation.y=r*4})}else{he(.06,.06,1.6,"#d0d0d0",-6.4,6.3,0,e);let s=K(1.1,.1,.16,"#f2c04b",-6.4,7.85,0,e);Ne(e,r=>{s.rotation.y=r*1.5})}return e}function mn(n,t=.03){let e=n.userData.scale||1;return Ne(n,i=>{n.children[0].position.y=Math.sin(i*1.3)*t*e,n.children[0].rotation.z=Math.sin(i*.9)*.01})}var Px=33.2/3.05/(61/4.6),Lx={초대형:{c:"#3b4f9a",opt:{},L:399.9,W:61},메탄올:{c:"#b04a8c",opt:{low:!0,funnel:"#7fae3b",stripe:"#7fae3b"},L:350,W:53.5},자율운항:{c:"#2f9e9a",opt:{sensor:!0,low:!0},L:170,W:27},쇄빙형:{c:"#d23b3b",opt:{icebreaker:!0},L:200,W:32}};function Ix(n={}){let t=Lx[n.kind||"초대형"];return mn(Pe(Cx(t.c,t.opt),17.5,n.L||t.L,-It/2,{W0:4.6,W:n.W||t.W,k:Px}))}function rr(n="#2f6fb8",t="#ffffff",e=1){let i=new k,s=new Ce;s.moveTo(-2,-.8),s.lineTo(1.2,-.8),s.quadraticCurveTo(2.2,-.6,2.6,0),s.quadraticCurveTo(2.2,.6,1.2,.8),s.lineTo(-2,.8),s.closePath();let r=new $e(s,{depth:1,bevelEnabled:!1});return r.rotateX(-It/2),we(r,n,0,-.4,0,i),K(3.6,.12,1.5,"#f4f4f0",0,.6,0,i),K(1.4,.9,1.2,t,-.8,.7,0,i),K(.05,.3,1,"#26375e",-.08,1.2,0,i),i.scale.setScalar(e),i}function Ux(n={}){return mn(Pe(rr(n.hull||"#2f6fb8","#ffffff",1),4.6,n.L||10,-It/2,{W0:1.6,W:3}),.04)}function Dx(){let n=new k,t=rr("#2f6fb8","#ffffff",1.5);n.add(t),he(.07,.07,3.2,"#ffffff",.6,.7,0,t,6),he(.06,.06,2.4,"#ffffff",-1.6,.7,0,t,6);let e=he(.04,.04,2.4,"#ffffff",.6,2.2,0,t,5);return e.rotation.z=1,K(.9,.5,.9,"#ef7a32",1.6,.7,0,t),K(1.6,.35,1.2,"#5aa7d9",1.9,.85,0,n),mn(Pe(n,6.9,14.4,-It/2,{W0:2.4,W:4.2}),.04)}function Nx(){let n=rr("#2f6fb8","#ffffff",1.6);he(.07,.07,3.4,"#ffffff",.5,.7,0,n,6),he(.04,.04,2,"#ffffff",.5,2.6,0,n,5).rotation.x=It/2;let t=Nn(n,-1.55,1.05,.45);we(new Bt(.3,.3,.9,12),"#3a4660",0,0,0,t).rotation.x=It/2;for(let i of[-.47,.47])we(new Bt(.42,.42,.06,12),"#ef7a32",0,0,i,t).rotation.x=It/2;K(.9,.45,.8,"#5aa7d9",.2,.7,.45,n),K(.8,.3,.7,"#ffffff",.2,1.15,.45,n);let e=Hx(n,-1.5,.7,-.4);return Ne(n,i=>{t.rotation.z=i*.8,e.move(i)}),mn(Pe(n,7.36,47,-It/2,{W0:2.56,W:9.34}),.04)}function Hx(n,t,e,i){let s=Nn(n,t,e,i);he(.22,.26,.25,"#3a4660",0,0,0,s,10);let r=Nn(s,0,.25,0);he(.18,.18,.2,"#ef7a32",0,0,0,r,10);let o=Nn(r,0,.2,0);K(.14,1.4,.14,"#ef7a32",0,0,0,o);let a=Nn(o,0,1.4,0);li(.12,"#3a4660",0,0,0,a,8,6);let c=Nn(a);K(.12,1.4,.12,"#ef7a32",0,0,0,c);let l=Nn(c,0,1.4,0);K(.36,.08,.2,"#3a4660",0,0,0,l);for(let h of[-.08,.08])K(.05,.22,.05,"#3a4660",.12,-.22,h,l);return{move:h=>{r.rotation.y=Math.sin(h*.5)*.8,o.rotation.z=.35+Math.sin(h*.9)*.25,a.rotation.z=-1.1+Math.sin(h*.9+1)*.35}}}function Ox(){let n=rr("#ffffff","#e9eef4",1.35);return K(.05,.45,1.5,"#2f5fb3",1.2,.3,0,n),K(.05,.2,1.5,"#e2484d",1.2,.8,0,n),he(.05,.05,1.3,"#999",-.9,1.6,0,n),K(.8,.08,.14,"#f2c04b",-.9,2.9,0,n),K(.06,.4,.4,"#2f5fb3",-1.95,.4,0,n),mn(Pe(n,6.21,122.3,-It/2,{W0:2.16,W:15}))}function Fx(){let n=new k,t=new Ce;t.moveTo(-1.1,-.38),t.lineTo(.9,-.38),t.lineTo(1.45,0),t.lineTo(.9,.38),t.lineTo(-1.1,.38),t.closePath();let e=new $e(t,{depth:.55,bevelEnabled:!1});e.rotateX(-It/2),we(e,"#ffffff",0,-.2,0,n),K(2.3,.1,.78,"#2f6fb8",.05,.12,0,n),K(.9,.55,.6,"#f4f6f9",-.25,.35,0,n);let i=li(.09,ii("#ff3b3b"),-.35,1,-.12,n,8,6),s=li(.09,ii("#3b7bff"),-.35,1,.12,n,8,6);return he(.03,.03,.1,"#9aa3b0",-.35,.9,0,n,5),Ne(n,r=>{let o=Math.sin(r*8)>0;i.visible=o,s.visible=!o}),mn(Pe(n,2.55,42.3,-It/2,{W0:.78,W:6.8}),.05)}function zx(){return mn(Pe(rr("#ff8a1a","#ffffff",.9),4.14,15,-It/2,{W0:1.44,W:4.24}),.05)}function Bx(){let n=rr("#ffffff","#2f5fb3",1);return K(.05,.3,1.5,"#2f5fb3",1.3,.3,0,n),mn(Pe(n,4.6,68,-It/2,{W0:1.6,W:12.4}))}function Gx(n="#ffffff",t="#2f6fb8",e=!0){let i=new k,s=new Ce;s.moveTo(-1.1,-.42),s.lineTo(.5,-.42),s.quadraticCurveTo(1.05,-.3,1.3,0),s.quadraticCurveTo(1.05,.3,.5,.42),s.lineTo(-1.1,.42),s.closePath();let r=new $e(s,{depth:.4,bevelEnabled:!1});if(r.rotateX(-It/2),we(r,n,0,-.15,0,i),K(2.3,.07,.86,t,-.02,.08,0,i),K(.9,.3,.6,"#ffffff",-.35,.38,0,i),K(.6,.14,.62,"#26375e",-.25,.45,0,i),e){he(.03,.03,2.6,"#dfe3ea",.1,1.5,0,i,5);let o=new Ce;o.moveTo(0,0),o.lineTo(0,2.3),o.lineTo(-1.1,0),o.closePath(),we(new As(o),new Ee({color:"#fdfdfd",side:ve}),.05,.3,0,i)}return i}function kx(n={}){return mn(Pe(Gx("#ffffff",n.band||"#2f6fb8",n.sail!==!1),2.4,12,-It/2,{W0:.86,W:4}),.04)}function Vx(){let n=new k,t=new Ce;t.moveTo(-7,-1.35),t.lineTo(4.6,-1.35),t.quadraticCurveTo(7.4,-1.1,8.4,0),t.quadraticCurveTo(7.4,1.1,4.6,1.35),t.lineTo(-7,1.35),t.closePath();let e=new $e(t,{depth:1.7,bevelEnabled:!1});e.rotateX(-It/2),we(e,"#ffffff",0,-.75,0,n),we(e,"#1f3a6e",0,-.78,0,n).scale.set(1.004,.2,1.01),K(15,.14,2.72,"#2f6fb8",-.3,.62,0,n),[[12.4,2.5,-.6],[11.4,2.36,-.9],[9.8,2.2,-1.3],[7.4,1.9,-1.8]].forEach(([s,r,o],a)=>{let c=.95+a*.62;K(s,.62,r,"#f6f8fb",o,c,0,n),K(s+.02,.16,r+.02,"#5aa7d9",o,c+.3,0,n)}),K(3.2,.08,1.3,"#7fd3f2",-2.6,3.44,0,n),K(1.6,.5,1.5,"#f6f8fb",2.4,3.42,0,n),K(1.62,.14,1.52,"#26375e",2.4,3.66,0,n),he(.06,.06,1.2,"#d0d0d0",2.8,3.9,0,n,6),he(.55,.68,1.4,"#d23b3b",-5.2,3.4,0,n,14),he(.57,.57,.16,"#1f2d4d",-5.2,4.7,0,n,14);for(let s=0;s<7;s++)for(let r of[-1.3,1.3])K(.72,.34,.24,"#ef7a32",-4.6+s*1.25,1.25,r,n);return n}function Wx(){return mn(Pe(Vx(),15.4,315.83,-It/2,{W0:2.72,W:43,H0:5.64,H:65}))}var Xd,Xx=()=>Xd||(Xd=Bo((n,t,e)=>{n.fillStyle="#5fb84a",n.beginPath(),n.roundRect(4,4,t-8,e-8,22),n.fill(),n.fillStyle="#ffe34a",n.beginPath(),n.moveTo(70,12),n.lineTo(32,70),n.lineTo(60,70),n.lineTo(46,118),n.lineTo(98,52),n.lineTo(68,52),n.lineTo(84,12),n.closePath(),n.fill()},128,128));function jr(n,t,e,i,s,r,o){let a=new At(new Te(t,t),new de({map:Xx(),transparent:!0}));return a.position.set(e,i,s),a.rotation.set(r,o,0),n.add(a),a}function qx(n={}){let t=n.big!==!1,e=rr("#2f6fb8","#ffffff",t?1.1:.95);return K(3.2,.14,1.66,"#5fc25a",-.4,.02,0,e),t?(K(2.6,.6,1.3,"#ffffff",-.2,1.25,0,e),K(2.4,.18,.05,"#26375e",-.2,1.6,.66,e),K(2.4,.18,.05,"#26375e",-.2,1.6,-.66,e),K(2.5,.06,1.2,"#2c4f8a",-.2,1.88,0,e),jr(e,.55,.75,1.55,.67,0,0),jr(e,.55,.75,1.55,-.67,0,It)):(K(1.3,.06,1.1,"#2c4f8a",-.8,1.62,0,e),jr(e,.45,-.15,1.15,.62,0,0),jr(e,.45,-.15,1.15,-.62,0,It)),jr(e,.6,t?-1.1:-.8,t?1.95:1.69,0,-It/2,0),K(.55,.42,1,"#3a4660",-1.75,.6,0,e),K(.57,.07,1.02,ii("#7fe08a"),-1.75,.78,0,e),K(.57,.07,1.02,ii("#7fe08a"),-1.75,.9,0,e),mn(Pe(e,4.6*(t?1.1:.95),n.L||40,-It/2,{W0:1.66*(t?1.1:.95),W:n.W||11}),.04)}function Yx(n,t,e="#ffffff",i=512,s=160){return Bo((r,o,a)=>{r.fillStyle=t,r.fillRect(0,0,o,a),r.fillStyle=e;let c=a*.72;r.font="bold "+c+'px "Noto Sans KR",sans-serif';let l=r.measureText(n).width;l>o*.9&&(c*=o*.9/l),r.font="bold "+Math.floor(c)+'px "Noto Sans KR",sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(n,o/2,a/2+2)},i,s)}function Zx(){let n=new k,t=new Ce;t.moveTo(-2.4,-.85),t.lineTo(1.5,-.85),t.quadraticCurveTo(2.5,-.65,2.9,0),t.quadraticCurveTo(2.5,.65,1.5,.85),t.lineTo(-2.4,.85),t.closePath();let e=new $e(t,{depth:.95,bevelEnabled:!1});e.rotateX(-It/2),we(e,"#2f7d6a",0,-.4,0,n),K(4.6,.1,1.6,"#e9eef2",.1,.55,0,n),K(4.7,.12,1.72,"#f4f6f8",.1,.42,0,n),K(1.1,1.05,1.3,"#ffffff",-1.75,.62,0,n),K(.05,.26,1.1,"#26375e",-1.18,1.32,0,n),he(.04,.04,.9,"#d0d0d0",-1.9,1.67,0,n,5);for(let r of[-.42,.42])we(new Bt(.42,.42,2.5,12),"#f4f6f8",.75,.95,r,n).rotation.z=It/2,we(new Bt(.44,.44,.22,12),"#7fae3b",.75,.95,r,n).rotation.z=It/2;he(.07,.07,1.5,"#f2c04b",-.55,.6,.62,n,6);let i=Nn(n,.75,1.55,0);he(.04,.04,1.1,"#d0d0d0",0,0,0,i,5),K(2.5,.75,.06,"#2b3550",0,1,0,i);let s=Yx("메탄올 벙커링선","#2f7d6a");for(let r of[1,-1]){let o=new At(new Te(2.3,.55),new de({map:s}));o.position.set(0,1.375,.04*r),o.rotation.y=r>0?0:It,i.add(o)}return mn(Pe(n,5.3,90,-It/2,{W0:1.72,W:15}),.04)}function Jx(){let n=new k;Yd(n,"#c8302f","#ffffff"),K(6.2,3.2,4.2,"#f7f7f3",3.2,2.3,0,n),K(4.4,1.1,4.6,"#f7f7f3",3.6,5.5,0,n),K(.06,.45,4.2,"#26375e",5.83,5.8,0,n);for(let e=0;e<3;e++)K(.06,.3,3.6,"#26375e",6.32,2.9+e*.85,0,n);he(.07,.07,2.2,"#d0d0d0",3.2,6.6,0,n,6),li(.55,"#ffffff",3.2,9,0,n),K(4.2,.2,4.4,"#5a6170",-5.6,2.4,0,n);let t=new At(new Yr(1,1.25,20),ii("#f2c04b"));t.rotation.x=-It/2,t.position.set(-5.6,2.62,0),n.add(t);for(let e of[-1.7,1.7])K(.3,2.6,.3,"#ef7a32",-8.2,2.3,e,n);return K(.3,.3,3.7,"#ef7a32",-8.2,4.9,0,n),he(.5,.6,1.6,"#c8302f",.2,2.3,0,n,10),mn(Pe(n,17.5,130,-It/2,{W0:4.6,W:24}))}function $x(){let n=new k;K(7,1.3,4.4,"#f2c04b",0,.6,0,n),K(2,1.6,4.4,"#ffffff",-2.6,1.9,0,n);for(let[s,r]of[[-3,-1.9],[3,-1.9],[-3,1.9],[3,1.9]])he(.22,.22,5.3,"#d0d4da",s,-1.4,r,n,8);let t=Nn(n,-2.3,1.9,0);he(.35,.45,1.2,"#e2484d",0,0,0,t,8);let e=Nn(t,0,1.1,0),i=K(.2,.2,8,"#e2484d",0,0,0,e);return i.geometry.translate(0,0,4),i.position.z=0,e.rotation.x=-.9,Ne(n,s=>{t.rotation.y=Math.sin(s*.15)*.6}),Pe(n,7,148,-It/2,{W0:4.4,W:56})}function Kx(){let n=new k;return K(4.4,.7,1.9,"#3b4f9a",0,-.2,0,n),K(1.1,1.1,1.6,"#ffffff",-1.8,.5,0,n),we(new Bt(.5,.55,2.8,10),"#f4f4f4",.6,.85,0,n).rotation.z=It/2,mn(Pe(n,4.4,80,-It/2,{W0:1.9,W:24}))}function Qx(){let n=new k;return K(4.2,.7,2.6,"#2f6fb8",0,-.35,0,n),K(1.8,1.3,1.6,"#f4f6f9",-.9,.35,0,n),K(1,1,1,"#ef7a32",.9,.35,0,n),mn(Pe(n,4.2,30,-It/2,{W0:2.6,W:10}),.04)}function jx(){let n=new k,t=new Ce;t.moveTo(-1.6,-.5),t.lineTo(1.3,-.5),t.lineTo(1.9,0),t.lineTo(1.3,.5),t.lineTo(-1.6,.5),t.closePath();let e=new $e(t,{depth:.7,bevelEnabled:!1});return e.rotateX(-It/2),we(e,"#2c3e8f",0,-.25,0,n),K(3.2,.12,.96,"#ffffff",-.15,.45,0,n),K(1.1,.75,.8,"#ffffff",-.8,.55,0,n),K(.5,.35,.62,"#f2c94c",-.8,1.3,0,n),K(1,.45,.75,"#d9434b",.5,.55,0,n),mn(Pe(n,3.5,80,-It/2,{W0:1,W:13}))}function tv(){let n=new k;K(.9,.3,.45,"#e2484d",0,0,0,n);let t=(i,s,r)=>{let o=Be({pose:"sit",color:s,swim:r,seat:.3});o.scale.setScalar(.42),o.position.set(i,.05,0),o.rotation.y=It/2,n.add(o)};t(-.05,"#2b3550");let e=we(new ai(.22,2.2,4,8),"#ffd23f",-2.6,.12,0,n);return e.rotation.z=It/2,["#2f9e9a","#ff7fa8","#2f6fb8","#ef7a32"].forEach((i,s)=>t(-1.8-s*.55,i,1+s%2)),n.add(new oi(new le().setFromPoints([new S(-.45,.2,0),new S(-1.4,.2,0)]),new Ln({color:"#ffffff"}))),mn(Pe(n,4.4,9,-It/2,{W0:.45,W:1.2}),.05)}function ev(n={}){let t=new k;K(1.4,.14,.36,n.color||"#ef7a32",0,0,0,t);let e=Be({pose:"sit",color:"#2f6fb8",seat:.1});e.scale.setScalar(.3),e.rotation.y=It/2,t.add(e);let i=K(.04,.04,1.3,"#2b3550",0,.32,0,t);return Ne(t,s=>{i.rotation.y=.5+Math.sin(s*2)*.4}),mn(Pe(t,1.4,4,-It/2,{W0:.36,W:.7}),.04)}function nv(n={}){let t=new k,e=n.color||"#e2484d";K(3.6,.24,1.2,"#4a5568",-.7,.42,0,t);for(let r of[-2.1,-1.4,1.9])for(let o of[-.55,.55])we(new Bt(.3,.3,.2,10),"#1d2230",r,.3,o,t).rotation.x=It/2;K(1.15,1.2,1.3,e,1.85,.42,0,t),K(.05,.45,1.1,"#26375e",2.43,1.02,0,t);for(let r of[-.66,.66])K(.6,.35,.04,"#26375e",1.85,1.15,r,t);let i=Pe(t,4.95,16,-It/2,{W0:1.3,W:2.5,H0:1.62,H:3.2}),s=Be({pose:"sit",color:"#3b4f9a"});if(s.rotation.y=It/2,Ih(s,i),s.position.set(1.75,.5,0),t.add(s),n.box!==!1){let r=Uh({size:"40ft",color:n.boxColor||sr[2]});r.rotation.y=It/2,Ih(r,i),r.position.set(-.7,.66,0),t.add(r)}return i}var Lh;function iv(n,t,e,i,s,r){Lh||(Lh=Bo((l,h,d)=>{l.fillStyle="#2f86d0",l.fillRect(0,d*.72,h,d*.14),l.save(),l.translate(d*.36,d*.4),l.strokeStyle="#2f86d0",l.lineWidth=d*.06,l.lineCap="round";for(let u=0;u<3;u++){l.save(),l.rotate(u*Math.PI/3),l.beginPath(),l.moveTo(-d*.26,0),l.lineTo(d*.26,0),l.stroke();for(let f of[-1,1])l.beginPath(),l.moveTo(f*d*.15,0),l.lineTo(f*d*.22,-d*.07),l.moveTo(f*d*.15,0),l.lineTo(f*d*.22,d*.07),l.stroke();l.restore()}l.restore(),l.fillStyle="#1f5fa8",l.font="bold "+Math.round(d*.4)+'px "Noto Sans KR",sans-serif',l.textBaseline="middle",l.fillText("냉장",d*.74,d*.42)},512,200));let o=Math.min(t*.86,i*2.56),a=o/2.56,c=new de({map:Lh,transparent:!0,depthWrite:!1});for(let l of[1,-1]){let h=new At(new Te(o,a),c);h.position.set(-t*.04,e+i*.5,l*(s/2+.012)),h.rotation.y=l>0?0:It,n.add(h)}K(.3,.42,s*.7,"#cfd6de",r+.15,e+i-.42,0,n);for(let l=0;l<3;l++)K(.02,.06,s*.6,"#7a8696",r+.31,e+i-.34+l*.11,0,n)}function sv(){let n=new k;K(3.4,1.8,1.5,"#f4f8fc",0,.3,0,n),K(1.1,1.3,1.5,"#2f6fb8",2.3,.3,0,n),iv(n,3.4,.3,1.8,1.5,1.7);for(let[t,e]of[[-1.2,.65],[-1.2,-.65],[2.2,.65],[2.2,-.65]])we(new Bt(.32,.32,.25,8),"#333",t,.32,e,n).rotation.x=It/2;return Pe(n,4.55,9,-It/2,{W0:1.5,W:2.5,H0:2.1,H:3.6})}function rv(n={}){let t=new k;for(let s of[-1.3,-.45,.45,1.3])for(let r of[-.66,.66])we(new Bt(.22,.22,.16,10),"#1d2230",s,.22,r,t).rotation.x=It/2;K(3.9,.18,1.36,"#2b3550",0,.26,0,t),K(3.8,.3,1.5,"#e9eef2",0,.48,0,t),K(3.62,.07,1.53,"#2f9e8a",0,.42,0,t);for(let s of[-1,1]){K(.12,.3,1.3,"#ffd36b",s*1.96,.4,0,t),K(.04,.07,1,ii("#5fe0f5"),s*2.03,.5,0,t);for(let r of[-.6,.6])he(.08,.08,.12,"#2b3550",s*1.78,.69,r,t,8)}let e=li(.07,ii("#7fe08a"),0,.66,.76,t,6,4),i=Pe(t,3.9,15,-It/2,{W0:1.53,W:3,H0:.78,H:1.7});if(n.box){let s=Uh({size:"40ft",color:sr[0]});s.rotation.y=It/2,Ih(s,i),s.position.y=.78,t.add(s)}return Ne(i,s=>{e.visible=Math.sin(s*4)>-.6})}function ov(){let n=new k;K(1.22,.12,.86,"#2b3550",0,0,0,n),K(1.2,.3,.84,"#f4f6f8",0,.12,0,n),K(1.24,.05,.88,ii("#5fe0f5"),0,.32,0,n),he(.12,.12,.12,"#2f9e9a",.45,.37,0,n,8);let t=li(.07,ii("#ffb347"),-.5,.45,0,n,6,4);return K(.7,.36,.62,"#5aa7d9",-.05,.37,0,n),K(.72,.06,.64,"#ffffff",-.05,.73,0,n),Ne(Pe(n,1.24,1.5,-It/2,{W0:.88,W:1,H0:.79,H:.9}),e=>{t.visible=Math.sin(e*5)>0})}function av(){let n=new k;return K(2.2,.34,.34,"#ffffff",0,0,0,n),K(.5,.06,2.4,"#2f6fb8",.1,.12,0,n),K(.3,.5,.06,"#2f6fb8",-1,.25,0,n),K(.18,.04,.9,"#2f6fb8",-1,.25,0,n),Pe(n,2.2,37.6,-It/2,{W0:2.4,W:35.8,H0:.75,H:11.8})}function cv(){let n=new k,t="#2f5fb3",e=vc(3);for(let[a,c]of[[-1.4,-1.5],[1.4,-1.5],[-1.4,2],[1.4,2]])K(.32,8,.32,t,a,0,c,n);K(3.2,.4,.4,t,0,3.2,-1.5,n),K(3.2,.4,.4,t,0,3.2,2,n),K(.5,.5,11.4,t,-1.2,8,-2.7,n),K(.5,.5,11.4,t,1.2,8,-2.7,n),K(3,.9,2.2,"#f2c04b",0,8.5,2.2,n);let i=K(2.8,.5,1.2,"#e8eef5",0,7.6,-.5,n),s=K(.06,1,.06,"#444",0,0,0,n),r=new At(Dh,Nh(e));r.rotation.y=It/2,r.castShadow=!0,n.add(r),Ne(n,a=>{let c=a%10/10,l=f=>f*f*(3-2*f),h,d;c<.25?(h=-.5-4.7*l(c/.25),d=6.6):c<.4?(h=-5.2,d=6.6-1.45*Math.sin((c-.25)/.15*It)):c<.65?(h=-5.2+4.7*l((c-.4)/.25),d=6.6):(h=-.5,d=6.6-5.67*Math.sin((c-.65)/.35*It)),i.position.z=h,r.position.set(0,d,h);let u=7.6-d;s.scale.y=Math.max(.05,u-.4),s.position.set(0,d+.43+(u-.4)/2,h)});let o=new k;return n.rotation.y=It,n.scale.setScalar(75/9.4),o.add(n),o}function lv(){let n=new k,t="#2f5fb3",e=vc(4);for(let a of[-1.3,1.3])for(let c of[-3.1,3.1])K(.3,4.2,.3,t,a,0,c,n);for(let a of[-3.1,3.1])K(2.9,.3,.4,t,0,0,a,n),K(2.9,.4,.4,t,0,3.9,a,n);for(let a of[-1.3,1.3])K(.3,.4,6.6,t,a,3.9,0,n);let i=K(2.4,.45,1.2,"#f2c04b",0,4.3,0,n),s=K(.06,1,.06,"#444",0,0,0,n),r=new At(Dh,Nh(e));r.castShadow=!0,n.add(r),Ne(n,a=>{let c=-2.3+(Math.sin(a*.7)+1)*2.3;i.position.z=c;let l=.2+Math.max(0,Math.sin(a*1.4))*2.4;r.position.set(0,4.3-l-.43,c),s.scale.y=l,s.position.set(0,4.3-l/2,c)});let o=new k;return n.scale.setScalar(30/6.5),o.add(n),o}function Hh(n="#f4f4f4"){let t=new k;K(.9,.3,.9,n,0,0,0,t);let e=[];for(let[i,s]of[[.8,.8],[-.8,.8],[.8,-.8],[-.8,-.8]])K(.9,.08,.12,"#555",i/2,.12,s/2,t).rotation.y=Math.atan2(s,i),e.push(we(new Bt(.45,.45,.03,12),new de({color:"#dfe6ee",transparent:!0,opacity:.7}),i,.25,s,t,!1));return Ne(t,i=>{t.position.y=Math.sin(i*1.3)*.1,e.forEach(s=>s.rotation.y=i*30)})}function hv(){return Pe(Hh(),2.5,1,0)}function fv(n={}){let t=new k;if(n.style==="오오아이"){K(1.1,.9,.9,"#e8ecf1",0,0,0,t);for(let e of[-1,1])K(1.9,.05,.9,"#2a4f9a",e*1.55,.42,0,t);we(new Bt(.18,.28,.3,12),"#c9d1db",0,-.1,0,t)}else{K(1,1.2,1,"#e9d9a6",0,-.6,0,t);for(let e of[-1,1])K(2.6,.08,1.1,"#3f62b8",e*1.9,-.04,0,t)}return Ne(t,e=>{t.rotation.y=e*.1}),Pe(t,n.style==="오오아이"?5:6.4,n.style==="오오아이"?5:6,0)}function uv(){let n=new k,t=(r,o,a,c=0,l=0,h=0)=>we(r,o,c,l,h,a),e=(r,o,a,c,l,h,d,u)=>K(r,o,a,c,l,h,d,u);for(let r of[-.37,.37])t(new ai(.19,2.32,4,10),"#2b3038",n,0,.1,r).rotation.z=It/2;e(1.9,.3,.98,"#d7303a",.05,.18,0,n),e(.55,.24,.98,"#d7303a",1.1,.18,0,n).rotation.z=-.3,e(1,.08,.8,"#24282f",0,.48,0,n);let i=Nn(n,1.55,.18,0);t(new Bt(.19,.19,.94,12),"#1d2128",i).rotation.x=It/2;for(let r=0;r<6;r++){let o=e(.05,.14,.92,"#3a4150",0,0,0,i);o.position.set(Math.cos(r)*.2,Math.sin(r)*.2,0),o.rotation.z=r}let s=Nn(n,-1.1,.28,0);return e(.7,.34,.9,"#f2c94c",0,0,0,s),e(.24,.12,.28,"#ffffff",-.25,.56,0,n),t(new je(.06,8,6),ii("#5fe0f5"),n,.15,.6,0),Ne(n,r=>{i.rotation.z=-r*3}),mn(Pe(n,3.2,3.84),.03)}function dv(){let n=new k;for(let o of[-.78,.78])we(new Bt(.3,.3,3,10),"#ffffff",0,.05,o,n).rotation.z=It/2,we(new Bt(.31,.31,.4,10),"#ef7a32",1.3,.05,o,n).rotation.z=It/2;K(2.3,.18,1.9,"#f4f4f4",-.3,.32,0,n);let t=Nn(n,1.35,.35,0);K(1.5,.08,1.2,"#2b3550",.55,0,0,t);for(let o of[-.62,.62])K(1.5,.22,.06,"#ef7a32",.55,0,o,t);t.rotation.z=-.42;let e=Nn(n,-.55,.5,0),i=new ts(new qr(new Me(1.3,.9,1.3)),new Ln({color:"#3a4660"}));i.position.y=.45,e.add(i);let s=K(1.24,1,1.24,"#9fb0c0",0,0,0,e);s.scale.y=.4;for(let[o,a]of[[-1.25,-.75],[-1.25,.75],[.15,-.75],[.15,.75]])K(.06,1.1,.06,"#9aa3b0",o,.42,a,n);K(1.7,.06,1.7,"#2c4f8a",-.55,1.52,0,n),he(.05,.05,.9,"#9aa3b0",.5,.42,0,n,6),K(.32,.22,.3,"#ffffff",.55,1.32,0,n);let r=he(.14,.14,.14,"#2f9e9a",.5,1.55,0,n,10);return li(.08,ii("#7fe08a"),-.2,1.62,0,n,6,4),Ne(n,o=>{r.rotation.y=o*4}),mn(Pe(n,4.3,4),.04)}function pv(){let n=new k;K(.9,.55,1.2,"#f2c04b",0,-.28,0,n);for(let e of[-1,1])we(new Bt(.14,.14,.35,8),"#26375e",e*.55,.07,-.4,n).rotation.x=It/2;K(.3,.14,.06,"#26375e",0,.05,.61,n),Ne(n,e=>{n.position.y=Math.sin(e)*.05});let t=new k;return n.scale.setScalar(1.5/1.2),t.add(n),t}function mv(){let n=new k;K(.6,.3,.34,"#f2c04b",0,.32,0,n);let t=[];for(let[e,i]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14]])t.push(K(.06,.32,.06,"#3b4f9a",e,0,i,n));return K(.18,.16,.16,"#26375e",.32,.5,0,n),Ne(n,e=>t.forEach((i,s)=>{i.rotation.z=Math.sin(e*6+s%2*It)*.15})),Pe(n,.68,1)}function gv(){let n=new k;he(.35,.4,.6,"#ef7a32",0,0,0,n);let t=Nn(n,0,.6,0);K(.3,1.8,.3,"#ef7a32",0,0,0,t);let e=Nn(t,0,1.8,0);K(1.6,.26,.26,"#ef7a32",.8,0,0,e),K(.2,.4,.4,"#555",1.6,-.3,0,e),Ne(n,s=>{n.rotation.y=-It/2+Math.sin(s*.9)*.6,t.rotation.z=Math.sin(s*1.2)*.25,e.rotation.z=-.5+Math.sin(s*1.5)*.3});let i=new k;return n.scale.setScalar(2.5/2.66),i.add(n),i}function _v(){let n=new k;K(1,.5,5,"#4a5568",0,0,0,n);let t=[];for(let e=0;e<4;e++)t.push(K(.6,.35,.6,"#5aa7d9",0,.5,0,n));return Ne(n,e=>t.forEach((i,s)=>{i.position.z=-2.3+(e*.7+s*1.2)%4.6}))}function yv(n={}){let t=new k;he(.07,.07,2.2,"#5a6170",0,0,0,t,6);let e=Nn(t,0,2.2,0);if(K(.45,.3,.7,"#f4f4f4",0,-.15,0,e),we(new Bt(.12,.12,.08,10),"#1d2740",0,-0,.38,e).rotation.x=It/2,li(.06,ii("#ff4b4b"),.18,0,.3,e,6,4),n.cone){let r=new De(1.25,4.2,18,1,!0);r.translate(0,-4.2/2,0),r.rotateX(-It/2);let o=new At(r,new de({color:"#7ff0c8",transparent:!0,opacity:.22,depthWrite:!1,side:ve}));o.rotation.x=.35,e.add(o)}Ne(t,s=>{e.rotation.y=Math.sin(s*.4)*.6});let i=new k;return t.scale.setScalar(4/2.35),i.add(t),i}function xv(){let n=new k;he(.06,.06,1.6,"#d0d0d0",0,0,0,n);let t=K(1.1,.1,.16,"#f2c04b",0,1.55,0,n);Ne(n,i=>{t.rotation.y=i*1.5});let e=new k;return n.scale.setScalar(2/1.1),e.add(n),e}function vv(){let n=new k;he(.08,.08,1.2,"#d0d0d0",0,0,0,n);let t=he(.35,.35,.3,"#2f9e9a",0,1.2,0,n);return Ne(n,e=>{t.rotation.y=e*4}),n}function Ev(){let n=new k;K(.5,.45,1,"#e8ecf1",0,-.22,0,n);for(let e of[-.3,.3])we(new Bt(.13,.13,.16,12),"#111a2c",-.3,0,e,n).rotation.z=It/2;K(.06,3,.06,"#9aa3ad",.1,.2,0,n);let t=new k;return n.rotation.y=It/2,n.scale.setScalar(.6),n.position.y=.22*.6,t.add(n),t}function Mv(){let n=new k;K(.1,1.8,.1,"#9aa3ad",0,0,0,n);let t=Nn(n,0,1.9,0);K(.45,.35,.35,"#f4f6f9",0,-.17,0,t),li(.12,"#111a2c",.2,0,0,t,10,8),Ne(n,i=>{t.rotation.y=Math.sin(i*.5)*1.2});let e=new k;return n.scale.setScalar(2.5/2.08),e.add(n),e}function bv(){let n=new k;we(new Bt(.55,.7,.8,14),"#f2c230",0,0,0,n),K(.08,1.6,.08,"#555",0,.3,0,n);let t=K(1,.05,.7,"#24395f",0,1.5,0,n);return t.rotation.x=-.5,we(new Bt(.03,.03,.9,5),"#555",.35,2.2,0,n),Ne(n,e=>{n.position.y=Math.sin(e*1.2)*.06,n.rotation.z=Math.sin(e*.9)*.05}),n}function Sv(n={}){let t=new k,e=n.color||"#f2c04b";he(.62,.82,.8,e,0,.12,0,t),he(.86,.86,.12,"#2b3550",0,-.2,0,t),he(.1,.1,2.2,"#999",0,1.2,0,t),K(.8,.06,.6,"#3f62b8",0,2.1,0,t).rotation.z=.4;let i=li(.18,ii("#fff6a0"),0,3.35,0,t);Ne(t,r=>{i.visible=Math.sin(r*3)>0,t.position.y=Math.sin(r*1.1)*.08});let s=new k;return t.scale.setScalar(5/3.55),s.add(t),s}function Tv(){let n=new k;he(.9,.7,.8,"#f2c04b",0,-.3,0,n,10),he(.12,.12,1.6,"#d0d4da",0,.5,0,n,6),K(.5,.35,.5,"#26375e",0,2.1,0,n);for(let e=0;e<3;e++){let i=new At(new Bt(.03,.03,9,4),new de({color:"#7fd3ff",transparent:!0,opacity:.6,depthWrite:!1}));i.geometry.translate(0,4.5,0),i.position.y=2.4,i.rotation.z=.25*Math.cos(e*2.1),i.rotation.x=.25*Math.sin(e*2.1),n.add(i)}Ne(n,e=>{n.position.y=Math.sin(e*1.1)*.06});let t=new k;return n.scale.setScalar(4/2.75),t.add(n),t}function wv(){let n=new k;he(.12,.2,6.2,"#d6dce6",0,0,0,n);for(let e of[0,2.1,4.2])K(.18,.9,.45,"#ffffff",Math.cos(e)*.3,5.2,Math.sin(e)*.3,n).rotation.y=-e;let t=new k;return n.scale.setScalar(25/6.2),t.add(n),t}function Rv(){let n=new k;K(.5,1.4,.4,"#7fae3b",0,0,0,n),jr(n,.42,0,1,.21,0,0);let t=li(.1,ii("#b8ff7a"),0,1.52,0,n,6,4);Ne(n,i=>{t.visible=Math.sin(i*4)>-.3});let e=new k;return n.scale.setScalar(1.8/1.62),e.add(n),e}function Av(){let n=new k;K(1.3,1.7,.9,"#6b7382",0,0,0,n),K(1.4,.12,1,"#4a5160",0,1.7,0,n);let t=new At(new Te(.8,.8),new de({map:Bo((i,s,r)=>{i.fillStyle="#6b7382",i.fillRect(0,0,s,r),i.fillStyle="#ffffff",i.fillRect(46,18,10,26),i.fillRect(72,18,10,26),i.beginPath(),i.roundRect(32,42,64,40,10),i.fill(),i.fillRect(58,80,12,30)},128,128)}));t.position.set(0,1.05,.46),n.add(t),li(.08,ii("#7fe08a"),.45,1.45,.46,n,6,4);let e=new k;return n.scale.setScalar(2/1.82),e.add(n),e}function Cv(){let n=new k;for(let s of[0,2.1,4.2])K(.12,3.6,.12,"#c9ced6",Math.cos(s),0,Math.sin(s),n).rotation.z=Math.cos(s)*-.2;we(new De(1.1,1.4,10),"#f2c04b",0,3.6,0,n).rotation.x=It,he(1.1,1.1,.6,"#f2c04b",0,4.3,0,n);let t=vc(2),e=[];for(let s=0;s<18;s++)e.push({m:we(new je(.07,5,4),"#c98a4a",0,0,0,n,!1),o:t(),a:t()*6.3,rr:t()*1.2});Ne(n,s=>e.forEach(r=>{let o=(s*.6+r.o)%1;r.m.position.set(Math.cos(r.a)*r.rr*o*2,2.9-o*2.9,Math.sin(r.a)*r.rr*o*2)}));let i=new k;return n.scale.setScalar(5/4.9),i.add(n),i}function Pv(){let n=new k;return we(new Bt(.32,.32,2.4,10),"#f2c04b",0,0,0,n).rotation.z=It/2,K(.06,.05,2.4,"#f2c04b",0,-.025,0,n),li(.32,"#f2c04b",1.2,0,0,n,10,8),Ne(n,t=>{n.rotation.z=Math.cos(t*.9)*.25,n.position.y=Math.sin(t*.9)*.3}),Pe(n,2.4,2)}var ci={hmm:"HMM 24,000TEU급(HMM Algeciras) 전장 399.9m",ane:"메탄올 추진 컨테이너선 Ane Mærsk(16,000TEU급) 전장 350m",msc:"MSC 벨리시마(부산 준모항 운영 크루즈) 전장 약 315.8m · 폭 43m · 높이 65m",kcg:"해경 3000톤급 경비함(부산 3001함, 2024 인도) 길이 122.3m · 폭 15m. 높이는 그림 단면 비율(가정)",kcgb:"해경 신형 경비정(2022) 길이 42.3m · 폭 6.8m. 높이는 그림 단면 비율(가정)",rescue:"해경 신형 연안구조정(창원 S-59, 2024) 길이 15m · 폭 4.24m. 높이는 그림 단면 비율(가정)",guide:"국가어업지도선 무궁화25호(1,149톤) 전장 68m · 전폭 12.4m. 높이는 그림 단면 비율(가정)",wtiv:"한화오션 인도 해상풍력 설치선(2025) 길이 148m · 폭 56m. 높이·다리 길이는 가정",ferry:"부산항만공사 전기 여객선 e-Green 길이 40m · 폭 11m. 높이는 그림 단면 비율(가정)",seiner:"대형선망 본선(총톤수 214톤 기준선) 수선 길이 46.76m · 폭 9.34m. 높이는 그림 단면 비율(가정)",fisher10:"연안·근해 어선 회귀식 기준 10톤급 평균 길이 약 14.4m. 폭 4.2m는 가정",fisher5:"같은 회귀식 기준 5톤급 평균 길이 약 10m. 폭 3m는 가정",koai:"코아이 제공 사양: 길이 3.84 × 폭 1.36 × 높이 0.93m",iso:"ISO 표준 컨테이너 치수"},ge=n=>"가정값: "+n,ie=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]});var Oh=[ie("ship.container","선박","컨테이너선","미래상(자율하역·녹색해운·자율운항·북극항로)","종류마다 색과 장비가 다름. 길이는 종류별 기준값",Ix,[{label:"초대형",o:{kind:"초대형"},basis:ci.hmm+", 폭 61m, 형깊이 33.2m"},{label:"메탄올 추진",o:{kind:"메탄올"},basis:ci.ane+", 폭 53.5m. 높이는 HMM과 같은 단면 비율(가정)"},{label:"자율운항(센서)",o:{kind:"자율운항"},basis:ge("170 × 27m(중형 컨테이너선 크기로 가정)")},{label:"북극항로(쇄빙형)",o:{kind:"쇄빙형"},basis:ge("200 × 32m(내빙 컨테이너선 크기로 가정)")}]),ie("ship.cruise","선박","크루즈선","미래상(크루즈 관광)","흰 선체, 층층 객실, 빨간 굴뚝",Wx,null,ci.msc),ie("ship.icebreaker","선박","쇄빙연구선","미래상(북극항로 상세)","빨간 선체, 앞 흰 상부구조, 뒤 헬기갑판과 A프레임",Jx,null,ge("130 × 24m. 차세대 쇄빙연구선은 총톤수 1만6,560톤(아라온호 7,507톤의 두 배 이상)으로 알려졌으나 길이는 찾지 못함")),ie("ship.bunker","선박","메탄올 벙커링선","미래상(녹색해운항로)","녹색 선체, 연료 탱크 둘, 이름판",Zx,null,ge("90 × 15m(소형 연료공급선 크기로 가정)")),ie("ship.eferry","선박","전기 여객선","미래상(섬 생활교통)","번개 표시, 초록 띠, 태양광 지붕, 배터리함",qx,[{label:"여객선",o:{}},{label:"작은 배",o:{big:!1,L:20,W:6},basis:ge("20 × 6m")}],ci.ferry),ie("ship.patrol","선박","해경 경비함","미래상(AI 해양감시)","흰 선체, 파랑·빨강 띠, 레이더 마스트",Ox,null,ci.kcg),ie("ship.patrolBoat","선박","해경 경비정","입주기업 장면(인터버드)","흰 선체, 파란 띠, 번갈아 켜지는 경광등",Fx,null,ci.kcgb),ie("ship.rescue","선박","구조정","미래상(AI 해양감시)","주황 선체",zx,null,ci.rescue),ie("ship.guidance","선박","어업지도선","미래상(AI 조업 안전)","흰 선체, 파란 조타실과 띠",Bx,null,ci.guide),ie("ship.seiner","선박","조업선(로봇팔)","미래상(어획량 자원관리)","그물 드럼과 로봇팔이 움직임",Nx,null,ci.seiner),ie("ship.fisher","선박","연안 어선","미래상(위판장)","돛대·붐·어창 상자",Dx,null,ci.fisher10),ie("ship.small","선박","소형선","미래상(여러 장면)","가장 기본이 되는 작은 배. 선체 색을 고름",Ux,[{label:"파랑",o:{}},{label:"청록",o:{hull:"#2f9e9a"}},{label:"보라",o:{hull:"#7a3fb0"}}],ci.fisher5),ie("ship.cargo","선박","연안 화물선","입주기업 장면(인터버드)","남색 선체, 흰 갑판, 빨간 화물",jx,null,ge("80 × 13m")),ie("ship.wtiv","선박","해상풍력 설치선","미래상(해상풍력 상세)","다리를 내리고 크레인이 돎. 다리 길이는 원래 장면보다 줄임",$x,null,ci.wtiv),ie("ship.barge","선박","운반선(풍력 기자재)","미래상(해상풍력 상세)","타워 부재를 싣고 지원항만과 설치선을 오감",Kx,null,ge("80 × 24m")),ie("ship.feed","선박","급이선","입주기업 장면(아가비타)","파란 선체, 주황 사료 탱크",Qx,null,ge("30 × 10m")),ie("ship.yacht","선박","요트","미래상(마리나)","돛 있음과 없음",kx,[{label:"돛 있음",o:{}},{label:"돛 없음",o:{sail:!1}},{label:"빨간 띠",o:{band:"#e2484d"}}],ge("12 × 4m")),ie("ship.banana","선박","바나나보트","미래상(해양레저 상세)","수상오토바이가 끌고 넷이 탐",tv,null,ge("전체 9m, 폭 1.2m")),ie("ship.kayak","선박","카약","미래상(해양레저 상세)","노를 저음",ev,[{label:"주황",o:{}},{label:"청록",o:{color:"#2f9e9a"}},{label:"노랑",o:{color:"#f2c04b"}}],ge("4 × 0.7m")),ie("vehicle.truck","차량","컨테이너 트럭","미래상(자율하역)","운전자와 40피트 컨테이너. 트럭 색을 고름",nv,[{label:"빨강",o:{}},{label:"주황",o:{color:"#ef7a32"}},{label:"청록",o:{color:"#2f9e9a"}},{label:"빈 트레일러",o:{box:!1}}],ge("길이 16m · 폭 2.5m · 운전석 높이 3.2m(컨테이너 포함 약 4m)")),ie("vehicle.reefer","차량","냉동탑차","미래상(수산물 유통)","눈송이와 「냉장」 표시",sv,null,ge("9 × 2.5 × 3.6m")),ie("vehicle.agv","차량","무인 이송장비(AGV)","미래상(자율하역)","운전석 없는 납작한 양방향 운반차",rv,[{label:"빈 차",o:{}},{label:"40피트 적재",o:{box:!0}}],ge("15 × 3 × 1.7m")),ie("vehicle.amr","차량","위판장 이송 로봇","미래상(부두 ↔ 위판장)","상자를 싣고 다니는 작은 로봇",ov,null,ge("1.5 × 1.0 × 0.9m")),ie("vehicle.plane","차량","비행기","미래상(크루즈 관광)","흰 동체와 파란 날개",av,null,ge("길이 37.6m · 날개 폭 35.8m · 높이 11.8m(중형 여객기 크기로 가정)")),ie("equip.container","장비","컨테이너","미래상(항만)","표준 치수. 색 일곱 가지",Uh,[{label:"20피트",o:{}},{label:"40피트",o:{size:"40ft",color:sr[2]}},...sr.slice(1).map((n,t)=>({label:["청록","남색","노랑","연두","자주","하늘"][t],o:{color:n}}))],ci.iso),ie("equip.sts","장비","안벽 크레인","미래상(자율하역)","붐이 정면(바다) 쪽. 트롤리가 하역을 되풀이",cv,null,ge("높이 75m")),ie("equip.yard","장비","장치장 크레인","미래상(자율하역)","레일식 자동화 크레인. 트롤리와 집게가 움직임",lv,null,ge("레일 간격 30m")),ie("equip.drone","장비","드론","미래상 · 오오아이 장면","프로펠러가 돌고 떠 있음",hv,null,ge("폭 1m")),ie("equip.satellite","장비","위성","미래상 · 오오아이 장면","두 가지 모양",fv,[{label:"미래상",o:{}},{label:"오오아이 장면",o:{style:"오오아이"}}],ge("태양전지판 포함 폭 5~6m")),ie("equip.koai","장비","수거로봇(코아이)","입주기업 장면(코아이)","붉은 선체, 쌍동 부력체, 앞쪽 드럼이 돎",uv,null,ci.koai),ie("equip.debrisBot","장비","수거로봇(미래상)","미래상(해양쓰레기 자율 수거)","경사 수거판, 적재함, 회전 카메라",dv,null,ge("4m")),ie("equip.rov","장비","수중 점검 로봇(ROV)","미래상(해상풍력 유지관리)","노란 몸체와 추진기 둘",pv,null,ge("1.5m")),ie("equip.patrolRobot","장비","순찰 로봇","미래상(자율운항 기관실)","네 다리로 걸음",mv,null,ge("1m")),ie("equip.arm","장비","로봇팔","미래상(수산물 가공)","돌고 굽히며 집는 동작",gv,null,ge("높이 2.5m")),ie("equip.conveyor","장비","컨베이어","미래상(위판장·가공)","상자가 흘러감",_v,null,ge("5m")),ie("equip.cctv","장비","CCTV","미래상(위판장)","좌우로 돌아봄. 시야 원뿔을 켤 수 있음",yv,[{label:"기본",o:{}},{label:"시야 원뿔",o:{cone:!0}}],ge("기둥 포함 4m")),ie("equip.radar","장비","레이더","미래상(선박 마스트)","노란 안테나가 돎",xv,null,ge("안테나 폭 2m")),ie("equip.lidar","장비","라이다","미래상(자율운항선)","센서 머리가 돎",vv,null,ge("높이 1.5m")),ie("equip.stereoCam","장비","수중 스테레오 카메라","입주기업 장면(아가비타)","렌즈 둘이 정면",Ev,null,ge("본체 0.6m")),ie("equip.ptz","장비","물 위 회전 카메라","입주기업 장면(아가비타)","머리가 좌우로 돎",Mv,null,ge("높이 2.5m")),ie("equip.controlBuoy","장비","관제 부이","입주기업 장면(아가비타)","태양광판과 안테나, 물결에 흔들림",bv,null,ge("높이 약 3m")),ie("equip.lightBuoy","장비","등부표","미래상(기후·해양 예측)","불빛이 깜빡이고 흔들림",Sv,null,ge("높이 5m")),ie("equip.floatLidar","장비","부유식 라이다","미래상(해상풍력 상세)","위로 쏘는 빔 셋",Tv,null,ge("높이 4m(빔 제외)")),ie("equip.tower5g","장비","5G 기지국","미래상(자율운항 상세)","안테나 판 셋",wv,null,ge("높이 25m")),ie("equip.charger","장비","전기선박 충전기","미래상(섬 생활교통)","번개 표시와 불빛",Rv,null,ge("높이 1.8m")),ie("equip.shorePower","장비","육상전원 공급 장치","미래상(녹색해운항로)","플러그 그림과 녹색 불빛",Av,null,ge("높이 2m")),ie("equip.feeder","장비","자동 사료 투입기","미래상(스마트양식)","깔때기에서 사료가 떨어짐",Cv,null,ge("높이 5m")),ie("equip.glider","장비","수중 글라이더","미래상(기후·해양 예측)","오르내리며 미끄러짐",Pv,null,ge("2m"))];var{put:rn,B:ee,C:hi,S:Us,G:Ti,seeded:Zd,addTick:is,tex:Jd,mat:or}=Si,se=Math.PI,Lv=n=>or(n,{side:ve}),to=(n,t=1)=>new de({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:ve}),en='"Noto Sans KR",sans-serif';function Bh(n,t,e){let i=Jd(()=>{},n,t),s=i.userData.canvas.getContext("2d"),r=null;return{t:i,upd(o){let a=JSON.stringify(o);a!==r&&(r=a,e(s,n,t,o),i.needsUpdate=!0)}}}function Go(n,t,e,i,s,r){n.beginPath(),n.roundRect(t,e,i,s,r)}function Fh(n="#2b2b2b"){return new oi(new le().setFromPoints([new S,new S]),new Ln({color:n}))}var zh=(n,t)=>{n.geometry.setFromPoints(t),n.geometry.computeBoundingSphere()};function ss(n){let{L:t,Bm:e,T:i,deck:s,hw:r,top:o="#f4f5f2",bottom:a="#b3262c",deckC:c="#8a9096",rake:l=3,N:h=44,extra:d=[]}=n,u=[];for(let U=0;U<=h;U++)u.push(U/h);d.forEach(U=>u.push(U)),u.sort((U,M)=>U-M);let f=U=>{let M=r(U),T=Math.max(0,(U-.55)/.45),O=Math.pow(Math.max(0,1-T),.9),Y=-i+(U<.12?(.12-U)/.12*i*.55:0),$=s(U),L=M*(U>.55?O:1),F=[[M,$],[M*.985,0],[L*.93,Y*.5],[L*.72,Y*.88],[0,Y]],X=Math.max(0,(U-.8)/.2);return F.map(([V,Q])=>[V,Q,-l*X*($-Q)/($-Y+1e-6)])},g=[],_=[],p=(U,M,T,O,Y)=>U.push(...M,...T,...O,...M,...O,...Y);for(let U=0;U<u.length-1;U++){let M=u[U],T=u[U+1],O=-t/2+M*t,Y=-t/2+T*t,$=f(M),L=f(T);for(let F of[1,-1])for(let X=0;X<4;X++){let V=(Q,G,q)=>[F*Q[q][0],Q[q][1],G+Q[q][2]];p(X===0?g:_,V($,O,X),V(L,Y,X),V(L,Y,X+1),V($,O,X+1))}}let m=new k,x=(U,M)=>{let T=new le;T.setAttribute("position",new Qt(U,3)),T.computeVertexNormals();let O=rn(T,Lv(M),0,0,0,m);return O.castShadow=!1,O.userData.noCast=!0,O},y=f(0),v=-t/2,C=[],w=[];for(let U of[1,-1]){p(C,[0,y[0][1],v],[U*y[0][0],y[0][1],v],[U*y[1][0],0,v],[0,0,v]);for(let M=1;M<4;M++)p(w,[0,y[M][1],v],[U*y[M][0],y[M][1],v],[U*y[M+1][0],y[M+1][1],v],[0,y[M+1][1],v])}g.push(...C),_.push(...w);let P=[];for(let U=0;U<u.length-1;U++){let M=u[U],T=u[U+1],O=-t/2+M*t,Y=-t/2+T*t,$=f(M)[0],L=f(T)[0];p(P,[-$[0],$[1],O],[$[0],$[1],O],[L[0],L[1],Y+L[2]],[-L[0],L[1],Y+L[2]])}return x(g,o),x(_,a),x(P,c),m.userData.prof=f,m}function ar(n,{L:t,hw:e,deck:i,s0:s,s1:r,h:o=1.1,out:a="#f4f5f2",inn:c="#3f8a55",rail:l="#ffffff",gaps:h=[],step:d=.02}){for(let u of[1,-1])for(let f=s;f<r-1e-6;f+=d){let g=f,_=Math.min(r,f+d);if(h.some(([U,M,T])=>T===u&&g<M&&_>U))continue;let p=-t/2+g*t,m=-t/2+_*t,x=u*(e(g)-.06),y=u*(e(_)-.06),v=Math.hypot(m-p,y-x),C=i((g+_)/2),w=[or(u>0?a:c),or(u>0?c:a),or(l),or(l),or(a),or(a)],P=new At(new Me(.1,o,v+.02),w);P.position.set((x+y)/2,C+o/2,(p+m)/2),P.rotation.y=Math.atan2(y-x,m-p),P.castShadow=P.receiveShadow=!0,n.add(P),ee(.18,.06,v+.02,l,(x+y)/2,C+o,(p+m)/2,n).rotation.y=P.rotation.y}}function $d(n={}){let t=new k,e=n.color||"#2f6fb8";ee(.55,.7,.55,"#5a6170",0,0,0,t),ee(.7,.06,.7,"#3a4150",0,0,0,t);let i=Ti(t,0,.92,0),s=Ti(i),r=rn(new Bt(.25,.25,.08,24),e,-.07,0,0,s);r.rotation.z=se/2;let o=rn(new Bt(.25,.25,.08,24),e,.07,0,0,s);o.rotation.z=se/2,rn(new Bt(.17,.17,.08,20),"#1d2230",0,0,0,s).rotation.z=se/2;for(let c=0;c<6;c++){let l=ee(.02,.22,.03,"#dfe5ec",-.11,-.11,0,s);l.rotation.x=c*se/3,l.position.set(-.115,Math.cos(c*se/3)*0,0)}rn(new Bt(.12,.12,.22,14),"#26303f",.22,.92,0,t).rotation.z=se/2,ee(.08,.3,.08,"#5a6170",0,.65,-.3,t);let a=rn(new Bt(.05,.05,.26,10),"#e9eef3",0,1,-.34,t);return a.rotation.z=se/2,t.userData.drum=s,t.userData.lineIn=new S(0,1,-.38),is(t,(c,l)=>{s.rotation.x-=l*(n.speed??6)})}function Kd(n={}){let t=new k;ee(1.6,.8,.9,"#7f8a96",0,0,0,t),ee(1.7,.05,1,"#5a6170",0,.8,0,t);let e=Ti(t,0,1.05,-.35);ee(.5,.35,.45,"#2f6fb8",0,-.2,0,e);let i=rn(new Bt(.13,.13,.32,16),"#e9eef3",0,.12,-.08,e),s=rn(new Bt(.13,.13,.32,16),"#e9eef3",0,.12,.18,e);i.rotation.z=s.rotation.z=se/2,rn(new Bt(.09,.09,.2,12),"#26303f",.3,0,.05,e).rotation.z=se/2;let r=Ti(t,.55,.85,.25);for(let o=0;o<3;o++)hi(.09,.09,.5,"#f4f5f2",o*.2,0,0,r,8),hi(.012,.012,.7,"#2b2b2b",o*.2,.5,0,r,4),Us(.03,"#e2484d",o*.2,1.22,0,r,6,4);for(let o=0;o<4;o++)Us(.18,"#ff7a1a",-.55+o%2*.38,1+Math.floor(o/2)*.3,.2,t,10,8);return t.userData.lineOut=new S(0,1.2,-.55),is(t,(o,a)=>{n.run!==!1&&(i.rotation.x-=a*9,s.rotation.x+=a*9)})}function Qd(n={}){let t=new k,e=n.kind||"고정형";ee(.06,.25,.06,"#c9ced6",0,0,0,t);let i=Ti(t,0,.3,0);if(i.rotation.x=(n.tilt??25)*se/180,e==="광각"){Us(.11,"#f4f5f2",0,0,0,i,14,10);let r=rn(new je(.1,16,10,0,se*2,0,se/2),new Ee({color:"#1d2a44",transparent:!0,opacity:.75}),0,0,.04,i);r.rotation.x=se/2}else if(ee(.13,.13,.3,"#f4f5f2",0,-.065,0,i),ee(.17,.02,.34,"#e9edf2",0,.07,.02,i),rn(new Bt(.045,.045,.02,16),"#1d2a44",0,0,.16,i).rotation.x=se/2,e==="줌"){let r=ee(.012,.09,.012,"#2b3550",.02,-.04,.172,i);is(t,o=>{r.rotation.z=Math.sin(o*2)*.9})}let s=Us(.012,to("#ff3b3b"),.05,.05,.1,i,6,4);return is(t,r=>{s.visible=Math.sin(r*4)>0}),t.userData.head=i,t}function jd(n,t,e){let i=n*Math.tan(t*se/360),s=new De(i,n,20,1,!0);s.translate(0,-n/2,0),s.rotateX(-se/2);let r=new At(s,to(e,.13));return r.castShadow=!1,r.userData.noShadow=!0,r.userData.fx=!0,r}function ko(n,t="#5fe0f5"){let e=Jd((s,r,o)=>{s.clearRect(0,0,r,o),s.fillStyle="rgba(15,28,58,.85)",Go(s,0,0,r,o,18),s.fill(),s.strokeStyle=t,s.lineWidth=4,Go(s,2,2,r-4,o-4,16),s.stroke(),s.fillStyle=t,s.font=`bold 40px ${en}`,s.textAlign="center",s.textBaseline="middle",s.fillText(n,r/2,o/2+2)},220,64),i=new Xr(new js({map:e,transparent:!0,depthTest:!1}));return i.scale.set(1.4,.4,1),i.renderOrder=10,i.userData.fx=!0,i}function Ec(n={}){return Be({color:"#e2484d",pants:"#2b3550",helmet:"#ffffff",...n})}function Iv(n=1.3){let t=new k,e=Ti(t,0,0,0,-se/2,n/1.6),i=new je(.5,14,10);rn(i,"#24395f",0,0,0,e).scale.set(1.6,.5,.42),rn(i,"#d5dde6",0,-.08,0,e).scale.set(1.45,.34,.38);let o=rn(new De(.28,.5,4),"#24395f",-.92,0,0,e);o.rotation.z=se/2,o.scale.set(1,1,.25);let a=rn(new De(.08,.45,3),"#f2c230",-.1,.38,0,e);a.rotation.z=-.3;let c=rn(new De(.07,.4,3),"#f2c230",-.1,-.32,0,e);c.rotation.z=se+.3;for(let l=0;l<5;l++)ee(.05,.05,.05,"#f2c230",-.3-l*.11,.13,0,e);return t}function Uv(n={}){let t=n.L||54,e=n.W||8.7,i=3.3,s=n.mode||"양승",r=n.hull||"#f4f5f2",o=n.bottom||"#b3262c",a=n.bulwark||"#3f8a55",c=.8,l=1.25,h=3.25,d=Z=>{let ut=e/2;if(Z<.06)return ut*(.84+.16*Z/.06);if(Z<=.6)return ut;let bt=(Z-.6)/.4;return ut*Math.pow(Math.max(0,1-bt*bt),.9)},u=Z=>Z<c?l+.25*Math.pow(Math.max(0,(Z-.55)/.25),2):h+.3*Math.pow((Z-c)/(1-c),2),f=Z=>-t/2+Z*t,g=Z=>d(Z),_=new k,p=Ti(_);p.add(ss({L:t,Bm:e,T:i,deck:u,hw:d,top:r,bottom:o,extra:[c-1e-4,c]})),ee(e-.3,h-l-.25,.12,r,0,l+.25,f(c)-.05,p);for(let Z=0;Z<2;Z++)ee(.7,.05,.12,"#26375e",-1.4+Z*2.8,l+1.1,f(c)-.12,p);let m=.73,x=-1;ar(p,{L:t,hw:d,deck:u,s0:.004,s1:c,out:r,inn:a,gaps:[[m-.013,m+.013,x]]}),ar(p,{L:t,hw:d,deck:u,s0:c,s1:.995,h:.95,out:r,inn:r,step:.025});let y=f(.47),v=f(.655),C=e-1.8,w=2.3;ee(C,w,v-y,"#f7f7f3",0,l,(y+v)/2,p);for(let Z of[1,-1])for(let ut=0;ut<6;ut++)rn(new Bt(.16,.16,.04,12),"#26375e",Z*(C/2+.02),l+1.45,y+1.2+ut*(v-y-2.2)/5,p).rotation.z=se/2;let P=v-4.6,U=2.2,M=l+w;ee(C-.5,U,4.6,"#f7f7f3",0,M,v-2.3,p),ee(C-.3,.14,4.9,"#e3e6ea",0,M+U,v-2.3,p),ee(C-.46,.75,.05,"#26375e",0,M+1.1,v+.01,p);for(let Z of[1,-1])ee(.05,.75,4,"#26375e",Z*((C-.5)/2+.01),M+1.1,v-2.4,p);for(let Z of[1,-1])ee(1,.06,1.6,"#e3e6ea",Z*(C/2+.2),M,v-1.6,p),ee(.04,.9,1.6,"#ffffff",Z*(C/2+.71),M,v-1.6,p);ee(1.3,1.3,1.1,"#f7f7f3",0,M,P-1,p),ee(1.32,.3,1.12,"#1d2230",0,M+1.3,P-1,p);for(let Z of[1,-1])rn(new Bt(.3,.3,1,12),"#f4f5f2",Z*(C/2-.5),M+.3,P-2.6,p).rotation.x=se/2;let T=v-2.2,O=M+U+.14;hi(.07,.09,4.2,"#f4f5f2",0,O,T,p,8),ee(2.4,.08,.08,"#f4f5f2",0,O+2.6,T,p);let Y=Ti(p,0,O+3,T);ee(1.8,.1,.18,"#2b3550",0,0,0,Y),Us(.18,"#ffffff",0,O+4.35,T,p,10,8);for(let Z of[1,-1])hi(.015,.015,1.4,"#2b2b2b",Z*1,O+2.68,T,p,4);Us(.07,to("#ffffff"),0,O+4.2,T+.15,p,6,4),hi(.07,.09,6.5,"#f4f5f2",0,u(.92),f(.92),p,8),ee(1.6,.07,.07,"#f4f5f2",0,u(.92)+4.8,f(.92),p);let $=f(m),L=x*(g(m)-.1),F=u(m),X=rn(new Bt(.07,.07,1,12),"#e9eef3",L,F+.75,$,p);X.rotation.x=se/2;let V=$d({speed:s==="양승"?6:0});V.position.set(L-x*1.25,F,$+.2),V.rotation.y=x*se/2,p.add(V),ee(2.2,.9,1.3,"#9aa3ad",L-x*2,F,$-1.9,p),ee(2.3,.05,1.4,"#c9ced6",L-x*2,F+.9,$-1.9,p);for(let Z=0;Z<2;Z++)rn(new Bt(.08,.08,f(.36)-($-2.6),10),"#dfe3e8",L-x*(.55+Z*.2),F+1,(f(.36)+$-2.6)/2,p).rotation.x=se/2;let Q=Zd(21);for(let Z=0;Z<14;Z++)Us(.19,"#ff7a1a",L-x*(3+Z%4*.38),F+.2+Math.floor(Z/8)*.33,$+.9+Math.floor(Z%8/4)*.38,p,10,8);for(let Z=0;Z<3;Z++)ee(.6,.32,.42,"#f2c230",L-x*3.4,F+Z*.33,$-3.2,p);ee(.9,.5,.6,"#2f8fd9",L-x*2.6,F,$-4.2,p),ee(.55,.75,.45,"#26303f",L-x*1,F,$-3.5,p),ee(.5,.04,.4,"#9aa3ad",L-x*1,F+.75,$-3.5,p);let G=L-x*1.6,q=F+4.3;for(let Z of[-2.4,2.4])for(let ut of[-1.3,1.3])hi(.05,.05,4.3,"#c9ced6",G+ut,F,$+Z,p,6);ee(2.7,.08,.08,"#c9ced6",G,q,$-2.4,p),ee(2.7,.08,.08,"#c9ced6",G,q,$+2.4,p),ee(.08,.08,4.9,"#c9ced6",G+1.3,q,$,p),ee(.08,.08,4.9,"#c9ced6",G-1.3,q,$,p),ee(.5,.1,.3,to("#fff6d8"),G,q-.12,$,p);let j=f(.3);ee(3.2,1.25,2.6,"#3f8a55",0,l,j,p),ee(2.9,.02,2.3,"#2b2b2b",0,l+1.1,j,p);for(let Z=0;Z<3;Z++){let ut=rn(new cn(.9-Z*.12,.1,6,24),"#7f8a96",0,l+1.12+Z*.02,j,p);ut.rotation.x=se/2}for(let Z=0;Z<2;Z++)for(let ut=0;ut<4;ut++){let bt=x*(-1.2-ut*0),Dt=-2.4+ut*1.6,Ot=f(.4)+Z*.9;ee(.75,.45,.75,"#9aa3ad",Dt,l,Ot,p);let ct=rn(new cn(.25,.06,5,16),"#dfe3e8",Dt,l+.47,Ot,p);ct.rotation.x=se/2}for(let Z=0;Z<10;Z++)Us(.19,"#ff7a1a",2.6+Z%2*.38,l+.2+Math.floor(Z/2)%2*.33,f(.17)+Math.floor(Z/4)*.4,p,10,8);let ft=Kd({run:s==="투승"});ft.position.set(0,l,f(.03)),p.add(ft);let J=.6*g(.02),rt=f(.012);hi(.07,.1,7,"#f4f5f2",J,l,rt,p,8);let Et=new S(J,l+7,rt);for(let Z of[1,-1])hi(.08,.08,4.2,"#f4f5f2",Z*2.2,l,f(.06),p,8);ee(4.5,.14,.14,"#f4f5f2",0,l+4.2,f(.06),p),ee(.5,.1,.3,to("#fff6d8"),-1.2,l+4.05,f(.06),p);let Pt=Ti(p);Pt.visible=n.crew!==!1;let wt=Ec();wt.position.set(L-x*.7,F,$-.5),wt.rotation.y=x*se/2,Pt.add(wt);let kt=Ec({pose:"walk",color:"#ff6a3c"});kt.position.set(L-x*2.2,F,$-3),Pt.add(kt);let Zt=Ec();Zt.position.set(L-x*2,F,$-1),Zt.rotation.y=se,Pt.add(Zt);let Nt=Ec({tablet:!0});Nt.position.set(.9,l,f(.055)),Nt.rotation.y=se,Pt.add(Nt),is(Pt,Z=>{kt.position.z=$-3+Math.sin(Z*.4)*1.6,kt.rotation.y=Math.cos(Z*.4)>0?0:se});let Xt=Ti(p),D=["#5fe0f5","#ffd36b","#7fe08a","#ff9ad5","#b197fc"],_t=(Z,ut,bt,Dt,Ot,ct,re)=>{let Yt=Qd({kind:ut,tilt:Ot});Yt.position.copy(bt),Yt.rotation.y=Dt,p.add(Yt);let qt=Ti(Xt);qt.position.copy(bt).add(new S(0,.3,0)),qt.rotation.order="YXZ",qt.rotation.y=Dt,qt.rotation.x=Ot*se/180,qt.add(jd(ct,re,D[Z-1]));let Vt=ko("CAM "+Z,D[Z-1]);Vt.position.copy(bt).add(new S(0,.95,0)),Xt.add(Vt)};_t(1,"고정형",new S(0,M+U+.14,v-.05),0,35,7,60),_t(2,"줌",new S(G,q-.3,$),x*se/2,75,4.2,70),_t(3,"광각",new S(L-x*.25,F+1.15,$+1),x*se/2,35,5,100),_t(4,"고정형",new S(0,l+w,y-.05),se,25,7,70),_t(5,"고정형",new S(0,l+4.2,f(.06)-.1),se,20,8,60),Xt.visible=n.cams!==!1;let nt=new S(L+x*9,0,$+7),gt=new S(L,F+.82,$),tt=Fh("#2b2b2b");p.add(tt);let Ut=Iv(1.3);p.add(Ut),Ut.visible=!1,tt.userData.fx=Ut.userData.fx=!0,_.userData.cams=Xt,_.userData.fish=Ut,_.userData.crew=Pt;let Rt=new S(0,l+1.2,f(.03)-.55),A=new S(0,0,f(0)-14),b=Fh("#2b2b2b");p.add(b),b.userData.fx=!0;let W=Fh("#e2484d");p.add(W),W.userData.fx=!0;let dt=[];for(let Z=0;Z<9;Z++){let ut=new At(new Te(.06,1),to(Z%2?"#ff7a1a":"#e2484d"));ut.userData.fx=!0,p.add(ut),dt.push(ut)}let ht=new S,lt=(Z,ut,bt)=>{let Dt=[];for(let Ot=0;Ot<=24;Ot++){let ct=Ot/24;ht.lerpVectors(Z,ut,ct),Dt.push(new S(ht.x,ht.y-Math.sin(ct*se)*bt,ht.z))}return Dt};return is(_,Z=>{let ut=s==="양승",bt=s==="투승";if(tt.visible=ut,b.visible=bt,W.visible=bt,dt.forEach(Dt=>Dt.visible=bt),ut){zh(tt,[nt,gt,V.position.clone().add(new S(0,.95,0))]);let Dt=Z%16/16;if(Ut.visible=Dt<.45,Ut.visible){let Ot=Dt/.45;Ut.position.lerpVectors(nt,gt,Ot),Ut.position.y+=-1.2*(1-Ot)*(Ot<.3?1:0),Ut.rotation.set(0,x>0?se/2:-se/2,-.9+Ot*.4),Ut.rotation.z+=Math.sin(Z*9)*.15}}else Ut.visible=!1;if(bt){zh(b,lt(Rt,A,-.4));let Dt=new S(J*.3,0,f(0)-60),Ot=lt(Et,Dt,2.5);zh(W,Ot),dt.forEach((ct,re)=>{let Yt=Ot[2+re*2],qt=Math.max(.4,Yt.y*.95);ct.scale.y=qt,ct.position.set(Yt.x+Math.sin(Z*6+re)*.08,Yt.y-qt/2,Yt.z),ct.rotation.y=Math.sin(Z*5+re)*.6})}p.rotation.z=Math.sin(Z*.7)*.025,p.rotation.x=Math.sin(Z*.5+1)*.012,p.position.y=Math.sin(Z*.9)*.08,Y.rotation.y=Z*2.2}),_.userData.cams=Xt,_}function Dv(n={}){return $d(n)}function Nv(n={}){return Kd(n)}function Hv(n={}){let t=new k,e=Qd(n);if(t.add(e),n.cone!==!1){let i=Ti(t,0,.3,0);i.rotation.x=(n.tilt??25)*se/180,i.add(jd(n.len||3,n.kind==="광각"?100:n.kind==="줌"?30:60,n.color||"#5fe0f5"))}return t}function tp(n,t,e,i,s){let r=s.scene||"양승 갑판";if(n.fillStyle="#0b0f17",n.fillRect(0,0,t,e),r==="바다"){let a=n.createLinearGradient(0,0,0,e);a.addColorStop(0,"#1f4f8f"),a.addColorStop(1,"#0d2a55"),n.fillStyle=a,n.fillRect(0,0,t,e),n.strokeStyle="rgba(255,255,255,.25)";for(let c=0;c<18;c++){n.beginPath();let l=(c*37+i*20)%e;n.moveTo(0,l),n.bezierCurveTo(t*.3,l-10,t*.6,l+10,t,l),n.stroke()}n.strokeStyle="#e8e8e8",n.lineWidth=3,n.beginPath(),n.moveTo(t*.1,e),n.quadraticCurveTo(t*.4,e*.4,t*.95,e*.25),n.stroke(),n.fillStyle="#ff7a1a",n.beginPath(),n.arc(t*(.55+.05*Math.sin(i)),e*.45,9,0,7),n.fill();return}if(n.fillStyle="#5d6470",n.fillRect(0,0,t*.78,e),n.fillStyle="#060a12",n.fillRect(t*.82,0,t*.18,e),n.fillStyle="#2f7a4a",n.fillRect(t*.74,0,t*.05,e),n.fillStyle="#e8edf2",n.fillRect(t*.79,0,t*.03,e),n.fillStyle="rgba(255,255,230,.18)",n.beginPath(),n.ellipse(t*.5,e*.45,t*.32,e*.42,0,0,7),n.fill(),r==="양승 갑판"){for(let a=0;a<4;a++)n.fillStyle="#e9b52a",n.fillRect(t*.12,e*(.12+a*.1),t*.1,e*.08);n.fillStyle="#2f8fd9",n.fillRect(t*.03,e*.72,t*.12,e*.2),n.fillStyle="#3f9a55",n.fillRect(t*.3,e*.4,t*.05,e*.5);for(let a=0;a<9;a++)n.fillStyle="#ff7a1a",n.beginPath(),n.arc(t*(.05+a%3*.05),e*(.05+Math.floor(a/3)*.07),9,0,7),n.fill();n.fillStyle="#b98a3a",n.fillRect(t*.4,e*.7,t*.22,e*.28)}else for(let a=0;a<3;a++)for(let c=0;c<4;c++)n.fillStyle="#9aa3ad",n.fillRect(t*(.08+c*.15),e*(.12+a*.27),t*.12,e*.2),n.strokeStyle="#dfe3e8",n.lineWidth=3,n.beginPath(),n.arc(t*(.14+c*.15),e*(.22+a*.27),14,0,7),n.stroke();if([[.55+.03*Math.sin(i*.7),.35],[.62,.62+.04*Math.sin(i)],[.45,.2]].forEach(([a,c])=>{n.fillStyle="#e2484d",n.beginPath(),n.ellipse(t*a,e*c,16,12,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(t*a,e*c-2,7,0,7),n.fill()}),s.detect!==!1){let a=t*(.5+.02*Math.sin(i)),c=e*.5;n.fillStyle="#c7d0db",n.beginPath(),n.ellipse(a,c,46,12,.1,0,7),n.fill(),n.fillStyle="#24395f",n.beginPath(),n.ellipse(a,c-4,44,7,.1,0,7),n.fill();let l=s.label||"황다랑어 0.93 · 129cm",h=/상어|보호/.test(l),d=h?"#ff5a4a":"#ffd23f";n.strokeStyle=d,n.lineWidth=3,n.strokeRect(a-60,c-26,120,52),n.font=`bold 18px ${en}`;let u=n.measureText(l).width+14;n.fillStyle=d,n.fillRect(a-60,c-50,u,24),n.fillStyle="#0b0f17",n.fillText(l,a-53,c-32),h&&(n.fillStyle="#ff5a4a",n.fillRect(10,40,170,26),n.fillStyle="#fff",n.font=`bold 16px ${en}`,n.fillText("보호종 · 즉시 확인",18,59))}}function ep(n,t,e,i,s){tp(n,t,e,i,s),n.fillStyle="rgba(0,0,0,.55)",n.fillRect(0,0,t,32),n.fillStyle="#ffffff",n.font=`bold 18px ${en}`,n.fillText(s.title||"CAM 2 · 양승 갑판",12,22),n.fillStyle=Math.floor(i*2)%2?"#ff3b3b":"#7a1a1a",n.beginPath(),n.arc(t-70,16,7,0,7),n.fill(),n.fillStyle="#ffffff",n.fillText("녹화",t-58,22),n.fillStyle="rgba(255,255,255,.7)",n.font=`14px ${en}`,n.fillText("2026-07-22 06:"+String(17+Math.floor(i/60)%40).padStart(2,"0")+":"+String(Math.floor(i)%60).padStart(2,"0")+" · 35°03′N 129°07′E",12,e-10)}function Ov(n={}){let t=new k,e=n.w||3.2,i=e*9/16,s=Bh(640,360,(o,a,c,l)=>ep(o,a,c,l,n)),r=new At(new Te(e,i),new de({map:s.t}));return r.position.y=(n.y??1.2)+i/2,t.add(r),ee(e+.1,i+.1,.06,"#1d2230",0,(n.y??1.2)-.05,-.04,t),n.stand!==!1&&(hi(.05,.05,n.y??1.2,"#9aa3b0",0,0,-.06,t,8),hi(.4,.4,.05,"#9aa3b0",0,0,-.06,t,16)),is(t,o=>s.upd(Math.floor(o*6)/6))}function Fv(n,t,e,i,s){n.fillStyle="#0b1220",n.fillRect(0,0,t,e);let r=(u,f,g,_,p=12)=>{n.fillStyle="#121c2e",Go(n,u,f,g,_,p),n.fill()};r(14,14,230,150),n.fillStyle="#e8f0ff",n.font=`900 40px ${en}`,n.fillText("EM",30,60),n.font=`bold 20px ${en}`,n.fillText(s.vessel||"제55 원양호",30,145),n.fillStyle="#f4f5f2",n.fillRect(120,90,70,16),n.fillStyle="#b3262c",n.fillRect(120,106,70,8),r(14,176,230,260),n.fillStyle="#e8f0ff",n.font=`bold 20px ${en}`,n.fillText("항해",30,206),n.strokeStyle="#3a4d75",n.lineWidth=8,n.beginPath(),n.arc(129,318,78,0,7),n.stroke();let o=(102+Math.sin(i*.3)*6)*se/180;n.strokeStyle="#43d17a",n.lineWidth=4,n.beginPath(),n.moveTo(129,318),n.lineTo(129+Math.sin(o)*70,318-Math.cos(o)*70),n.stroke(),n.fillStyle="#e8f0ff",n.font=`bold 22px ${en}`,n.textAlign="center",n.fillText(Math.round(o*180/se)+"°",129,326),n.textAlign="left",r(14,448,230,98),n.fillStyle="#e8f0ff",n.font=`bold 20px ${en}`,n.fillText("저장 공간",30,478),[0,1].forEach(u=>{n.fillStyle="#26344d",n.fillRect(30,494+u*26,196,10),n.fillStyle="#43d17a",n.fillRect(30,494+u*26,172,10)}),r(256,14,600,100),[["속력","9.5 kn"],["투승",s.mode==="투승"?"진행 중":"대기"],["선원","4명 감지"],["양승",s.mode==="투승"?"대기":"진행 중"]].forEach(([u,f],g)=>{let _=300+g*140;n.strokeStyle="#26344d",n.lineWidth=7,n.beginPath(),n.arc(_+30,56,24,se*.8,se*2.2),n.stroke(),n.strokeStyle=/진행|감지|kn/.test(f)?"#43d17a":"#ffd36b",n.beginPath(),n.arc(_+30,56,24,se*.8,se*(.8+1.4*(.5+.5*Math.sin(i*.5+g)))),n.stroke(),n.fillStyle="#9aa8c4",n.font=`16px ${en}`,n.fillText(u,_+14,30),n.fillStyle="#e8f0ff",n.font=`bold 16px ${en}`,n.fillText(f,_,104)});let c=Math.floor(i*2)%2;n.fillStyle=c?"#e2484d":"#a8343a",Go(n,868,14,158,100,12),n.fill(),n.fillStyle="#fff",n.font=`bold 18px ${en}`,n.fillText("● 녹화",884,42),n.font=`bold 34px ${en}`;let l=Math.floor(i);n.fillText("00:"+String(Math.floor(l/60)%60).padStart(2,"0")+":"+String(l%60).padStart(2,"0"),884,92),r(256,126,600,420),n.strokeStyle="rgba(95,224,245,.15)",n.lineWidth=1;for(let u=0;u<12;u++)n.beginPath(),n.moveTo(256,300+u*20),n.lineTo(856,260+u*26),n.stroke();n.save(),n.translate(556,340),n.rotate(-.18),n.fillStyle="#b3262c",n.beginPath(),n.moveTo(-200,20),n.lineTo(150,20),n.lineTo(210,0),n.lineTo(150,36),n.lineTo(-200,36),n.closePath(),n.fill(),n.fillStyle="#f4f5f2",n.beginPath(),n.moveTo(-200,-20),n.lineTo(170,-20),n.lineTo(215,-2),n.lineTo(150,20),n.lineTo(-200,20),n.closePath(),n.fill(),n.fillStyle="#e3e6ea",n.fillRect(-20,-70,110,50),n.fillStyle="#26375e",n.fillRect(-14,-60,98,14),n.fillStyle="#f4f5f2",n.fillRect(30,-130,6,60),[[70,-74,1],[140,-24,2],[120,18,3],[-26,-66,4],[-190,-40,5]].forEach(([u,f,g])=>{n.fillStyle="#5fe0f5",n.beginPath(),n.arc(u,f,7,0,7),n.fill(),n.font=`bold 14px ${en}`,n.fillText("CAM "+g,u+8,f-8)}),n.restore(),["CAM 1 · 갑판","CAM 2 · 양승 갑판","CAM 3 · 어구","CAM 4 · 저장 구역","CAM 5 · 투승"].forEach((u,f)=>{let g=126+f*86;r(868,g,158,78,8),n.save(),n.beginPath(),n.rect(872,g+4,150,70),n.clip(),n.translate(872,g+4),n.scale(150/640,70/360),tp(n,640,360,i+f,{scene:f===2||f===4?"바다":f===3?"저장":"양승 갑판",detect:f===1}),n.restore(),n.fillStyle="rgba(0,0,0,.6)",n.fillRect(872,g+54,150,20),n.fillStyle="#fff",n.font=`bold 13px ${en}`,n.fillText(u,878,g+69)})}function zv(n={}){let t=new k,e=n.w||3.6,i=e*560/1040,s=Bh(1040,560,(o,a,c,l)=>Fv(o,a,c,l,n)),r=new At(new Te(e,i),new de({map:s.t}));return r.position.y=(n.y??1.1)+i/2,t.add(r),ee(e+.12,i+.12,.07,"#1d2230",0,(n.y??1.1)-.06,-.05,t),n.stand!==!1&&(hi(.06,.06,n.y??1.1,"#9aa3b0",0,0,-.07,t,8),hi(.45,.45,.05,"#9aa3b0",0,0,-.07,t,16)),is(t,o=>s.upd(Math.floor(o*4)/4))}function Bv(n,t,e,i,s,r){n.fillStyle="#0b1220",n.fillRect(0,0,t,e),n.fillStyle="#5fe0f5",n.font=`bold 26px ${en}`;let o={지도:"선박 위치 감시(VMS)",표:"조업 선박 현황",경보:"경보 · 확인 요청",카메라:"선상 영상"};if(n.fillText(r.title||o[s],20,38),s==="지도"){n.fillStyle="#163a6b",n.fillRect(20,56,t-40,e-76),n.strokeStyle="rgba(127,211,255,.15)";for(let c=20;c<t-20;c+=40)n.beginPath(),n.moveTo(c,56),n.lineTo(c,e-20),n.stroke();n.fillStyle="#3c6b4a",n.beginPath(),n.moveTo(20,e-20),n.lineTo(20,e-150),n.bezierCurveTo(90,e-160,130,e-90,200,e-20),n.fill(),n.strokeStyle="#ffd36b",n.setLineDash([10,8]),n.lineWidth=3,n.beginPath(),n.moveTo(300,56),n.bezierCurveTo(330,200,420,300,560,e-20),n.stroke(),n.setLineDash([]),n.fillStyle="#ffd36b",n.font=`16px ${en}`,n.fillText("배타적경제수역 경계",330,90);let a=Zd(3);for(let c=0;c<26;c++){let l=60+a()*(t-120),h=80+a()*(e-120),d=c===7;if(n.fillStyle=d?"#ff5a4a":"#43d17a",n.beginPath(),n.moveTo(l+9,h),n.lineTo(l-6,h-6),n.lineTo(l-6,h+6),n.fill(),d){let u=14+i*12%26;n.strokeStyle="rgba(255,90,74,"+(1-u/40)+")",n.lineWidth=3,n.beginPath(),n.arc(l,h,u,0,7),n.stroke(),n.fillStyle="#ff5a4a",n.font=`bold 16px ${en}`,n.fillText("항적 끊김 · 확인 필요",l+14,h-12)}}}else if(s==="표"){let a=["선명","위치","속력","조업","EM"],c=[["제55 원양호","태평양 중부","9.5","양승","정상"],["제7 대양호","인도양","0.0","대기","정상"],["제12 동양호","대서양","8.1","투승","정상"],["제3 해성호","태평양 서부","2.3","양승","확인"],["제21 금양호","태평양 남부","10.4","이동","정상"],["제9 신양호","인도양","1.1","양승","정상"]],l=[190,160,80,90,80],h=20;n.font=`bold 18px ${en}`,a.forEach((d,u)=>{n.fillStyle="#9aa8c4",n.fillText(d,h,82),h+=l[u]}),c.forEach((d,u)=>{let f=118+u*42,g=Math.floor(i/2)%c.length===u;n.fillStyle=g?"#1d3358":u%2?"#111b2c":"#0e1726",n.fillRect(14,f-28,t-28,38),h=20,d.forEach((_,p)=>{n.fillStyle=p===4&&_==="확인"?"#ff9a3c":p===3&&_!=="대기"&&_!=="이동"?"#43d17a":"#e8f0ff",n.font=`${p?500:700} 18px ${en}`,n.fillText(_,h,f),h+=l[p]})})}else s==="경보"?[["보호종(상어) 어획 의심","제55 원양호 · CAM 2","#ff5a4a"],["항적 신호 끊김 2시간","제3 해성호","#ff9a3c"],["투승 중 새 쫓는 줄 미사용","제12 동양호 · CAM 5","#ff9a3c"],["어획 보고와 영상 불일치","제9 신양호","#ffd36b"]].forEach(([c,l,h],d)=>{let u=62+d*92,f=d===0&&Math.floor(i*2)%2;n.fillStyle=f?"#3a1a22":"#121c2e",Go(n,16,u,t-32,80,10),n.fill(),n.fillStyle=h,n.fillRect(16,u,8,80),n.font=`bold 22px ${en}`,n.fillText("⚠ "+c,40,u+34),n.fillStyle="#9aa8c4",n.font=`18px ${en}`,n.fillText(l,40,u+64)}):(n.save(),n.translate(20,56),n.scale((t-40)/640,(e-76)/360),ep(n,640,360,i,{label:"상어 · 보호종 147cm",title:"CAM 2 · 양승 갑판"}),n.restore())}function np(n={}){let t=new k,e=n.kind||"지도",i=n.w||3.2,s=i*9/16,r=Bh(640,360,(a,c,l,h)=>Bv(a,c,l,h,e,n)),o=new At(new Te(i,s),new de({map:r.t}));return o.position.y=(n.y??1.2)+s/2,t.add(o),ee(i+.1,s+.1,.06,"#1d2230",0,(n.y??1.2)-.05,-.04,t),n.stand!==!1&&(hi(.05,.05,n.y??1.2,"#9aa3b0",0,0,-.06,t,8),hi(.4,.4,.05,"#9aa3b0",0,0,-.06,t,16)),is(t,a=>r.upd(Math.floor(a*4)/4))}function Gv(n={}){let t=new k,e=2.4,i=e*9/16,s=[["지도","경보","카메라"],["표","지도","카메라"]];if(ee(3*e+.4,2*i+.4,.2,"#1d2230",0,.8,-.15,t),s.forEach((r,o)=>r.forEach((a,c)=>{let l=np({kind:a,w:e,y:0,stand:!1,title:a==="지도"&&o?"어장 · 조업 구역":void 0});l.position.set((c-1)*(e+.04),.8+.2+(1-o)*(i+.04),0),t.add(l)})),n.desk!==!1){ee(5.2,.75,1,"#e3e6ea",0,0,2.6,t);for(let r of[-1.6,0,1.6]){ee(.9,.55,.05,"#1d2230",r,.78,2.4,t);let o=Be({pose:"sit",color:"#2c3e8f",hair:"#2a2a33",seat:.5});o.position.set(r,0,3.4),o.rotation.y=se,t.add(o),ee(.5,.5,.5,"#4a5568",r,0,3.4,t)}}return t}var Is=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),Mc="썬컴 발표자료 · 시연 영상(One Ocean Week 2026)",tM=[Is("ship.longliner","선박","원양 참치 연승어선","입주기업 장면(썬컴) — "+Mc,"우현 앞 양승 구역(양승기 · 롤러 · 작업대 · 부이), 뒤 갑판 주낙줄 통 · 투승기 · 새 쫓는 줄 기둥, EM 카메라 5대와 보는 범위",Uv,[{label:"양승 중",o:{}},{label:"투승 중",o:{mode:"투승"}},{label:"카메라 범위 끄기",o:{cams:!1}}],"전장 54m · 폭 8.7m · 선원 22명(미국 해양대기청 관찰 보고서의 공해 참치 연승어선). 흘수 3.3m · 갑판 높이 · 상부구조 크기는 가정값. 카메라 배치는 썬컴 발표자료"),Is("equip.lineHauler","장비","양승기(주낙 끌어올리는 기계)","입주기업 장면(썬컴)","받침 · 유압 모터 · V자 홈 드럼 · 안내 롤러. 드럼이 돎",Dv,null,"가정값: 높이 약 1.15m · 드럼 지름 0.5m"),Is("equip.lineShooter","장비","투승대(투승기 · 작업대 · 무선 부표)","입주기업 장면(썬컴)","주낙줄을 내보내는 롤러 둘 · 부이 · 무선 부표",Nv,null,"가정값: 작업대 1.6 × 0.9m"),Is("equip.emCamera","장비","선상 전자모니터링(EM) 카메라","입주기업 장면(썬컴) — "+Mc,"햇빛 가리개 달린 하우징 · 받침 · 보는 범위. 고정형 / 줌(렌즈 와이퍼) / 광각(돔)",Hv,[{label:"고정형",o:{}},{label:"줌(와이퍼)",o:{kind:"줌"}},{label:"광각(돔)",o:{kind:"광각"}}],"가정값: 하우징 약 0.3m. 종류는 썬컴 발표자료(광각 최대 180도 · 광학 줌 · 렌즈 와이퍼)"),Is("info.emScreen","정보 표현","선상 EM 화면","입주기업 장면(썬컴) — "+Mc,"항해 나침반 · 저장 공간 · 배 모형과 카메라 위치 · 카메라 5개 · 속력 · 투승 · 선원 · 양승 · 녹화 시간",zv,[{label:"양승 중",o:{}},{label:"투승 중",o:{mode:"투승"}}],"표시용: 폭 3.6m — 장면에서 크기를 다시 정함. 화면 구성은 썬컴 EM 플랫폼 시연 화면을 따름"),Is("info.camFeed","정보 표현","선상 카메라 화면","입주기업 장면(썬컴) — "+Mc,"위에서 내려다본 양승 갑판 · 탐지 상자와 이름 · 녹화 표시 · 시각과 위치",Ov,[{label:"황다랑어 탐지",o:{}},{label:"보호종(상어) 경보",o:{label:"상어 · 보호종 147cm"}},{label:"저장 구역",o:{scene:"저장",detect:!1,title:"CAM 4 · 저장 구역"}},{label:"바다(투승)",o:{scene:"바다",detect:!1,title:"CAM 5 · 투승"}}],"표시용: 폭 3.2m. 장면 구성은 썬컴 시연 영상(양승 갑판 카메라)을 따름"),Is("info.fmcPanel","정보 표현","조업감시센터 화면","입주기업 장면(썬컴)","선박 위치 지도 · 선박 표 · 경보 목록 · 선상 영상 중 하나",np,[{label:"지도",o:{}},{label:"선박 표",o:{kind:"표"}},{label:"경보",o:{kind:"경보"}},{label:"카메라",o:{kind:"카메라"}}],"표시용: 폭 3.2m. 지도는 실제 지형이 아닌 그림"),Is("info.fmcWall","정보 표현","조업감시센터 상황판","입주기업 장면(썬컴)","화면 3 × 2(지도 · 경보 · 카메라 · 선박 표) · 관제 책상 · 근무자 셋",Gv,[{label:"책상 포함",o:{}},{label:"화면만",o:{desk:!1}}],"표시용: 폭 약 7.6m")];var{put:Gn,B:xt,C:Gh,S:gi,G:ue,seeded:kv,addTick:Ns,tex:Vv,mat:Wv}=Si,pe=Math.PI,rs=(n,t=1)=>new de({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:ve}),fn=(n,t,e,i,s,r,o,a="y",c=16)=>{let l=Gn(new Bt(n,n,t,c),e,i,s,r,o);return a==="x"&&(l.rotation.z=pe/2),a==="z"&&(l.rotation.x=pe/2),l};function kh(n,t,e,i,s,r,o,a,c="rgba(0,0,0,0)",l="#ffffff"){let h=Vv((u,f,g)=>{u.clearRect(0,0,f,g),u.fillStyle=c,u.fillRect(0,0,f,g),u.fillStyle=l,u.font=`bold ${g*.7}px "Noto Sans KR",sans-serif`,u.textAlign="center",u.textBaseline="middle",u.fillText(t,f/2,g/2+2)},512,96),d=new At(new Te(e,i),new de({map:h,transparent:!0,side:ve}));return d.position.set(s,r,o),d.rotation.y=a,n.add(d),d}function Xv(n,t,e,i,s=1,r="#8a8f98"){let o=ue(n,t,e,i),a=[];o.userData.fx=!0;for(let c=0;c<10;c++){let l=gi(1,new Ee({color:r,transparent:!0,opacity:.5,depthWrite:!1}),0,0,0,o,8,6);l.castShadow=!1,a.push({m:l,o:c/10})}return Ns(o,c=>a.forEach(l=>{let h=(c*.12+l.o)%1;l.m.position.set(-h*6*s,h*14*s,-h*10*s),l.m.scale.setScalar((1.2+h*4)*s),l.m.material.opacity=.45*(1-h)})),o}function qv(n={}){let t=n.L||199.98,e=n.W||32.24,i=19.3,s=n.draft??11,r=i-s,o=V=>{let Q=e/2;if(V<.05)return Q*(.8+.2*V/.05);if(V<=.82)return Q;let G=(V-.82)/.18;return Q*Math.pow(Math.max(0,1-G*G),.75)},a=V=>r+(V>.93?2.6:0)+.8*Math.pow(Math.max(0,(V-.7)/.3),2),c=V=>-t/2+V*t,l=new k,h=ue(l);h.add(ss({L:t,Bm:e,T:s,deck:a,hw:o,top:n.hull||"#1f2a44",bottom:n.bottom||"#a3282d",deckC:"#7a4e3e",rake:6,extra:[.93-1e-4,.93]})),ar(h,{L:t,hw:o,deck:a,s0:.93,s1:.995,h:1.2,out:n.hull||"#1f2a44",inn:"#dfe3e8",step:.01});let d=[],u=.2,f=.9,g=5,_=(f-u)*t/g;for(let V=0;V<g;V++){let Q=c(u)+_*(V+.5);xt(e*.62,1.6,_-6,"#2f3a33",0,r,Q,h);let G=xt(e*.6,.9,_-6.4,n.hatch||"#4f6b4a",0,r+1.6,Q,h);d.push(G);for(let q=-2;q<=2;q++)xt(e*.6,.12,.25,"#3f5a3b",0,r+2.5,Q+q*(_-7)/4,h)}let p=[];for(let V=0;V<4;V++){let Q=c(u)+_*(V+1),G=ue(h,0,r,Q);fn(1.4,8,"#f4f5f2",0,4,0,G);let q=ue(G,0,8,0);xt(4.2,4,4.4,"#f4f5f2",0,0,0,q),xt(1.6,1.2,.1,"#26375e",1,2.2,2.25,q);let j=ue(q,0,1.5,1.6),ft=xt(1.2,1.2,28,n.crane||"#f2c04b",0,-.6,14,j);j.rotation.x=-.18,p.push({hs:q,jb:j});let J=new oi(new le().setFromPoints([new S(0,0,28),new S(0,-6,28)]),new Ln({color:"#333"}));j.add(J)}let m=c(.03),x=c(.15),y=2.8,v=6,C=e-5;for(let V=0;V<v;V++){let Q=C-V*.4;xt(Q,y,x-m-V*.3,"#f4f5f2",0,r+V*y,(m+x)/2+V*.15,h);for(let G of[1,-1])xt(.05,.9,x-m-3,"#26375e",G*(Q/2+.02),r+V*y+1.2,(m+x)/2,h);xt(Q-1,.9,.05,"#26375e",0,r+V*y+1.2,x+V*.15-V*.3/2+.02,h)}let w=r+v*y;xt(e,3.2,9,"#f4f5f2",0,w,x-4.5,h),xt(e-1,1.3,.06,"#26375e",0,w+1.4,x+.02,h),xt(e+.4,.3,9.4,"#e3e6ea",0,w+3.2,x-4.5,h);let P=m+5,U=w,M=8.5,T=n.funnel||"#f4f5f2",O=ue(h,0,U,P);xt(7,M,8,T,0,0,0,O),xt(7.05,1.6,8.05,n.band||"#2f6fb8",0,M-3.2,0,O),xt(7.1,1.2,8.1,"#1d2230",0,M,0,O);for(let V of[-1.6,1.6])fn(.7,3,"#3a4150",V,M+1.2+1.5,-.5,O);Gh(.25,.3,12,"#f4f5f2",0,w+3.5,x-3,h,8),xt(6,.25,.25,"#f4f5f2",0,w+11,x-3,h);let Y=ue(h,0,w+12.2,x-3);xt(4,.3,.5,"#2b3550",0,0,0,Y);let $=ue(h);$.userData.fx=!0,$.visible=n.highlight!==!1;let L=new ts(new qr(new Me(7.8,M+5.5,8.8)),new Ln({color:"#ffd23f"}));L.position.set(0,U+(M+5.5)/2,P),$.add(L);let F=ko(n.label||"굴뚝(연돌)","#ffd23f");F.scale.set(14,4,1),F.position.set(0,U+M+10,P),$.add(F);let X=Xv(h,0,U+M+4,P-.5,1.4);if(X.visible=n.smoke!==!1,l.userData.funnel=ue(h,0,U+M,P),n.name)for(let V of[1,-1])kh(h,n.name,34,4,V*(e/2+.05),r-3,c(.86),V*pe/2);return Ns(l,V=>{h.position.y=Math.sin(V*.4)*.15,h.rotation.z=Math.sin(V*.3)*.006,L.material.color.setHSL(.13,1,.5+.2*Math.sin(V*4)),Y.rotation.y=V*1.5}),l}function Yv(n={}){let t=new k,e=12,i=9,s=10,r=1.8,o=2.4,a=n.hull||"#a3282d",c=n.top||"#1f2a44",l="#c9ced6",h=[];for(let G=0;G<=10;G++)h.push(new pt(G/10*(i-o),0));for(let G=1;G<=10;G++){let q=-pe/2+G/10*pe/2;h.push(new pt(i-o+Math.cos(q)*o,o+Math.sin(q)*o))}h.push(new pt(i,s));let d=new Ce;d.moveTo(0,-.25),h.forEach((G,q)=>{let j=q<10?[0,-1]:q<21?[Math.cos(-pe/2+(q-10)/10*pe/2),Math.sin(-pe/2+(q-10)/10*pe/2)]:[1,0];d.lineTo(G.x+j[0]*.25,G.y+j[1]*.25)});for(let G=h.length-1;G>=0;G--)d.lineTo(h[G].x,h[G].y);d.closePath();let u=new $e(d,{depth:e,bevelEnabled:!1});u.translate(0,0,-e/2);let f=Gn(u,Wv(a,{side:ve}),0,0,0,t),g=n.wl??7,_=new At(new Te(e,.5),rs("#1d2230"));_.rotation.y=pe/2,_.position.set(i+.26,g,0),t.add(_),xt(.26,s-g,e,c,i+.12,g,0,t),xt(i-.3,.15,e/2,l,(i-.3)/2,r,e/4,t);for(let G=0;G<4;G++){let q=1.5+G*1.8;q>3.7&&q<6.3?(xt(.15,r,e/2-3.4,"#9aa3ad",q,0,(-e/2-3.4)/2,t),xt(.15,r,e/2-1.4,"#9aa3ad",q,0,(e/2-1.4)/2,t)):xt(.15,r,e,"#9aa3ad",q,0,0,t)}xt(i-1,.08,4,"#7f8a96",(i-1)/2,r+1.2,e/2-2,t);let p=(G,q,j,ft,J)=>{let rt=ue(t,...G),Et="#8e979f";if(J==="y"){for(let[Pt,wt,kt,Zt]of[[-q/2,0,.15,ft],[q/2,0,.15,ft],[0,-ft/2,q,.15],[0,ft/2,q,.15]])n.open&&(Pt<0||wt<0)||xt(kt,j,Zt,Et,Pt,0,wt,rt);n.open||xt(q,.15,ft,Et,0,j,0,rt)}else{for(let[Pt,wt,kt,Zt]of[[0,-ft/2,j,.15],[0,ft/2,j,.15]])xt(q,kt,Zt,Et,0,Pt,wt,rt);xt(q,.15,ft,Et,0,0,0,rt),xt(q,.15,ft,Et,0,j,0,rt),xt(.15,j,ft,Et,-q/2,0,0,rt)}return rt},m=p([5,0,-2.4],2.4,r-.1,2,"y"),x=p([i-1.1,2.6,2.8],2,1.4,2.2,"x"),y=(G,q,j,ft)=>{let J=ue(G);for(let rt=0;rt<=8;rt++)xt(.06,.08,j,"#5a6170",-q/2+rt*q/8,0,0,J);return J.rotation.copy(ft),J};y(t,2.4,2,new ji(0,0,0)).position.set(5,-.3,-2.4),y(t,1.4,2.2,new ji(0,0,pe/2)).position.set(i+.32,2.6+.7,2.8);let w="#2f8f6a",P=new bn([new S(5,r-.1,-2.4),new S(5,r+1,-2.4),new S(5,r+2,-1.2),new S(4.2,r+2.2,0),new S(3,r+2.2,.6)]);Gn(new In(P,30,.22,10),w,0,0,0,t);let U=new bn([new S(i-1.1,3.3,2.8),new S(6.5,3.3,2),new S(4.2,r+2.2,.8),new S(3,r+2.2,.6)]);Gn(new In(U,30,.18,10),w,0,0,0,t);let M=(G,q,j)=>{fn(.32,.5,"#3a4150",G,q,j,t,"x"),fn(.05,.6,"#c9ced6",G,q+.4,j,t);let ft=Gn(new cn(.28,.04,6,20),"#e2484d",G,q+.72,j,t);ft.rotation.x=pe/2};M(5,r+.9,-2.4),M(7.6,3.3,2.6),fn(.55,1.4,"#4a6b8a",3,r+1.6,.6,t),fn(.6,.15,"#2b3550",3,r+2.35,.6,t);let T=ue(t,1.3,r+.1,1.6);xt(1.2,.9,1,"#2f6fb8",0,0,0,T),fn(.38,1,"#2b3550",0,1.4,0,T),Gn(new In(new bn([new S(3,r+1,.6),new S(2,r+.5,1.2),new S(1.3,r+.5,1.6)]),12,.16,8),w,0,0,0,t);let O=ue(t);O.visible=!!n.fouling;let Y=kv(5);for(let G=0;G<70;G++){let q=G<40,j=q?5+(Y()-.5)*2.2:i-.2,ft=q?.1+Y()*(r-.3):2.7+Y()*1.2,J=q?-2.4+(Y()-.5)*1.8:2.8+(Y()-.5)*2;Gn(new De(.07+Y()*.06,.1,6),Y()<.5?"#d8cfb8":"#7f9a5a",j,ft,J,O).rotation.set(Y()*3,Y()*3,0)}let $=ue(t);$.userData.fx=!0,$.visible=n.flow!==!1;let L=[];for(let G=0;G<18;G++){let q=gi(.09,rs("#5fe0f5"),0,0,0,$,8,6);q.castShadow=!1,L.push({m:q,o:G/18,c:G%2?U:P})}let F=[new S(5,-1.6,-2.4),new S(i+1.6,3.3,2.8)],X=new S;Ns($,G=>L.forEach(q=>{let j=(G*.25+q.o)%1;if(j<.3){let ft=F[q.c===P?0:1],J=q.c.getPointAt(0);X.lerpVectors(ft,J,j/.3)}else q.c.getPointAt((j-.3)/.7,X);q.m.position.copy(X)}));let V=ue(t);V.userData.fx=!0,V.visible=n.labels!==!1,[["아래 시체스트",5,-2.2,-2.4],["옆 시체스트",i+2.2,4.6,2.8],["해수 밸브",5,r+1.9,-3.6],["여과기",3,r+3,.6],["냉각수 펌프",1.3,r+2.8,1.6]].forEach(([G,q,j,ft])=>{let J=ko(G,"#5fe0f5");J.scale.set(2.6,.75,1),J.position.set(q,j,ft),V.add(J)});let Q=new k;return t.rotation.y=pe,t.position.x=i/2,Q.add(t),Q}function Vh(n={}){let t=n.L||63.8,e=n.W||12,i=4.5,s=2.4,r=.62,o=L=>{let F=e/2;if(L<.05)return F*(.9+.1*L/.05);if(L<=.6)return F;let X=(L-.6)/.4;return F*Math.pow(Math.max(0,1-X*X),.8)},a=L=>L<r?s:s+2.6+.5*Math.pow((L-r)/(1-r),2),c=L=>-t/2+L*t,l=new k,h=ue(l),d=n.hull||"#f4f5f2",u=n.band||"#2c4f8a";h.add(ss({L:t,Bm:e,T:i,deck:a,hw:o,top:d,bottom:n.bottom||"#a3282d",deckC:"#8a9096",rake:4,extra:[r-1e-4,r]})),ar(h,{L:t,hw:o,deck:a,s0:.004,s1:r,h:1,out:d,inn:"#dfe3e8",step:.03});for(let L of[1,-1]){let F=[];for(let X=0;X<=30;X++){let V=X/30;F.push(new S(L*(o(V)+.02),s-.9,c(V)))}Gn(new In(new bn(F),40,.35,4),u,0,0,0,h)}let f=c(.5),g=c(.8);for(let L=0;L<3;L++){let F=e-1.6-L*.8,X=f+L*1.5;xt(F,2.6,g-X-L*.5,"#f7f7f3",0,a(.7)+L*2.6-(L?0:2.6),(X+g-L*.5)/2,h)}let _=a(.7)+2*2.6;xt(e-3,2.4,6,"#f7f7f3",0,_,g-4,h),xt(e-3.1,.9,.05,"#26375e",0,_+1.2,g-1+.02,h);for(let L of[1,-1])xt(.05,.9,5,"#26375e",L*((e-3)/2+.02),_+1.2,g-4,h);Gh(.15,.2,7,"#f4f5f2",0,_+2.4,g-4.5,h,8),xt(3,.15,.15,"#f4f5f2",0,_+6.5,g-4.5,h),gi(.6,"#ffffff",-1.2,_+7.2,g-4.5,h,12,8),gi(.6,"#ffffff",1.2,_+7.2,g-4.5,h,12,8);let p=ue(h,0,_+8.6,g-4.5);xt(3,.2,.3,"#2b3550",0,0,0,p),xt(2.2,3.5,2.5,"#f7f7f3",0,_,f+1.5,h),xt(2.25,.6,2.55,"#1d2230",0,_+3.5,f+1.5,h);let m=ue(h,0,s,c(.02)),x=8;for(let L of[1,-1]){let F=xt(.5,x,.5,"#ef7a32",L*3.2,0,0,m)}xt(6.9,.6,.6,"#ef7a32",0,x,0,m),m.rotation.x=-.35;let y=gi(.35,"#26303f",0,x-.5,0,m,8,6),v=-1,C=v*(e/2-.8),w=c(.36),P=ue(h,C,s,w);xt(.4,5,.4,"#ef7a32",0,0,-1,P),xt(.4,5,.4,"#ef7a32",0,0,1,P),xt(2.8,.4,2.4,"#ef7a32",v*1,5,0,P),P.rotation.z=v*.15;let U=ue(h,C+v*2.6,s+2.2,w);for(let L=0;L<12;L++){let F=L/12*pe*2;fn(.09,.9,"#9aa3ad",Math.cos(F)*.55,.45,Math.sin(F)*.55,U)}Gn(new cn(.65,.05,6,20),"#5a6170",0,0,0,U).rotation.x=pe/2,Gn(new cn(.65,.05,6,20),"#5a6170",0,1,0,U).rotation.x=pe/2,fn(.15,.5,"#e2484d",0,.1,0,U);let M=new oi(new le().setFromPoints([new S(C+v*2.6,s+5.2,w),new S(C+v*2.6,s+3.2,w)]),new Ln({color:"#333"}));h.add(M);for(let[L,F]of[[1.6,c(.22)],[-1,c(.12)]]){let X=ue(h,L,s,F);xt(1.8,1.2,1.4,"#3a4150",0,0,0,X),fn(.6,1.6,n.winch||"#2f6fb8",0,1.6,0,X,"x")}xt(2.44,2.59,6.06,"#f4f5f2",3.2,s,c(.3),h),xt(2.5,.42,6.12,"#2c4f8a",3.2,s+2.2,c(.3),h);let T=ue(h,3.5,s,c(.45));fn(.5,3,"#f4f5f2",0,1.5,0,T);let O=xt(.5,.5,9,"#ef7a32",0,3,4.5,T);O.rotation.x=-.35,xt(1.2,.8,4,"#5a6170",0,-i-.8,c(.62),h);let Y=ue(h);Y.userData.fx=!0,Y.visible=n.sonar!==!1;let $=new At(new Bt(0,25,30,32,1,!0,-pe/3,pe*2/3),rs("#5fe0f5",.12));if($.rotation.x=pe,$.rotation.y=pe/2,$.position.set(0,-i-16,c(.62)),$.scale.z=.08,Y.add($),n.name)for(let L of[1,-1])kh(h,n.name,14,1.8,L*(e/2+.05),s-2.4,c(.85),L*pe/2);return Ns(l,L=>{h.position.y=Math.sin(L*.7)*.1,h.rotation.z=Math.sin(L*.5)*.015,p.rotation.y=L*2,U.position.y=s+2.2-(Math.sin(L*.3)>.5?2.5:0),$.material.opacity=.08+.08*Math.max(0,Math.sin(L*3))}),l}function Wh(n={}){let t=n.L||8,e=n.W||2.2,i=.7,s=.9,r=m=>{let x=e/2;if(m<.05)return x*.92;if(m<=.55)return x;let y=(m-.55)/.45;return x*Math.pow(Math.max(0,1-y*y),.8)},o=m=>s+.25*Math.pow(Math.max(0,(m-.5)/.5),2),a=new k,c=ue(a),l=m=>-t/2+m*t,h=n.hull||"#ff7a1a";c.add(ss({L:t,Bm:e,T:i,deck:o,hw:r,top:h,bottom:"#2b3550",deckC:"#e9edf2",rake:.8,N:30})),xt(e-.5,.35,t*.45,"#f4f5f2",0,s,l(.42),c);for(let m=0;m<3;m++)xt(.6,.04,.5,"#9aa3ad",-.4+m%2*.8,s+.35,l(.3+m*.1),c);let d=n.mast!==!1,u=l(.62),f=ue(c,0,s+.35,u);f.rotation.x=d?0:-1.35,xt(.12,2.2,.12,"#f4f5f2",-.35,0,0,f),xt(.12,2.2,.12,"#f4f5f2",.35,0,0,f),xt(.9,.1,.3,"#f4f5f2",0,2.2,0,f),gi(.12,"#ffffff",-.35,2.4,0,f,10,8),gi(.12,"#ffffff",.35,2.4,0,f,10,8),xt(.9,.12,.2,"#2b3550",0,1.8,0,f);let g=gi(.06,rs("#ffffff"),0,2.55,0,f,6,4);Gh(.15,.15,.2,"#26303f",0,1.4,.18,f,10),xt(.5,.3,.5,"#26303f",0,-i-.25,l(.5),c);let _=new At(new Bt(0,8,10,24,1,!0,-pe/3,pe*2/3),rs("#5fe0f5",.14));_.rotation.x=pe,_.rotation.y=pe/2,_.position.set(0,-i-5.4,l(.5)),_.scale.z=.08;let p=ue(c);p.userData.fx=!0,p.add(_),p.visible=n.sonar!==!1;for(let m of[1,-1])fn(.18,.5,"#26303f",m*.5,-.35,l(0)-.1,c,"z");return Ns(a,m=>{c.position.y=Math.sin(m*1.3)*.05,c.rotation.z=Math.sin(m*1.1)*.03,g.visible=Math.sin(m*3)>0,_.material.opacity=.08+.1*Math.max(0,Math.sin(m*4))}),a}function Xh(n={}){let t=new k,e=ue(t,0,.25,0),i=n.frame||"#2b2f36",s=n.foam||"#f2c04b";for(let d of[-.28,.28]){xt(.04,.04,1,i,d,-.25,0,e),xt(.04,.04,1,i,d,.08,0,e);for(let u of[-.48,.48])xt(.04,.37,.04,i,d,-.25,u,e)}for(let d of[-.48,.48,0])xt(.6,.04,.04,i,0,-.25,d,e);xt(.6,.17,.92,s,0,.1,0,e),xt(.4,.02,.4,"#ffffff",0,.27,-.1,e),fn(.11,.55,"#9aa3ad",0,-.08,-.05,e,"z");let r=Gn(new je(.1,16,10,0,pe*2,0,pe/2),new Ee({color:"#1d2a44",transparent:!0,opacity:.8}),0,-.08,.23,e);r.rotation.x=pe/2;let o=ue(e,0,.05,.44);fn(.05,.08,"#dfe3e8",-.18,0,0,o,"z"),fn(.05,.08,"#dfe3e8",.18,0,0,o,"z");let a=new At(new De(.9,3,20,1,!0),rs("#fff6d8",.12));a.rotation.x=-pe/2,a.position.set(0,0,1.55),a.userData.fx=!0,o.add(a),a.visible=n.lights!==!1;let c=[];for(let[d,u,f]of[[-.33,.36,-pe/4],[.33,.36,pe/4],[-.33,-.36,pe/4],[.33,-.36,-pe/4]]){let g=ue(e,d,-.08,u,f);fn(.07,.16,"#26303f",0,0,0,g,"z");let _=xt(.13,.01,.03,"#9aa3ad",0,0,.09,g);c.push(_)}let l=ue(e,0,-.06,-.2);fn(.07,.14,"#26303f",0,0,0,l);let h=xt(.13,.01,.03,"#9aa3ad",0,.08,0,l);return c.push(h),n.tether!==!1&&(Gn(new In(new bn([new S(0,.3,-.4),new S(0,.9,-1),new S(0,1.8,-1.4),new S(0,3,-1.6)]),20,.015,6),"#ffcc33",0,.25,0,t).userData.fx=!0),Ns(t,(d,u)=>{e.position.y=.25+Math.sin(d*1.4)*.04,c.forEach((f,g)=>{g<4?f.rotation.z+=u*25:f.rotation.y+=u*25})})}function ip(n={}){let t=new k,e=n.kind||"이중저",i=n.w||16,s=n.l||20,r=n.h||2.5,o=n.color||"#9c4a35",a="#8a3f2d";if(e==="이중저"){xt(i,.2,s,o,0,0,0,t);for(let c=0;c<=5;c++)xt(.18,r-.04,s,a,-i/2+.1+c*(i-.2)/5,.2,0,t);for(let c=0;c<=6;c++){let l=-s/2+.1+c*(s-.2)/6;xt(i,r,.16,o,0,.2,l,t);for(let h=0;h<5;h++)Gn(new Bt(.45,.45,.2,14),"#5a2a1e",-i/2+(h+.5)*i/5,.2+r/2,l,t).rotation.x=pe/2}for(let c=0;c<14;c++)xt(.12,.35,s,"#7a3626",-i/2+.6+c*(i-1.2)/13,.2,0,t);n.top!==!1&&xt(i,.18,s*.5,o,0,.2+r,-s/4,t)}else{let c=i*.7,l=new Ce;l.moveTo(0,0),l.absarc(0,c,c,-pe/2,0,!1),l.lineTo(c+.2,c),l.absarc(0,c,c+.2,0,-pe/2,!0),l.closePath();let h=new $e(l,{depth:s,bevelEnabled:!1});h.translate(-c/2,0,-s/2),Gn(h,o,0,0,0,t);for(let d=0;d<=5;d++){let u=-s/2+d*s/5,f=new Ce;f.absarc(0,c,c-.05,-pe/2,0,!1),f.absarc(0,c,c-.9,0,-pe/2,!0);let g=new $e(f,{depth:.15,bevelEnabled:!1});g.translate(-c/2,0,u),Gn(g,a,0,0,0,t)}}for(let[c,l]of[[-i/3,-s/3],[i/3,-s/3],[-i/3,s/3],[i/3,s/3]]){let h=Gn(new cn(.25,.08,6,14,pe),"#e2b34a",c,e==="이중저"?r+.4:i*.7+.25,l,t)}return n.label!==""&&kh(t,n.label||"B21P",3.6,1.1,0,e==="이중저"?1.3:i*.35,s/2+.2,0,"#ffffff","#1d2230"),t}function Zv(n,t,e,i,s){let r=new S().subVectors(e,t),o=Gn(new Me(i,r.length(),i),s,0,0,0,n);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),o}function Jv(n={}){let t=new k,e=n.span||180,i=n.h||90,s=n.girder||"#f4f5f2",r=n.leg||"#f2c04b",o=12,a=10,c=i-a;for(let p of[-o/2+1.5,o/2-1.5])xt(e+20,a,3,s,0,c,p,t);for(let p=0;p<=20;p++)xt(1,1,o-2,s,-e/2-10+p*(e+20)/20,c+a-1,0,t);xt(e+20.4,1.4,o+.4,n.stripe||"#2f6fb8",0,c+a*.45,0,t);for(let[p,m]of[[-e/2,!1],[e/2,!0]]){let x=ue(t,p,0,0);for(let y of[-1,1])Zv(x,new S(0,3,y*12),new S(0,c,y*(o/2-1.5)),m?2.8:4.2,r);xt(6,4,26,"#5a6170",0,0,0,x);for(let y of[-11,-6,6,11])fn(1.2,3,"#2b2f36",0,1.2,y,x,"x");m||(xt(5,6,5,r,0,c-6,0,x),xt(4,3,3,"#f4f5f2",2.5,18,0,x))}let l=[-30,25].map(p=>{let m=ue(t,p,c+a,0);return xt(14,4,o+2,"#e3e6ea",0,0,0,m),xt(4,3,4,"#2f6fb8",-4,4,0,m),m}),h=ue(t),d=xt(4,2.5,3,"#e2484d",0,0,0,h),u=[0,1,2,3].map(()=>{let p=new oi(new le().setFromPoints([new S,new S]),new Ln({color:"#333"}));return t.add(p),p}),f=ip({kind:"이중저",w:14,l:18,h:2.5,label:n.label||"B21P"});f.visible=n.load!==!1,t.add(f);let g=ko("최고 인양 높이 78m","#ffd23f");g.scale.set(24,7,1),g.position.set(e/2-20,i+12,0),g.visible=n.labels!==!1,g.userData.fx=!0,t.add(g);let _=n.lo??5;return Ns(t,p=>{let m=Math.sin(p*.08)*50,x=_+(55-_)*(1+Math.sin(p*.15))/2;l[0].position.x=m-8,l[1].position.x=m+8,h.position.set(m,x,0),f.position.set(m,x-9,0),u.forEach((y,v)=>{let C=v<2?-8:8,w=v%2?2:-2;y.geometry.setFromPoints([new S(m+C,c+a,w),new S(m+C*.2,x+2.5,w*.5)])})})}function $v(n={}){let t=new k,e=n.color||"#ef7a32";xt(3,.08,.3,"#5a6170",0,0,-.25,t),xt(3,.08,.3,"#5a6170",0,0,.25,t);let i=ue(t);xt(.7,.25,.7,"#3a4150",0,.08,0,i);for(let[p,m]of[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])fn(.06,.05,"#1d2230",p,.12,m,i,"z");let s=ue(i,0,.33,0);fn(.17,.18,e,0,.09,0,s);let r=ue(s,0,.2,0);xt(.2,.2,.2,e,0,0,0,r);let o=ue(r,0,.15,0);xt(.12,.55,.14,e,0,0,0,o);let a=ue(o,0,.55,0);gi(.08,"#3a4150",0,0,0,a,10,8),xt(.1,.1,.5,e,0,0,.25,a);let c=ue(a,0,0,.5);gi(.06,"#3a4150",0,0,0,c,10,8);let l=ue(c);fn(.025,.28,"#c9ced6",0,-.1,.08,l).rotation.x=.9;let h=new S(0,-.2,.2),d=gi(.05,rs("#e8f6ff"),h.x,h.y,h.z,l,8,6),u=gi(.22,rs("#9fd8ff",.35),h.x,h.y,h.z,l,10,8),f=[];for(let p=0;p<14;p++){let m=gi(.012,rs("#ffd36b"),0,0,0,t,4,3);f.push({m,o:p/14,a:p*2.4})}xt(.4,.45,.3,"#26303f",-.9,.08,.45,t);let g=new oi(new le().setFromPoints([new S(-.9,.5,.45),new S(-.3,.7,.2),new S(0,.9,0)]),new Ln({color:"#1d2230"}));t.add(g),n.plate!==!1&&(xt(1.6,.02,.8,"#9c4a35",.9,0,.85,t),xt(1.6,.5,.02,"#9c4a35",.9,.02,.5,t));let _=new S;return Ns(t,p=>{let m=n.weld!==!1&&Math.sin(p*.6)>-.3;i.position.x=Math.sin(p*.2)*.8,r.rotation.y=.6+Math.sin(p*.5)*.2,o.rotation.x=.35+Math.sin(p*.7)*.1,a.rotation.x=.6+Math.sin(p*.7+1)*.15,d.visible=u.visible=m;let x=.7+Math.random()*.6;u.scale.setScalar(x),l.updateMatrixWorld(),d.getWorldPosition(_),t.worldToLocal(_),f.forEach(y=>{y.m.visible=m;let v=(p*2+y.o)%1;y.m.position.set(_.x+Math.cos(y.a)*v*.35,_.y+v*.15-v*v*.6,_.z+Math.sin(y.a)*v*.35)})})}var Ds=(n,t,e,i,s,r,o,a)=>({id:n,group:t,name:e,from:i,desc:s,make:r,basis:a,variants:o||[{label:"기본",o:{}}]}),rM=[Ds("ship.bulk","선박","벌크선(울트라막스) · 굴뚝 강조","입주기업 장면(마린소프트 · 데이터플레어)","화물창 덮개 5개 · 데크 크레인 4대 · 선미 거주구 · 굴뚝(빛나는 테두리 · 이름표 · 연기)",qv,[{label:"굴뚝 강조",o:{}},{label:"강조 끄기",o:{highlight:!1}},{label:"연기 끄기",o:{smoke:!1}}],"전장 199.98m · 폭 32.24m · 형깊이 19.3m · 화물창 5 · 30톤 크레인 4대 · 용골~마스트 끝 46.7m(울트라막스 벌크선 공개 제원). 흘수 11m · 거주구 층수 · 굴뚝 크기는 가정값"),Ds("ship.seaChest","선박","선체 단면(시체스트 · 해수 취입구)","입주기업 장면(프록시헬스케어)","선체를 길이 12m만큼 잘라 낸 단면. 아래 · 옆 시체스트와 격자, 해수 밸브 · 여과기 · 냉각수 펌프, 바닷물 흐름",Yv,[{label:"깨끗한 상태",o:{}},{label:"부착생물 낌",o:{fouling:!0}},{label:"이름표 끄기",o:{labels:!1}}],"가정값: 단면 반폭 9m · 높이 10m · 이중저 1.8m · 시체스트 약 2.4 × 2.0m(일반 구조를 따른 그림)"),Ds("ship.survey","선박","해양조사선(온누리호 크기)","입주기업 장면(유에스티21)","앞쪽 상부구조 · 선미 A프레임 · 우현 측면 갠트리와 CTD 채수기 · 윈치 · 실험실 컨테이너 · 선저 다중빔과 해저 스캔",Vh,[{label:"기본",o:{}},{label:"해저 스캔 끄기",o:{sonar:!1}}],"전장 63.8m · 폭 12.0m(한국해양과학기술원 온누리호). 장비 배치 · 상부구조 크기는 가정값"),Ds("ship.usvSurvey","선박","무인 조사선(USV)","입주기업 장면(유에스티21)","선실 없는 선체 · 접는 마스트(GNSS 안테나 · 레이더 · 카메라 · 등) · 선저 다중빔 · 해저 스캔",Wh,[{label:"마스트 폄",o:{}},{label:"마스트 접음",o:{mast:!1}}],"길이 8m · 폭 2.2m · 높이 2.3/4.4m · 흘수 0.7m(Kongsberg 사운더 USV)"),Ds("equip.rovFalcon","장비","ROV(소형 관측급)","입주기업 장면(유에스티21)","틀 · 노란 부력재 · 카메라 돔 · 조명 · 수평 추진기 4개와 수직 추진기 · 케이블",Xh,[{label:"기본",o:{}},{label:"조명 끄기",o:{lights:!1}}],"길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)"),Ds("equip.shipBlock","장비","조선소 블록","입주기업 장면(늘푸른정보기술)","이중저 블록(거더 · 늑판 · 보강재 · 인양 고리 · 블록 번호) / 곡블록(빌지 곡면)",ip,[{label:"이중저 블록",o:{}},{label:"곡블록",o:{kind:"곡블록",w:8,l:14}}],"가정값: 이중저 블록 20 × 16 × 2.5m"),Ds("equip.goliath","장비","골리앗 크레인","입주기업 장면(늘푸른정보기술)","주 거더 · 고정 다리와 유연 다리 · 트롤리 둘 · 블록을 들어 옮김 · lo(훅 최저 높이, 기본 5)",Jv,[{label:"블록 인양",o:{}},{label:"크레인만",o:{load:!1}}],"폭 180m · 높이 90m · 최고 인양 높이 78m(대우조선해양 900톤급). 거더 단면 · 다리 형태는 가정값"),Ds("equip.weldRobot","장비","용접 로봇(이동식 6축)","입주기업 장면(늘푸른정보기술)","레일 대차 위 6축 팔 · 용접 토치와 아크 빛 · 불티 · 용접할 판",$v,null,"가정값: 팔 길이 약 1m · 레일 3m")];var{put:Re,B:at,C:On,S:gn,G:Gt,seeded:fM,addTick:Fn,tex:Kv,mat:Qv}=Si,zt=Math.PI,Tn=(n,t=1)=>new de({color:n,transparent:t<1,opacity:t,depthWrite:t>=1,side:ve}),_e=(n,t,e,i,s,r,o,a="y",c=14)=>{let l=Re(new Bt(n,n,t,c),e,i,s,r,o);return a==="x"&&(l.rotation.z=zt/2),a==="z"&&(l.rotation.x=zt/2),l};function Hn(n,t,e,i,s){let r=new S().subVectors(e,t),o=Re(new Me(i,r.length(),i),s,0,0,0,n);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new S(0,1,0),r.normalize()),o}function os(n,t,e,i,s,r,o,a="#1f3f8f"){let c=Kv((h,d,u)=>{h.clearRect(0,0,d,u),h.fillStyle=a,h.font=`900 ${u*.72}px "Noto Sans KR",sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillText(t,d/2,u/2+3)},512,110),l=new At(new Te(e*512/110,e),new de({map:c,transparent:!0,depthWrite:!1}));return l.position.set(i,s,r),l.rotation.y=o,n.add(l),l}var qh=(n,t,e=.06,i=.02)=>Fn(n,s=>{t.position.y=Math.sin(s*1.1)*e,t.rotation.z=Math.sin(s*.8)*i});function eo(n,{L:t,W:e,T:i,D0:s,top:r,bottom:o,deckC:a="#8a9096",fs:c=.6,fine:l=.8,raise:h=0,rs:d=.8,rake:u=2,bw:f=!0,bwh:g=1,inn:_="#dfe3e8"}){let p=x=>{let y=e/2;if(x<.05)return y*(.88+.12*x/.05);if(x<=c)return y;let v=(x-c)/(1-c);return y*Math.pow(Math.max(0,1-v*v),l)},m=x=>s+(x>d?h:0)+.4*Math.pow(Math.max(0,(x-.6)/.4),2);return n.add(ss({L:t,Bm:e,T:i,deck:m,hw:p,top:r,bottom:o,deckC:a,rake:u,extra:h?[d-1e-4,d]:[]})),f&&ar(n,{L:t,hw:p,deck:m,s0:.004,s1:.99,h:g,out:r,inn:_,step:.03}),{hw:p,deck:m,Z:x=>-t/2+x*t}}function sp(n,t,e,i,s,r){for(let o of[1,-1]){let c=o*(e(.78)+.03),l=i(.78),h=t*.035,d=(u,f,g)=>{let _=new At(new Te(g,l*1.6),Tn(f));_.position.set(o*(e(.78-u/t)+.04),l*.45,s(.78)-u),_.rotation.y=o*zt/2,_.rotation.z=o*.5,n.add(_)};d(0,"#1f4fb0",h),d(h*.9,"#e2484d",h*.25),os(n,"해양경찰",l*.32,o*(e(.55)+.05),l*.55,s(.55),o*zt/2),r&&os(n,r,l*.35,o*(e(.88)+.05),l*.62,s(.88),o*zt/2,"#1d2230")}}function jv(n={}){let t=n.L||42.3,e=n.W||6.8,i=new k,s=Gt(i),{hw:r,deck:o,Z:a}=eo(s,{L:t,W:e,T:1.4,D0:2.2,top:"#f6f7f9",bottom:"#a3282d",fs:.5,fine:.7,rake:3,bwh:.8});sp(s,t,r,o,a,n.num||"1007");let c=a(.4),l=a(.68);at(e-1.6,2.4,l-c,"#f6f7f9",0,2.2,(c+l)/2,s);let h=4.6;at(e-2,2.2,6,"#f6f7f9",0,h,l-3,s);let d=at(e-2.1,.9,.06,"#1d2a44",0,h+1.1,l+.02,s);d.rotation.x=-.25;for(let x of[1,-1])at(.05,.8,5,"#1d2a44",x*((e-2)/2+.02),h+1.2,l-3,s);let u=l-3.5;On(.12,.15,4,"#f6f7f9",0,h+2.2,u,s,8),at(2.4,.12,.12,"#f6f7f9",0,h+5.2,u,s);let f=Gt(s,0,h+6.4,u);at(1.8,.14,.26,"#2b3550",0,0,0,f);let g=gn(.13,Tn("#ff3b3b"),-.6,h+5.45,u,s,8,6),_=gn(.13,Tn("#3b7bff"),.6,h+5.45,u,s,8,6),p=Gt(s,0,o(.86),a(.86));_e(.25,.5,"#5a6170",0,.25,0,p),_e(.05,1.3,"#3a4150",0,.7,.6,p,"z");let m=Gt(s,0,2.2,a(.1));return _e(.32,5,"#26303f",-.75,.35,0,m,"z"),_e(.32,5,"#26303f",.75,.35,0,m,"z"),at(1.3,.3,4.6,"#f6f7f9",0,.2,0,m),_e(.06,1.6,"#c9ced6",0,1.2,-1.6,m),Fn(i,x=>{s.position.y=Math.sin(x*1.2)*.08,s.rotation.z=Math.sin(x*.9)*.015,f.rotation.y=x*2.5;let y=Math.sin(x*8)>0;g.visible=y,_.visible=!y}),i}function tE(n={}){let t=n.L||80,e=n.W||13,i=new k,s=Gt(i),r=n.hull||"#2c3e8f",{deck:o,Z:a}=eo(s,{L:t,W:e,T:4.5,D0:2.2,top:r,bottom:"#a3282d",deckC:"#7a4e3e",raise:2.2,rs:.88,rake:3.5,bwh:1,inn:r});for(let[u,f]of[[.22,.5],[.53,.84]]){let g=(a(u)+a(f))/2,_=(f-u)*t;at(e*.7,1.2,_,"#3a4150",0,2.2,g,s),at(e*.68,.5,_-.3,n.hatch||"#d9434b",0,3.4,g,s);for(let p=1;p<6;p++)at(e*.68,.08,.2,"#a8343a",0,3.9,g-_/2+p*_/6,s)}let c=[],l=[];for(let[u,f]of[[.22,.5],[.53,.84]])l.push(Gt(s,0,3.9,(a(u)+a(f))/2));for(let u of[.36,.69]){let f=a(u),g=Gt(s,0,2.2,f+5);On(.35,.4,7,"#f2c94c",0,0,0,g,10),at(.9,.5,.9,"#c9a64a",0,6.8,0,g);let _=Gt(g,0,1.5,0);at(.8,.6,.8,"#3a4150",0,-.3,0,_);let p=Gt(_);at(.35,.35,12,"#f2c94c",0,-.17,-6,p),p.rotation.x=.45,at(.45,.4,.4,"#3a4150",0,-.2,-12,p);let m=Re(new Bt(.04,.04,1,5),"#2b2f36",0,0,0,s),x=Gt(s);at(.45,.35,.3,"#f2c94c",0,0,0,x),On(.06,.06,.25,"#3a4150",0,-.25,0,x,6);let y={kp:g,sl:_,jb:p,hook:x,Lb:12,drop:2.5},v=new S(0,0,0),C=new S(1,1,1);y.update=()=>{p.updateMatrixWorld(!0);let w=s.worldToLocal(p.localToWorld(new S(0,0,-12)));x.position.set(w.x,w.y-y.drop-.35,w.z),m.position.set(w.x,w.y-y.drop/2,w.z),m.scale.set(1,y.drop,1)},y.aim=(w,P)=>{g.updateMatrixWorld(!0);let U=_.parent.worldToLocal(w.clone());_.rotation.y=Math.atan2(-U.x,-U.z);let M=Math.hypot(U.x,U.z);p.rotation.x=Math.acos(Math.min(.985,M/y.Lb)),p.updateMatrixWorld(!0);let T=p.localToWorld(new S(0,0,-12));return s.getWorldScale(C),y.drop=Math.max(.5,(T.y-P)/C.y-.6),y.update(),y.hook},y.update(),c.push(y)}i.userData.cranes=c,i.userData.hatchTops=l;let h=a(.02),d=a(.17);for(let u=0;u<3;u++)at(e-2-u*.5,2.6,d-h-u*.8,"#f7f7f3",0,2.2+u*2.6,(h+d)/2-u*.3,s);if(at(e-1,.8,.06,"#26375e",0,2.2+2*2.6+1.2,d-1.6+.03,s),at(e,.2,4,"#e3e6ea",0,2.2+3*2.6,d-3,s),at(2,3.6,2.4,"#f7f7f3",0,2.2+3*2.6,h+2.5,s),at(2.05,.8,2.45,"#1d2230",0,2.2+3*2.6+3.6,h+2.5,s),On(.12,.15,5,"#f7f7f3",0,2.2+3*2.6,d-3,s,8),On(.1,.12,7,"#f7f7f3",0,o(.95),a(.95),s,8),n.name)for(let u of[1,-1])os(s,n.name,1.4,u*(e/2+.05),1.2,a(.86),u*zt/2,"#ffffff");return qh(i,s,.1,.01)}function eE(n={}){let t=n.L||30,e=n.W||10,i=new k,s=Gt(i),r=n.hull||"#2f6fb8",o=p=>{let m=e/2,x=Math.min(p,1-p);return x>.12?m:m*Math.sqrt(1-Math.pow(1-x/.12,2))*.5+m*.5};s.add(ss({L:t,Bm:e,T:1.6,deck:()=>1.4,hw:o,top:r,bottom:"#26303f",deckC:"#9aa3ad",rake:.5}));let a=5.2;at(e-1.2,a,t*.62,n.house||"#f4f6f9",0,1.4,-t*.06,s);let c=e/2-.4,l=new Ce;l.moveTo(c,0),l.absarc(0,0,c,0,zt,!1),l.lineTo(c,0);let h=new $e(l,{depth:t*.62,bevelEnabled:!1,curveSegments:16});h.translate(0,0,-t*.31);let d=Re(h,n.roof||"#ef7a32",0,1.4+a,-t*.06,s);d.scale.y=.35;for(let p=0;p<3;p++)_e(.35,.6,"#c9ced6",0,1.4+a+c*.35+.2,-t*.06-t*.2+p*t*.2,s);for(let p=0;p<5;p++)at(.06,1.2,1.6,"#26375e",e/2-.58,3.2,-t*.3+p*3.2,s);let u=Gt(s,0,1.4,t*.36);at(e-1.6,3,4,"#f4f6f9",0,0,0,u),at(e-2,2.4,3.4,"#f4f6f9",0,3,-.2,u),at(e-2.1,.8,.06,"#1d2a44",0,4.1,1.52,u),On(.1,.1,3,"#c9ced6",1.5,5.4,0,u,6),gn(.25,"#ffffff",1.5,8.5,0,u,8,6),at(1.6,.1,.2,"#2b3550",-1.2,5.6,0,u);let f=Gt(s,-e/2+1.2,1.4,t*.2);On(.3,.35,2,"#f2c04b",0,0,0,f,8);let g=Gt(f,0,2,0);at(.3,.3,6,"#f2c04b",0,0,3,g),g.rotation.x=-.5;let _=Gt(s);for(let p=0;p<4;p++){let m=[];for(let x=0;x<=12;x++){let y=x/12;m.push(new S(e/2+y*22,Math.sin(y*zt)*.2+(y>.05?-.1:1.6),-t*.25+p*4+y*(p-1.5)*10))}Re(new In(new bn(m),30,.12,6),"#1d2230",0,0,0,_)}if(_.userData.fx=!0,_.visible=n.pipes!==!1,n.name)for(let p of[1,-1])os(s,n.name,1,p*(e/2+.05),.7,0,p*zt/2,"#ffffff");return qh(i,s,.05,.006)}function nE(n={}){let t=new k,e=n.base||.5,i=Gt(t,0,.45,0);at(e+.3,.05,.05,"#c9ced6",0,0,0,i);for(let r of[-(e+.3)/2,(e+.3)/2])at(.05,.4,.05,"#c9ced6",r,-.4,0,i);at(e+.3,.05,.05,"#c9ced6",0,-.4,0,i);for(let r of[-e/2,e/2]){_e(.07,.3,"#2b3550",r,.1,0,i,"z");let o=Re(new je(.068,14,10,0,zt*2,0,zt/2),new Ee({color:"#9fd8ff",transparent:!0,opacity:.55}),r,.1,.15,i);o.rotation.x=zt/2}_e(.05,.18,"#3a4150",0,-.15,.02,i,"z");let s=gn(.04,Tn("#fff6d8"),0,-.15,.12,i,8,6);if(Re(new In(new bn([new S(0,.5,-.1),new S(.1,.9,-.3),new S(.3,1.6,-.4)]),12,.012,6),"#1d2230",0,0,0,t).userData.fx=!0,n.view!==!1)for(let r of[-e/2,e/2]){let o=new De(.9,2.4,16,1,!0);o.translate(0,-1.2,0),o.rotateX(-zt/2);let a=new At(o,Tn("#7fe3ff",.1));a.position.set(r,.55,.15),a.userData.fx=!0,t.add(a)}return Fn(t,r=>{s.visible=Math.sin(r*2)>-.5})}function iE(n={}){let t=new k,e=n.h||3;_e(.07,e,"#c9ced6",0,e/2,0,t),at(.5,.05,.5,"#9aa3ad",0,0,0,t),at(.35,.45,.2,"#e9edf2",0,1.2,.12,t),_e(.03,.12,"#9aa3ad",0,e+.06,0,t);let i=Gt(t,0,e+.12,0);i.rotation.x=-.5,at(.8,.04,.55,"#1d3f8f",0,-.02,0,i),at(.4,.06,.06,"#e9edf2",.2,e-.2,0,t);let s=Gt(t,.4,e-.23,0);_e(.12,.1,"#f4f5f2",0,-.05,0,s);let r=Gt(s,0,-.15,0);gn(.12,"#f4f5f2",0,0,0,r,14,10);let o=Re(new je(.1,14,10,0,zt*2,zt/2,zt/2),new Ee({color:"#1d2a44",transparent:!0,opacity:.75}),0,-.02,0,r);Re(new Bt(.03,.03,.03,10),"#0b0f17",0,-.02,.1,r).rotation.x=zt/2;let a=gn(.03,Tn("#ff5a4a"),.06,.03,.1,r,6,4);return Fn(t,c=>{s.rotation.y=Math.sin(c*.35)*1.6,r.rotation.x=.3+Math.sin(c*.5)*.2,a.visible=Math.sin(c*3)>0})}function sE(n={}){let t=new k,e=Gt(t),i=n.color||"#f2c04b";Re(new Bt(1.2,.9,.9,24),i,0,0,0,e),Re(new cn(1.18,.08,6,24),"#2b2f36",0,.2,0,e).rotation.x=zt/2,Re(new Bt(.9,.6,.6,20),"#2b2f36",0,-.75,0,e);let s=Gt(e,0,.45,0);for(let l=0;l<3;l++){let h=l*zt*2/3;Hn(s,new S(Math.cos(h)*.7,0,Math.sin(h)*.7),new S(Math.cos(h)*.25,2.2,Math.sin(h)*.25),.07,i);let d=at(.62,.7,.04,"#1d3f8f",0,0,0,s);d.position.set(Math.cos(h+zt/3)*.5,.7,Math.sin(h+zt/3)*.5),d.rotation.y=-(h+zt/3)+zt/2,d.rotation.x=-.2}let r=gn(.12,Tn("#ffd36b"),0,2.45,0,s,10,8);On(.13,.13,.12,"#2b2f36",0,2.25,0,s,10);for(let l of[0,zt/2])at(.5,.08,.08,i,0,2.75,0,s).rotation.set(0,l,.78);On(.015,.015,.9,"#2b2b2b",.2,2.2,0,s,4);let o=Gt(s,-.2,2.6,0);for(let l=0;l<3;l++){let h=Re(new je(.05,6,4,0,zt*2,0,zt/2),"#f4f5f2",Math.cos(l*2.1)*.14,0,Math.sin(l*2.1)*.14,o)}let a=[];for(let l=0;l<10;l++)a.push(new S(Math.sin(l*.5)*.3,-1.05-l*.5,l*.2));let c=Re(new In(new bn(a),20,.03,5),"#5a6170",0,0,0,e);return c.userData.fx=!0,Fn(t,l=>{e.position.y=Math.sin(l*1.2)*.08,e.rotation.z=Math.sin(l*.9)*.05,e.rotation.x=Math.sin(l*.7)*.04,r.visible=l%4<.5,o.rotation.y=l*4}),t}function rE(n={}){let t=new k,e=.6,i=.8,s=n.h||1.2,r="#1d2230";at(e-.02,.08,i-.02,r,0,0,0,t),at(e-.02,.04,i-.02,r,0,s-.04,0,t);for(let h of[-e/2+.02,e/2-.02])at(.04,s,i,"#262c38",h,0,0,t);at(e,s,.03,"#262c38",0,0,-i/2+.015,t);let o=[],a=.12;[[.09,"#cfd5de",4],[.09,"#cfd5de",4],[.045,"#2b3550",24],[.135,"#9aa3ad",6],[.09,"#cfd5de",4],[.045,"#2b3550",24]].forEach(([h,d,u])=>{at(e-.08,h-.006,i-.12,d,0,a,0,t),at(e-.1,h-.02,.01,"#1d2230",0,a+.007,i/2-.06,t);for(let f=0;f<Math.min(u,12);f++){let g=gn(.006,Tn(f%3?"#43d17a":"#5fe0f5"),-e/2+.07+f*.035,a+h/2,i/2-.05,t,4,3);o.push(g)}a+=h});let l=at(e-.02,s-.14,.02,new Ee({color:"#9fb8d8",transparent:!0,opacity:.25}),0,.1,i/2+.01,t);return l.castShadow=!1,at(.02,.3,.03,"#c9ced6",e/2-.06,s/2,i/2+.03,t),Fn(t,h=>o.forEach((d,u)=>{d.visible=Math.sin(h*(4+u%5)+u)>-.2}))}function oE(n={}){let t=new k,e=n.color||"#ef7a32",i=Gt(t);at(.8,.28,1,"#f4f5f2",0,.12,0,i),at(.82,.06,1.02,e,0,.38,0,i);for(let[a,c]of[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]])_e(.12,.08,"#26303f",a,.12,c,i,"x",16);_e(.07,.08,"#26303f",0,.48,.4,i);let s=_e(.06,.05,"#5fe0f5",0,.55,.4,i);On(.025,.025,.7,"#c9ced6",-.3,.44,.4,i,6),at(.12,.08,.1,"#26303f",-.3,1.12,.4,i);let r=gn(.03,Tn("#43d17a"),.3,.5,.45,i,6,4);at(.7,.1,.55,"#3a4150",0,.44,-.15,i);let o=at(.4,.3,.35,n.box||"#9b8ff5",0,.54,-.15,i);return Fn(t,a=>{s.rotation.y=a*8,r.visible=Math.sin(a*3)>0,i.position.y=Math.abs(Math.sin(a*6))*.006})}function aE(n={}){let t=new k,e=Gt(t),i="#d9312b",s="#1d1f24",r=n.kind!=="구형";if(at(1.5,.08,2.2,i,0,.05,-.2,e),r){let p=new Ce;p.absarc(0,0,1.45,zt*.08,zt*.92,!0),p.absarc(0,0,1.05,zt*.92,zt*.08,!1);let m=new $e(p,{depth:.38,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});m.rotateX(-zt/2);let x=Re(m,s,0,.02,-.25,e);x.rotation.y=zt,x.scale.set(1,1,1.25)}else for(let p of[-.85,.85])Re(new ai(.22,2.6,4,10),s,p,.2,0,e).rotation.x=zt/2;let o=Gt(e,0,.13,.45);at(1.2,.5,.9,s,0,0,0,o);for(let p=0;p<5;p++)at(.14,.12,.5,"#2b2f36",-.4+p*.2,.5,0,o);let a=Gt(o,0,.5,-.75),c=new Ce;c.moveTo(-.4,0),c.lineTo(.4,0),c.lineTo(.4,.3),c.lineTo(-.2,.75),c.lineTo(-.4,.75),c.closePath();let l=new $e(c,{depth:.9,bevelEnabled:!1});l.translate(0,0,-.45);let h=Re(l,i,0,0,0,a);h.rotation.y=zt/2;let d=Re(new cn(.12,.035,6,14,zt*1.3),i,0,1.1,-.55,o);d.rotation.y=zt/2,On(.035,.035,.45,i,0,.55,-.55,o,6),Re(new cn(.18,.025,6,14,zt),s,0,.5,.3,o).rotation.y=zt/2;let u=_e(.22,1.1,"#f2efe8",0,.2,1.15,e,"x",18),f=Gt(o,0,.5,.4);at(.16,.1,.1,"#26303f",0,.05,0,f);let g=_e(.06,.07,"#26303f",.3,.06,0,f);if(!r||n.bag){let p=Re(new ai(.3,1.2,4,10),"#f2d23f",0,.1,-1.9,e);p.rotation.x=zt/2,p.userData.fx=!1}let _=Gt(t);_.userData.fx=!0;for(let p=0;p<6;p++){let m=gn(.2,Tn("#ffffff",.5),p%2?.6:-.6,.02,1.3+p*.1,_,6,4);m.scale.y=.2}return Fn(t,p=>{e.position.y=Math.sin(p*1.3)*.03,e.rotation.z=Math.sin(p*1.1)*.02,u.rotation.x=p*3,g.rotation.y=p*6}),t}function cE(n={}){let t=new k,e=Be({color:n.color||"#2c3e8f",hair:n.hair??ce.hairDark,pants:n.pants,height:n.height,arms:!0});t.add(e);let[i,s]=e.userData.arms;s.rotation.z=1.1,s.rotation.x=-.3;let r=_e(.012,1,"#333333",0,-.95,0,s);if(i.rotation.x=-.5,n.screen!==!1){let o=Gt(t,1.6,0,.6);o.rotation.y=-zt/2+.5,at(1.8,1.05,.05,"#1f2d4d",0,1,0,o),at(1.7,.95,.02,Tn("#5fe0f5",.9),0,1.05,.03,o),On(.04,.04,1,"#9aa3b0",0,0,-.05,o,6)}return Fn(t,o=>{s.rotation.z=1+Math.sin(o*1.4)*.2,e.rotation.y=Math.sin(o*.4)*.25})}function lE(n={}){let t=n.len||1.4,e=new k,i=Gt(e,0,t*.25,0),s=n.back||"#1d2f5a",r=[];for(let x=0;x<=24;x++){let y=x/24,v=.135*Math.pow(Math.sin(Math.min(1,y*1.15)*zt*.5+(y>.87,0)),.7)*(y<.9?Math.pow(1-Math.max(0,y-.6)/.4,1.4):.12)+.004;r.push(new pt(v,y))}let o=new tr(r,20);o.rotateX(-zt/2),o.scale(t,t,t),o.translate(0,0,t*.55);let a=o.attributes.position,c=[],l=new te(s),h=new te("#d8dee6");for(let x=0;x<a.count;x++){a.setX(x,a.getX(x)*.78);let y=pd.smoothstep(a.getY(x),-.02*t,.03*t);c.push(...h.clone().lerp(l,y).toArray())}o.setAttribute("color",new Qt(c,3)),o.computeVertexNormals();let d=new At(o,new Ee({vertexColors:!0,side:ve}));i.add(d);let u=(x,y)=>{let v=new Ce;v.moveTo(...x[0]),x.slice(1).forEach(w=>v.lineTo(...w));let C=new At(new As(v),Qv(y,{side:ve}));return C.rotation.y=-zt/2,C},f=Gt(i,0,0,-t*.5),g=u([[0,0],[-.05,.17],[-.13,.2],[-.05,0],[-.13,-.2],[-.05,-.17]].map(([x,y])=>[x*t,y*t]),s);f.add(g);let _=u([[0,0],[-.08,.13],[-.1,.12],[-.06,0]].map(([x,y])=>[x*t,y*t]),"#c9a23a");_.position.set(0,.11*t,-t*.08),i.add(_);let p=u([[0,0],[-.08,-.12],[-.1,-.11],[-.06,0]].map(([x,y])=>[x*t,y*t]),"#c9a23a");p.position.set(0,-.1*t,-t*.08),i.add(p);let m=u([[0,0],[.02,.07],[-.12,.02],[-.12,0]].map(([x,y])=>[x*t,y*t]),s);m.position.set(0,.12*t,t*.12),i.add(m);for(let x of[1,-1]){let y=u([[0,0],[-.1,.02],[-.12,-.01]].map(([v,C])=>[v*t,C*t]),s);y.rotation.set(0,-zt/2+x*.35,0),y.position.set(x*.09*t,-.01*t,t*.2),i.add(y)}for(let x=0;x<7;x++)for(let y of[1,-1])at(.012*t,.02*t,.02*t,"#f2c230",0,y*(.055-x*.006)*t-.01*t,-t*(.2+x*.035),i);return Fn(e,x=>{f.rotation.y=Math.sin(x*5)*.35,i.rotation.y=Math.sin(x*5)*.05}),e}function hE(n={}){let t=n.L||122.3,e=n.W||15,i=new k,s=Gt(i),{hw:r,deck:o,Z:a}=eo(s,{L:t,W:e,T:4.8,D0:6.5,top:"#f6f7f9",bottom:"#a3282d",fs:.45,fine:.65,rake:7,raise:1.5,rs:.7,bwh:1.1});sp(s,t,r,o,a,n.num||"3009");let c=Gt(s,0,o(.82),a(.82));Re(new Bt(1.1,1.4,1.4,10),"#c9ced6",0,.7,0,c),_e(.12,3.5,"#9aa3ad",0,1,2,c,"z");let l=a(.38),h=a(.68);at(e-3,3,h-l,"#f6f7f9",0,6.5,(l+h)/2,s),at(e-4,3,(h-l)*.7,"#f6f7f9",0,9.5,h-(h-l)*.35,s);let d=12.5;at(e-4,3,9,"#f6f7f9",0,d,h-4.5,s);let u=at(e-4.1,1.2,.08,"#1d2a44",0,d+1.4,h+.04,s);for(let v of[1,-1])at(.08,1.1,8,"#1d2a44",v*((e-4)/2+.04),d+1.4,h-4.5,s),at(2.2,.12,2,"#e3e6ea",v*(e/2-.5),d,h-2,s);let f=h-6,g=Gt(s,0,d+3,f);Hn(g,new S(-1.5,0,1),new S(0,10,0),.35,"#f6f7f9"),Hn(g,new S(1.5,0,1),new S(0,10,0),.35,"#f6f7f9"),Hn(g,new S(0,0,-1.5),new S(0,10,0),.35,"#f6f7f9"),at(4,.2,.2,"#f6f7f9",0,7,0,g);let _=Gt(g,0,10.6,0);at(3.5,.2,.4,"#2b3550",0,0,0,_),gn(.7,"#ffffff",0,12,0,g,12,8);let p=gn(.2,Tn("#ff3b3b"),-1.6,7.3,0,g,8,6),m=gn(.2,Tn("#3b7bff"),1.6,7.3,0,g,8,6);at(3.5,5,4.5,"#f6f7f9",0,9.5,l+3.5,s),at(3.55,1,4.55,"#1d2230",0,14.5,l+3.5,s);for(let v of[1,-1]){let C=Gt(s,v*(e/2-1.2),8.5,l+9);_e(.4,6,"#ef7a32",-.4,.4,0,C,"z"),_e(.4,6,"#ef7a32",.4,.4,0,C,"z"),at(.9,.3,5.6,"#f6f7f9",0,.4,0,C)}at(e-4,5,14,"#f6f7f9",0,6.5,a(.27),s),at(e-4.2,4.2,.1,"#c9ced6",0,6.5,a(.27)-7.05,s);let x=Gt(s,0,o(.1)+.05,a(.1));at(e-1,.1,22,"#5a6170",0,0,0,x);let y=new At(new Yr(4,4.4,32),Tn("#f2c04b"));return y.rotation.x=-zt/2,y.position.y=.12,x.add(y),os(x,"H",3,0,.13,0,0,"#ffffff").rotation.x=-zt/2,Fn(i,v=>{s.position.y=Math.sin(v*.6)*.15,s.rotation.z=Math.sin(v*.45)*.012,_.rotation.y=v*1.8;let C=Math.sin(v*6)>0;p.visible=C,m.visible=!C}),i}function fE(n={}){let t=n.L||15,e=n.W||4.24,i=new k,s=Gt(i),{hw:r,deck:o,Z:a}=eo(s,{L:t,W:e,T:.9,D0:1.3,top:n.hull||"#ff7a1a",bottom:"#2b3550",fs:.45,fine:.7,rake:1.2,bwh:.6});for(let d of[1,-1]){let u=[];for(let f=0;f<=20;f++){let g=.03+f/20*.9;u.push(new S(d*(r(g)+.1),1,a(g)))}Re(new In(new bn(u),30,.14,6),"#26303f",0,0,0,s)}let c=a(.55);at(e-1.2,1.9,4.5,"#f6f7f9",0,1.3,c,s),at(e-1.3,.7,.06,"#1d2a44",0,2.3,c+2.26,s).rotation.x=-.3;for(let d of[1,-1])at(.06,.6,3.6,"#1d2a44",d*((e-1.2)/2+.03),2.35,c,s);let l=Gt(s,0,3.2,c-1.5);for(let d of[1,-1])Hn(l,new S(d*(e/2-.7),0,0),new S(d*(e/2-1.1),1.4,0),.12,"#f6f7f9");at(e-2.1,.12,.12,"#f6f7f9",0,1.4,0,l);let h=gn(.12,Tn("#3b7bff"),0,1.6,0,l,8,6);return _e(.15,.25,"#26303f",.6,1.6,.1,l,"z"),gn(.06,"#ffffff",-.7,1.7,0,l,6,4),On(.15,.18,.7,"#26303f",0,o(.08),a(.08),s,10),at(.6,.9,.06,"#c9ced6",e/2-.2,.3,a(.2),s),os(s,"해양경찰",.4,-(r(.5)+.05),.75,a(.5),-zt/2,"#ffffff"),os(s,"해양경찰",.4,r(.5)+.05,.75,a(.5),zt/2,"#ffffff"),Fn(i,d=>{s.position.y=Math.sin(d*1.3)*.06,s.rotation.z=Math.sin(d*1)*.03,h.visible=Math.sin(d*7)>0}),i}function uE(n={}){let t=n.L||68,e=n.W||12.4,i=new k,s=Gt(i),r=n.band||"#1f4fb0",{hw:o,deck:a,Z:c}=eo(s,{L:t,W:e,T:4,D0:3.6,top:"#f6f7f9",bottom:"#a3282d",fs:.5,fine:.75,rake:4,raise:2.4,rs:.78,bwh:1});for(let g of[1,-1]){let _=[];for(let p=0;p<=30;p++){let m=.02+p/30*.95;_.push(new S(g*(o(m)+.03),a(m)-1.3,c(m)))}Re(new In(new bn(_),40,.45,4),r,0,0,0,s),os(s,n.name||"무궁화 25",1.3,g*(o(.8)+.06),a(.8)-.1,c(.8),g*zt/2,"#1d2a44"),os(s,"해양수산부",1,g*(o(.45)+.06),1.8,c(.45),g*zt/2,r)}let l=c(.45),h=c(.74);for(let g=0;g<3;g++)at(e-2-g,2.6,h-l-g*2.5,"#f6f7f9",0,3.6+g*2.6,(l+h)/2+g*1.25,s);let d=3.6+3*2.6;at(e-4,2.5,6,"#f6f7f9",0,d,h-3,s),at(e-4.1,1,.06,"#1d2a44",0,d+1.2,h+.03,s);for(let g of[1,-1])at(.06,.9,5,"#1d2a44",g*((e-4)/2+.03),d+1.2,h-3,s);at(e-3,.5,6.6,r,0,d+2.5,h-3,s),On(.15,.2,6,"#f6f7f9",0,d+3,h-3.5,s,8),at(3,.15,.15,"#f6f7f9",0,d+7,h-3.5,s);let u=Gt(s,0,d+8.2,h-3.5);at(2.6,.18,.3,"#2b3550",0,0,0,u),at(2.2,4,3,"#f6f7f9",0,3.6+2.6,l+2,s),at(2.25,.8,3.05,"#1d2230",0,3.6+6.6,l+2,s);let f=Gt(s,e/2-1.5,3.6+2.6,c(.4));return _e(.35,5.5,"#ef7a32",-.4,.35,0,f,"z"),_e(.35,5.5,"#ef7a32",.4,.35,0,f,"z"),Fn(i,g=>{s.position.y=Math.sin(g*.8)*.1,s.rotation.z=Math.sin(g*.6)*.015,u.rotation.y=g*2}),i}function dE(n={}){let t=n.L||80,e=n.W||24,i=new k,s=Gt(i),{Z:r}=eo(s,{L:t,W:e,T:3.5,D0:2.5,top:n.hull||"#3b4f9a",bottom:"#a3282d",deckC:"#6d7682",fs:.78,fine:1.1,rake:2,bwh:.8}),o=r(.92);at(e-4,3,7,"#f6f7f9",0,2.5,o-3.5,s),at(e-6,3,5,"#f6f7f9",0,5.5,o-2.5,s),at(e-6.1,1,.06,"#1d2a44",0,6.6,o+.03,s),On(.15,.2,5,"#f6f7f9",0,8.5,o-3,s,8);for(let a=0;a<3;a++){let c=Gt(s,-6+a*4,3.7,r(.42)),l=new Ce;l.moveTo(0,-1.6),l.quadraticCurveTo(1.2,-1.6,1.8,0),l.lineTo(.4,50),l.lineTo(-.1,50),l.quadraticCurveTo(-.6,0,0,-1.6);let h=new $e(l,{depth:.5,bevelEnabled:!1});h.rotateX(-zt/2),h.translate(0,0,25);let d=Re(h,"#f4f5f2",0,0,0,c);d.rotation.y=zt;for(let u of[-20,0,18])at(1.6,1.2,.6,"#ef7a32",0,-1.2,u,c)}for(let[a,c]of[[7.5,26],[-7.5+0,0]])c&&(_e(3,c,"#f4f5f2",a,2.5+3.4,r(.32),s,"z",20),_e(3.05,.4,"#c9ced6",a,2.5+3.4,r(.32)-c/2,s,"z",20),at(5,1,1,"#ef7a32",a,2.5,r(.32)-8,s),at(5,1,1,"#ef7a32",a,2.5,r(.32)+8,s));return _e(2.6,22,"#f4f5f2",7.5,2.5+2.6,r(.12),s,"z",18),qh(i,s,.1,.008)}function pE(n={}){let t=new k,e=Gt(t,0,.6,0),i=Be({color:n.color||"#1d2230",pants:n.color||"#1d2230",swim:2,arms:!0});i.rotation.x=zt/2.15,i.position.set(0,0,-.85),e.add(i);let s=i.userData.up,[r,o]=i.userData.arms;r.rotation.x=o.rotation.x=.2,_e(.11,.62,"#f2c04b",0,.45,-.2,s),gn(.06,"#9aa3ad",0,.78,-.2,s,6,4),at(.42,.4,.18,n.bcd||"#2f6fb8",0,.28,.02,s),at(.2,.08,.06,"#1d2a44",0,.82,.15,s);for(let c of i.userData.legs){let l=at(.15,.03,.45,n.fin||"#f2c04b",0,-.55,.15,c)}let a=[];for(let c=0;c<5;c++){let l=gn(.05,Tn("#ffffff",.7),0,0,0,t,8,6);l.userData.fx=!0,a.push(l)}return Fn(t,c=>{e.position.y=.6+Math.sin(c*.8)*.05,i.userData.legs.forEach((l,h)=>{l.rotation.x=Math.sin(c*3+h*zt)*.35}),a.forEach((l,h)=>{let d=(c*.7+h/5)%1;l.position.set(.05,.85+d*1.4,.2),l.material.opacity=.8*(1-d)})})}function mE(){let n=new k,t="#26303f",e=1.2,i=1.2,s=2.3;for(let[o,a]of[[-e/2,-i/2],[e/2,-i/2],[-e/2,i/2],[e/2,i/2]])at(.07,s,.07,t,o,0,a,n);for(let o of[-i/2,i/2])at(e,.07,.07,t,0,s-.07,o,n),at(e,.06,.06,t,0,.05,o,n);for(let o of[-e/2,e/2])at(.07,.07,i,t,o,s-.07,0,n);for(let o of[-e/2,e/2])at(.05,.05,i,"#c9ced6",o,.75,0,n);let r=Gt(n,0,1.4,-i/2+.1);_e(.015,2.2,"#c9ced6",0,0,0,r,"x");for(let o of[1,-1])_e(.22,.05,"#1d2230",o*.8,0,0,r,"x",20),_e(.17,.04,"#e2484d",o*.86,0,0,r,"x",20);return at(.3,.45,1.2,"#1d2230",0,0,.1,n),at(.32,.08,1.2,"#2c3e8f",0,.45,.1,n),n}function gE(n={}){let t=new k,e=n.h||60,i="#9aa3ad",s=7,r=1.6,o=12,a=[],c=d=>s+(r-s)*Math.min(1,d/(e*.85));for(let d=0;d<o;d++){let u=d*e*.85/o,f=(d+1)*e*.85/o,g=c(u),_=c(f);for(let[p,m]of[[1,1],[1,-1],[-1,-1],[-1,1]])Hn(t,new S(p*g,u,m*g),new S(p*_,f,m*_),.35,i);for(let p of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]]){let[m,x]=p;a.push(new S(m[0]*g,u,m[1]*g),new S(x[0]*_,f,x[1]*_),new S(x[0]*g,u,x[1]*g),new S(m[0]*_,f,m[1]*_))}}let l=e*.85;Hn(t,new S(-r,l,0),new S(0,e,0),.3,i),Hn(t,new S(r,l,0),new S(0,e,0),.3,i);let h=new ts(new le().setFromPoints(a),new Ln({color:"#7f8a96"}));if(t.add(h),[[.55,9],[.68,8],[.8,7]].forEach(([d,u])=>{let f=e*d;Hn(t,new S(-u,f,0),new S(u,f,0),.5,i),Hn(t,new S(-u,f,0),new S(-c(f-3),f-3,0),.3,i),Hn(t,new S(u,f,0),new S(c(f-3),f-3,0),.3,i);for(let g of[1,-1]){let _=Gt(t,g*(u-.3),f,0);for(let p=0;p<8;p++)Re(new Bt(.22,.22,.06,10),"#6b8fb8",0,-.25-p*.3,0,_);On(.04,.04,2.6,"#5a6170",0,-2.6,0,_,5)}}),n.wires!==!1){let d=[];[[.55,9],[.68,8],[.8,7]].forEach(([f,g])=>{for(let _ of[1,-1])for(let p of[-1,1]){let m=e*f-2.7;for(let x=0;x<12;x++){let y=p*x*4,v=p*(x+1)*4;d.push(new S(_*(g-.3),m-Math.pow(x/12,2)*4,y),new S(_*(g-.3),m-Math.pow((x+1)/12,2)*4,v))}}});let u=new ts(new le().setFromPoints(d),new Ln({color:"#1d2230"}));u.userData.fx=!0,t.add(u)}return t}function _E(n={}){let t=new k,e=n.color||"#f2c04b",i="#f4f5f2";at(1.8,.5,1.8,"#5a6170",0,0,0,t),_e(.35,6,i,0,3.25,0,t),_e(.5,.4,"#5a6170",0,6.4,0,t);let s=Gt(t,0,6.6,0),r=Gt(s);r.rotation.x=.6,_e(.3,7,e,0,3.5,0,r);let o=Gt(r,0,-.6,0);at(1.2,1.2,1.4,"#3a4150",0,-1.2,0,o);let a=Gt(r,0,7,0);gn(.45,"#5a6170",0,0,0,a,10,8);let c=Gt(a);c.rotation.x=2,_e(.26,7,e,0,3.5,0,c);let l=Gt(c,0,7,0);gn(.35,"#5a6170",0,0,0,l,10,8),_e(.24,.6,"#5a6170",0,.4,0,l),at(.7,.35,.7,"#e2484d",0,.7,0,l);for(let[d,u]of[[s,r],[a,c]]);let h=Re(new In(new bn([new S(.5,.5,0),new S(.5,4,0),new S(.5,6.6,0)]),8,.08,6),"#3a4150",0,0,0,t);return Fn(t,d=>{s.rotation.y=Math.sin(d*.2)*.3,r.rotation.x=.6+Math.sin(d*.3)*.1,c.rotation.x=2-Math.sin(d*.3)*.15})}function yE(n={}){let t=new k,e=n.color||"#f2c04b",i=Gt(t,0,.55,0);at(.42,.2,1,e,0,-.1,0,i),at(.36,.08,.9,"#26303f",0,.1,0,i);for(let o of[.52,-.52])at(.3,.14,.06,"#26303f",0,-.06,o,i),at(.2,.06,.02,Tn("#5fe0f5"),0,-.03,o+(o>0?.035:-.035),i);at(.12,.12,.16,"#26303f",0,.16,.3,i);let s=_e(.06,.06,"#5fe0f5",0,.26,.3,i),r=[];for(let[o,a,c]of[[-.24,.38,0],[.24,.38,zt],[-.24,-.38,zt],[.24,-.38,0]]){let l=Gt(i,o,-.12,a);at(.08,.3,.08,"#26303f",0,-.3,0,l);let h=Gt(l,0,-.3,0);at(.06,.3,.06,e,0,-.3,0,h),gn(.04,"#1d2230",0,-.3,0,h,6,4),r.push({hip:l,kn:h,ph:c})}return Fn(t,o=>{r.forEach(a=>{let c=Math.sin(o*5+a.ph);a.hip.rotation.x=.5+c*.3,a.kn.rotation.x=-1+Math.max(0,c)*.4}),i.position.y=.52+Math.abs(Math.sin(o*5))*.015,s.rotation.y=o*6})}function xE(){let n=new k,t=Gt(n),e=Gt(t,0,0,2.6),i=new Ce;i.moveTo(-.55,-1.6),i.lineTo(.55,-1.6),i.quadraticCurveTo(.6,.6,0,1.7),i.quadraticCurveTo(-.6,.6,-.55,-1.6);let s=new $e(i,{depth:.55,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});s.rotateX(-zt/2),Re(s,"#e2484d",0,-.25,0,e),at(.42,.2,1.1,"#1d2230",0,.36,-.4,e),at(.7,.05,.08,"#1d2230",0,.85,.5,e),On(.04,.04,.4,"#1d2230",0,.45,.5,e,6),at(.5,.1,.3,"#f4f5f2",0,.3,.95,e);let r=Be({pose:"sit",color:"#2b3550",seat:.35,arms:!0});r.position.set(0,.2,-.5),r.userData.arms.forEach(h=>h.rotation.x=-1.1),e.add(r);let o=Gt(t,0,.15,-3.2),a=Re(new ai(.27,4.2,6,12),"#ffd23f",0,0,0,o);a.rotation.x=zt/2;let c=Re(new De(.27,.8,12),"#ffd23f",0,.25,2.6,o);c.rotation.x=-1.1;for(let h of[1,-1])Re(new ai(.12,3.2,4,8),"#ffd23f",h*.38,-.1,0,o).rotation.x=zt/2;["#2f9e9a","#ff7fa8","#2f6fb8","#ef7a32"].forEach((h,d)=>{let u=Be({pose:"sit",color:h,swim:1+d%2,seat:.25,arms:!0});u.position.set(0,.2,1.4-d*.95),u.userData.arms.forEach(f=>f.rotation.x=-.8),o.add(u),On(.025,.025,.25,"#1d2230",0,.25,1.7-d*.95,o,6)});let l=new oi(new le().setFromPoints([new S(0,.25,1),new S(0,.3,-.6)]),new Ln({color:"#ffffff"}));return t.add(l),Fn(n,h=>{e.rotation.z=Math.sin(h*2)*.05,o.rotation.z=Math.sin(h*2+1)*.08,o.position.y=.15+Math.sin(h*2.4)*.05}),n}function vE(n={}){let t=new k,e=Gt(t),i=4,s=.7,r=l=>s/2*Math.pow(Math.max(0,Math.sin(l*zt)),.7);e.add(ss({L:i,Bm:s,T:.18,deck:l=>.2+.06*Math.sin(l*zt),hw:r,top:n.color||"#ef7a32",bottom:n.color||"#ef7a32",deckC:n.color||"#ef7a32",rake:.25,N:24}));let o=Re(new cn(.26,.04,6,20),"#1d2230",0,.3,0,e);o.rotation.x=zt/2,o.scale.y=1.6;let a=Be({pose:"sit",color:"#2f6fb8",seat:.05,arms:!0});a.position.y=.02,e.add(a),a.userData.arms.forEach(l=>{l.rotation.x=-1});let c=Gt(e,0,.95,.38);_e(.015,2.2,"#2b3550",0,0,0,c,"x");for(let l of[1,-1]){let h=at(.04,.4,.15,"#f2c04b",l*1.05,-.2,0,c);h.rotation.x=l*.6}return Fn(t,l=>{c.rotation.z=Math.sin(l*2)*.45,c.rotation.y=Math.sin(l*2)*.2,e.position.y=Math.sin(l*1.4)*.03,e.rotation.z=Math.sin(l*2)*.04}),t}var Ye="(다시 만듦 2026-12-12) ",uM={"ship.patrolBoat":{make:jv,desc:Ye+"고속 선형 · 높은 조타실 · 레이더 마스트 · 경광등 · 선수 기관총 · 선미 고속단정 · 해경 도색",variants:[{label:"기본",o:{}}]},"ship.cargo":{make:tE,desc:Ye+"선수루 · 화물창 덮개 둘 · 데릭 크레인 둘 · 선미 거주구와 굴뚝",variants:[{label:"기본",o:{}}]},"ship.feed":{make:eE,desc:Ye+"둥근 끝 바지 · 사료 저장고 6개(지붕 안) · 관제실 · 크레인 · 가두리로 가는 사료관",variants:[{label:"사료관 포함",o:{}},{label:"바지선만",o:{pipes:!1}}],basis:"가정값: 30 × 10m. 해상 사료 바지선의 일반 구조(저장고 · 송풍기 · 관제실 · 사료관)를 따름. 아가비타 자료는 찾지 못함"},"equip.stereoCam":{make:nE,desc:Ye+"가로대 양 끝 하우징 둘(돔 창) · 가운데 조명 · 틀 · 케이블 · 보는 범위",variants:[{label:"기본",o:{}},{label:"보는 범위 끄기",o:{view:!1}}],basis:"가정값: 두 렌즈 간격 0.5m(수중 스테레오 측정 카메라의 일반 구조)"},"equip.ptz":{make:iE,desc:Ye+"기둥 · 함 · 태양광판 · 팔 끝에서 좌우로 도는 돔 카메라 · 적외선 등",variants:[{label:"기본",o:{}}],basis:"가정값: 기둥 3m · 돔 지름 0.24m"},"equip.controlBuoy":{make:sE,desc:Ye+"원반형 노란 부체 · 세 면 태양광판 탑 · 등명기 · 풍향풍속계 · 안테나 · X자 표지 · 계류 사슬",variants:[{label:"기본",o:{}}],basis:"가정값: 지름 2.4m · 탑 높이 2.9m(해양 관측 부이의 일반 구조)"},"equip.miniServer":{make:rE,desc:Ye+"24U 짧은 랙 · 유리문 · 서버 · 스위치 · 표시등",variants:[{label:"기본",o:{}}],basis:"가정값: 0.6 × 0.8 × 1.2m(19인치 24U 랙)"},"equip.collectorBot":{make:oE,desc:Ye+"바퀴 넷 이동 로봇 · 라이다 · 카메라 기둥 · 짐칸의 자료 상자",variants:[{label:"기본",o:{}}],basis:"가정값: 0.8 × 1.0m"},"equip.koai":{make:aE,desc:Ye+"빨간 몸체 · 고리 · 검은 전지함 · 앞 흰 롤러 · 검은 말굽형 부력 띠(신형) / 양옆 부력체와 노란 수거망(구형)",variants:[{label:"신형(말굽 띠)",o:{}},{label:"구형(수거망)",o:{kind:"구형"}}],basis:"길이 3.84m(코아이 제원). 모양은 코아이 One Ocean Week 2026 발표자료 사진"},"person.teacher":{make:cE,desc:Ye+"팔 있는 사람 · 지시봉을 든 팔 · 작은 발표 화면",variants:[{label:"화면 포함",o:{}},{label:"사람만",o:{screen:!1}}]},"nature.tuna":{make:lE,desc:Ye+"방추형 몸통 · 낫 모양 꼬리 · 낫 모양 등 · 뒷지느러미 · 노란 토막지느러미 · 꼬리 움직임",variants:[{label:"1.4m",o:{}},{label:"2m(큰 개체)",o:{len:2}}],basis:"길이 1.4m(양식 참다랑어 크기, 가정값). 모양은 참다랑어 일반 형태"},"ship.patrol":{make:hE,desc:Ye+"날카로운 함수 · 함포 · 높은 함교 · 레이더 마스트 · 굴뚝 · 고속단정 둘 · 격납고와 헬기갑판 · 해경 도색",variants:[{label:"기본",o:{}}]},"ship.rescue":{make:fE,desc:Ye+"주황 선체 · 흰 조타실 · 롤바(경광등 · 탐조등) · 방현재 · 견인 기둥 · 사다리",variants:[{label:"기본",o:{}}]},"ship.guidance":{make:uE,desc:Ye+"흰 선체 · 파란 띠 · 앞쪽 상부구조 · 마스트 · 고속단정 · 「무궁화」 글자",variants:[{label:"기본",o:{}}]},"ship.barge":{make:dE,desc:Ye+"앞쪽 선교 · 넓은 평갑판 · 날개 세 장과 받침대 · 타워 마디 둘",variants:[{label:"기본",o:{}}]},"ship.research":{make:n=>Vh({L:50,W:10,band:"#a77bc9",...n}),desc:Ye+"정밀 해양조사선 부품을 50 × 10m · 보라 띠로 씀",variants:[{label:"기본",o:{}}]},"ship.usv":{make:n=>Wh({L:8,W:2.6,hull:"#f2c04b",...n}),desc:Ye+"정밀 무인 조사선 부품을 노란 선체로 씀",variants:[{label:"기본",o:{}}]},"person.diver":{make:pE,desc:Ye+"팔 있는 사람 · 공기통 · 부력조끼 · 마스크 · 오리발 · 발차기 · 물방울",variants:[{label:"기본",o:{}}]},"office.weight":{make:mE,desc:Ye+"파워랙 · 안전봉 · 바벨과 원판 · 벤치",variants:[{label:"기본",o:{}}],basis:"가정값: 1.2 × 1.2 × 2.3m"},"fac.pylon":{make:gE,desc:Ye+"격자 철골 네 다리 · 팔 세 단 · 애자 · 전선",variants:[{label:"전선 포함",o:{}},{label:"탑만",o:{wires:!1}}]},"equip.loadingArm":{make:_E,desc:Ye+"기둥 · 안쪽 팔 · 균형추 · 바깥 팔 · 회전 관절 · 연결구",variants:[{label:"기본",o:{}}]},"equip.rov":{make:n=>Xh(n),desc:Ye+"정밀 ROV 부품(소형 관측급)을 씀",variants:[{label:"기본",o:{}}],basis:"길이 1.0m · 폭 0.6m · 높이 0.5m(Saab Seaeye Falcon)"},"equip.patrolRobot":{make:yE,desc:Ye+"몸통 · 앞뒤 센서 · 엉덩이와 무릎이 있는 다리 넷 · 걸음",variants:[{label:"기본",o:{}}],basis:"가정값: 길이 1.1m · 높이 약 0.7m(산업용 네 다리 로봇 크기)"},"ship.banana":{make:xE,desc:Ye+"수상오토바이(좌석 · 손잡이 · 운전자) · 줄 · 노란 바나나 튜브 · 탑승자 넷",variants:[{label:"기본",o:{}}]},"ship.kayak":{make:vE,desc:Ye+"양 끝이 뾰족한 선체 · 조종석 · 실제 크기 사람 · 2.2m 양날 노",variants:[{label:"기본",o:{}}]}};var{put:Jh,B:kn,C:gM,S:EE,G:bc,addTick:ME}=Si,Zh=Math.PI,Hs=(n,t,e)=>new S(n,t,e),bE="#2f5fb3",Yh="#f2c04b",cp="#2b3550",rp="#f4f6f9",op="#26375e",ap=n=>n*n*(3-2*n);function SE(n,t){let e=bc(n);for(let[i,s]of t)Jh(new Bt(.025,.025,1,4),"#3a4150",i,0,s,e,!1).geometry.translate(0,-.5,0);return e}function TE(n,t,e,i=.9){kn(.5,.3,i,cp,t,0,e,n);for(let s of[-i/3,0,i/3]){let r=Jh(new Bt(.11,.11,.52,10),"#1d2230",t,.12,e+s,n);r.rotation.z=Zh/2}}var wE=()=>new Me(2.05,.86,1.12);function lp(n={}){let t=new k,e=n.color||bE,i=8;for(let f of[-1.4,1.4])for(let g of[-1.5,2])kn(.34,i,.34,e,f,0,g,t),TE(t,f,g);for(let f of[-1.5,2])kn(3.14,.4,.4,e,0,3.2,f,t),kn(3.14,.5,.5,e,0,i-.1,f,t);for(let f of[-1.4,1.4])kn(.3,.34,3.5,e,f,3.25,.25,t),Hn(t,Hs(f,3.6,-1.5),Hs(f,i-.2,2),.2,e);for(let f of[-1.2,1.2])kn(.46,.5,11.4,e,f,i,-2.7,t);for(let f of[-8.1,2.8])kn(2.4,.2,.3,e,0,i+.15,f,t);let s=i+2.8,r=1.2;for(let f of[-1.2,1.2]){let g=Hs(f*.7,s,r);Hn(t,Hs(f,i+.4,-1.5),g,.26,e),Hn(t,Hs(f,i+.4,2),g,.26,e),Hn(t,g,Hs(f,i+.5,-8.2),.07,e),Hn(t,g,Hs(f,i+.5,-4.2),.07,e),Hn(t,g,Hs(f,i+.5,2.9),.07,e)}kn(2,.3,.3,e,0,s-.15,r,t),EE(.12,Tn("#ff3b3b"),0,s+.3,r,t,6,4),kn(3,1,2.2,rp,0,i+.5,2.2,t),kn(3.02,.28,2.22,op,0,i+.95,2.2,t),kn(3.06,.08,2.26,e,0,i+1.5,2.2,t);let o=bc(t,0,0,-.5);kn(1.6,.5,1.2,Yh,0,i-.4,0,o),kn(1.62,.08,1.22,cp,0,i+.1,0,o);let a=bc(o,-.95,i-1.15,0);kn(.6,.6,.7,rp,0,0,0,a),kn(.62,.22,.72,op,0,.3,0,a);let c=bc(t);kn(2.1,.12,.5,Yh,0,0,0,c);for(let f of[-1,1])kn(.12,.14,1.14,Yh,f*.98,-.02,0,c);let l=Jh(wE(),n.box||"#e2484d",0,0,0,t),h=SE(t,[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]]),d=i-.4,u=(f,g)=>{o.position.z=f,l.position.set(0,g,f),c.position.set(0,g+.43,f),h.position.set(0,d,f),h.scale.y=Math.max(.05,d-(g+.55))};return t.userData.crane={tr:o,sp:c,box:l,set:u},u(-.5,6.6),n.auto!==!1&&ME(t,x=>{let y=x%14/14,v=-.5,C=6.6,w=!0;y<.2?(C=6.6+(.93-6.6)*Math.sin(y/.2*Zh),w=y<.1):y<.45?(v=-.5+(-5.2- -.5)*ap((y-.2)/.25),w=!1):y<.65?(v=-5.2,C=6.6+(5.15-6.6)*Math.sin((y-.45)/.2*Zh),w=y>.55):y<.9&&(v=-5.2+(-.5- -5.2)*ap((y-.65)/.25)),u(v,C),l.visible=w}),t}var on={from:"2026",to:"2027",oldC:["#d3c6f2","#d3c6f2","#ffae94","#ffae94"],newC:["#ffffff","#ffffff","#ffc83d","#ffc83d"],start:2.4,load:6,bye:[.1,3.6],hi:[4.4,1.5]},{B:be,G:yn,C:Uc}=Si,_i=Math.PI,Wn=(n,t,e)=>new S(n,t,e),af=matchMedia("(prefers-reduced-motion:reduce)").matches,Kn=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),_n=(n,t,e)=>n+(t-n)*e,Mp=(n,t,e={})=>n.find(i=>i.id===t).make(e),Qn=document.getElementById("stage"),cs=new Co({antialias:!0,powerPreference:"high-performance"});cs.setPixelRatio(Math.min(devicePixelRatio,2));cs.shadowMap.enabled=!0;cs.shadowMap.type=yh;Qn.appendChild(cs.domElement);var We=new Ka,Ve=new ni(50,1,1,1500),bp=new fc("#cfdcff","#4a6fae",1.2),zs=new zo("#ffe9cf",1),cf=new zo("#ffb066",1);zs.position.set(-26,34,46);zs.castShadow=!0;zs.shadow.mapSize.set(2048,2048);zs.shadow.bias=-6e-4;zs.shadow.normalBias=.03;Object.assign(zs.shadow.camera,{left:-32,right:32,top:26,bottom:-14,near:10,far:130});cf.position.set(12,14,-90);We.add(bp,zs,cf);var nf={s:{value:0},sun:{value:Wn(0,0,-1)}},Sp=new At(new je(900,32,24),new Ui({side:Jn,depthWrite:!1,uniforms:nf,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float s;uniform vec3 sun;
 void main(){vec3 n=normalize(d);float h=max(n.y,0.);
 vec3 top=mix(vec3(.05,.08,.27),vec3(.10,.26,.62),s),mid=mix(vec3(.20,.17,.45),vec3(.80,.42,.56),s),low=mix(vec3(.72,.38,.42),vec3(1.,.74,.42),s);
 vec3 c=mix(low,mid,smoothstep(0.,.16,h));c=mix(c,top,smoothstep(.10,.46,h));
 float a=max(dot(n,normalize(sun)),0.);c+=vec3(1.,.55,.22)*pow(a,38.)*.55*s;c+=vec3(1.,.8,.5)*pow(a,260.)*.5*s;
 gl_FragColor=vec4(c,1.);}`}));Sp.renderOrder=-2;We.add(Sp);var Dc=new At(new es(23,64),new de({color:"#fff0b8"}));Dc.position.set(20,-30,-420);We.add(Dc);var Tp=new le,wp=[];for(let n=0;n<160;n++){let t=_n(-1.1,1.1,Math.random()),e=_n(.28,1.1,Math.random());wp.push(Math.sin(t)*Math.cos(e)*800,Math.sin(e)*800,-Math.cos(t)*Math.cos(e)*800)}Tp.setAttribute("position",new Qt(wp,3));var Rp=new tc(Tp,new Lo({color:"#fff",size:2.2,sizeAttenuation:!1,transparent:!0}));We.add(Rp);var lf=new Te(420,330,84,66);lf.rotateX(-_i/2);var Hc=new At(lf,new Zr({color:"#2f6db4",flatShading:!0,shininess:70,specular:"#ff9a5c"}));Hc.position.set(0,0,-55);Hc.receiveShadow=!0;We.add(Hc);var Oc=new At(new Te(2400,700),new de({color:"#5277b8"}));Oc.rotation.x=-_i/2;Oc.position.set(0,-.6,-565);We.add(Oc);var Lc=lf.attributes.position,hp=Lc.array.slice();function RE(n){for(let t=0;t<Lc.count;t++){let e=hp[t*3],i=hp[t*3+2];Lc.array[t*3+1]=Math.sin(e*.21+n*1.1)*.22+Math.sin(i*.33-n*1.4+e*.08)*.24+Math.sin((e+i)*.61+n*1.9)*.1}Lc.needsUpdate=!0}var Ap=yn(We);{let n=new Ee({color:"#ffd9d2",flatShading:!0,emissive:"#7a4a6a",emissiveIntensity:.45});for(let[t,e,i,s]of[[-95,62,-300,1.5],[80,84,-330,1.9],[-30,104,-360,1.3],[170,52,-320,1.6],[-190,80,-330,1.9]]){let r=yn(Ap,t,e,i,0,s);for(let[o,a,c]of[[-13,0,6],[-4,3,9],[7,1.5,7.5],[15,-.5,5]]){let l=new At(new ns(c,1),n);l.position.set(o,a,0),l.scale.y=.62,r.add(l)}}}var Fc=yn(We);be(150,2.6,15,"#c9d2de",0,-.9,-10.6,Fc);be(150,.5,.5,"#f2c04b",0,1.45,-3.2,Fc);for(let n=-70;n<=70;n+=5)be(.9,1.3,.5,"#2b3550",n,0,-2.95,Fc);for(let n of[-3.9,-9.4])be(150,.08,.3,"#7b8798",0,1.7,n,Fc);{let n=(t,e,i,s)=>{let r=yn(We,t,-1,e,0,i);for(let[o,a,c]of[[0,16,20],[17,10,15],[-18,8,14]]){let l=new At(new ns(1,2),new Ee({color:s,flatShading:!0}));l.scale.set(c*1.15,a,c*.8),l.position.set(o,0,0),l.rotation.y=o,r.add(l)}};n(-95,-235,1.5,"#5a7fae"),n(120,-250,1.7,"#5f82b2"),n(-190,-250,1.8,"#6b86b8"),n(215,-240,1.6,"#6b86b8")}var oo=17,Zo=7,ao=2.45,Yo=1.12,hf=-(oo-1)*ao/2,zc=3.5,Jo=1.18,Os=2.36,Cp=zc+Zo*Yo,AE=(n,t,e=0,i=We)=>{let s=yn(i),r=yn(s);r.add(n),r.rotation.y=e,r.updateWorldMatrix(!0,!0);let o=new Mi().setFromObject(r),a=o.getSize(Wn()),c=t/Math.max(a.x,a.z);return r.scale.setScalar(c),r.position.y=-o.min.y*c,s};be(46,2.9,7.4,"#e9eef4",0,Os-2.9,.2,We);be(47.2,.34,.3,"#ffc83d",0,Os-.36,3.95,We);be(47.1,.5,.2,"#12a89d",0,Os-1.3,3.95,We);for(let n=0;n<=Zo;n++)be(oo*ao-4.2,.07,1.3,"#e8f0fa",0,zc+n*Yo-Yo/2-.035,Jo,We);for(let n=1;n<oo;n++)if(n%4<2)for(let t of[-.62,.62])be(.12,Zo*Yo+.9,.12,"#2f5fb3",hf+(n-.5)*ao,Os,Jo+t,We);var CE={0:["111","101","101","101","101","101","111"],1:["010","110","010","010","010","010","111"],2:["111","001","001","111","100","100","111"],3:["111","001","001","111","001","001","111"],4:["101","101","101","111","001","001","001"],5:["111","100","100","111","001","001","111"],6:["111","100","100","111","101","101","111"],7:["111","001","001","001","001","001","001"],8:["111","101","101","111","101","101","111"],9:["111","101","101","111","001","001","111"]},fp=(n,t,e,i)=>{let s=n-1,r=Math.floor(s/4);return s>=0&&s%4<3&&r<4&&CE[e[r]][6-t][s%4]==="1"?i[r]:null},ff=(()=>{let n=document.createElement("canvas");n.width=256,n.height=128;let t=n.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,256,128),t.fillStyle="#00000014",t.fillRect(0,0,256,6),t.fillRect(0,122,256,6),t.fillRect(0,0,5,128),t.fillRect(251,0,5,128),t.fillStyle="#00000015",t.fillRect(110,0,36,128),t.fillStyle="#00000040";for(let i=0;i<9;i++)t.fillRect(186+i*5.4,80,i%3?2:3.4,20);t.fillRect(186,104,40,4);let e=new zi(n);return e.colorSpace=ke,e})(),Pp=new Ee({map:ff}),Lp={value:.3};Pp.onBeforeCompile=n=>{n.uniforms.glow=Lp,n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform float glow;
void main() {`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*glow;")};var ls=new Po(new Me(2.36,1.07,1.12),Pp,oo*Zo);ls.castShadow=ls.receiveShadow=!0;ls.frustumCulled=!1;We.add(ls);var Ip=[],up=new ze,dp=new te;for(let n=0;n<oo;n++)for(let t=0;t<Zo;t++)Ip.push({c:n,r:t,a:fp(n,t,on.from,on.oldC),b:fp(n,t,on.to,on.newC),x:hf+n*ao,y:zc+t*Yo});var PE=4,Up=4*ao,pp=Cp+1.1,LE=Array.from({length:PE},(n,t)=>{let e=yn(We,0,0,Jo+1.25);be(1.9,.5,.9,"#24324f",0,Os,0,e);for(let r of[-1,1])be(.18,pp-Os,.26,"#ffffff",r*.84,Os,0,e);be(1.9,.36,.44,"#8fa6d8",0,pp-.2,0,e);let i=yn(e);be(1.5,.16,.9,"#8fa6d8",0,-.62,0,i);let s=new At(ls.geometry,new Ee({map:ff,color:"#a9c4ee"}));return s.scale.set(.7,1,.7),i.add(s),{g:e,k:i,x0:hf+t*Up}});be(oo*ao+1,.1,.26,"#8fa3b5",0,Os,Jo+1.25,We);function IE(n,t){let e=Math.min(1,Math.max(0,(n-on.start)/(on.load-on.start))),i=Kn(e)*.5+e*.5,s=n-on.load;Lp.value=_n(.62,.42,t)+(s>0?.08*Math.sin(n*2.4):0),LE.forEach((r,o)=>{r.g.position.x=r.x0+i*Up,r.k.position.y=_n(zc,Cp-.6,.5+.5*Math.sin(e>0&&e<1?(n-on.start)*5+o*2:e>0?(on.load-on.start)*5+o*2:o*2))}),Ip.forEach((r,o)=>{let a=r.c%4/4,c=i>=a&&e>0,l=c?e<1?(i-a)*(on.load-on.start):9:-1,h=(c?r.b:r.a)?1:0,d=Jo;if(c&&l<.45&&(h*=.35+.65*Kn(l/.3),d+=.7*Math.sin(Math.min(1,l/.45)*_i)),s>0&&s<2.4){let u=1-Math.abs(s*16-r.c-r.r*.5)/2.2;u>0&&(d+=u*.6)}up.makeScale(h,h,h).setPosition(r.x,r.y,d),ls.setMatrixAt(o,up),dp.set((c?r.b:r.a)||"#fff"),ls.setColorAt(o,dp)}),ls.instanceMatrix.needsUpdate=!0,ls.instanceColor.needsUpdate=!0}var UE=.55,Ni=yn(We,0,UE,0),uf=yn(Ni);{let n=(e,i,s,r,o=300)=>{let a=new At(new Te(o,i),new Ee({color:s}));a.rotation.x=-_i/2,a.position.set(0,r,e),a.receiveShadow=!0,Ni.add(a)};n(63,118,"#b9c6da",0),n(8,4.6,"#a5dcd6",.03),n(21.5,10.4,"#46536f",.03),n(75.5,95,"#79b187",.03),n(33.4,4.2,"#e6d9c2",.06);for(let e=-117;e<120;e+=6)be(3,.04,.28,"#ffffff",e,.04,21.5,Ni);for(let e of[16.6,26.4])be(300,.04,.2,"#ffffff",0,.04,e,Ni);for(let e of[5.6,10.4])be(300,.04,.22,"#ffc83d",0,.04,e,Ni);for(let e of[12.2,14.6])be(300,.7,.22,"#ffc83d",0,.35,e,Ni);be(300,.4,2.2,"#3f5077",0,.45,13.4,Ni);for(let e=-60;e<=60;e+=4)for(let i of[12.2,14.6])be(.28,.6,.28,"#dca62c",e,0,i,Ni);let t=(e,i,s)=>{let r=yn(uf,e,0,i,0,s);Uc(.18,.24,1.4,"#8b5a3c",0,0,0,r,8);for(let[o,a]of[[2.1,1.25],[3.1,.95]]){let c=new At(new ns(a,1),new Ee({color:o>3?"#6cb585":"#4f9d78",flatShading:!0}));c.position.y=o,c.castShadow=!0,r.add(c)}};for(let e of[-1,1])for(let i=0;i<8;i++)t(e*(10.5+i*5.4),29.6+i%2*7.4,1+i%3*.15)}var Dp=(n,t,e=1,i=0)=>{let s=new At(new Me(1.5*e,1.1*e,1.3*e),new Ee({map:ff,color:t}));return s.position.y=i,s.castShadow=!0,n.add(s),s},DE=[0,1,2,3,4,5,6,7,8].map(n=>{let t=yn(Ni);be(2.3,.55,1.7,"#ffffff",0,.28,0,t),be(2.36,.16,1.76,"#12a89d",0,.42,0,t);for(let e of[-.7,.7])for(let i of[-.7,.7])Uc(.27,.27,.2,"#24324f",e,.02,i,t,12);return Dp(t,["#ffd9a0","#c9b7ee","#ffffff"][n%3],1,1.42),t}),NE=[["#e2484d","#f4f8fa"],["#2f6fb8","#ffc83d"],["#2f9e9a","#f4f8fa"],["#ef7a32","#7fc4e8"],["#2f9e9a","#ffb58f"],["#e2484d","#dfe6f2"]].map(([n,t])=>AE(Mp(Oh,"vehicle.truck",{color:n,boxColor:t}),9.5,0,Ni)),HE=Array.from({length:22},(n,t)=>{let e=yn(Ni);return Dp(e,["#ffb58f","#ffffff","#9fd0ee","#ffd977"][t%4],[1.1,.9,1.2][t%3],.85+[.6,.5,.66][t%3]),e}),OE=[0,1].map(n=>{let t=yn(uf);be(1.7,1,1.1,"#ffffff",0,.35,0,t),be(1.72,.2,1.12,["#ff6b4a","#12a89d"][n],0,1.15,0,t),be(.06,.45,.8,"#24324f",.86,.65,0,t);for(let e of[-.2,.2])be(.05,.16,.16,"#7dffea",.9,.82,e,t);for(let e of[-.55,0,.55])for(let i of[-.55,.55])Uc(.24,.24,.16,"#24324f",e,.1,i,t,12).rotation.x=_i/2;return Uc(.03,.03,1.1,"#8fa3b5",-.7,1.3,.4,t,6),be(.4,.26,.04,"#ff6b4a",-.5,2.15,.4,t),t});for(let n of[-1,1]){let t=lp({auto:!1,color:"#34508f"});t.scale.setScalar(1.72),t.rotation.y=_i,t.position.set(n*17,1.6,-11.5),t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),We.add(t)}var Sc=(n,t)=>(n%t+t)%t-t/2,so=yn(We,0,0,-34,0,1.7);so.add(Mp(Oh,"ship.container",{kind:"초대형"}));{let n=new Mi().setFromObject(so),t=n.getSize(Wn());so.scale.multiplyScalar(17/Math.max(t.x,t.z))}var zn=yn(We);be(9,1,4.4,"#dfe5ec",0,-1,0,zn);be(9,.16,.3,"#f2c04b",0,0,-2,zn);be(8.4,5,3.8,"#8d9bb0",0,-6,0,zn);var fs=Ad();fs.scale.setScalar(2.55);zn.add(fs);zn.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!1)});{let n=(t,e,i,s,r)=>{let o=yn(zn,t,0,e,.35*Math.sign(t),i);be(1,.8,1,s,0,0,0,o),be(1.02,.82,.18,r,0,0,0,o),be(.18,.82,1.02,r,0,0,0,o);for(let a of[-1,1]){let c=new At(new cn(.15,.05,8,16),new Ee({color:r}));c.position.set(a*.14,.93,0),c.rotation.y=.4*a,o.add(c)}};n(-2.6,.1,1.2,"#7f9be0","#ffffff"),n(2.6,.1,1.2,"#ffc83d","#ffffff")}var Bc=yn(fs.userData.up),Xo=yn(Bc),sf=["#ff5d73","#5cc8f0","#ffd034","#8fd66a"],Np=new Ee({color:sf[0]}),$h=new Ee({color:"#ffffff"});{let n=(t,e,i,s,r)=>{let o=new At(new Me(t,e,i),s);return o.position.y=r,Xo.add(o),o};n(.4,.32,.36,Np,.16),n(.41,.33,.07,$h,.165),n(.07,.33,.37,$h,.165);for(let t of[-1,1]){let e=new At(new cn(.065,.022,8,16),$h);e.position.set(t*.06,.385,0),e.rotation.y=.4*t,Xo.add(e)}}var qo=yn(Bc,0,0,0,0,.25);qo.add(Hh("#ffffff"));var ro=new At(new le,new de({color:"#ff5a5a",transparent:!0,opacity:.45,side:ve,depthWrite:!1}));ro.geometry.setAttribute("position",new Pn(new Float32Array(9),3));ro.frustumCulled=!1;Bc.add(ro);var Kh=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.fillStyle="#19b36b",t.beginPath(),t.arc(64,64,58,0,7),t.fill(),t.strokeStyle="#fff",t.lineWidth=14,t.lineCap=t.lineJoin="round",t.beginPath(),t.moveTo(37,66),t.lineTo(57,86),t.lineTo(92,46),t.stroke();let e=new zi(n);e.colorSpace=ke;let i=new Xr(new js({map:e,depthWrite:!1}));return Bc.add(i),i})();zn.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!1)});var Hp=17,io=8.6,Qh=4.6,no=(n,t,e)=>new ri().setFromEuler(new ji(n,t,e)),jh=new ri,cr=Wn(),lr=Wn(),Vn=Wn(),Tc=Wn(),wc={scan:no(0,0,0),palm:no(-1.45,0,0),hold:no(-1.2,0,0),v:no(_i,0,-.12).multiply(no(0,_i,0)),rest:no(0,0,0)},mp=[Wn(-.7,-1,-.5),Wn(.7,-1,-.5)];function FE(n){let{up:t,head:e,eyes:i,reach:s,scanner:r,v:o,body:a}=fs.userData,c=n-(on.load+.5),l=c<0?99:c%Hp,h=l<io?Math.min(1,l*3.2,(io-l)*2.2):0,d=l>.35&&l<2.7?Math.sin((l-.35)/2.35*_i):0,u=l>2.9&&l<io-.3?Math.min(1,(l-2.9)*3,(io-.3-l)*3):0,f=Kn(h),g=Kn(u),_=c<0?.99:n%Qh/Qh,p=_<.34&&f<.05,m=Math.sin(n*2)*.012;cr.set(-.4+Math.sin(n*2.6)*.02,.66+Math.sin(n*3.1)*.015,.62),lr.set(.56,.49+m,.63),cr.lerp(Tc.set(-.325,.44,.57),f),lr.lerp(Tc.set(.325,.44,.57),f),cr.lerp(Tc.set(-.76+Math.sin(n*5)*.015,1.32,.36),g),lr.lerp(Tc.set(.44,.48+Math.sin(n*3)*.02,.66),g),jh.copy(wc.scan).slerp(wc.hold,f).slerp(wc.v,g),s(0,cr,mp[0],jh),s(1,lr,mp[1],jh.copy(wc.palm)),r.scale.setScalar(Math.max(.001,1-f*1.4)),r.visible=f<.7,o.visible=g>.4,Vn.set(_n(lr.x,0,f*(1-g)),lr.y+.096,lr.z+.09);let x=f>.02?0:Kn((_-.5)/.34),y=f>.02?1:_>.86?Kn((_-.86)/.12):1;f<=.02&&_>.86?Xo.position.copy(Vn):Xo.position.set(Vn.x+x*1.1,Vn.y+x*x*2.6,Vn.z-x*.4),Xo.scale.setScalar(Math.max(.001,_>.86||f>.02?y*_n(1,1.08,f):1-.75*Kn((x-.55)/.45))),(_>.86||_<.05||f>.02)&&Np.color.set(f>.02?sf[0]:sf[Math.floor(n/Qh+(_>.86?1:0))%4]);let v=f>.02?1:Kn((_-.28)/.2),C=f>.02?_n(1,1.12,Math.sin(n)*.5+.5):Vn.x+.75*(1-v)+x*1.1,w=f>.02?2.35+Math.sin(n*2)*.05:Vn.y+.53+(1-v)*1.7+x*x*2.6;if(qo.position.set(C,w,Vn.z-(1-v)*.3-x*.4),qo.scale.setScalar(f>.02?.3:Math.max(.001,.25*(_>.86||_<.2?0:1)*Math.min(1,v*4)*(1-Kn((x-.7)/.3)))),qo.visible=f<=.02||!Ze&&!1,ro.visible=p&&Math.sin(n*22)>-.5,ro.visible){let T=ro.geometry.attributes.position,O=cr.y+.08;T.setXYZ(0,cr.x+.25,O,cr.z+.02),T.setXYZ(1,Vn.x-.2,Vn.y+.02,Vn.z+.12),T.setXYZ(2,Vn.x-.2,Vn.y+.32,Vn.z+.12),T.needsUpdate=!0}let P=_>.32&&_<.62&&f<.05?Math.min(1,(_-.32)*14):0;Kh.visible=P>0,Kh.position.set(Vn.x+.3,Vn.y+.42+P*.05,Vn.z+.2),Kh.scale.setScalar(.24*P);let U=f>.05?0:.24+.1*Math.sin(n*.8);e.rotation.y+=(U*(Math.sin(n*.7)>-.2?1:-.3)-e.rotation.y)*.08,e.rotation.x=f>.05?-d*.24:.05,e.rotation.z=g*(.1+Math.sin(n*2.4)*.04),t.rotation.x=d*.44,fs.userData.bend(t.rotation.x),t.rotation.y=(1-f)*Math.sin(n*1.1)*.04,a.position.y=g*Math.abs(Math.sin(n*3.4))*.05;let M=(n+2)%3.9;i.forEach(T=>T.scale.y=M<.13||t.rotation.x>.14?.12:1)}function zE(n){let t=Kn((n-on.bye[0])/1.1),e=Kn((n-on.bye[1])/1.2),i=Kn((n-on.hi[0])/on.hi[1]);gp.style.opacity=t*(1-e),gp.style.transform=`translateY(${(1-t)*26-e*36}px)`,_p.style.opacity=i,_p.style.transform=`translateY(${(1-i)*70}px) scale(${.78+.22*i})`}var Gc=900,Vo=["#ff6b3d","#ffc83d","#ffffff","#53d6cf","#ff5d73","#8fe06a","#7fc4ff"].map(n=>new te(n)),Nc=[],Rc=0,Fs=new Po(new Me(1.15,.5,.6),new de,Gc);Fs.frustumCulled=!1;We.add(Fs);var as=new pn;as.scale.setScalar(0);as.updateMatrix();for(let n=0;n<Gc;n++)Fs.setMatrixAt(n,as.matrix),Fs.setColorAt(n,Vo[0]),Nc.push(null);function df(n,t=75,e=1){let i=Vo[Math.floor(Math.random()*Vo.length)],s=Vo[Math.floor(Math.random()*Vo.length)];for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,a=Math.sqrt(1-o*o),c=r*2.39996,l=(r%3?10.5:6)*e;Nc[Rc]={p:n.clone(),v:Wn(Math.cos(c)*a*l,o*l+1.5,Math.sin(c)*a*l*.6),a:0,l:1.7+Math.random()*.7,s:e,q:c},Fs.setColorAt(Rc,r%3?i:s),Rc=(Rc+1)%Gc}Fs.instanceColor.needsUpdate=!0}function BE(n){for(let t=0;t<Gc;t++){let e=Nc[t];e&&(e.a+=n,e.a>e.l?(Nc[t]=null,as.scale.setScalar(0)):(e.v.multiplyScalar(1-n*1.25),e.v.y-=n*3.4,e.p.addScaledVector(e.v,n),as.position.copy(e.p),as.rotation.set(e.q+e.a*3,e.q*2+e.a*2,0),as.scale.setScalar(e.s*Math.min(1,(1-e.a/e.l)*1.8))),as.updateMatrix(),Fs.setMatrixAt(t,as.matrix))}Fs.instanceMatrix.needsUpdate=!0}function Op(n,t){let e=Wo*t;Ve.position.set(Math.sin(n)*e,Ze?13:12.5,Math.cos(n)*e),Ve.lookAt(0,Ze?9.4:_n(1,-.4,Math.min(1,Ve.aspect/.46))-((Qn.clientHeight||innerHeight)<720?1.6:0),0)}var Fp=document.querySelector(".sky"),zp=document.querySelector(".sign"),gp=document.querySelector(".old"),_p=document.querySelector(".new"),hs=document.getElementById("say"),Wo=95,Ze=!1,Ac=0,kc=0;function Vc(){let n=Qn.clientWidth||innerWidth,t=Qn.clientHeight||innerHeight;cs.setSize(n,t,!1),Ve.aspect=n/t,Ze=n/t>1,Ve.fov=Ze?36:50;let e=Math.tan(Ve.fov*_i/360)*Ve.aspect;Wo=Math.max(21/e,Ze?62:70)+4,Ve.updateProjectionMatrix(),hs.classList.toggle("side",Ze),hs.style.left="",hs.style.top=Ze?"":Fp.getBoundingClientRect().bottom+Math.min(18,t*.02)+"px",Op(0,1),Ve.updateMatrixWorld();let i=zp.getBoundingClientRect().top,s=i-t*(Ze?.045:.04),r=Ze?31:36,o=(f,g)=>(1-Wn(0,f,g).project(Ve).y)/2*t,a=o(2.2,2.4),c=r,l=0,h=1;for(;c>14;c-=1){let f=Wo-c,g=o(0,f);if(h=g-o(1,f),l=(g-s)/h,l>1.1)break}let d=Wn(1,l+4,Wo-c).project(Ve).x*n/2,u=c/r*(Ze?.7*Math.min(1,Ve.aspect/1.7):1);zn.scale.setScalar(u),fs.scale.setScalar(Ze?2.55:Math.max(1.55,Math.min(3.3,(s-a)/h/3.95/u,(n/2-6)/d/2.72/u))),zn.userData.at=[Ze?-10.4*Math.min(1.25,Ve.aspect/1.6)*c/r:.35*u,l,Wo-c]}addEventListener("resize",Vc);Vc();document.fonts?.ready.then(Vc);var yp=Qn.clientWidth,xp=Qn.clientHeight;function GE(){let n=Qn.clientWidth,t=Qn.clientHeight;n&&t&&(n!==yp||t!==xp)&&(yp=n,xp=t,Vc())}var Gi=null;Qn.addEventListener("pointerdown",n=>{Gi={x:n.clientX,y:n.clientY,yaw:kc,m:!1},Qn.setPointerCapture(n.pointerId)});Qn.addEventListener("pointermove",n=>{if(!Gi)return;let t=n.clientX-Gi.x;Math.abs(t)>6&&(Gi.m=!0),Gi.m&&(kc=Math.max(-.5,Math.min(.5,Gi.yaw-t/innerWidth*1.1)))});var Cc=new dc;Qn.addEventListener("pointerup",n=>{if(Gi&&!Gi.m){Cc.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},Ve);let t=Cc.ray.direction,e=(-24-Cc.ray.origin.z)/t.z,i=Cc.ray.origin.clone().addScaledVector(t,e);i.y=Math.max(i.y,17),df(i,80)}Gi=null,kc*=.999});Qn.addEventListener("pointercancel",()=>Gi=null);document.getElementById("pop").onclick=()=>[-12,0,12].forEach((n,t)=>setTimeout(()=>df(Wn(n,(Ze?22:27)+t%2*4,-24),80,Ze?.85:1.1),t*160));var rf=0,tf=0,of=0,Ic=!1;function Bp(n=0){rf=n,Ic=!1,of=0,document.body.classList.remove("done")}document.getElementById("again").onclick=()=>Bp(0);var kE=new uc;function ef(n){GE(),rf+=n;let t=rf,e=Kn((t-1)/(on.load+1));if(nf.s.value=e,Dc.position.y=_n(-14,41,e),nf.sun.value.copy(Dc.position).sub(Ve.position),Rp.material.opacity=1-e*1.2,bp.intensity=_n(1,1.9,e),zs.intensity=_n(.7,2.3,e),cf.intensity=_n(.4,2.6,e),Hc.material.color.setRGB(_n(.035,.07,e),_n(.1,.27,e),_n(.3,.6,e)),Oc.material.color.setRGB(_n(.07,.24,e),_n(.11,.36,e),_n(.32,.64,e)),RE(t),IE(t,e),FE(t),DE.forEach((f,g)=>f.position.set(Sc(t*1.1+g*10+3,90),0,8)),NE.forEach((f,g)=>{let _=g%2?-1:1;f.position.x=_*Sc(t*2.2+[24,30,54,60,84,0][g],90),f.position.z=_>0?24:19,f.rotation.y=_*_i/2}),HE.forEach((f,g)=>f.position.set(-Sc(t*.9+g*4.4,96.8),0,13.4)),OE.forEach((f,g)=>f.position.set(Sc(t*1+g*21+8,42),0,33.4)),uf.visible=!Ze,so.position.set(46-(t*.9+20)%110,0,-40),so.rotation.y=_i,Ap.position.x=t*.6%40,!Ic&&t>on.load+.25&&(Ic=!0,document.body.classList.add("done"),tf=t),Ic&&t>tf&&!af){let f=Ze?26:34;df(Wn(_n(-17,17,Math.random()),_n(24,f+6,Math.random()),-24),70,Ze?.85:1.1),of++,tf=t+(of<7?.42:3.4)}BE(n),Ch(qo,t,n),Ch(so,t,n),Ac+=(kc+Math.sin(t*.22)*.05-Ac)*Math.min(1,n*4);let i=.925+.075*Kn(t/4);Op(Ac,i);let[s,r,o]=zn.userData.at,a=Ac*.93,c=Math.cos(a),l=Math.sin(a);zn.position.set(s*c+o*l,r,o*c-s*l),zn.rotation.y=a+(Ze?.18:0);let h=t-on.load-.5,d=h<0?99:h%Hp,u=Kn(d/1.1)*(1-Kn((d-io)/1.6));zE(t),hs.classList.toggle("on",d>.7&&d<io+.1),fs.rotation.x=Ze?0:-.85*(1-u)*Math.atan2(Ve.position.y-r-1.7*zn.scale.x*fs.scale.x,Math.hypot(Ve.position.x-zn.position.x,Ve.position.z-zn.position.z)),u>0&&WE(u,a,l,c,r)}var VE=()=>hs.offsetHeight*(Ze?1:1.17),Pc=Wn(),vp=Wn(),Ep=Wn();function WE(n,t,e,i,s){let r=Qn.clientWidth,o=Qn.clientHeight,a=zn.scale.x*fs.scale.x,c=3.42,l=Ze?Fp.getBoundingClientRect().bottom+o*.07:hs.offsetTop+VE()+30,h=zp.getBoundingClientRect().top-4,d=Math.min((h-l)/(Ze?3.15:3.55),r/3.1),u=d/a,f=o/(2*Math.tan(Ve.fov*_i/360)*u),g=l+(c-2.2)*d,_=s+2.2*a+(g-o/2)/u,p=Ze?r*.2/u:0,m=zn.position.x+i*p,x=zn.position.z-e*p;Ze&&(hs.style.left=r*.3+d*1.28+"px",hs.style.top=l+(c-2.3)*d-hs.offsetHeight*.58+"px"),Ve.getWorldDirection(Pc),Pc.multiplyScalar(f).add(Ve.position),vp.set(m,_,x),Ep.set(m+e*f,_,x+i*f),Ve.position.lerp(Ep,n),Pc.lerp(vp,n),Ve.lookAt(Pc)}Bp(af?on.load+3:0);af?(ef(.001),ef(2.4),cs.render(We,Ve),addEventListener("resize",()=>cs.render(We,Ve)),document.getElementById("again").hidden=!0,Qn.style.pointerEvents="none"):cs.setAnimationLoop(()=>{ef(Math.min(kE.getDelta(),.05)),cs.render(We,Ve)});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
