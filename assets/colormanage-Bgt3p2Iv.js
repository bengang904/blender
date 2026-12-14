import{c as e}from"./curves-CwXj8iRc.js";function t(t){let n=[...t].sort((e,t)=>e[0]-t[0]).map(([e,t])=>({x:e,y:t,handle:2})),r=new Float32Array(64);for(let t=0;t<64;t++)r[t]=h(e(n,t/63));return r}function n(e){if(!e.use_curve_mapping||!e.curve_mapping?.length)return null;let n=e.curve_mapping;return n.length===2&&n[0][0]===0&&n[0][1]===0&&n[1][0]===1&&n[1][1]===1?null:t(n)}function r(e,t){let n=e.length-1,r=h(t)*n,i=Math.min(n-1,Math.floor(r)),a=r-i;return e[i]+(e[i+1]-e[i])*a}var i={AGX:{"AgX - Punchy":[.94,.05,1.5,.97],"AgX - Greyscale":[1,0,1,0],"AgX - Very High Contrast":[1.4,.02,1.4,.75],"AgX - High Contrast":[1.2,.13,1.74,.82],"AgX - Medium High Contrast":[1.18,-.07,.86,1.03],"AgX - Base Contrast":[1,0,1,1],"AgX - Medium Low Contrast":[.88,.11,1.34,.94],"AgX - Low Contrast":[.8,.15,1.46,.96],"AgX - Very Low Contrast":[.74,.15,1.42,1.01]},FILMIC:{"Very High Contrast":[1.22,.06,1.46,.84],"High Contrast":[1.18,-.15,.6,1.13],"Medium High Contrast":[1.1,-.09,.76,1.06],"Medium Low Contrast":[.86,.13,1.36,.96],"Low Contrast":[.84,.15,1.52,.91],"Very Low Contrast":[.84,.14,1.58,.87]}};function a(e,t){if(!t||t===`None`)return null;let n=i[e]?.[t];return n&&(n[0]!==1||n[1]!==0||n[2]!==1||n[3]!==1)?n:null}function o(e,t){for(let n=0;n<3;n++)e[n]=h(t[0]*e[n]+t[1])**+t[2];if(t[3]!==1){let n=.2126*e[0]+.7152*e[1]+.0722*e[2];for(let r=0;r<3;r++)e[r]=h(n+(e[r]-n)*t[3])}}function s(e){let t=Math.min(25e3,Math.max(1667,e)),n=t<4e3?-266123900/t**3-234358.9/t**2+877.6956/t+.17991:-3025846900/t**3+2107037.9/t**2+222.6347/t+.24039;return[n,t<2222?-1.1063814*n**3-1.3481102*n**2+2.18555832*n-.20219683:t<4e3?-.9549476*n**3-1.37418593*n**2+2.09137015*n-.16748867:3.081758*n**3-5.8733867*n**2+3.75112997*n-.37001483]}function c(e,t){let n=(e,t)=>{let n=-2*e+12*t+3;return[4*e/n,6*t/n]},[r,i]=s(e),[a,o]=s(e*1.001),[c,l]=n(r,i),[u,d]=n(a,o),f=-(d-l),p=u-c,m=Math.hypot(f,p)||1;f/=m,p/=m,p<0&&(f=-f,p=-p);let h=t/3e3,g=c+f*h,_=l+p*h,v=2*g-8*_+4,y=3*g/v,b=2*_/v;return[y/b,1,(1-y-b)/b]}var l=[.8951,-.7502,.0389,.2664,1.7135,-.0685,-.1614,.0367,1.0296],u=[3.2406,-.9689,.0557,-1.5372,1.8758,-.204,-.4986,.0415,1.057];function d(e,t){let n=e=>{let t=[0,0,0];return v(l,e[0],e[1],e[2],t),t},r=n(c(e,t)),i=n(c(6500,10)),a=n([.9505,1,1.089]),o=[a[0]*i[0]/r[0],a[1]*i[1]/r[1],a[2]*i[2]/r[2]],s=f(l),d=[0,0,0];v(s,o[0],o[1],o[2],d);let p=[0,0,0];v(u,d[0],d[1],d[2],p);let m=[0,0,0];v(u,.9505,1,1.089,m);let h=1.8;return[Math.max(1e-4,p[0]/m[0])**h,Math.max(1e-4,p[1]/m[1])**h,Math.max(1e-4,p[2]/m[2])**h]}function f(e){let[t,n,r,i,a,o,s,c,l]=e,u=a*l-o*c,d=-(i*l-o*s),f=i*c-a*s,p=t*u+n*d+r*f;return[u/p,-(n*l-r*c)/p,(n*o-r*a)/p,d/p,(t*l-r*s)/p,-(t*o-r*i)/p,f/p,-(t*c-n*s)/p,(t*a-n*i)/p]}function p(e){return e.use_white_balance?d(e.white_balance_temperature??6500,e.white_balance_tint??10):null}var m={STANDARD:0,AGX:1,FILMIC:2,KHRONOS_PBR_NEUTRAL:3,RAW:4},h=e=>e<0?0:e>1?1:e;function g(e){return e<=.0031308?e<0?0:e*12.92:1.055*e**(1/2.4)-.055}function _(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function v(e,t,n,r,i){i[0]=e[0]*t+e[3]*n+e[6]*r,i[1]=e[1]*t+e[4]*n+e[7]*r,i[2]=e[2]*t+e[5]*n+e[8]*r}var y=[1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187],b=[.6274,.0691,.0164,.3293,.9195,.088,.0433,.0113,.8956],x=[.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859],S=[1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405],C=(e,t)=>e.map((e,n)=>(n%4==0?1-t:0)+e*t);function w(e,t,n,r,i,a){let o=e-t;return o<0?n+r*o/(1+(r*-o/n)**+i)**(1/i):n+r*o/(1+(r*o/(1-n))**a)**(1/a)}var T={inset:.918512,outset:1.088672,tp:.6834,yp:.55653,s:4.205269,pt:4.271837,ps:3.582538,min:-19.413719,max:8.685635,power:1.151344},E={min:-33.60905,max:22.274768,tp:.566315,yp:.566096,s:7.056776,pt:3.420978,ps:3.997207},D=C(x,T.inset),O=C(S,T.outset),k=[0,0,0],A=[0,0,0];function j(e,t){switch(t){case`AGX`:v(b,e[0],e[1],e[2],k),v(D,k[0],k[1],k[2],A);for(let e=0;e<3;e++){let t=h((Math.log2(Math.max(A[e],1e-10))-T.min)/(T.max-T.min));A[e]=w(t,T.tp,T.yp,T.s,T.pt,T.ps)}v(O,A[0],A[1],A[2],k);for(let e=0;e<3;e++)k[e]=Math.max(0,k[e])**+T.power;v(y,k[0],k[1],k[2],e);for(let t=0;t<3;t++)e[t]=h(e[t]);return;case`FILMIC`:for(let t=0;t<3;t++){let n=h((Math.log2(Math.max(e[t],1e-10))-E.min)/(E.max-E.min));e[t]=_(h(w(n,E.tp,E.yp,E.s,E.pt,E.ps)))}return;case`KHRONOS_PBR_NEUTRAL`:{let t=.76,n=Math.min(e[0],e[1],e[2]),r=n<.08?n-6.25*n*n:.04;e[0]-=r,e[1]-=r,e[2]-=r;let i=Math.max(e[0],e[1],e[2]);if(i>=t){let n=.24,r=1-n*n/(i+n-t),a=1-1/(.15*(i-r)+1);for(let t=0;t<3;t++)e[t]=e[t]*r/i+(r-e[t]*r/i)*a}for(let t=0;t<3;t++)e[t]=h(e[t]);return}case`RAW`:return;default:for(let t=0;t<3;t++)e[t]=h(e[t])}}function M(e,t,i,s,c,l){let u=2**c.exposure,d=p(c)??[1,1,1],f=s>1e-6&&s<1?1/s:1;l[0]=e*f*u*d[0],l[1]=t*f*u*d[1],l[2]=i*f*u*d[2],j(l,c.view_transform);let m=c.view_transform===`RAW`,_=c.gamma>0?1/c.gamma:1;for(let e=0;e<3;e++)l[e]=m?h(l[e]):g(l[e]);let v=a(c.view_transform,c.look);v&&o(l,v);let y=n(c);for(let e=0;e<3;e++){let t=l[e];_!==1&&(t=Math.max(0,t)**+_),l[e]=y?r(y,t):h(t)}l[3]=h(s)}function N(e,t,n,r=4096){let i=new Float32Array(r+1);for(let a=0;a<=r;a++)i[a]=e(t+(n-t)*a/r);let a=r/(n-t);return e=>{let n=(e-t)*a;if(n<=0)return i[0];if(n>=r)return i[r];let o=n|0;return n-=o,i[o]+(i[o+1]-i[o])*n}}function P(e,t){let n=[];for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[i]*t[r*3]+e[3+i]*t[r*3+1]+e[6+i]*t[r*3+2];return n}var F=null;function I(){return F||={enc:N(g,0,1,16384),agx:N(e=>w(e,T.tp,T.yp,T.s,T.pt,T.ps),0,1),agxPow:N(e=>e**+T.power,0,1.5),filmic:N(e=>h(w(e,E.tp,E.yp,E.s,E.pt,E.ps)),0,1),agxIn:P(D,b)},F}function L(e){let t=I(),i=2**e.exposure,s=p(e),c=s?.[0]??1,l=s?.[1]??1,u=s?.[2]??1,d=a(e.view_transform,e.look),f=[0,0,0],m=n(e),g=e.gamma>0?1/e.gamma:1,_=g===1?null:e=>e**+g,v=e.view_transform,b=t.agxIn,x=O,S=y,C=T.min,w=1/(T.max-T.min),D=E.min,k=1/(E.max-E.min),A=[0,0,0];return(e,n,a,s,p)=>{let g=s>1e-6&&s<1?1/s:1;e*=g*i*c,n*=g*i*l,a*=g*i*u;let y,E,O;if(v===`AGX`){let r=t.agx((Math.log2(Math.max(b[0]*e+b[3]*n+b[6]*a,1e-10))-C)*w),i=t.agx((Math.log2(Math.max(b[1]*e+b[4]*n+b[7]*a,1e-10))-C)*w),o=t.agx((Math.log2(Math.max(b[2]*e+b[5]*n+b[8]*a,1e-10))-C)*w),s=x[0]*r+x[3]*i+x[6]*o,c=x[1]*r+x[4]*i+x[7]*o,l=x[2]*r+x[5]*i+x[8]*o,u=s>0?s<1.5?t.agxPow(s):s**+T.power:0,d=c>0?c<1.5?t.agxPow(c):c**+T.power:0,f=l>0?l<1.5?t.agxPow(l):l**+T.power:0;y=t.enc(h(S[0]*u+S[3]*d+S[6]*f)),E=t.enc(h(S[1]*u+S[4]*d+S[7]*f)),O=t.enc(h(S[2]*u+S[5]*d+S[8]*f))}else v===`FILMIC`?(y=t.filmic((Math.log2(Math.max(e,1e-10))-D)*k),E=t.filmic((Math.log2(Math.max(n,1e-10))-D)*k),O=t.filmic((Math.log2(Math.max(a,1e-10))-D)*k)):v===`KHRONOS_PBR_NEUTRAL`?(A[0]=e,A[1]=n,A[2]=a,j(A,v),y=t.enc(A[0]),E=t.enc(A[1]),O=t.enc(A[2])):v===`RAW`?(y=h(e),E=h(n),O=h(a)):(y=t.enc(h(e)),E=t.enc(h(n)),O=t.enc(h(a)));d&&(f[0]=y,f[1]=E,f[2]=O,o(f,d),[y,E,O]=f),_&&(y=_(y),E=_(E),O=_(O)),m&&(y=r(m,y),E=r(m,E),O=r(m,O)),p[0]=y,p[1]=E,p[2]=O,p[3]=h(s)}}function R(e,t,n,r,i={keepAlpha:!0},a=new Uint8ClampedArray(t*n*4)){let o=[0,0,0,0],s=i.background??[0,0,0],c=(i.dither??0)/255,l=L(r),u=1;for(let r=0,d=t*n;r<d;r++){let t=r*4,n=e[t],d=e[t+1],f=e[t+2],p=e[t+3];if(!i.keepAlpha){let e=1-h(p);n+=s[0]*e,d+=s[1]*e,f+=s[2]*e,p=1}l(n,d,f,p,o);let m=0;c&&(u=u*1664525+1013904223>>>0,m=((u>>>8)/16777216-.5)*c),a[t]=(o[0]+m)*255,a[t+1]=(o[1]+m)*255,a[t+2]=(o[2]+m)*255,a[t+3]=o[3]*255}return a}var z=e=>Number.isInteger(e)?e.toFixed(1):String(e),B=e=>`mat3(vec3(${e.slice(0,3).map(z).join(`, `)}), vec3(${e.slice(3,6).map(z).join(`, `)}), vec3(${e.slice(6,9).map(z).join(`, `)}))`,V=e=>`
float ${e}Sigmoid(float x, float tp, float yp, float s, float pt, float ps) {
  float d = x - tp;
  if (d < 0.0) return yp + s * d / pow(1.0 + pow(s * -d / yp, pt), 1.0 / pt);
  return yp + s * d / pow(1.0 + pow(s * d / (1.0 - yp), ps), 1.0 / ps);
}
vec3 ${e}Agx(vec3 c) {
  c = ${B(D)} * (${B(b)} * c);
  c = clamp((log2(max(c, 1e-10)) - (${z(T.min)})) / (${z(T.max-T.min)}), 0.0, 1.0);
  c = vec3(${e}Sigmoid(c.r, ${z(T.tp)}, ${z(T.yp)}, ${z(T.s)}, ${z(T.pt)}, ${z(T.ps)}), ${e}Sigmoid(c.g, ${z(T.tp)}, ${z(T.yp)}, ${z(T.s)}, ${z(T.pt)}, ${z(T.ps)}), ${e}Sigmoid(c.b, ${z(T.tp)}, ${z(T.yp)}, ${z(T.s)}, ${z(T.pt)}, ${z(T.ps)}));
  c = pow(max(vec3(0.0), ${B(O)} * c), vec3(${z(T.power)}));
  return clamp(${B(y)} * c, 0.0, 1.0);
}
float ${e}Filmic1(float x) {
  float v = clamp((log2(max(x, 1e-10)) - (${z(E.min)})) / (${z(E.max-E.min)}), 0.0, 1.0);
  return clamp(${e}Sigmoid(v, ${z(E.tp)}, ${z(E.yp)}, ${z(E.s)}, ${z(E.pt)}, ${z(E.ps)}), 0.0, 1.0);
}
vec3 ${e}Neutral(vec3 c) {
  const float start = 0.76; const float desat = 0.15;
  float x = min(c.r, min(c.g, c.b));
  float off = x < 0.08 ? x - 6.25 * x * x : 0.04;
  c -= off;
  float peak = max(c.r, max(c.g, c.b));
  if (peak < start) return clamp(c, 0.0, 1.0);
  float d = 1.0 - start;
  float np = 1.0 - d * d / (peak + d - start);
  c *= np / peak;
  float g = 1.0 - 1.0 / (desat * (peak - np) + 1.0);
  return clamp(mix(c, vec3(np), g), 0.0, 1.0);
}
vec3 ${e}Srgb(vec3 c) {
  c = max(c, 0.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
`,H=`
${V(`cm`)}
// view: 0 standard, 1 agx, 2 filmic, 3 neutral, 4 raw
// wb: white balance gains; look: slope, offset, power, saturation (identity: 1, 0, 1, 1)
vec4 cmDisplayX(vec4 p, int view, float exposure, float invGamma, vec3 wb, vec4 look) {
  float a = clamp(p.a, 0.0, 1.0);
  vec3 c = (a > 1e-6 && a < 1.0 ? p.rgb / a : p.rgb) * exposure * wb;
  if (view == 2) c = vec3(cmFilmic1(c.r), cmFilmic1(c.g), cmFilmic1(c.b));
  else {
    if (view == 1) c = cmAgx(c);
    else if (view == 3) c = cmNeutral(c);
    else c = clamp(c, 0.0, 1.0);
    if (view != 4) c = cmSrgb(c);
  }
  if (look != vec4(1.0, 0.0, 1.0, 1.0)) {
    c = pow(clamp(look.x * c + look.y, 0.0, 1.0), vec3(look.z));
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = clamp(vec3(l) + (c - vec3(l)) * look.w, 0.0, 1.0);
  }
  if (invGamma != 1.0) c = pow(max(c, 0.0), vec3(invGamma));
  return vec4(clamp(c, 0.0, 1.0), a);
}
vec4 cmDisplay(vec4 p, int view, float exposure, float invGamma) {
  return cmDisplayX(p, view, exposure, invGamma, vec3(1.0), vec4(1.0, 0.0, 1.0, 1.0));
}
`,U=`
${V(`cmTm`)}
vec3 cmTmSrgbDecode(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 cmToneMapAgx(vec3 c) { return cmTmAgx(toneMappingExposure * c); }
// the curve gives display values: decoded, so the sRGB encoding gives them back
vec3 cmToneMapFilmic(vec3 c) {
  c *= toneMappingExposure;
  return cmTmSrgbDecode(vec3(cmTmFilmic1(c.r), cmTmFilmic1(c.g), cmTmFilmic1(c.b)));
}
// Raw shows the values as they are
vec3 cmToneMapRaw(vec3 c) { return cmTmSrgbDecode(clamp(toneMappingExposure * c, 0.0, 1.0)); }
`;export{M as a,R as c,p as d,H as i,U as l,m as n,a as o,t as r,_ as s,i as t,n as u};