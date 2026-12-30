import{B as e,Gn as t,I as n,It as r,J as i,Kn as a,L as o,Ln as s,On as c,St as l,T as u,Tn as d,V as f,_ as p,_n as m,a as h,b as g,ct as _,dt as v,jn as y,kn as b,kt as x,m as S,pn as C,qn as w,s as T,st as E,v as D,vt as O,y as ee,yn as k,z as te}from"./shared-BbbNMV5d.js";import{_ as ne,a as re,c as ie,f as ae,g as oe,h as se,r as ce,s as le,t as A}from"./shared-CS0mdh6Y.js";import{t as ue}from"./shared-DK6Molm1.js";function de(e=180,t=90){let r=new Float32Array((e+1)*(t+1)*2),i=0;for(let n=0;n<=t;n++)for(let a=0;a<=e;a++)r[i++]=-Math.PI+2*Math.PI*a/e,r[i++]=-Math.PI/2+Math.PI*n/t;let s=new Uint32Array(e*t*6),c=0;for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*(e+1)+t,i=r+1,a=r+e+1,o=a+1;s[c++]=r,s[c++]=i,s[c++]=o,s[c++]=r,s[c++]=o,s[c++]=a}let l=new o;return l.setAttribute(`lonlat`,new n(r,2)),l.setAttribute(`flatPos`,new n(new Float32Array(r.length),2)),l.setIndex(new n(s,1)),l.boundingSphere=new y(new a,10),l}function fe(e,t){let n=e.getAttribute(`lonlat`),r=e.getAttribute(`flatPos`),i=n.array,a=r.array;for(let e=0;e<i.length;e+=2)t.forwardRad(i[e],i[e+1],a,e);r.needsUpdate=!0}function pe(e){let t=e.getAttribute(`lonlat`).array,n=e.getAttribute(`flatPos`),r=n.array;for(let e=0;e<t.length;e+=2)r[e]=ne(t[e+1],0)[0],r[e+1]=-t[e];n.needsUpdate=!0}var me=`
  #define MORPH_KEEP_RIM
  ${u}
  attribute vec2 lonlat;
  attribute vec2 flatPos;
  varying vec2 vLonLat;
  varying float vNdv;
  varying vec3 vViewN;
  #ifdef TRANSVERSE_FLAT
    varying vec2 vFlat;
  #endif
  void main() {
    vLonLat = lonlat;
    #ifdef TRANSVERSE_FLAT
      vFlat = flatPos;
    #endif
    vec4 mv = modelViewMatrix * vec4(morphPos(lonlat, flatPos, 0.0), 1.0);
    vec3 n = normalize(normalMatrix * morphNormal(lonlat, flatPos));
    vViewN = n;
    vNdv = dot(n, normalize(-mv.xyz));
    gl_Position = projectionMatrix * mv;
  }
`,he=`
  uniform float uCentralLon;
  uniform float uLimbShade;
  uniform float uLight;
  varying vec2 vLonLat;
  varying float vNdv;
  varying vec3 vViewN;
  #ifdef TRANSVERSE_FLAT
    // PROJ-B：橫麥卡托的平面狀態由平面座標反算經緯度（Snyder 8-6、8-7）；以下的 vLonLat 都改讀 gLonLat
    varying vec2 vFlat;
    vec2 gLonLat;
    void transverseLonLat(float morph) {
      float sh = sinh(vFlat.x);
      float cy = cos(vFlat.y);
      gLonLat = morph >= 0.0 && morph < 0.5 ? vLonLat : vec2(atan(sh, cy), atan(sin(vFlat.y), length(vec2(sh, cy))));
    }
    #define vLonLat gLonLat
  #endif
  // 等距圓柱貼圖的取樣座標：u 由西經 180 度到東經 180 度，v 由南極到北極。
  vec2 equirectUv() {
    return vec2((vLonLat.x + uCentralLon) / 6.283185307179586 + 0.5, vLonLat.y / 3.141592653589793 + 0.5);
  }
  float limbShade() {
    float e = 1.0 - clamp(vNdv, 0.0, 1.0);
    return 1.0 - uLimbShade * e * e;
  }
  // 邊緣加深之外，再加一點柔和的光照：左上方受光、右下方略暗，邊緣罩一層很淡的藍白霧（大氣）。
  // 平面地圖時 uLight 與 uLimbShade 都是 0，顏色不變。
  vec3 globeShade(vec3 c) {
    c *= limbShade();
    vec3 n = normalize(vViewN);
    float diff = clamp(dot(n, normalize(vec3(-0.45, 0.52, 0.72))), 0.0, 1.0);
    c *= mix(1.0, 0.885 + 0.17 * diff, uLight);
    float e = 1.0 - clamp(vNdv, 0.0, 1.0);
    c = mix(c, vec3(0.9, 0.95, 1.0), uLight * e * e * e * 0.38);
    return c;
  }
`;function ge(e){return e.family===`azimuthal`&&Math.abs(e.center.lat)<90-1e-9&&e.clipCaps.length>0}var _e=class{geometry;mesh;material;constructor(e,t){this.geometry=de(),this.material=new c({uniforms:{uMorph:e.uMorph,uLiftCut:e.uLiftCut,uCentralLon:e.uCentralLon,uLimbShade:e.uLimbShade,uLight:e.uLight,uColor:{value:new f(t)},uTexA:{value:null},uTexB:{value:null},uHasA:{value:0},uHasB:{value:0},uMix:{value:0},uWash:{value:new f(`#ffffff`)},uWashMix:{value:0},uReliefA:{value:0},uReliefB:{value:0},uShade:{value:null},uHasShade:{value:0},uShadeKeep:{value:1},uDesat:{value:0},uWashRelief:{value:0},uClipOn:{value:0},uClipLat:{value:0},uClipCos:{value:-1}},side:0,vertexShader:me,fragmentShader:`
        ${he}
        uniform vec3 uColor;
        uniform sampler2D uTexA;
        uniform sampler2D uTexB;
        uniform float uHasA;
        uniform float uHasB;
        uniform float uMix;
        uniform vec3 uWash;
        uniform float uWashMix;
        uniform float uReliefA;
        uniform float uReliefB;
        uniform sampler2D uShade;
        uniform float uHasShade;
        uniform float uShadeKeep;
        uniform float uDesat;
        uniform float uWashRelief;
        uniform float uMorph;
        uniform float uClipOn;
        uniform float uClipLat;
        uniform float uClipCos;
        vec3 toSrgb(vec3 c) {
          return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
        }
        vec3 toLinear(vec3 c) {
          return mix(c / 12.92, pow((max(c, 0.0) + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
        }
        // 地形貼圖的調淡（在 sRGB 數值上做，和資料管線烘陰影的算法一致）：
        // 1. 用純山體陰影把烘進去的陰影「拿掉一部分」（f → mix(1, f, uShadeKeep)）
        // 2. 往灰階靠（降飽和）
        vec3 reliefLook(vec3 lin, float shade) {
          vec3 c = toSrgb(lin);
          if (uHasShade > 0.5) {
            float f = shade * (255.0 / 128.0);
            vec3 flatC = f < 1.0 ? c / max(f, 0.25) : (c - (f - 1.0)) / max(2.0 - f, 0.25);
            flatC = clamp(flatC, 0.0, 1.0);
            float g = mix(1.0, f, uShadeKeep);
            c = g < 1.0 ? flatC * g : flatC + (1.0 - flatC) * (g - 1.0);
          }
          float l = dot(c, vec3(0.299, 0.587, 0.114));
          c = mix(c, vec3(l), uDesat);
          return toLinear(c);
        }
        // 極區：等距圓柱貼圖靠極點的每一列都被拉成整圈，同一列相鄰像素在地面上只差幾百公尺，
        // 山體陰影在那裡會變成放射狀的細線。緯度 80 度以上沿著緯線方向取平均，平均的寬度固定為
        // 地面上約 40 公里（越靠極點涵蓋越多像素），把放射狀細線抹掉；88.5 度以上再逐漸換成
        // 88 度那一圈的平均色（網格最靠極點那一格的經度內插也不準）。
        float poleSpan() {
          float w = smoothstep(1.3963, 1.4661, abs(vLonLat.y)); // 80° → 84°
          return w * (2.0 / 4096.0) / max(cos(vLonLat.y), 0.004);
        }
        vec4 sampleAlongLat(sampler2D tex, vec2 uv, vec2 dx, vec2 dy, float span) {
          vec4 s = vec4(0.0);
          if (span <= 0.0) {
            s = textureGrad(tex, uv, dx, dy);
          } else {
            for (int i = 0; i < 9; i++) {
              float o = (float(i) / 8.0 - 0.5) * span;
              s += textureGrad(tex, uv + vec2(o, 0.0), dx, dy) / 9.0;
            }
          }
          return s;
        }
        vec3 poleRing(sampler2D tex) {
          float v = vLonLat.y > 0.0 ? 0.98889 : 0.01111; // 緯度 ±88°
          vec3 sum = vec3(0.0);
          for (int i = 0; i < 16; i++) {
            sum += textureLod(tex, vec2((float(i) + 0.5) / 16.0, v), 3.0).rgb;
          }
          return sum / 16.0;
        }
        void main() {
          #ifdef TRANSVERSE_FLAT
            transverseLonLat(uMorph);
          #endif
          // C4a：片段依角距裁切。vLonLat 是相對中心經度的經緯度，所以中心在 (0, uClipLat)
          // PROJ-E：方位投影展開途中（uMorph < 0）極點中心也要裁（平面時極點中心靠深度遮罩，uClipOn 是 0.25）
          if (uMorph < 0.0 ? uClipOn > 0.0 : uClipOn > 0.5 && uMorph > 0.999) {
            float cd = sin(vLonLat.y) * sin(uClipLat) + cos(vLonLat.y) * cos(uClipLat) * cos(vLonLat.x);
            if (cd < uClipCos) discard;
          }
          vec2 uv = equirectUv();
          vec2 dx = dFdx(uv);
          vec2 dy = dFdy(uv);
          #ifdef TRANSVERSE_FLAT
            // 180 度經線兩側的 u 差 1：不摺回來會取到最粗的貼圖層級，出現一條糊線
            dx.x -= floor(dx.x + 0.5);
            dy.x -= floor(dy.x + 0.5);
          #endif
          float span = poleSpan();
          vec3 a = sampleAlongLat(uTexA, uv, dx, dy, span).rgb;
          vec3 b = sampleAlongLat(uTexB, uv, dx, dy, span).rgb;
          float pf = smoothstep(1.5446, 1.5638, abs(vLonLat.y)); // 88.5° → 89.6°
          if (pf > 0.0) {
            if (uHasA > 0.5) a = mix(a, poleRing(uTexA), pf);
            if (uHasB > 0.5) b = mix(b, poleRing(uTexB), pf);
          }
          if (uReliefA + uReliefB > 0.5) {
            float shade = sampleAlongLat(uShade, uv, dx, dy, span).r;
            shade = mix(shade, 128.0 / 255.0, pf);
            if (uReliefA > 0.5) a = reliefLook(a, shade);
            if (uReliefB > 0.5) b = reliefLook(b, shade);
          }
          a = mix(uColor, a, uHasA);
          b = mix(uColor, b, uHasB);
          // 底圖調淡：整張底圖往一個淡色靠攏（陸地、海洋與海岸暈染的差距一起縮小）
          a = mix(a, uWash, mix(uWashMix, uWashRelief, uReliefA));
          b = mix(b, uWash, mix(uWashMix, uWashRelief, uReliefB));
          vec3 base = mix(a, b, uMix);
          gl_FragColor = vec4(globeShade(base), 1.0);
          #include <colorspace_fragment>
        }
      `}),this.mesh=new O(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3}updateProjection(e){e.wrapsY?pe(this.geometry):fe(this.geometry,e),e.wrapsY!==`TRANSVERSE_FLAT`in this.material.defines&&(e.wrapsY?this.material.defines.TRANSVERSE_FLAT=``:delete this.material.defines.TRANSVERSE_FLAT,this.material.needsUpdate=!0);let t=this.material.uniforms,n=e.family===`azimuthal`&&e.clipCaps.length>0;t.uClipOn.value=ge(e)?1:n?.25:0,t.uClipLat.value=e.center.lat*(Math.PI/180),t.uClipCos.value=n?Math.cos(e.extent*(Math.PI/180)):-2}setTextures(e,t,n,r={a:!1,b:!1}){let i=this.material.uniforms;i.uTexA.value=e,i.uTexB.value=t,i.uHasA.value=+!!e,i.uHasB.value=+!!t,i.uReliefA.value=e&&r.a?1:0,i.uReliefB.value=t&&r.b?1:0,i.uMix.value=n}setRelief(e){let t=this.material.uniforms,n=e=>Math.min(1,Math.max(0,e));t.uShade.value=e.shade,t.uHasShade.value=+!!e.shade,t.uShadeKeep.value=n(e.shadeKeep),t.uDesat.value=n(e.desat),t.uWashRelief.value=n(e.wash)}setWash(e,t){let n=this.material.uniforms;n.uWash.value.set(e),n.uWashMix.value=Math.min(1,Math.max(0,t))}setColor(e){this.material.uniforms.uColor.value.set(e)}dispose(){this.geometry.dispose(),this.material.dispose()}},ve=Math.PI/180;function ye(e,t,n=2){let r=e.length,i=[];for(let t=0;t<r;t++)i.push(e[t]);if(r<=2||!(t>0))return i;let a=new Uint8Array(r);a[0]=1,a[r-1]=1;let o=[0];for(let t=1;t<r;t++)Math.abs(e[t][0]-e[t-1][0])>180&&(a[t-1]=1,a[t]=1,o.push(t-1,t));o.push(r-1);let s=[];for(let e=0;e+1<o.length;e+=2)o[e+1]-o[e]>=2&&s.push(o[e],o[e+1]);for(;s.length>0;){let r=s.pop(),i=s.pop();if(r-i<2)continue;let o=e[i],c=e[r],l=Math.cos((o[1]+c[1])/2*ve),u=(c[0]-o[0])*l,d=c[1]-o[1],f=u*u+d*d,p=-1,m=-1;for(let t=i+1;t<r;t++){let n=e[t],r=(n[0]-o[0])*l,i=n[1]-o[1],a;if(f===0)a=Math.hypot(r,i);else{let e=Math.max(0,Math.min(1,(r*u+i*d)/f));a=Math.hypot(r-e*u,i-e*d)}a>p&&(p=a,m=t)}if(p<=t){if(f<=n*n)continue;m=i+r>>1}a[m]=1,s.push(i,m,m,r)}return i.filter((e,t)=>a[t]===1)}var be=class{sources=new Map;softSources=new Set;priorities=new Map;changeCount=0;set(e,t,n=!1){n?this.softSources.add(e):this.softSources.delete(e);let r=this.sources.get(e);r&&xe(r,t)||(this.sources.set(e,t),this.changeCount++)}clear(e){this.sources.delete(e)&&this.changeCount++}all(){let e=[];for(let t of this.sources.values())e.push(...t);return e}hard(){let e=[];for(let[t,n]of this.sources)this.softSources.has(t)||e.push(...n);return e}soft(){let e=[];for(let[t,n]of this.sources)this.softSources.has(t)&&e.push(...n);return e}setPriority(e,t){t.length===0?this.priorities.delete(e):this.priorities.set(e,t)}priority(){let e=[];for(let t of this.priorities.values())e.push(...t);return e}keys(){return[...this.sources.keys()]}get version(){return this.changeCount}};function xe(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++){let r=e[n],i=t[n];if(Math.abs(r.l-i.l)>.5||Math.abs(r.t-i.t)>.5||Math.abs(r.r-i.r)>.5||Math.abs(r.b-i.b)>.5)return!1}return!0}var Se=new WeakMap;function j(e){let t=Se.get(e);return t||(t=new be,Se.set(e,t)),t}var Ce=5e3,we=180/Math.PI;function Te(e){return e/D*we}function Ee(e,t=Ce,n=3){let r=[];for(let i=t;;i+=t){let t=Te(i);if(t>e-n)break;r.push({km:i,angleDeg:t})}return r}function De(e){return`${String(Math.round(e)).replace(/\B(?=(\d{3})+(?!\d))/g,`,`)}公里`}function Oe(e,t,n=2){let r=[];if(Math.abs(e.lat)>90-1e-9){let i=e.lat>0?90-t:-90+t;for(let e=-180;e<180-1e-9;e+=n)r.push([e,i]);return r.push([180,i]),r}for(let i=0;i<360-1e-9;i+=n){let[n,a]=re(e.lon,e.lat,i,t);r.push([n,a])}return r.push(r[0]),r}function ke(e,t,n=45,r=2){if(Math.abs(e.lat)>90-1e-9)return[];let i=[];for(let a=0;a<360-1e-9;a+=n){let n=[[e.lon,e.lat]],o=t=>{let[r,i]=re(e.lon,e.lat,a,t);n.push([r,i])};for(let e=r;e<t-1e-9;e+=r)o(e);o(t),i.push({bearing:a,points:n})}return i}var Ae=`
  vec3 arrowHeadViewPoint(vec3 q0, vec3 tipV, vec3 nV, float frontDist) {
    float nq = dot(nV, q0);
    float nt = dot(nV, tipV);
    float len = length(q0);
    float tFront = frontDist > 0.0 && len > 0.0 ? frontDist * 0.999 / len : 0.0;
    // 尖端剛過切平面的地平線、但因浮起仍看得到（球緣那一圈）：整個頭拉到地球最近點之前
    if (nt >= 0.0) return q0 * min(1.0, tFront);
    if (nq >= nt) return q0;
    float tHit = nt / nq;
    return q0 * min(1.0, max(tHit, tFront));
  }
  // 地球（變形中是半徑 1/k 的球冠所在的整顆球）在觀察空間的球心與半徑；平面時半徑為 0
  void arrowGlobe(out vec3 centerV, out float radius) {
    float k = morphK();
    centerV = vec3(0.0);
    radius = 0.0;
    if (k > 0.02) {
      centerV = (modelViewMatrix * vec4(0.0, 0.0, k - 1.0 / k, 1.0)).xyz;
      radius = length(modelViewMatrix[0].xyz) / k;
    }
  }
  // 尖端是否在地球背面：鏡頭到尖端的視線先碰到地球（和線一樣，浮起的部分在球緣還看得到）。
  // 背面時整個頭不畫：頂點放到遠平面之外被裁掉。
  bool arrowHeadBack(vec3 tipV, vec3 nV) {
    if (dot(nV, tipV) < 0.0) return false;
    vec3 c;
    float r;
    arrowGlobe(c, r);
    if (r <= 0.0) return false;
    float a = dot(tipV, tipV);
    float b = -2.0 * dot(tipV, c);
    float cc = dot(c, c) - r * r;
    float disc = b * b - 4.0 * a * cc;
    if (disc <= 0.0) return false;
    float t = (-b - sqrt(disc)) / (2.0 * a);
    return t > 0.0 && t < 1.0;
  }
  // 面向螢幕的頭部頂點：s 是它的螢幕位置（以畫面中心為原點的裝置像素），c1 是尖端的裁切座標。
  // 舊畫法直接用 (s, 尖端深度)；這裡把同一個螢幕位置換回觀察空間（透視相機：w = -z），
  // 掉到尖端切平面之下就沿視線拉回切平面——螢幕位置不變，只改深度。需要先引入 MORPH_GLSL（morphK）。
  vec4 arrowHeadClip(vec2 s, vec2 halfRes, vec4 c1, vec3 tipV, vec3 nV, float lift) {
    vec2 ndc = s / halfRes;
    mat4 P = projectionMatrix;
    float z = tipV.z;
    vec3 q0 = vec3(
      (ndc.x * c1.w - P[2][0] * z - P[3][0]) / P[0][0],
      (ndc.y * c1.w - P[2][1] * z - P[3][1]) / P[1][1],
      z
    );
    // 鏡頭到地球最近一點的距離（比這更近的點一定不會被地球擋住）；平面不需要
    vec3 c;
    float r;
    arrowGlobe(c, r);
    float frontDist = r > 0.0 ? max(0.0, length(c) - r - lift * r * morphK()) : 0.0;
    return P * vec4(arrowHeadViewPoint(q0, tipV, nV, frontDist), 1.0);
  }
`,M={half:.42,notch:.72,forward:.18},je=e=>e.toFixed(6),Me=(1-M.notch)/M.half,Ne=`
  float arrowCutAlpha(vec3 h) {
    if (h.z <= 0.0) return 1.0;
    float u = h.x / h.z - ${je(M.forward)};
    float v = abs(h.y) / h.z;
    float side = (-${je(M.half)} * u - v) / ${je(Math.hypot(1,M.half))};
    float back = (u + ${je(M.notch)} + ${je(Me)} * v) / ${je(Math.hypot(1,Me))};
    return 1.0 - smoothstep(0.0, 1.0, min(side, back) * h.z);
  }
`,Pe=`
  ${u}
  attribute vec2 aCorner; // x：沿線位置（0 起點、1 終點）；y：左右側（-1、+1）
  attribute vec4 aA;      // 起點：相對經度、緯度（弧度）、平面座標
  attribute vec4 aB;      // 終點
  attribute vec3 aDist;   // 起點與終點的沿線累計角距（弧度）；第三個值是封閉曲線的總長，0 表示不封閉
  #ifdef PART_STYLE
    attribute vec4 aColor;
    attribute vec3 aStyle; // 線寬、實線長、空白長（CSS 像素）
  #endif
  #ifdef ARROW_CUT
    ${Ae}
    attribute vec4 aTip;   // 箭頭尖端：相對經度、緯度（弧度）、平面座標
    attribute vec4 aFrom;  // 尖端之前的一點，決定方向
    attribute float aHead; // 箭頭長（CSS 像素）；0 表示沒有
    varying vec3 vHead;    // 這一點在箭頭座標裡的位置與箭頭長（裝置像素）
  #endif
  uniform vec2 uResolution;
  uniform float uPixelRatio;
  uniform float uLift;
  uniform float uCap;
  uniform vec4 uColor;
  uniform vec3 uStyle;
  varying vec2 vPos;
  varying float vLen;
  varying vec3 vDistAB;
  varying vec4 vColor;
  varying vec3 vStyle;
  void main() {
    #ifdef PART_STYLE
      vColor = aColor;
      vStyle = aStyle * uPixelRatio;
    #else
      vColor = uColor;
      vStyle = uStyle * uPixelRatio;
    #endif
    mat4 mvp = projectionMatrix * modelViewMatrix;
    vec4 c0 = mvp * vec4(morphPos(aA.xy, aA.zw, uLift), 1.0);
    vec4 c1 = mvp * vec4(morphPos(aB.xy, aB.zw, uLift), 1.0);
    vec2 halfRes = uResolution * 0.5;
    vec2 s0 = c0.xy / c0.w * halfRes;
    vec2 s1 = c1.xy / c1.w * halfRes;
    vec2 d = s1 - s0;
    float len = length(d);
    vec2 dir = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);
    float r = vStyle.x * 0.5 + 1.0; // 半寬再加一像素給反鋸齒
    float along = aCorner.x;
    float ext = (along * 2.0 - 1.0) * r * uCap;
    vec2 s = mix(s0, s1, along) + dir * ext + nrm * aCorner.y * r;
    vec4 c = mix(c0, c1, along);
    gl_Position = vec4(s / halfRes * c.w, c.z, c.w);
    vPos = vec2(along * len + ext, aCorner.y * r);
    vLen = len;
    vDistAB = aDist;
    #ifdef ARROW_CUT
      // 箭頭的位置與方向照 PathLayer 的 ARROW_VERTEX 算；箭頭在背面沒畫時，線也不讓
      vHead = vec3(0.0);
      if (aHead > 0.0) {
        vec4 tipV = modelViewMatrix * vec4(morphPos(aTip.xy, aTip.zw, uLift), 1.0);
        vec3 tipN = normalize(normalMatrix * morphNormal(aTip.xy, aTip.zw));
        if (!arrowHeadBack(tipV.xyz, tipN)) {
          vec4 h1 = projectionMatrix * tipV;
          vec4 h0 = mvp * vec4(morphPos(aFrom.xy, aFrom.zw, uLift), 1.0);
          vec2 t1 = h1.xy / h1.w * halfRes;
          vec2 hd = t1 - h0.xy / h0.w * halfRes;
          float hl = length(hd);
          vec2 hdir = hl > 1e-5 ? hd / hl : vec2(1.0, 0.0);
          vec2 q = s - t1;
          vHead = vec3(dot(q, hdir), dot(q, vec2(-hdir.y, hdir.x)), aHead * uPixelRatio);
        }
      }
    #endif
  }
`,Fe=`
  uniform float uDashScale;
  uniform float uOpacity;
  uniform float uCap;
  #ifdef FLOW
    uniform float uTime;      // 秒
    uniform float uFlowOn;    // 0 或 1
    uniform vec3 uFlowParam;  // 光段的間距、長度（CSS 像素）、速度（CSS 像素／秒）
    uniform float uPixelRatio;
  #endif
  varying vec2 vPos;
  varying float vLen;
  varying vec3 vDistAB;
  varying vec4 vColor;
  varying vec3 vStyle;
  #ifdef ARROW_CUT
    varying vec3 vHead;
    ${Ne}
  #endif
  void main() {
    float halfW = vStyle.x * 0.5;
    float cx = clamp(vPos.x, 0.0, vLen);
    float dist = mix(abs(vPos.y), length(vec2(vPos.x - cx, vPos.y)), uCap);
    float alpha = 1.0 - smoothstep(halfW - 0.5, halfW + 0.5, dist);
    float f = vLen > 0.0 ? cx / vLen : 0.0;
    vec3 rgb = vColor.rgb;
    #ifdef FLOW
      // 沿線滑動的短光段：只亮線的中央，兩端柔和淡入淡出；線的頭尾附近不出現
      float pr = uPixelRatio;
      float dpx = mix(vDistAB.x, vDistAB.y, f) * uDashScale / pr;
      float total = vDistAB.z * uDashScale / pr;
      float ph = mod(dpx - uTime * uFlowParam.z, uFlowParam.x);
      float len = uFlowParam.y;
      float seg = smoothstep(0.0, len * 0.55, ph) * (1.0 - smoothstep(len * 0.55, len, ph));
      float ends = smoothstep(0.0, uFlowParam.x * 0.5, dpx) * smoothstep(0.0, uFlowParam.x * 0.5, total - dpx);
      float core = 1.0 - smoothstep(halfW * 0.25, halfW * 0.9, dist);
      rgb = mix(rgb, vec3(1.0), seg * ends * core * 0.78 * uFlowOn);
    #endif
    if (vStyle.y > 0.0) {
      float period = vStyle.y + vStyle.z;
      float scale = uDashScale;
      #ifdef FLOW
      if (false) {
      #else
      if (vDistAB.z > 0.0) {
      #endif
        // 封閉曲線（緯線）：把週期微調成整圈剛好是整數個，頭尾相接處虛線才連續
        float n = max(1.0, floor(vDistAB.z * uDashScale / period + 0.5));
        scale = n * period / vDistAB.z;
      }
      float m = mod(mix(vDistAB.x, vDistAB.y, f) * scale, period);
      alpha *= 1.0 - smoothstep(vStyle.y - 0.5, vStyle.y + 0.5, m);
    }
    #ifdef ARROW_CUT
      alpha *= arrowCutAlpha(vHead);
    #endif
    alpha *= vColor.a * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(rgb, alpha);
    #include <colorspace_fragment>
  }
`,N=new f,Ie=[0,-1,1,-1,1,1,0,1],P=class{mesh;geometry;material;perPartStyle;count=0;constructor(e,t,n={}){this.perPartStyle=n.perPartStyle??!1;let r={};this.perPartStyle&&(r.PART_STYLE=``),n.flow&&(r.FLOW=``),this.material=new c({uniforms:{uMorph:e.uMorph,uLiftCut:e.uLiftCut,uResolution:e.uResolution,uPixelRatio:e.uPixelRatio,uDashScale:e.uDashScale,uLift:{value:n.lift??.002},uColor:{value:new w(0,0,0,1)},uStyle:{value:new a(1,0,0)},uOpacity:{value:1},uCap:{value:1},uTime:{value:0},uFlowOn:{value:0},uFlowParam:{value:new a(64,16,40)}},defines:r,vertexShader:Pe,fragmentShader:Fe,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.geometry=this.createGeometry(0),this.mesh=new O(this.geometry,this.material),this.mesh.frustumCulled=!1,this.setStyle(t)}createGeometry(e,t=!1){let r=new o,i=Math.max(1,e),s=new Int8Array(i*8),c=new Uint32Array(i*6);for(let e=0;e<i;e++){s.set(Ie,e*8);let t=e*4;c.set([t,t+1,t+2,t,t+2,t+3],e*6)}return r.setAttribute(`aCorner`,new n(s,2)),r.setAttribute(`aA`,new n(new Float32Array(i*16),4)),r.setAttribute(`aB`,new n(new Float32Array(i*16),4)),r.setAttribute(`aDist`,new n(new Float32Array(i*12),3)),this.perPartStyle&&(r.setAttribute(`aColor`,new n(new Float32Array(i*16),4)),r.setAttribute(`aStyle`,new n(new Float32Array(i*12),3))),t&&(r.setAttribute(`aTip`,new n(new Float32Array(i*16),4)),r.setAttribute(`aFrom`,new n(new Float32Array(i*16),4)),r.setAttribute(`aHead`,new n(new Float32Array(i*4),1))),r.setIndex(new n(c,1)),r.setDrawRange(0,e*6),r.boundingSphere=new y(new a,10),r}get segmentCount(){return this.count}setStyle(e){let t=this.material.uniforms;e.color!==void 0&&(N.set(e.color),t.uColor.value.set(N.r,N.g,N.b,1));let n=t.uStyle.value;e.width!==void 0&&(n.x=e.width),e.dash!==void 0&&(n.y=e.dash?e.dash[0]:0,n.z=e.dash?e.dash[1]:0),e.opacity!==void 0&&(t.uOpacity.value=e.opacity),e.cap!==void 0&&(t.uCap.value=e.cap===`butt`?0:1)}setFlow(e,t,n=64,r=16,i=40){let a=this.material.uniforms;a.uFlowOn.value=+!!e,a.uTime.value=t,a.uFlowParam.value.set(n,r,i)}setOpacity(e){this.material.uniforms.uOpacity.value=e,this.mesh.visible=e>.001}setDepthTest(e){this.material.depthTest!==e&&(this.material.depthTest=e,this.material.needsUpdate=!0)}array(e){return this.geometry.getAttribute(e).array}setParts(e,t,n={}){let r=this.setPartsSteps(e,t,n);for(;!r.next().done;);}*setPartsSteps(e,t,n={}){let{distances:r,styles:i,loops:a}=n,o=0;for(let t=0;t<e.length;t++)o+=Math.max(0,e[t].length/2-1);this.geometry.dispose();let s=!1;if(this.perPartStyle&&i)for(let t=0;t<e.length;t++)s||=!!(i[t]?.headEnd??i[t]?.headStart);if(s!==`ARROW_CUT`in this.material.defines&&(s?this.material.defines.ARROW_CUT=``:delete this.material.defines.ARROW_CUT,this.material.needsUpdate=!0),this.geometry=this.createGeometry(o,s),this.mesh.geometry=this.geometry,this.count=o,o===0)return;let c=this.array(`aA`),l=this.array(`aB`),u=this.array(`aDist`),d=this.perPartStyle?this.array(`aColor`):null,f=this.perPartStyle?this.array(`aStyle`):null,p=s?{tip:this.array(`aTip`),from:this.array(`aFrom`),size:this.array(`aHead`)}:null,m=0;for(let n=0;n<e.length;n++){let o=e[n],s=r?r[n]:void 0,h=i?i[n]:void 0;h&&N.set(h.color);let g=a?a[n]??0:0,_=0;for(let e=0;e+3<o.length;e+=2){let n=o[e]*A,r=o[e+1]*A,i=o[e+2]*A,a=o[e+3]*A,v,y;if(s)v=s[e/2],y=s[e/2+1];else{let e=Math.sin((a-r)/2),t=Math.sin((i-n)/2),o=e*e+Math.cos(r)*Math.cos(a)*t*t;v=_,_+=2*Math.asin(Math.min(1,Math.sqrt(o))),y=_}if(p&&h){let{headEnd:n,headStart:r}=h,i=e<(o.length-2)/2,a=n&&r?i?r:n:n??r;a&&this.writeHead(p,m,a,t)}for(let e=0;e<4;e++){let t=(m*4+e)*4,o=(m*4+e)*3;c[t]=n,c[t+1]=r,l[t]=i,l[t+1]=a,u[o]=v,u[o+1]=y,u[o+2]=g,d&&f&&(d[t]=h?N.r:0,d[t+1]=h?N.g:0,d[t+2]=h?N.b:0,d[t+3]=h?h.opacity??1:1,f[o]=h?h.width:1,f[o+1]=h?.dash?h.dash[0]:0,f[o+2]=h?.dash?h.dash[1]:0)}m++,m%2048==0&&(yield)}}yield*this.reprojectSteps(t)}writeHead(e,t,n,r){let i=t*16;e.tip[i]=n.tipLon*A,e.tip[i+1]=n.tipLat*A,e.from[i]=n.fromLon*A,e.from[i+1]=n.fromLat*A,r.forwardRad(e.tip[i],e.tip[i+1],e.tip,i+2),r.forwardRad(e.from[i],e.from[i+1],e.from,i+2);for(let t=1;t<4;t++)e.tip.copyWithin(i+t*4,i,i+4),e.from.copyWithin(i+t*4,i,i+4);e.size.fill(n.size,t*4,t*4+4)}reproject(e){let t=this.reprojectSteps(e);for(;!t.next().done;);}*reprojectSteps(e){if(this.count===0)return;let t=this.geometry.getAttribute(`aA`),n=this.geometry.getAttribute(`aB`),r=t.array,i=n.array,a=ge(e),o=e.wrapsY,s=e.center.lat*A,c=Math.sin(s),l=Math.cos(s),u=Math.cos(e.extent*A)-1e-5,d=(e,t)=>c*Math.sin(t)+l*Math.cos(t)*Math.cos(e)<u,f=new Float32Array(2),p=NaN,m=NaN;for(let t=0;t<this.count;t++){let n=t*16;Object.is(r[n],p)&&Object.is(r[n+1],m)?(r[n+2]=f[0],r[n+3]=f[1]):e.forwardRad(r[n],r[n+1],r,n+2),e.forwardRad(i[n],i[n+1],f,0),p=i[n],m=i[n+1],i[n+2]=f[0],i[n+3]=f[1],a&&d(r[n],r[n+1])&&d(i[n],i[n+1])&&(i[n+2]=r[n+2],i[n+3]=r[n+3]),o&&Math.abs(r[n+3]-i[n+3])>Math.PI&&(r[n+1]===0?r[n+3]=se(r[n+3],i[n+3]):i[n+3]=se(i[n+3],r[n+3]));for(let e=1;e<4;e++)r[n+e*4+2]=r[n+2],r[n+e*4+3]=r[n+3],i[n+e*4+2]=i[n+2],i[n+e*4+3]=i[n+3];(t+1)%2048==0&&t+1<this.count&&(yield)}t.needsUpdate=!0,n.needsUpdate=!0}maxFlatSegmentLength(){let e=this.array(`aA`),t=this.array(`aB`),n=0;for(let r=0;r<this.count;r++){let i=r*16,a=Math.hypot(e[i+2]-t[i+2],e[i+3]-t[i+3]);a>n&&(n=a)}return n}dispose(){this.geometry.dispose(),this.material.dispose()}},Le=23.5,Re=66.5;function ze(e){let{lat:t}=e.center;return t>=90-1e-9?90-e.extent:t<=-90+1e-9?-90+e.extent:t>=0?-90:90}function Be(e){let{center:t}=e;if(Math.abs(t.lat)>90-1e-9)return[e.centralLon,ze(e)];let[n,r]=re(t.lon,t.lat,180,e.extent);return[n,r]}function Ve(e,t=1){let n=[];for(let[r,i]of Oe(e.center,e.extent,t)){let t=r-e.centralLon;t>180&&(t-=360),t<-180&&(t+=360),n.push(t,i)}return n}function He(e){let t=[],n=e.clipCaps[0].radius;for(let e of[90,-90]){let r=[];for(let t=0;t<=360;t++){let[i,a]=re(e,0,t,n);r.push(i<0&&e>0?i+360:i>0&&e<0?i-360:i),r.push(t%180==90?0:a)}t.push(r);for(let r of[0,-1e-6]){let i=[];for(let t=90+n;t<=180;t+=1)i.push(Math.sign(e)*t,r);t.push(i)}}return t}var Ue={color:`#6f8aa6`,width:1,opacity:.8,cap:`butt`},We={color:`#52606d`,width:1.5},Ge=[`equator`,`tropics`,`polarCircles`,`primeMeridian`,`antimeridian`],Ke=class{parts=[];distances=[];loops=[];addOpen(e){this.parts.push(e),this.distances.push([]),this.loops.push(0)}addLoop(e,t,n){this.parts.push(e),this.distances.push(t),this.loops.push(n)}applyTo(e,t){if(!this.loops.some(e=>e>0)){e.setParts(this.parts,t);return}let n=this.parts.map((e,t)=>{let n=this.distances[t];if(n.length>0)return n;let r=[];for(let t=0;t<e.length;t+=2)r.push((e[t+1]-e[1])*A);return r});e.setParts(this.parts,t,{distances:n,loops:this.loops})}};function qe(e){return[e.main,e.edge,e.caseMain,e.caseEdge].filter(e=>e!==null)}var Je=class extends p{lonInterval;latInterval;style;special;outlineStyle;casing;specialCasing;sampleStep;regular=null;outline=null;specialSets=new Map;specialVisible=new Map;constructor(e=`graticule`,t={}){super(e),this.lonInterval=t.lonInterval??15,this.latInterval=t.latInterval??15,this.style=t.style??Ue,this.special=t.special??{},this.outlineStyle=t.outline??We,this.casing=t.casing??!1,this.specialCasing=t.specialCasing??!1,this.sampleStep=t.sampleStep??2}setInterval(e,t=e){this.lonInterval=e,this.latInterval=t,this.rebuild()}getLabelLines(){let e=[];for(let t=-180;t<179.999999;t+=this.lonInterval)e.push(t);let t=[0];for(let e=this.latInterval;e<89.999999;e+=this.latInterval)t.push(e,-e);let n=[...t],r=(e,t)=>{if(this.isSpecialShown(e))for(let e of[t,-t])n.some(t=>Math.abs(t-e)<1e-6)||n.push(e)};return r(`tropics`,Le),r(`polarCircles`,Re),{lons:e,lats:n,parallels:t}}setOpacityScale(e,t=e){this.regularScale=e,this.specialScale=t,this.applyOpacityScale()}regularScale=1;specialScale=1;applyOpacityScale(){let e=this.style.opacity??1,t=(e,t,n)=>{e.main.setStyle({opacity:t*n}),e.edge?.setStyle({opacity:t*n}),e.caseMain?.setStyle({opacity:e.caseOpacity*n}),e.caseEdge?.setStyle({opacity:e.caseOpacity*n})};this.regular&&t(this.regular,e,this.regularScale);for(let[e,n]of this.specialSets){let r=this.special[e];t(n,r?r.opacity??1:1,this.specialScale)}this.ctx?.requestRender()}setSpecialVisible(e,t){this.specialVisible.set(e,t),this.rebuild()}onAttach(e){let t=(t,n,r)=>{let i=new P(e.uniforms,t,{lift:n});return i.mesh.renderOrder=r,e.group.add(i.mesh),i},n=(e,n,r,i,a)=>{let o=n?{color:n.color,width:n.width,opacity:n.opacity??1,cap:`butt`}:null;return{main:t(e,r,i+1),edge:a?t(e,r,i+1):null,caseMain:o?t(o,r,i):null,caseEdge:o&&a?t(o,r,i):null,caseOpacity:o?.opacity??1}};this.regular=n(this.style,this.casing,.0012,0,!0);for(let e of Ge){let t=this.special[e];if(!t)continue;let r=e===`primeMeridian`||e===`antimeridian`;this.specialSets.set(e,n(t,this.specialCasing,.0016,2,r))}this.outlineStyle&&(this.outline=t(this.outlineStyle,.002,4)),this.rebuild(),this.applyOpacityScale(),this.applyMorph(e.morph)}onDetach(){let e=e=>{if(e)for(let t of qe(e))t.dispose()};e(this.regular);for(let t of this.specialSets.values())e(t);this.outline?.dispose(),this.regular=null,this.outline=null,this.specialSets.clear()}onProjectionChange(){this.rebuild()}onFrame(e){this.applyMorph(e.morph)}applyMorph(e){let t=e>0;this.regular?.edge&&(this.regular.edge.mesh.visible=t),this.regular?.caseEdge&&(this.regular.caseEdge.mesh.visible=t);for(let[e,n]of this.specialSets){let r=this.specialVisible.get(e)??!0;n.main.mesh.visible=r,n.caseMain&&(n.caseMain.mesh.visible=r),n.edge&&(n.edge.mesh.visible=r&&t),n.caseEdge&&(n.caseEdge.mesh.visible=r&&t)}if(this.outline){let t=this.ctx?.projection;this.outline.setDepthTest(e>0&&e<1||t?.family!==`azimuthal`&&!t?.wrapsY);let n=Math.min(1,Math.max(0,(e-.6)/.4));this.outline.setOpacity(n*(this.outlineStyle?this.outlineStyle.opacity??1:1))}}isSpecialShown(e){return!!this.special[e]&&(this.specialVisible.get(e)??!0)}meridianLine(e){let t=[];for(let n=-90;n<90;n+=this.sampleStep)t.push(e,n);return t.push(e,90),t}meridian(e,t,n,r){let i=ie(e,t);n.addOpen(this.meridianLine(i[0])),i.length>1&&r.addOpen(this.meridianLine(i[1]))}parallelLine(e){let t=[];for(let n=-180;n<180;n+=this.sampleStep)t.push(n,e);return t.push(180,e),t}parallel(e,t,n){let r=this.parallelLine(e),i=Math.cos(e*A),a=[];for(let e=0;e<r.length;e+=2)a.push((r[e]+t)*A*i);n.addLoop(r,a,2*Math.PI*i)}rebuild(){let e=this.ctx;if(!e||!this.regular)return;let t=e.projection,n=t.centralLon,r=1e-6,i=new Ke,a=new Ke;for(let e=-180;e<179.999999;e+=this.lonInterval)Math.abs(e)<r&&this.isSpecialShown(`primeMeridian`)||Math.abs(e+180)<r&&this.isSpecialShown(`antimeridian`)||this.meridian(e,n,i,a);let o=e=>{let t=Math.abs(e);return!!(t<r&&this.isSpecialShown(`equator`)||Math.abs(t-23.5)<r&&this.isSpecialShown(`tropics`)||Math.abs(t-66.5)<r&&this.isSpecialShown(`polarCircles`))};for(let e=0;e<89.999999;e+=this.latInterval)o(e)||this.parallel(e,n,i),e>0&&!o(-e)&&this.parallel(-e,n,i);let s=(e,n,r)=>{n.applyTo(e.main,t),e.caseMain&&n.applyTo(e.caseMain,t),e.edge&&r.applyTo(e.edge,t),e.caseEdge&&r.applyTo(e.caseEdge,t)};s(this.regular,i,a);let c=(e,t)=>{let n=this.specialSets.get(e);if(!n)return;let r=new Ke,i=new Ke;t(r,i),s(n,r,i)};if(c(`equator`,e=>this.parallel(0,n,e)),c(`tropics`,e=>{this.parallel(Le,n,e),this.parallel(-23.5,n,e)}),c(`polarCircles`,e=>{this.parallel(Re,n,e),this.parallel(-66.5,n,e)}),c(`primeMeridian`,(e,t)=>this.meridian(0,n,e,t)),c(`antimeridian`,(e,t)=>this.meridian(180,n,e,t)),this.outline){let e=t.family===`azimuthal`;this.outline.setParts(e?[Math.abs(t.center.lat)>90-1e-9?this.parallelLine(ze(t)):Ve(t)]:t.wrapsY?He(t):[this.meridianLine(-180),this.meridianLine(180),this.parallelLine(90),this.parallelLine(-90)],t)}this.applyMorph(e.morph),e.requestRender()}},Ye={globe:{1:0,2:2,3:4},flat:{1:0,2:2,3:4}},F={ocean:1,country1:2,continent:3,terrain1:4,country2:5,ocean2:6,terrain2:7,sea:8,note:8.5,country3:9,admin1:9.6,admin1hk:9.8,river1:4.5,river2:8.2};function Xe(e){if(e.rank!==void 0)return e.rank;switch(e.style){case`ocean`:return F.ocean;case`ocean2`:return F.ocean2;case`sea`:return F.sea;case`continent`:return F.continent;case`terrain`:return e.tier===1?F.terrain1:F.terrain2;case`country1`:return F.country1;case`country2`:return F.country2;case`country3`:return F.country3;case`note`:return F.note;case`admin1`:return F.admin1;case`admin1hk`:return F.admin1hk;case`river`:return e.tier===1?F.river1:F.river2}}var Ze={width:.9,height:1.4};function Qe(e,t,n){return 2*e>=t*Ze.width&&2*e>=n*Ze.height}var $e=[`ocean`,`ocean2`,`continent`,`river`];function et(e,t,n){return!(t<Ye[n][e.tier]-1e-6||e.category===`continent`&&t>3.2)}var tt=Math.cos(76*Math.PI/180),nt=tt+.03,rt=tt+.012;function it(e,t){return e>=(t?rt:nt)}function at(e){return e?-3:0}function ot(e,t){return t<0||e-t>=600}function st(e,t,n=0){return e.l<t.r+n&&t.l<e.r+n&&e.t<t.b+n&&t.t<e.b+n}function ct(e,t,n,r,i=0){return{l:e-n/2-i,t:t-r/2-i,r:e+n/2+i,b:t+r/2+i}}var lt=class{size;cells=new Map;constructor(e){this.size=e}range(e,t){let n=this.size;return[Math.floor((e.l-t)/n),Math.floor((e.t-t)/n),Math.floor((e.r+t)/n),Math.floor((e.b+t)/n)]}add(e){let[t,n,r,i]=this.range(e,0);for(let a=t;a<=r;a++)for(let t=n;t<=i;t++){let n=a*100003+t,r=this.cells.get(n);r?r.push(e):this.cells.set(n,[e])}}hits(e,t){let[n,r,i,a]=this.range(e,t);for(let o=n;o<=i;o++)for(let n=r;n<=a;n++){let r=this.cells.get(o*100003+n);if(r){for(let n of r)if(st(e,n,t))return!0}}return!1}};function ut(e,t){let n=t.gap??3,r=t.obstacleGap??2,i=t.edge??4,a=t.hysteresis??.5,{width:o,height:s}=t,c=new lt(64);for(let e of t.obstacles??[])c.add(e);let l=new lt(64);for(let e of t.softObstacles??[])l.add(e);let u=new lt(64),d=e.map((e,t)=>({item:e,i:t,rank:e.rank-((e.previous??-1)>=0?a:0)})).sort((e,t)=>e.rank-t.rank||(e.item.order??0)-(t.item.order??0)||e.i-t.i),f=new Map,p=[],m=e=>e.l>=i&&e.t>=i&&e.r<=o-i&&e.b<=s-i;for(let{item:e}of d){if(f.has(e.key))continue;let t=e.candidates,i=e.previous??-1,a=[];i>=0&&i<t.length&&a.push(i);for(let e=0;e<t.length;e++)e!==i&&a.push(e);let o=null,s=!1;for(let i of a){let a=t[i];if(m(a)&&(s=!0,!c.hits(a,r)&&(e.overSoft||!l.hits(a,r))&&!u.hits(a,n)&&!(e.guards?.[i]??[]).some(t=>c.hits(t,0)||!e.overSoft&&l.hits(t,0)||u.hits(t,0)))){o={index:i,box:a};break}}if(o){f.set(e.key,o),u.add(o.box);for(let t of e.guards?.[o.index]??[])u.add(t)}else s&&p.push(e.key)}return{placed:f,crowded:p}}var dt=[`ocean`,`ocean2`,`continent`,`country1`],ft=class{keep=new Set;drop=new Set;on=!1;get active(){return this.on}update(e){if(!this.on){if(e.length<=40)return this.drop;this.on=!0}let t=e.filter(e=>!this.keep.has(e.key)&&!this.drop.has(e.key));if(t.length===0)return this.drop;let n=25-e.filter(e=>this.keep.has(e.key)).length,r=new Set(t.filter(e=>dt.includes(e.entry.style)||e.pinned()));t.sort((e,t)=>Number(r.has(t))-Number(r.has(e))||e.rank-t.rank||e.order-t.order);for(let e of t)r.has(e)||n>0?this.keep.add(e.key):this.drop.add(e.key),n--;return this.drop}reset(){this.on=!1,this.keep.clear(),this.drop.clear()}};function pt(e,t=null){return e.style===`country1`||e.style===`country2`||e.style===`country3`||!!e.overGraticule||!!t?.overGraticule?.(e)}var mt=[`feature`,`quiet`];function ht(e,t,n,r=!1,i=null){let a=0,o=i??e.at[0]??null,s=o?e.at.findIndex(e=>e[0]===o[0]&&e[1]===o[1]):0;s<0&&(s=0);let c=e.along?.[s]??e.along?.[0];if(c){let e=t(c[0][0],c[0][1]),n=t(c[1][0],c[1][1]),r=o?t(o[0],o[1]):null,i=[e,...r?[r]:[],n].filter(e=>e.visible);if(i.length>=2){let e=i[0],t=i[i.length-1],n=t.x-e.x,r=t.y-e.y;Math.hypot(n,r)>1e-6&&(a=Math.atan2(r,n)*180/Math.PI)}}a>90&&(a-=180),a<=-90&&(a+=180);let l=Math.abs(a)>(r?44:50),u,d,f,p,m;if(l){u=(a>0?a:a+180)-90,d=n.vw,f=n.vh;let e=u*Math.PI/180;p=Math.cos(e),m=Math.sin(e)}else{u=a,d=n.w,f=n.h;let e=u*Math.PI/180;p=Math.sin(e),m=-Math.cos(e)}let h=u*Math.PI/180,g=Math.abs(Math.cos(h)),_=Math.abs(Math.sin(h)),v=d*g+f*_,y=d*_+f*g,b=(l?d:f)/2+3;return{rot:u,vertical:l,w:d,h:f,W:v,H:y,ox:p*b,oy:m*b}}function gt(e,t,n){let r=t>=0?e.leader?.[t]:void 0;return r?[r[0]*n,r[1]*n]:[0,0]}function _t(e,t,n){return(t>=0?e.leader?.[t]?.[2]??0:0)*n}var vt=100,yt=120,bt=150,xt=Math.cos(64*Math.PI/180),St=280,Ct=50,wt=1,Tt=2,Et=e=>((e+180)%360+360)%360-180,Dt=class extends p{options;entries;root=null;labels=new Map;categories=new Set;look=null;dimmed=!1;morph=0;animating=!1;width=0;height=0;pending=!1;lastLayoutAt=-1/0;layoutCounter=0;lastSignature=``;settleTimer=0;graceTimer=0;thinTimer=0;thinner=new ft;configVersion=0;avoidCache=null;times=[];stats={layouts:0,lastMs:0,avgMs:0,maxMs:0,p95Ms:0,units:0,candidates:0,placed:0,crowded:0};totalMs=0;measureTotalMs=0;lastMeasureMs=0;positionCount=0;positionTotalMs=0;positionMaxMs=0;constructor(e,t){super(e),this.options=t,this.entries=t.entries.filter(e=>e.show!==!1&&e.at.length>0)}setCategories(e){let t=new Set(e);t.size===this.categories.size&&[...t].every(e=>this.categories.has(e))||(this.categories=t,this.configVersion++,this.root&&(this.root.hidden=t.size===0),t.size===0&&this.hideAll(!0),this.ctx?.requestRender())}getCategories(){return[...this.categories]}setLook(e){let t=this.look;this.look=e;let n=kt(t)!==kt(e)||(t?.alwaysShow??[]).join()!==(e?.alwaysShow??[]).join()||!!t?.rankOf!=!!e?.rankOf||this.entries.some(n=>t?.tierOf?.(n)!==e?.tierOf?.(n))||e?.rankOf!==void 0&&this.entries.some(n=>t?.rankOf?.(n)!==e.rankOf?.(n))||this.entries.some(n=>(t?.multiAnchor?.(n)??!1)!==(e?.multiAnchor?.(n)??!1));for(let e of this.labels.values())this.applyLook(e)&&(e.sizeKey=``,n=!0);n&&(this.configVersion++,this.ctx?.requestRender())}applyLook(e){let t=jt(e.entry,this.look),n=t.join(`,`);if(n===e.look)return!1;let r=e.look?e.look.split(`,`):[];for(let n of[`feature`,`quiet`,`dim`])e.el.classList.toggle(`de-pn--${n}`,t.includes(n));return e.look=n,mt.some(e=>r.includes(e)!==t.includes(e))}setDimmed(e){e!==this.dimmed&&(this.dimmed=e,this.root?.classList.toggle(`is-dimmed`,e))}remeasure(){for(let e of this.labels.values())e.sizeKey=``;this.configVersion++,this.ctx?.requestRender()}getStats(){return{...this.stats,measureMs:this.lastMeasureMs,measureTotalMs:this.measureTotalMs,positionAvgMs:this.positionCount?this.positionTotalMs/this.positionCount:0,positionMaxMs:this.positionMaxMs,positions:this.positionCount}}resetStats(){this.times.length=0,this.totalMs=0,this.stats={...this.stats,layouts:0,lastMs:0,avgMs:0,maxMs:0,p95Ms:0},this.positionCount=0,this.positionTotalMs=0,this.positionMaxMs=0}getPlaced(){let e=[];for(let t of this.labels.values()){if(!t.on||!t.anchor||!this.ctx)continue;let n=this.ctx.project(t.anchor[0],t.anchor[1]),r=this.geometry(t,n);e.push({key:t.key,id:t.entry.id,name:t.entry.name,category:t.entry.category,box:{l:r.x-r.W/2,t:r.y-r.H/2,r:r.x+r.W/2,b:r.y+r.H/2}})}return e}get layoutCount(){return this.layoutCounter}layoutNow(){this.layout(),this.position(performance.now())}onAttach(e){this.root=document.createElement(`div`),this.root.className=`de-pn-layer`,this.root.dataset.layer=this.id,this.root.hidden=this.categories.size===0,this.root.classList.toggle(`is-dimmed`,this.dimmed),e.overlay.appendChild(this.root),document.fonts?.addEventListener?.(`loadingdone`,this.onFonts)}onDetach(){window.clearTimeout(this.settleTimer),window.clearTimeout(this.graceTimer),window.clearTimeout(this.thinTimer),this.thinTimer=0,this.thinner.reset(),document.fonts?.removeEventListener?.(`loadingdone`,this.onFonts),this.ctx&&j(this.ctx.overlay).setPriority(this.id,[]),this.root?.remove(),this.root=null,this.labels.clear()}onVisibilityChange(e){this.root&&(this.root.style.display=e?``:`none`),!e&&this.ctx&&j(this.ctx.overlay).setPriority(this.id,[])}onFonts=()=>{this.remeasure()};onFrame(e){this.morph=e.morph,this.animating=e.animating!==!1,this.width=e.width,this.height=e.height,this.pending||(this.pending=!0,queueMicrotask(()=>queueMicrotask(()=>{this.pending=!1,this.tick()})))}tick(){if(!this.ctx||!this.root||!this.visible||this.categories.size===0)return;let e=performance.now();if(this.between()&&this.animating){this.hideAll(!1),this.lastSignature=``;return}let t=!1;this.signature()!==this.lastSignature&&(window.clearTimeout(this.settleTimer),e-this.lastLayoutAt>=vt?(this.layout(),t=!0):this.settleTimer=window.setTimeout(()=>{this.signature()!==this.lastSignature&&this.ctx&&(this.layout(),this.position(performance.now()),this.ctx.requestRender())},yt)),this.thin(),this.position(e,t)}thin(){if(!this.options.gesturing?.()){this.unthin();return}let e=[];for(let t of this.labels.values())t.on&&e.push({key:t.key,entry:t.entry,rank:t.rank,order:t.order,pinned:()=>t.look.includes(`feature`)||this.options.pinned?.(t.el)===!0,label:t});let t=this.thinner.update(e);if(this.thinner.active){for(let{label:n}of e)!n.thin&&t.has(n.key)&&(n.thin=!0,n.el.classList.add(`is-thin`));this.thinTimer||=window.setTimeout(this.checkThin,Ct)}}checkThin=()=>{this.thinTimer=0,this.options.gesturing?.()?this.thinTimer=window.setTimeout(this.checkThin,Ct):this.unthin()&&this.position(performance.now())};unthin(){if(!this.thinner.active)return!1;this.thinner.reset();for(let e of this.labels.values())e.thin&&(e.thin=!1,e.el.classList.remove(`is-thin`));return!0}between(){return this.morph>.02&&this.morph<.98}signature(){let e=this.options.view(),t=this.options.signature?.()??``,n=j(this.ctx.overlay).version;return`${e.lon.toFixed(4)},${e.lat.toFixed(4)},${e.zoom.toFixed(4)}|${t}|${this.between()?this.morph.toFixed(2):this.morph>=.5?`f`:`g`}|${this.width}x${this.height}|${n}|${this.configVersion}|${this.ctx.projection.centralLon}|${this.ctx.projection.shapeKey}`}position(e,t=!0){let n=this.ctx;if(!n)return;let r=performance.now();this.positionInner(n,e,t);let i=performance.now()-r;this.positionCount++,this.positionTotalMs+=i,this.positionMaxMs=Math.max(this.positionMaxMs,i)}positionInner(e,t,n){let r=this.morph<.5||this.between();for(let i of this.labels.values()){if(!i.anchor)continue;if(!i.on&&t>i.fadeUntil){i.anchor=null;continue}let a=e.project(i.anchor[0],i.anchor[1]),o=n||!i.thin;if(i.entry.along){let t=ht(i.entry,(t,n)=>e.project(t,n),i,i.vertical,i.anchor);t.vertical!==i.vertical&&(i.vertical=t.vertical,i.el.classList.toggle(`de-pn--v`,t.vertical)),o&&(i.el.style.transform=`translate(${(a.x+t.ox-t.w/2).toFixed(1)}px, ${(a.y+t.oy-t.h/2).toFixed(1)}px) rotate(${t.rot.toFixed(1)}deg)`)}else if(o){let[e,t]=gt(i.entry,i.lead,i.h);i.el.style.transform=`translate(${(a.x+e-i.w/2).toFixed(1)}px, ${(a.y+t-i.h/2).toFixed(1)}px)`}if(!i.on)continue;let s=1;if(r){let e=a.visible?a.facing??1:-1;s=Math.max(0,Math.min(1,(e-tt)/(xt-tt)))}(Math.abs(s-i.opacity)>.02||s===0!=(i.opacity===0))&&(i.opacity=s,i.el.style.opacity=s.toFixed(2))}}geometry(e,t){if(e.entry.along&&this.ctx){let n=this.ctx,r=ht(e.entry,(e,t)=>n.project(e,t),e,e.vertical,e.anchor);return{x:t.x+r.ox,y:t.y+r.oy,W:r.W,H:r.H}}let[n,r]=gt(e.entry,e.lead,e.h);return{x:t.x+n,y:t.y+r,W:e.w,H:e.h}}hideAll(e){let t=performance.now();this.ctx&&j(this.ctx.overlay).setPriority(this.id,[]);for(let n of this.labels.values())n.on&&this.turnOff(n,t),e&&(n.anchor=null),n.index=-1,n.hiddenAt=-1}turnOff(e,t){e.on=!1,e.index=-1,e.opacity=0,e.failSince=-1,e.fadeUntil=t+bt+30,e.el.classList.remove(`is-on`),e.el.style.opacity=`0`}units(e,t){return Mt(this.entries,{categories:this.categories,flat:e,zoom:t,seam:this.ctx.projection.unfolds?this.ctx.projection.centralLon+180:null,look:this.look})}label(e,t){let n=this.labels.get(e);if(!n){let r=document.createElement(`div`),i=t.breakAfter??0,a=i>0&&i<t.name.length&&!t.vertical;r.className=`de-pn de-pn--${t.style} de-pn--${t.category}${t.vertical?` de-pn--v`:``}${a?` de-pn--2l`:``}`;let o=document.createElement(`span`);if(a?o.append(t.name.slice(0,i),document.createElement(`br`),t.name.slice(i)):o.textContent=t.name,r.appendChild(o),t.sub){t.subBreak&&(r.classList.add(`de-pn--2l`),o.append(document.createElement(`br`)));let e=document.createElement(`span`);e.className=`de-pn__sub`,e.textContent=t.sub,o.append(e)}let s=null;t.leader&&t.leader.length>0&&(s=document.createElement(`i`),s.className=`de-pn__leader`,r.appendChild(s)),r.dataset.pn=t.id,r.dataset.pnKey=e,r.setAttribute(`aria-hidden`,`true`),this.root.appendChild(r),n={key:e,entry:t,el:r,w:0,h:0,sizeKey:``,anchor:null,index:-1,on:!1,fadeUntil:0,opacity:0,failSince:-1,hiddenAt:-1,lead:-1,leaderEl:s,look:``,vw:0,vh:0,vertical:!1,rank:0,order:0,thin:!1},this.applyLook(n),this.labels.set(e,n)}return n.entry=t,n}sizeKey(){let e=document.documentElement.dataset;return`${e.mode??``}|${e.contrast??``}|${this.width}x${this.height}`}avoidBoxes(e){let t=this.sizeKey(),n=this.avoidCache;if(n&&n.key===t&&e-n.at<1e3)return n.boxes;let r=this.ctx.overlay.getBoundingClientRect(),i=[];for(let e of this.options.avoid?.()??[])e.right-e.left<=0||e.bottom-e.top<=0||i.push({l:e.left-r.left-2,t:e.top-r.top-2,r:e.right-r.left+2,b:e.bottom-r.top+2});return this.avoidCache={key:t,at:e,boxes:i},i}unregisteredLabels(){let e=this.ctx.overlay,t=e.querySelectorAll(`.de-label`);if(t.length===0)return[];let n=[],r=null;for(let i of t){if(i.closest(`[data-obstacles]`)||i.style.visibility===`hidden`||i.style.display===`none`)continue;let t=i.getBoundingClientRect();t.width!==0&&t.height!==0&&(r??=e.getBoundingClientRect(),n.push({l:t.left-r.left,t:t.top-r.top,r:t.right-r.left,b:t.bottom-r.top}))}return n}layout(){let e=this.ctx;if(!e||!this.root||this.categories.size===0)return;let t=performance.now();this.lastSignature=this.signature(),this.lastLayoutAt=t;let n=this.between(),r=n||this.morph>=.5,i=this.options.view(),a=this.units(r,i.zoom),o=performance.now(),s=this.sizeKey(),c=[];for(let e of a){let t=this.label(e.key,e.entry);t.rank=e.rank,t.order=e.order,t.sizeKey!==s&&c.push(t)}for(let e of c)e.entry.along&&e.el.classList.remove(`de-pn--v`),e.w=e.el.offsetWidth,e.h=e.el.offsetHeight,e.entry.along&&(e.el.classList.add(`de-pn--v`),e.vw=e.el.offsetWidth,e.vh=e.el.offsetHeight,e.el.classList.toggle(`de-pn--v`,e.vertical)),e.sizeKey=s;let l=c.length>0?performance.now()-o:0;this.lastMeasureMs=l,this.measureTotalMs+=l;let u=j(e.overlay),d=[...u.hard(),...this.avoidBoxes(t),...this.unregisteredLabels()],f=u.soft(),p=this.look,m=e=>pt(e,p),h=this.width,g=this.height,_=r&&!n&&e.projection.family===`azimuthal`,v=n?Ht(e):r&&!_?Ut(e):null,y=_?zt(e):r?null:Rt(e,i),b=[],x=new Map,S=0;for(let t of a){let a=this.labels.get(t.key);if(a.w===0||a.h===0||t.entry.fitKm!==void 0&&!Ot(t.entry,r,i.zoom)&&!At(t.entry,a.w,a.h,(t,n)=>e.project(t,n)))continue;S+=t.cands.length;let o=(t,n)=>e.project(t,n),{pts:s,boxes:c}=Nt(t,a.w,a.h,o,{flat:r&&!n,width:h,height:g,edges:v,disk:y,shown:a.on,pose:t.entry.along?e=>ht(t.entry,o,a,a.vertical&&a.anchor!==null&&a.anchor[0]===e[0]&&a.anchor[1]===e[1],e):null});if(c.length===0)continue;let l=-1;a.on&&a.anchor&&(l=s.findIndex(e=>e.at[0]===a.anchor[0]&&e.at[1]===a.anchor[1]&&e.lead===a.lead));let u=t.entry.leaderClear?s.map(e=>{if(!(e.lead<0))return It(o(e.at[0],e.at[1]),gt(t.entry,e.lead,a.h),a.w,a.h,_t(t.entry,e.lead,a.h))}):void 0;b.push({key:t.key,rank:t.rank,order:t.order,candidates:c,previous:l,...u?{guards:u}:{},...m(t.entry)?{overSoft:!0}:{}}),x.set(t.key,s)}let C=ut(b,{width:h,height:g,obstacles:d,softObstacles:f,gap:Tt});{let e=[];for(let t of a){if(!m(t.entry))continue;let n=C.placed.get(t.key);n&&e.push(n.box)}u.setPriority(this.id,e)}let w=performance.now(),T=new Set(a.map(e=>e.key)),E=new Set(C.crowded),D=[],O=1/0;for(let t of this.labels.values()){if(!t.on||C.placed.has(t.key))continue;let n=T.has(t.key)&&t.anchor!==null;if(n){let i=e.project(t.anchor[0],t.anchor[1]);if(n=i.visible&&(r||(i.facing??1)>tt),n&&(t.failSince<0&&(t.failSince=w),n=w-t.failSince<St,n)){let e=this.geometry(t,i);D.push({l:e.x-e.W/2,t:e.y-e.H/2,r:e.x+e.W/2,b:e.y+e.H/2}),O=Math.min(O,t.failSince+St)}}n||(this.turnOff(t,w),E.has(t.key)&&(t.hiddenAt=w))}let ee=1/0;for(let e of this.labels.values()){let t=C.placed.get(e.key);if(!t||!e.on&&D.some(e=>st(e,t.box)))continue;if(!e.on&&!ot(w,e.hiddenAt)){ee=Math.min(ee,e.hiddenAt+600);continue}e.hiddenAt=-1;let n=x.get(e.key)[t.index];e.anchor=n.at,e.index=t.index,e.leaderEl&&(n.lead!==e.lead||e.leaderEl.dataset.size!==e.sizeKey)&&(Lt(e.leaderEl,gt(e.entry,n.lead,e.h),e.w,e.h,_t(e.entry,n.lead,e.h)),e.leaderEl.dataset.size=e.sizeKey),e.lead=n.lead,e.failSince=-1,e.on||(e.on=!0,e.opacity=1,e.el.classList.add(`is-on`),e.el.style.opacity=`1`)}this.layoutCounter++,window.clearTimeout(this.graceTimer),O=Math.min(O,ee),O<1/0&&(this.graceTimer=window.setTimeout(()=>{this.lastSignature=``,this.ctx?.requestRender()},Math.max(10,O-w+5)));let k=performance.now()-t-l;this.totalMs+=k,this.times.push(k),this.times.length>200&&this.times.shift();let te=[...this.times].sort((e,t)=>e-t);this.stats={layouts:this.stats.layouts+1,lastMs:k,avgMs:this.totalMs/(this.stats.layouts+1),maxMs:Math.max(this.stats.maxMs,k),p95Ms:te[Math.min(te.length-1,Math.floor(te.length*.95))],units:a.length,candidates:S,placed:C.placed.size,crowded:C.crowded.length}}};function Ot(e,t,n){let r=e.fitFreeZoom?.[+!!t];return r!==void 0&&n>=r-1e-6}function kt(e){return(e?.extra??[]).map(e=>e.id).join(`,`)}function At(e,t,n,r){let i=e.fitKm,a=e.at[0];if(i===void 0||!a)return!0;let o=r(a[0],a[1]);if(!o.visible)return!1;let s=i/111.195,c=s/Math.max(.05,Math.cos(a[1]*Math.PI/180)),l=r(a[0],Math.min(89.9,a[1]+s)),u=r(a[0]+c,a[1]);return!l.visible||!u.visible?!1:Qe(Math.sqrt(Math.hypot(l.x-o.x,l.y-o.y)*Math.hypot(u.x-o.x,u.y-o.y)),t,n)}function jt(e,t){let n=t?.classOf?.(e);return!n||n.length===0?[]:[`feature`,`quiet`,`dim`].filter(e=>n.includes(e))}function Mt(e,t){let{categories:n,flat:r,zoom:i,seam:a,look:o}=t,s=r?`flat`:`globe`,c=new Set(o?.alwaysShow??[]),l=[];return e.forEach((e,t)=>{let u=c.has(e.id);if(!n.has(e.category)&&!u)return;let d=o?.tierOf?.(e)??e.tier;if(!et(d===e.tier?e:{...e,tier:d},i,s)&&(!u||i<Ye[s][d]-1e-6))return;let f=o?.rankOf?.(e)??Xe(e),p=e.area===void 0?t:-e.area,m=$e.includes(e.style)||o?.multiAnchor?.(e)===!0,h=o?.anchorsAt?.(e,i,r)??e.at;if(h.length===0)return;let g=m?[...h]:[h[0]];if(r&&e.split&&a!==null){let t=Pt(e.split,a,g);if(t.length===2){t.forEach((t,n)=>l.push({key:`${e.id}#${n+1}`,entry:e,rank:f,order:p,cands:t}));return}t.length===1&&(g=t[0])}l.push({key:e.id,entry:e,rank:f,order:p,cands:g})}),(o?.extra??[]).forEach((t,n)=>{if(t.show===!1||t.at.length===0||t.maxZoom!==void 0&&i>=t.maxZoom-1e-6||i<Ye[s][t.tier]-1e-6)return;let r=o?.rankOf?.(t)??Xe(t),a=t.fitKm===void 0?e.length+n:-t.fitKm;l.push({key:t.id,entry:t,rank:r,order:a,cands:[t.at[0]]})}),l}function Nt(e,t,n,r,i){let{flat:a,width:o,height:s}=i,c=i.shown===!0,l=at(c),u=[],d=[],f=e.entry.leader&&e.entry.leader.length>0?e.entry.leader.map((e,t)=>t):[-1];for(let p of e.cands){let m=r(p[0],p[1]);if(m.visible&&(a||it(m.facing??1,c)))for(let r of f){let a=i.pose?i.pose(p):null,[c,f]=a?[a.ox,a.oy]:gt(e.entry,r,n),h=a?a.W:t,g=a?a.H:n,_=m.x+c,v=m.y+f;if(_<-h||_>o+h||v<-g||v>s+g)continue;let y={l:_-h/2-wt,t:v-g/2-wt,r:_+h/2+wt,b:v+g/2+wt};if(i.edges){let e=l===0?y:Bt(y,-l);if(!i.edges.contains(e))continue}i.disk&&!Vt(i.disk,y,2+l)||r>=0&&(m.x<0||m.x>o||m.y<0||m.y>s)||(u.push(y),d.push({at:p,lead:r}))}}return{pts:d,boxes:u}}function Pt(e,t,n){let r=e[0],i=e[1];for(;i<=r;)i+=360;let a=t;for(;a<=r;)a+=360;for(;a>r+360;)a-=360;let o=e=>{let t=e;for(;t<r;)t+=360;for(;t>=r+360;)t-=360;return t},s=n[0]?.[1]??0;if(a>=i){let e=n.filter(e=>Math.abs(Et(e[0]-t))>=12);return[e.length>0?e:[...n]]}let c=[[r,a],[a,i]],l=[];for(let[e,t]of c){if(t-e<25)continue;let r=n.filter(n=>{let r=o(n[0]);return r>=e&&r<=t&&(e!==a||r-a>=12)&&(t!==a||a-r>=12)});l.push(r.length>0?r:[[Et((e+t)/2),s]])}return l}function Ft(e,t,n,r=0){let i=-e[0],a=-e[1],o=Math.hypot(i,a);if(o<1)return null;let s=Math.min(i===0?1/0:t/2/Math.abs(i),a===0?1/0:n/2/Math.abs(a)),c=Math.min(1,s)*o+2,l=o-r-c;if(l<4)return null;let u=i/o,d=a/o;return{x:t/2+u*c,y:n/2+d*c,length:l,angle:Math.atan2(d,u)*180/Math.PI}}function It(e,t,n,r,i=0){let a=Ft(t,n,r,i);if(!a)return[];let o=e.x+t[0]-n/2+a.x,s=e.y+t[1]-r/2+a.y,c=a.angle*Math.PI/180,l=Math.cos(c),u=Math.sin(c),d=[],f=Math.max(1,Math.ceil(a.length/4));for(let e=0;e<=f;e++){let t=a.length*e/f,n=o+l*t,r=s+u*t;d.push({l:n-2,t:r-2,r:n+2,b:r+2})}return d}function Lt(e,t,n,r,i){let a=Ft(t,n,r,i);a?(e.style.display=``,e.style.left=`${a.x.toFixed(1)}px`,e.style.top=`${a.y.toFixed(1)}px`,e.style.width=`${a.length.toFixed(1)}px`,e.style.transform=`rotate(${a.angle.toFixed(1)}deg)`):e.style.display=`none`}function Rt(e,t){let n=e.project(t.lon,t.lat);if(!Number.isFinite(n.x)||!Number.isFinite(n.y))return null;let r=Math.PI/180,i=t.lat*r,a=e=>{let n=Math.asin(Math.sin(i)*Math.cos(e));return[(t.lon*r+Math.atan2(Math.sin(e)*Math.cos(i),Math.cos(e)-Math.sin(i)*Math.sin(n)))/r,n/r]},o=0,s=Math.PI/2;for(let t=0;t<22;t++){let t=(o+s)/2,[n,r]=a(t);(e.project(n,r).facing??1)>0?o=t:s=t}let[c,l]=a(o),u=e.project(c,l),d=Math.hypot(u.x-n.x,u.y-n.y);return d>1?{cx:n.x,cy:n.y,r:d}:null}function zt(e){let t=e.projection,n=e.project(t.center.lon,t.center.lat),[r,i]=Be(t),a=e.project(r,i),o=Math.hypot(a.x-n.x,a.y-n.y);return Number.isFinite(o)&&o>1?{cx:n.x,cy:n.y,r:o}:null}function Bt(e,t){return{l:e.l+t,t:e.t+t,r:e.r-t,b:e.b-t}}function Vt(e,t,n=2){let r=(e.r-n)*(e.r-n);for(let[n,i]of[[t.l,t.t],[t.r,t.t],[t.l,t.b],[t.r,t.b]])if((n-e.cx)*(n-e.cx)+(i-e.cy)*(i-e.cy)>r)return!1;return!0}function Ht(e){let t=e.overlay.getBoundingClientRect(),n=(n,r)=>e.pick(t.left+n,t.top+r)!==null;return{contains:e=>n(e.l,e.t)&&n(e.r,e.t)&&n(e.l,e.b)&&n(e.r,e.b)}}function Ut(e){if(e.projection.wrapsY){let t=e.projection,n=e.project(t.centralLon,0),r=e.project(t.centralLon,90),i=Math.hypot(r.x-n.x,r.y-n.y)/(Math.PI/2),a=i*t.halfWidth,o=i*t.halfHeight;return{contains:e=>e.l>=n.x-a&&e.r<=n.x+a&&e.t>=n.y-o&&e.b<=n.y+o}}let t=e.projection.centralLon,n=[];for(let r=90;r>=-90;--r){let i=e.project(t-179.999,r),a=e.project(t+179.999,r);n.push({y:i.y,l:i.x,r:a.x})}let r=n[0].y,i=n[n.length-1].y,a=e=>{let t=0;for(;t<n.length-2&&n[t+1].y<e;)t++;let r=n[t],i=n[t+1];return{l:Math.max(r.l,i.l),r:Math.min(r.r,i.r)}};return{contains(e){if(e.t<r||e.b>i)return!1;let t=a(e.t),n=a(e.b);return e.l>=Math.max(t.l,n.l)&&e.r<=Math.min(t.r,n.r)}}}function Wt(e,t,n,r,i,a,o,s){let c=a.x-e,l=a.y-t,u=Math.hypot(c,l),d=u>1e-6?c/u:0,f=u>1e-6?l/u:0,p=Math.min(o,u);for(let a=0;a<=p+1e-9;a+=2){let o=e+d*a,c=t+f*a;if(s({l:o-n/2-i,t:c-r/2-i,r:o+n/2+i,b:c+r/2+i}))return{x:o,y:c};if(u<=1e-6)break}return null}function Gt(e,t,n,r){let i=t/2+n,a=r-t/2-n;if(e>=i&&e<=a)return e;if(i>a)return null;let o=e<i?i+1:a-1;return Math.abs(o-e)<=t+60?o:null}function Kt(e,t,n){return`translate(${(e-n.w/2).toFixed(1)}px, ${(t-n.h/2).toFixed(1)}px)`}function qt(e,t){return e.length===t.length&&e.every((e,n)=>Object.is(e,t[n]))}var Jt=class extends p{specs=[];entries=[];root=null;lift=.005;padding;maxVisible=1/0;filter=null;fit;avoidCache=null;registerObstacles;throttle;revision=0;laid=null;framePos=[];owed=!1;settleTimer=null;layoutCount=0;constructor(e=`annotations`,t={}){super(e),this.padding=t.padding??3,this.maxVisible=t.maxVisible??1/0,this.fit={view:t.view,avoid:t.avoid,maxShift:t.maxShift,exclusiveGroups:t.exclusiveGroups,deferred:t.deferred,blocked:t.blocked},this.registerObstacles=t.registerObstacles??!0,this.throttle=t.throttle??null}avoidBoxes(e){let t=this.ctx;if(!this.fit.avoid||!t)return[];let n=this.avoidCache;if(n&&e-n.at<300&&e>=n.at)return n.boxes;let r=t.overlay.getBoundingClientRect(),i=[];for(let e of this.fit.avoid())e.right-e.left<=0||e.bottom-e.top<=0||i.push({l:e.left-r.left,t:e.top-r.top,r:e.right-r.left,b:e.bottom-r.top});return this.avoidCache={at:e,boxes:i},i}setDensity(e,t=this.padding){this.maxVisible=e,this.padding=t,this.revision++,this.ctx?.requestRender()}setItems(e){this.specs=[...e].sort((e,t)=>(e.priority??5)-(t.priority??5)),this.build(),this.ctx?.requestRender()}setFilter(e){this.filter=e,this.revision++,this.ctx?.requestRender()}remeasure(){this.revision++;for(let e of this.entries)e.w=0,e.h=0;this.ctx?.requestRender()}getVisibleIds(){return this.entries.filter(e=>e.shown).map(e=>e.spec.id)}onAttach(e){this.root=document.createElement(`div`),this.root.className=`de-label-layer`,this.root.dataset.layer=this.id,this.root.dataset.obstacles=`registered`,e.overlay.appendChild(this.root),this.build()}onDetach(){this.settleTimer!==null&&clearTimeout(this.settleTimer),this.settleTimer=null,this.laid=null,this.ctx&&j(this.ctx.overlay).clear(this.id),this.root?.remove(),this.root=null,this.entries=[]}onVisibilityChange(e){this.root&&(this.root.style.display=e?``:`none`),this.laid=null,!e&&this.ctx&&j(this.ctx.overlay).clear(this.id)}build(){let e=this.root;if(!e)return;this.revision++;let t=new Map;for(let e of this.entries)t.set(e.spec.id,e);let n=e=>JSON.stringify([e.text,e.sub??``,e.className??``,e.data??{}]);this.entries=this.specs.map(e=>{let r=t.get(e.id);if(r&&n(r.spec)===n(e))return t.delete(e.id),{...r,spec:e};let i=document.createElement(`div`);i.className=e.className?`de-label ${e.className}`:`de-label`,i.dataset.annotation=e.id;for(let[t,n]of Object.entries(e.data??{}))i.dataset[t]=n;let a=document.createElement(`span`);if(a.textContent=e.text,i.appendChild(a),e.sub){let t=document.createElement(`small`);t.textContent=e.sub,i.appendChild(t)}return i.style.visibility=`hidden`,{spec:e,el:i,w:0,h:0,shown:!1,dx:0,dy:0}});for(let e of t.values())e.el.remove();e.replaceChildren(...this.entries.map(e=>e.el))}onFrame(e){let t=this.ctx;t&&this.visible&&(this.throttle?this.throttledFrame(t,this.throttle):this.layout(t))}throttledFrame(e,t){let n=performance.now(),r=[];for(let t of this.entries){let n=e.project(t.spec.lon,t.spec.lat,t.spec.lift??this.lift);r.push(n.x,n.y,+!!n.visible)}let i=this.avoidBoxes(n).map(e=>`${e.l},${e.t},${e.r},${e.b}`),a=[this.revision,e.morph,e.overlay.clientWidth,e.overlay.clientHeight,t.key?.()??``,...i].join(`|`),o=qt(r,this.framePos);this.framePos=r;let s=this.laid,c=s!==null&&s.key===a;if(c&&!this.owed&&qt(r,s.pos))return;if(c&&!o&&n>=s.at&&n-s.at<t.intervalMs){this.follow(e,r),this.owed=!0,this.settleTimer??=setTimeout(()=>{this.settleTimer=null,this.owed&&this.ctx?.requestRender()},Math.ceil(t.intervalMs-(n-s.at)));return}let l=this.owed&&o,u=l?this.look():``;this.layout(e),this.laid={at:n,key:a,pos:r},this.owed=!1,this.settleTimer!==null&&clearTimeout(this.settleTimer),this.settleTimer=null,l&&this.look()!==u&&t.onSettled?.()}look(){return this.entries.map(e=>e.shown?`${e.spec.id}:${e.el.style.transform}`:``).join(`|`)}follow(e,t){let n=[],r=this.padding;this.entries.forEach((e,i)=>{if(!e.shown)return;if(t[i*3+2]===0){e.el.style.visibility=`hidden`,e.shown=!1;return}let a=t[i*3]+e.dx,o=t[i*3+1]+e.dy;e.el.style.transform=Kt(a,o,e),n.push({l:a-e.w/2-r,t:o-e.h/2-r,r:a+e.w/2+r,b:o+e.h/2+r})}),this.registerObstacles&&j(e.overlay).set(this.id,n)}layout(e){this.layoutCount++;let t=[],n=this.padding,r=0,i=e.overlay.clientWidth,a=e.overlay.clientHeight;for(let e of this.entries)e.w===0&&(e.w=e.el.offsetWidth,e.h=e.el.offsetHeight);let o=e.morph>=.5,s=this.fit.view&&!o&&e.morph<.02?Rt(e,this.fit.view()):null,c=this.fit.view!==void 0&&e.morph>=.02&&e.morph<.98,l=this.avoidBoxes(performance.now()),u=new Set,d=this.fit.deferred,f=d?[...this.entries.filter(e=>!d(e.spec)),...this.entries.filter(e=>d(e.spec))]:this.entries,p=this.fit.exclusiveGroups===!0;for(let o of f){let d=e.project(o.spec.lon,o.spec.lat,o.spec.lift??this.lift),f=d.visible&&(this.filter===null||this.filter(o.spec));f&&!o.spec.always&&!o.spec.uncapped&&r>=this.maxVisible&&(f=!1),f&&(o.spec.fallback||p)&&o.spec.group&&u.has(o.spec.group)&&(f=!1);let[m,h]=o.spec.offset??[0,0],g=d.x+m,_=d.y+h;f&&!o.spec.always&&c&&(f=!1);let v=this.fit.blocked,y={x:g,y:_},b=!1;if(f&&!o.spec.always&&(s||l.length>0)){let e=e=>(!s||Vt(s,e))&&!l.some(t=>e.l<t.r&&e.r>t.l&&e.t<t.b&&e.b>t.t)&&!(v&&v(o.spec,e,y));b=!0;let t=s?{x:s.cx,y:s.cy}:{x:g,y:_},n=s?this.fit.maxShift?.(o.w,o.h)??o.w/2+o.h:0,r=Wt(g,_,o.w,o.h,0,t,n,e);r?(g=r.x,_=r.y):f=!1}if(f&&o.spec.keepInStage){let e=Gt(g,o.w,n,i);e===null?f=!1:g=e}let x={l:g-o.w/2-n,t:_-o.h/2-n,r:g+o.w/2+n,b:_+o.h/2+n};if(f&&!o.spec.always&&(x.l<0||x.t<0||x.r>i||x.b>a)&&(f=!1),f&&!o.spec.always&&!b&&v?.(o.spec,{l:g-o.w/2,t:_-o.h/2,r:g+o.w/2,b:_+o.h/2},y)&&(f=!1),f&&!o.spec.always){for(let e of t)if(x.l<e.r&&x.r>e.l&&x.t<e.b&&x.b>e.t){f=!1;break}}f&&(t.push(x),!o.spec.always&&!o.spec.uncapped&&r++,o.spec.group&&u.add(o.spec.group),o.dx=g-d.x,o.dy=_-d.y,o.el.style.transform=Kt(g,_,o)),f!==o.shown&&(o.el.style.visibility=f?`visible`:`hidden`,o.shown=f)}this.registerObstacles&&j(e.overlay).set(this.id,t)}};function Yt(e,t,n=1){return{color:t.color,haloColor:t.haloColor??`#ffffff`,haloOpacity:t.haloOpacity??.92,width:e,haloExtra:2.2,tooth:{halfBase:(1.55*e+.6)*n,height:(2.6*e+.8)*n,spacingPx:(7.5*e+6)*n}}}var Xt=.15;function Zt(e,t,n=Xt){let r=Math.floor(Math.log2(Math.max(e,1e-6)));if(t===null)return r;let i=2**t/(1+n),a=2**(t+1)*(1+n);return e>=i&&e<a?t:r}function Qt(e,t){return t/2**(e+.5)}function $t(e,t,n){let r=[];return n>0&&e.forEach((e,i)=>{let a=t[i],o=e.length/2;for(let e=0;e+1<o;e++){let t=a[e],o=a[e+1],s=o-t;if(!(s>1e-12))continue;let c=Math.ceil((t-n/2)/n-1e-9);for(;;c++){let a=n/2+c*n;if(!(a<t-1e-12)){if(a>=o)break;r.push({part:i,seg:e,t:(a-t)/s})}}}}),r}function en(e,t,n=0){let r=[[-e,0],[e,0],[0,t]];if(n<=0)return r;let i=Math.hypot(e,t),a=e*t/(e+i),o=(a+n)/a;return r.map(([e,t])=>[e*o,a+(t-a)*o])}var tn=`
  ${u}
  attribute vec4 aA;      // 齒所在小段的起點：相對經度、緯度（弧度）、平面座標
  attribute vec4 aB;      // 終點
  attribute float aT;     // 段內位置
  attribute vec2 aCorner; // 這個角在（沿線、法線）的位置（CSS 像素）；法線正向已含左右側
  uniform vec2 uResolution;
  uniform float uPixelRatio;
  uniform float uLift;
  void main() {
    mat4 mvp = projectionMatrix * modelViewMatrix;
    vec4 c0 = mvp * vec4(morphPos(aA.xy, aA.zw, uLift), 1.0);
    vec4 c1 = mvp * vec4(morphPos(aB.xy, aB.zw, uLift), 1.0);
    vec2 halfRes = uResolution * 0.5;
    vec2 s0 = c0.xy / c0.w * halfRes;
    vec2 s1 = c1.xy / c1.w * halfRes;
    vec2 d = s1 - s0;
    float len = length(d);
    vec2 dir = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x); // 畫面座標 y 朝上：逆時針轉 90 度＝前進方向的左側
    vec2 s = mix(s0, s1, aT) + (dir * aCorner.x + nrm * aCorner.y) * uPixelRatio;
    vec4 c = mix(c0, c1, aT);
    gl_Position = vec4(s / halfRes * c.w, c.z, c.w);
  }
`,nn=`
  uniform vec4 uColor;
  void main() {
    gl_FragColor = uColor;
    #include <colorspace_fragment>
  }
`,rn=class{mesh;geometry;material;count=0;constructor(e,t,n,r){let i=new f(n);this.material=new c({uniforms:{uMorph:e.uMorph,uLiftCut:e.uLiftCut,uResolution:e.uResolution,uPixelRatio:e.uPixelRatio,uLift:{value:t},uColor:{value:new w(i.r,i.g,i.b,r)}},vertexShader:tn,fragmentShader:nn,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.geometry=new o,this.mesh=new O(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1}set(e,t,r){this.geometry.dispose();let i=new o,s=e.length*3,c=new Float32Array(Math.max(1,s)*4),l=new Float32Array(Math.max(1,s)*4),u=new Float32Array(Math.max(1,s)),d=new Float32Array(Math.max(1,s)*2);e.forEach((e,n)=>{let i=e.a[0]*A,a=e.a[1]*A,o=e.b[0]*A,s=e.b[1]*A;for(let f=0;f<3;f++){let p=(n*3+f)*4;c[p]=i,c[p+1]=a,r.forwardRad(i,a,c,p+2),l[p]=o,l[p+1]=s,r.forwardRad(o,s,l,p+2),u[n*3+f]=e.t,d[(n*3+f)*2]=t[f][0],d[(n*3+f)*2+1]=t[f][1]*e.sign}}),i.setAttribute(`aA`,new n(c,4)),i.setAttribute(`aB`,new n(l,4)),i.setAttribute(`aT`,new n(u,1)),i.setAttribute(`aCorner`,new n(d,2)),i.setDrawRange(0,s),i.boundingSphere=new y(new a,10),this.geometry=i,this.mesh.geometry=i,this.count=e.length,this.mesh.visible=s>0}dispose(){this.geometry.dispose(),this.material.dispose()}},an=class extends p{specs=[];style;lift;haloLine=null;line=null;haloTeeth=null;teeth=null;cut=[];cutFor=null;level=null;bases=[];stats={toothBuildMs:0,toothBuilds:0,lineBuildMs:0};constructor(e,t,n={}){super(e),this.style=t,this.lift=n.lift??.004}setTooth(e){this.style={...this.style,tooth:{...e}},this.ctx&&(this.buildTeeth(),this.ctx.requestRender())}setLines(e){this.specs=e.filter(e=>e.points.length>=2),this.cutFor=null,this.rebuild()}get toothCount(){return this.teeth?.count??0}get toothLevel(){return this.level}toothPoints(){let e=this.ctx?.projection.centralLon??0;return this.bases.map(([t,n])=>[((t+e+180)%360+360)%360-180,n])}maxFlatSegmentLength(){return this.line?.maxFlatSegmentLength()??0}onAttach(e){let t=this.style;this.haloLine=new P(e.uniforms,{color:t.haloColor,width:t.width+t.haloExtra,opacity:t.haloOpacity,cap:`round`},{lift:this.lift}),this.line=new P(e.uniforms,{color:t.color,width:t.width,cap:`round`},{lift:this.lift}),this.haloTeeth=new rn(e.uniforms,this.lift,t.haloColor,t.haloOpacity),this.teeth=new rn(e.uniforms,this.lift,t.color,1),this.haloLine.mesh.renderOrder=0,this.haloTeeth.mesh.renderOrder=1,this.line.mesh.renderOrder=2,this.teeth.mesh.renderOrder=3,e.group.add(this.haloLine.mesh,this.haloTeeth.mesh,this.line.mesh,this.teeth.mesh),this.cutFor=null,this.level=null,this.rebuild()}onDetach(){this.haloLine?.dispose(),this.line?.dispose(),this.haloTeeth?.dispose(),this.teeth?.dispose(),this.haloLine=this.line=null,this.haloTeeth=this.teeth=null,this.cut=[],this.cutFor=null}onProjectionChange(){this.rebuild()}onFrame(e){let t=this.ctx;if(!t||!this.teeth)return;let n=Zt(this.pxPerRad(t),this.level);n!==this.level&&(this.level=n,this.buildTeeth(),t.requestRender())}pxPerRad(e){let t=e.uniforms;return t.uDashScale.value/Math.max(t.uPixelRatio.value,1e-6)}rebuild(){let e=this.ctx;if(!e||!this.line||!this.haloLine)return;let t=e.projection,n=performance.now();if(this.cutFor!==t){if(this.cutFor&&this.cutFor.centralLon===t.centralLon)this.line.reproject(t),this.haloLine.reproject(t);else{this.cut=this.specs.map(e=>{let n=g(e.points,.5,`lonlat`),{parts:r,distances:i}=le(n,t.centralLon,ee(n));return{parts:r,distances:i,side:e.side}});let e=this.cut.flatMap(e=>e.parts),n=this.cut.flatMap(e=>e.distances);this.line.setParts(e,t,{distances:n}),this.haloLine.setParts(e,t,{distances:n})}this.cutFor=t}this.stats.lineBuildMs=performance.now()-n,this.level=Zt(this.pxPerRad(e),this.level),this.buildTeeth(),e.requestRender()}buildTeeth(){let e=this.ctx;if(!e||!this.teeth||!this.haloTeeth||this.level===null)return;let t=performance.now(),n=this.style,r=Qt(this.level,n.tooth.spacingPx),i=[];for(let e of this.cut){if(!e.side)continue;let t=e.side===`L`?1:-1;for(let n of $t(e.parts,e.distances,r)){let r=e.parts[n.part],a=n.seg*2;i.push({a:[r[a],r[a+1]],b:[r[a+2],r[a+3]],t:n.t,sign:t})}}this.bases=i.map(e=>[e.a[0]+(e.b[0]-e.a[0])*e.t,e.a[1]+(e.b[1]-e.a[1])*e.t]);let a=e.projection;this.teeth.set(i,en(n.tooth.halfBase,n.tooth.height),a),this.haloTeeth.set(i,en(n.tooth.halfBase,n.tooth.height,n.haloExtra/2),a),this.stats.toothBuildMs=performance.now()-t,this.stats.toothBuilds++}};function on(e){e.requestFlowFrame?e.requestFlowFrame():e.requestRender()}var I=Math.PI/180;function sn(e,t){let n=Math.cos((e[1]+t[1])/2*I);return Math.hypot((t[0]-e[0])*n,t[1]-e[1])}function cn(e,t=1){let n=e.length;if(n<2)return e.map(e=>[e[0],e[1]]);let r=[],i=t=>e[Math.max(0,Math.min(n-1,t))];for(let e=0;e<n-1;e++){let a=i(e-1),o=i(e),s=i(e+1),c=i(e+2),l=Math.max(1,Math.ceil(sn(o,s)/t));for(let e=0;e<l;e++){let t=e/l;if(n===2){r.push([o[0]+(s[0]-o[0])*t,o[1]+(s[1]-o[1])*t]);continue}let i=t*t,u=i*t,d=(e,n,r,a)=>.5*(2*n+(r-e)*t+(2*e-5*n+4*r-a)*i+(3*n-e-3*r+a)*u);r.push([d(a[0],o[0],s[0],c[0]),d(a[1],o[1],s[1],c[1])])}}let a=e[n-1];return r.push([a[0],a[1]]),r}function ln(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+sn(e[n-1],e[n]));return t}function un(e,t,n){let r=t[t.length-1]??0;if(n<=0||e.length<2)return e[0];if(n>=r)return e[e.length-1];let i=0,a=t.length-1;for(;a-i>1;){let e=i+a>>1;t[e]<=n?i=e:a=e}let o=e[i],s=e[a],c=t[a]-t[i],l=c>0?(n-t[i])/c:0;return[o[0]+(s[0]-o[0])*l,o[1]+(s[1]-o[1])*l]}function dn(e,t,n){let r=t*I,i=e[1]+Math.cos(r)*n,a=Math.max(.05,Math.cos((e[1]+i)/2*I));return[e[0]+Math.sin(r)*n/a,i]}function fn(e,t){let n=ln(e),r=n[n.length-1]??0,i=t.width/2,a=t.headLength??t.width*1.7,o=Math.min(a,r*(t.maxHeadFraction??.55)),s=(t.headWidth??t.width*2.1)/2;t.shrinkHead&&o<a&&a>0&&(s=Math.max(Math.min(s,i*1.6),o/a*s));let c=t.taper??1,l=Math.max(r-o,1e-6),u=[];for(let e of[...t.midHeads??[]].sort((e,t)=>e-t)){if(!(e-o>=o*1.5&&e<=l-o*1.5))continue;let t=u[u.length-1];t!==void 0&&e-o<t+o||u.push(e)}let d=e=>u.some(t=>e>t-o+1e-9&&e<t-1e-9),f=[];for(let t=0;t<e.length;t++){let r=n[t];r<l-1e-9&&!d(r)&&f.push({p:e[t],s:r})}for(let t of u)f.push({p:un(e,n,t-o),s:t-o}),f.push({p:un(e,n,t),s:t});f.sort((e,t)=>e.s-t.s);let p=un(e,n,l);f.push({p,s:l});let m=e[e.length-1],h=e=>{let t=f[Math.max(0,e-1)].p,n=e+1<f.length?f[e+1].p:m,r=f[e].p[1],i=Math.max(.05,Math.cos(r*I)),a=(n[0]-t[0])*i,o=n[1]-t[1],s=Math.hypot(a,o)||1;return[-o/s,a/s,i]},g=(e,t,n)=>[e[0]+t[0]*n/t[2],e[1]+t[1]*n],_=[],v=[],y=[],b=[],x=[],S=[],C=[],w=[],T=1e3,E=e=>i*(c+(1-c)*(e/l));f.forEach((e,t)=>{let n=h(t),r=E(e.s),a=g(e.p,n,r),o=g(e.p,n,-r);if(_.push(a,o),v.push(e.s,e.s),y.push(r,-r),b.push([0,2*r,T,i],[2*r,0,T,i]),S.push(!1,!1),C.push(a),w.push(o),t>0&&!d((f[t-1].s+e.s)/2)){let e=t*2;x.push(e-2,e-1,e,e-1,e+1,e)}});let D=(e,t,n,r)=>{let i=Math.max(.05,Math.cos(r*I)),a=e[0]*i,o=t[0]*i,s=n[0]*i,c=Math.hypot(s-o,n[1]-t[1])||1e-9;return Math.abs((s-o)*(t[1]-e[1])-(o-a)*(n[1]-t[1]))/c},O=(e,t,n,r,a)=>{let o=g(e,t,s),c=g(e,t,-s),l=e[1],u=D(o,c,n,l),d=D(c,o,n,l),f=D(n,o,c,l),p=(e,t)=>({p:[(e.p[0]+t.p[0])/2,(e.p[1]+t.p[1])/2],s:(e.s+t.s)/2,a:(e.a+t.a)/2,b:[(e.b[0]+t.b[0])/2,(e.b[1]+t.b[1])/2,(e.b[2]+t.b[2])/2]}),m=(e,t,n,r)=>{if(r===0){let r=_.length;for(let r of[e,t,n])_.push(r.p),v.push(r.s),y.push(r.a),b.push([r.b[1]*d,r.b[0]*u,r.b[2]*f,i]),S.push(!0);x.push(r,r+1,r+2);return}let a=p(e,t),o=p(t,n),s=p(n,e);m(e,a,s,r-1),m(a,t,o,r-1),m(s,o,n,r-1),m(a,o,s,r-1)};return m({p:o,s:r,a:s,b:[1,0,0]},{p:c,s:r,a:-s,b:[0,1,0]},{p:[n[0],n[1]],s:a,a:0,b:[0,0,1]},3),{hl:o,hr:c}};for(let e of u){let t=f.findIndex(t=>Math.abs(t.s-(e-o))<1e-9),n=f.findIndex(t=>Math.abs(t.s-e)<1e-9);if(t<0||n<0)continue;let r=f[t].p,a=f[n].p,{hl:c,hr:l}=O(r,h(t),a,e-o,e),u=E(e);if(s<=u)continue;let d=1-u/s,p=e-o+d*o,m=h(n);for(let t of[1,-1]){let n=t>0?c:l,r=[n[0]+d*(a[0]-n[0]),n[1]+d*(a[1]-n[1])],o=g(a,m,t*u),s=_.length;_.push(r,o,[a[0],a[1]]),v.push(p,e,e),y.push(t*u,t*u,0),b.push([0,0,T,i],[0,D(o,r,a,a[1]),T,i],[u,0,T,i]),S.push(!0,!0,!0),x.push(s,s+1,s+2)}}let{hl:ee,hr:k}=O(p,h(f.length-1),m,l,r);return{vertices:_,along:v,across:y,edge:b,indices:x,head:S,midHeads:u,outline:[...C,ee,[m[0],m[1]],k,...w.reverse(),C[0]],length:r}}function pn(e){let t=(e.insetDeg??2.4)*I,n=e.bottom??.014,r=Math.max(n+.01,e.top),i=Math.max(n+.01,e.topDown??e.top),a=Math.sign(e.downLat-e.upLat)||1,o=e.upLat*I+t*a,s=e.downLat*I-t*a,c=Math.min(.42*(Math.min(r,i)-n),.3*Math.abs(s-o)),l=[[s,n],[o,n],[o,r],[s,i]],u=e.step??.006,d=[],f=[];for(let e=0;e<4;e++){let t=l[(e+3)%4],n=l[e],r=l[(e+1)%4],i=(e,t)=>{let n=t[0]-e[0],r=t[1]-e[1],i=Math.hypot(n,r)||1;return[n/i,r/i]},a=i(n,t),o=i(n,r),s=[n[0]+a[0]*c,n[1]+a[1]*c],p=[n[0]+o[0]*c,n[1]+o[1]*c];for(let e=0;e<10;e++){let t=e/10,r=1-t;d.push([r*r*s[0]+2*r*t*n[0]+t*t*p[0],r*r*s[1]+2*r*t*n[1]+t*t*p[1]])}f.push(d.length);let m=[r[0]-o[0]*c,r[1]-o[1]*c],h=Math.hypot(m[0]-p[0],m[1]-p[1]),g=Math.max(1,Math.ceil(h/u));for(let e=0;e<g;e++){let t=e/g;d.push([p[0]+(m[0]-p[0])*t,p[1]+(m[1]-p[1])*t])}}d.push([d[0][0],d[0][1]]);let p=[0];for(let e=1;e<d.length;e++)p.push(p[e-1]+Math.hypot(d[e][0]-d[e-1][0],d[e][1]-d[e-1][1]));let m=d.map((e,t)=>{let n=d[Math.max(0,t-1)],r=d[Math.min(d.length-1,t+1)],i=r[0]-n[0],a=r[1]-n[1];return a/(Math.hypot(i,a)||1)}),h=(p[f[0]]+p[f[1]-10])/2,g=(p[f[1]]+p[f[2]-10])/2,_=(p[f[2]]+p[f[3]-10])/2,v=(p[f[3]]+p[p.length-1])/2;return{points:d.map(([e,t])=>[e/I,t]),along:p,vertical:m,legMid:{surface:h,rising:g,aloft:_,sinking:v},center:[(o+s)/2/I,(n+(r+i)/2)/2],length:p[p.length-1]}}function mn(e,t){let n=e.points.map(([e,t])=>[e*I,t]),r=n.length,i=0;for(let e=0;e+1<r;e++)i+=n[e][0]*n[e+1][1]-n[e+1][0]*n[e][1];let a=i>0,o=t/2,s=[],c=[],l=[];for(let e=0;e<r;e++){let t=n[e===0?r-2:e-1],i=n[e===r-1?1:e+1],u=i[0]-t[0],d=i[1]-t[1],f=Math.hypot(u,d)||1,p=(a?d:-d)/f,m=(a?-u:u)/f,h=n[e];s.push([(h[0]-p*o)/I,h[1]-m*o]),c.push([(h[0]+p*o)/I,h[1]+m*o]),l.push(m)}return{inner:s,outer:c,outwardUp:l}}var hn={edgeColor:h.line,edgeScale:3};function gn(e,t){return t!==null&&e.some(e=>e.id===t)?e.map(e=>e.id===t?{...e,...hn}:e):e}function _n(e,t,n){if(!(t>0)||!(e>0))return[];let r=Math.max(0,Math.floor((e-t/2)/t)),i=[];for(let t=1;t<=r;t++)i.push(e*t/(r+1)+n/2);return i}var vn=`
  ${u}
  attribute vec2 lonlat;
  attribute vec2 flatPos;
  attribute vec4 aColor;
  attribute vec4 aEdgeColor; // rgb、細邊寬度的倍數
  attribute vec4 aFlow; // 沿線距離（度）、離中心線的距離（度）、尾端閃亮（0 或 1）、沿線比例（0 尾端到 1 尖端）
  attribute vec4 aEdge; // 到左緣、右緣、根部邊的距離（度），箭身在根部的半寬
  attribute vec2 aStripe; // 中央細線：種類（0 無、1 長虛線、2 短點）、一節的長度（度）
  attribute vec2 aDash; // 間斷的箭身：1 表示這個頂點在要間斷的箭身上（箭頭部分是 0）、一節的長度（度）
  uniform float uLift;
  uniform vec2 uOffset;      // 陰影：往螢幕右下錯開（裝置像素）
  uniform vec2 uResolution;
  varying vec4 vColor;
  varying vec4 vEdgeColor;
  varying vec4 vFlow;
  varying vec4 vEdge;
  varying float vRel;
  varying vec2 vStripe;
  varying vec2 vDash;
  void main() {
    vStripe = aStripe;
    vDash = aDash;
    vColor = aColor;
    vEdgeColor = aEdgeColor;
    vFlow = aFlow;
    vEdge = aEdge;
    vRel = lonlat.x;
    vec4 p = projectionMatrix * modelViewMatrix * vec4(morphPos(lonlat, flatPos, uLift), 1.0);
    p.xy += uOffset / uResolution * 2.0 * p.w;
    gl_Position = p;
  }
`,yn=`
  uniform float uPixelRatio;
  varying vec4 vColor;
  varying vec4 vEdgeColor;
  varying vec4 vFlow;
  varying vec4 vEdge;
  varying float vRel;
  float edgePx() {
    float l = vEdge.x / max(fwidth(vEdge.x), 1e-6);
    float r = vEdge.y / max(fwidth(vEdge.y), 1e-6);
    float d = min(l, r);
    // 箭頭根部那條邊只有伸出箭身之外的兩段是外框
    if (abs(vFlow.y) > vEdge.w * 0.98) d = min(d, vEdge.z / max(fwidth(vEdge.z), 1e-6));
    return d / uPixelRatio;
  }
  // 填色由尾到頭漸濃：尾端幾乎透明，到箭身四分之三處達到實色
  float ramp() {
    return mix(0.06, 1.0, smoothstep(0.0, 0.78, vFlow.w));
  }
  // 間斷的箭身（修正包 E1）：一節裡前 DASH_DUTY 是短劃、其餘是空隙。回傳到短劃兩端的距離（CSS 像素），
  // 不在間斷箭身上回傳很大的值；落在空隙裡回傳負值（呼叫端丟掉）。
  const float DASH_DUTY = 0.58;
  float dashEndPx(vec2 dash) {
    if (dash.x < 0.5) return 1e4;
    float ph = fract(vFlow.x / max(dash.y, 1e-4));
    if (ph > DASH_DUTY) return -1.0;
    float d = min(ph, DASH_DUTY - ph) * dash.y;
    return d / max(fwidth(vFlow.x), 1e-6) / uPixelRatio;
  }
`,bn=`
  uniform float uTime;   // 秒；流動的條紋用
  uniform float uFlow;   // 1 表示播放流動
  uniform float uPulse;  // 0 到 1：尾端閃亮的強度
  uniform float uEdgeWidth; // 細邊（CSS 像素）
  varying vec2 vStripe;
  varying vec2 vDash;
  ${yn}
  void main() {
    // 超出平面圖左右邊界的部分交給另一份（經度差 360 度）去畫
    if (abs(vRel) > 3.14159265) discard;
    float dashEnd = dashEndPx(vDash);
    if (dashEnd < 0.0) discard;
    vec3 c = vColor.rgb;
    float ramp = ramp();
    float a = vColor.a * ramp;
    // 流動：一道道柔和的亮帶朝箭頭方向掃過（中央略為超前，成淺淺的弧形），沒有硬邊
    float phase = fract((vFlow.x - abs(vFlow.y) * 0.35) / 5.5 - uTime * 0.55);
    float sheen = exp(-pow((phase - 0.5) / 0.08, 2.0));
    c = mix(c, vec3(1.0), sheen * 0.2 * uFlow * ramp);
    // 細邊：同色系深一階，跟著填色一起由尾到頭漸濃
    // 間斷箭身的每一節兩端也畫細邊
    float e = min(edgePx(), dashEnd);
    float lw = uEdgeWidth * vEdgeColor.a;
    float line = 1.0 - smoothstep(lw - 0.5, lw + 0.5, e);
    c = mix(c, vEdgeColor.rgb, line);
    a = max(a, line * min(1.0, ramp * 1.15) * 0.95);
    // 中央的白色細線（涼流長虛線、寒流短點）：線寬以螢幕像素計，只畫在箭身（箭頭部分不畫）
    if (vStripe.x > 0.5 && abs(vFlow.y) <= vEdge.w * 1.01) {
      float acrossPx = abs(vFlow.y) / max(fwidth(vFlow.y), 1e-7) / uPixelRatio;
      float onLine = 1.0 - smoothstep(0.7, 1.7, acrossPx);
      float duty = vStripe.x < 1.5 ? 0.62 : 0.4;
      float ph = fract(vFlow.x / max(vStripe.y, 1e-4));
      float seg = smoothstep(0.0, 0.06, ph) * (1.0 - smoothstep(duty - 0.06, duty, ph));
      c = mix(c, vec3(1.0), onLine * seg * 0.92);
    }
    // 尾端（來向）閃亮
    // 黃色和藍色箭頭各半混合會變成灰色，所以閃亮時幾乎整個換成亮黃
    float tail = vFlow.z * (1.0 - smoothstep(4.0, 7.0, vFlow.x));
    float glow = clamp(tail * uPulse * 1.25, 0.0, 1.0);
    c = mix(c, vec3(1.0, 0.84, 0.0), glow);
    a = mix(a, 1.0, glow);
    // 幾乎透明的部分不寫深度，陰影才透得出來
    if (a < 0.02) discard;
    gl_FragColor = vec4(c, a);
    #include <colorspace_fragment>
  }
`,xn=`
  uniform vec3 uShadowColor;
  uniform float uShadowAlpha;
  uniform float uSoft;  // 柔邊寬度（CSS 像素）
  varying vec2 vDash;
  ${yn}
  void main() {
    if (abs(vRel) > 3.14159265) discard;
    float dashEnd = dashEndPx(vDash);
    if (dashEnd < 0.0) discard;
    float soft = smoothstep(0.0, uSoft, min(edgePx(), dashEnd));
    float a = uShadowAlpha * soft * ramp() * vColor.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(uShadowColor, a);
    #include <colorspace_fragment>
  }
`,Sn=class extends p{specs=[];geometry=null;material=null;shadowMaterial=null;mesh=null;shadowMesh=null;lift;edgeWidth;shadow;shadowScale=1;widthScale=1;flowing=!1;hasFlash=!1;startTime=-1;flashStart=-1;constructor(e=`block-arrows`,t={}){super(e),this.lift=t.lift??.003,this.edgeWidth=t.edgeWidth??.9,this.shadow=t.shadow??.24}setArrows(e){this.specs=[...e],this.rebuild()}getArrows(){return this.specs}setFlowing(e){e!==this.flowing&&(this.flowing=e,this.material&&(this.material.uniforms.uFlow.value=+!!e),this.ctx?.requestRender())}setEdgeWidth(e){this.edgeWidth=e,this.material&&(this.material.uniforms.uEdgeWidth.value=e),this.ctx?.requestRender()}setShadowScale(e){this.shadowScale=e,this.applyShadow(),this.ctx?.requestRender()}setWidthScale(e){let t=Number.isFinite(e)&&e>0?e:1;Math.abs(t-this.widthScale)<1e-6||(this.widthScale=t,this.rebuild())}getWidthScale(){return this.widthScale}triangleCount(){return this.geometry?(this.geometry.getIndex()?.count??0)/3:0}applyShadow(){let e=this.ctx;if(!e||!this.shadowMaterial)return;let t=e.uniforms.uPixelRatio.value,n=this.shadowMaterial.uniforms;n.uOffset.value.set(1.2*t*this.shadowScale,-3.2*t*this.shadowScale),n.uSoft.value=5*this.shadowScale}onAttach(e){this.material=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uResolution:e.uniforms.uResolution,uPixelRatio:e.uniforms.uPixelRatio,uLift:{value:this.lift},uOffset:{value:new t(0,0)},uTime:{value:0},uFlow:{value:+!!this.flowing},uPulse:{value:0},uEdgeWidth:{value:this.edgeWidth}},vertexShader:vn,fragmentShader:bn,transparent:!0,depthWrite:!0,depthTest:!0,side:2}),this.shadowMaterial=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uResolution:e.uniforms.uResolution,uPixelRatio:e.uniforms.uPixelRatio,uLift:{value:this.lift*.8},uOffset:{value:new t(0,0)},uShadowColor:{value:new f(`#1f2a36`)},uShadowAlpha:{value:this.shadow},uSoft:{value:4}},vertexShader:vn,fragmentShader:xn,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.rebuild()}onDetach(){this.geometry?.dispose(),this.material?.dispose(),this.shadowMaterial?.dispose(),this.geometry=null,this.material=null,this.shadowMaterial=null,this.mesh=null,this.shadowMesh=null}onProjectionChange(){this.rebuild()}onFrame(e){if(!this.material||!this.ctx||(this.applyShadow(),!this.flowing&&!this.hasFlash))return;this.startTime<0&&(this.startTime=e.time);let t=(e.time-this.startTime)/1e3;this.material.uniforms.uTime.value=t,this.hasFlash&&this.flashStart<0&&(this.flashStart=e.time);let n=0;if(this.hasFlash){let t=((e.time-this.flashStart)/1200%1+1)%1;n=this.flowing?t<.58?1:.15:1}this.material.uniforms.uPulse.value=n,(this.flowing||this.hasFlash)&&this.hasGeometry()&&on(this.ctx)}hasGeometry(){return this.triangleCount()>0}rebuild(){let e=this.ctx;if(!e||!this.material||!this.shadowMaterial)return;let t=e.projection,r=[],i=[],s=[],c=[],l=[],u=[],d=[],p=[],m=new f,h=new f,g=new f,_=this.hasFlash;this.hasFlash=!1;for(let e of this.specs){if(e.points.length<2)continue;let n=e.points.length>2?cn(e.points,1):cn(e.points,2),a=this.widthScale,o=(e.headLength??e.width*1.7)*a,f;if(e.midHeadSpacing){let t=ln(n);f=_n(t[t.length-1]??0,e.midHeadSpacing,o)}let _=fn(n,{...e,width:e.width*a,headWidth:(e.headWidth??e.width*2.1)*a,headLength:o,midHeads:f}),v=e.opacity??.62;m.set(e.color),h.set(e.southColor??e.color),g.set(e.edgeColor??e.color),e.flashTail&&(this.hasFlash=!0);let y=Math.max(_.length,1e-6),b=e.stripe===`dash`?1:e.stripe===`dot`?2:0,x=e.width*a*(b===1?1.5:.7),S=e.width*a*1.9,C=_.vertices[0][0],w=t.relativeLon(C),T=1/0,E=-1/0,D=_.vertices.map(e=>{let t=w+(e[0]-C);return t<T&&(T=t),t>E&&(E=t),t}),O=[0];E>180&&O.push(-360),T<-180&&O.push(360);for(let t of O){let n=r.length/2;_.vertices.forEach((n,a)=>{r.push((D[a]+t)*A,n[1]*A);let o=e.southColor&&n[1]<0?h:m;i.push(o.r,o.g,o.b,v),s.push(g.r,g.g,g.b,e.edgeScale??1),c.push(_.along[a],_.across[a],+!!e.flashTail,e.gradient===!1?1:_.along[a]/y),l.push(..._.edge[a]),u.push(_.head[a]?0:b,x),d.push(e.dashed&&!_.head[a]?1:0,S)});for(let e of _.indices)p.push(n+e)}}this.geometry?.dispose();let v=new o,b=new Float32Array(r),x=new Float32Array(b.length);for(let e=0;e<b.length;e+=2)t.forwardRad(b[e],b[e+1],x,e);v.setAttribute(`position`,new n(new Float32Array(b.length/2*3),3)),v.setAttribute(`lonlat`,new n(b,2)),v.setAttribute(`flatPos`,new n(x,2)),v.setAttribute(`aColor`,new n(new Float32Array(i),4)),v.setAttribute(`aEdgeColor`,new n(new Float32Array(s),4)),v.setAttribute(`aFlow`,new n(new Float32Array(c),4)),v.setAttribute(`aEdge`,new n(new Float32Array(l),4)),v.setAttribute(`aStripe`,new n(new Float32Array(u),2)),v.setAttribute(`aDash`,new n(new Float32Array(d),2)),v.setIndex(p),v.boundingSphere=new y(new a,10),this.geometry=v,this.mesh&&this.shadowMesh?(this.mesh.geometry=v,this.shadowMesh.geometry=v):(this.mesh=new O(v,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,this.shadowMesh=new O(v,this.shadowMaterial),this.shadowMesh.frustumCulled=!1,this.shadowMesh.renderOrder=1,e.group.add(this.mesh,this.shadowMesh)),this.mesh.visible=p.length>0,this.shadowMesh.visible=p.length>0&&this.shadow>0,this.applyShadow(),this.hasFlash||(this.material.uniforms.uPulse.value=0),this.hasFlash&&!_&&(this.flashStart=-1),e.requestRender()}},Cn=`
  ${u}
  attribute vec2 lonlat;
  attribute vec2 flatPos;
  attribute vec3 aFill;
  attribute vec4 aEdge;
  attribute float aRadius;
  uniform float uPixelRatio;
  uniform float uScale;
  uniform float uLift;
  varying vec3 vFill;
  varying vec4 vEdge;
  varying float vR;
  varying float vHalf;
  void main() {
    vFill = aFill;
    vEdge = aEdge;
    vR = aRadius * uScale;
    // 點精靈的一半邊長（CSS 像素）：半徑＋外框一半＋反鋸齒留白
    vHalf = vR + 1.5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(morphPos(lonlat, flatPos, uLift), 1.0);
    gl_PointSize = 2.0 * vHalf * uPixelRatio;
  }
`,wn=`
  uniform float uOpacity;
  uniform float uPixelRatio;
  varying vec3 vFill;
  varying vec4 vEdge;
  varying float vR;
  varying float vHalf;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0 * vHalf;
    float ew = vR < 2.0 ? 0.8 : 1.0;
    float aa = 0.6 / max(uPixelRatio, 1.0);
    float outer = vR + ew * 0.5;
    float inner = max(0.6, vR - ew * 0.5);
    float cover = 1.0 - smoothstep(outer - aa, outer + aa, d);
    if (cover < 0.004) discard;
    float ring = smoothstep(inner - aa, inner + aa, d);
    vec3 color = mix(vFill, vEdge.rgb, ring);
    float a = cover * mix(1.0, vEdge.a, ring) * uOpacity;
    gl_FragColor = vec4(color, a);
    #include <colorspace_fragment>
  }
`,Tn=`
  ${u}
  attribute vec2 lonlat;
  attribute vec2 flatPos;
  uniform float uPixelRatio;
  uniform float uRing;
  uniform float uLift;
  varying float vHalf;
  void main() {
    vHalf = uRing + 5.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(morphPos(lonlat, flatPos, uLift), 1.0);
    gl_PointSize = 2.0 * vHalf * uPixelRatio;
  }
`,En=`
  uniform float uRing;
  uniform vec3 uCase;
  uniform vec3 uLine;
  varying float vHalf;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0 * vHalf;
    float off = abs(d - uRing);
    float dark = 1.0 - smoothstep(${(T.casingW/2).toFixed(2)} - 0.6, ${(T.casingW/2).toFixed(2)} + 0.6, off);
    float line = 1.0 - smoothstep(${(T.lineW/2).toFixed(2)} - 0.6, ${(T.lineW/2).toFixed(2)} + 0.6, off);
    if (dark < 0.004) discard;
    gl_FragColor = vec4(mix(uCase, uLine, line), dark);
    #include <colorspace_fragment>
  }
`,Dn=class extends p{dots=[];opacity;lift;scale=1;geometry=null;material=null;object=null;ringGeometry=null;ringMaterial=null;ringObject=null;selected=null;constructor(e,t={}){super(e),this.opacity=t.opacity??1,this.lift=t.lift??.004}setDots(e){this.dots=[...e],this.selected!==null&&this.selected>=this.dots.length&&(this.selected=null),this.ctx&&(this.build(),this.buildRing(),this.ctx.requestRender())}get count(){return this.dots.length}setScale(e){e!==this.scale&&(this.scale=e,this.material&&(this.material.uniforms.uScale.value=e),this.updateRingSize(),this.ctx?.requestRender())}getScale(){return this.scale}setSelected(e){let t=e!==null&&e>=0&&e<this.dots.length?e:null;t!==this.selected&&(this.selected=t,this.buildRing(),this.ctx?.requestRender())}onAttach(e){this.material=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uPixelRatio:e.uniforms.uPixelRatio,uScale:{value:this.scale},uOpacity:{value:this.opacity},uLift:{value:this.lift}},vertexShader:Cn,fragmentShader:wn,transparent:!0,depthWrite:!1,depthTest:!0}),this.ringMaterial=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uPixelRatio:e.uniforms.uPixelRatio,uRing:{value:8},uCase:{value:new f(h.casing)},uLine:{value:new f(h.line)},uLift:{value:this.lift}},vertexShader:Tn,fragmentShader:En,transparent:!0,depthWrite:!1,depthTest:!0}),this.build(),this.buildRing()}onDetach(){this.geometry?.dispose(),this.material?.dispose(),this.ringGeometry?.dispose(),this.ringMaterial?.dispose(),this.geometry=null,this.material=null,this.object=null,this.ringGeometry=null,this.ringMaterial=null,this.ringObject=null}onProjectionChange(){this.updateFlat(this.geometry,this.dots);let e=this.selected===null?null:this.dots[this.selected];this.updateFlat(this.ringGeometry,e?[e]:[])}makeGeometry(e){let t=e.length,r=new o;return r.setAttribute(`position`,new n(new Float32Array(t*3),3)),r.setAttribute(`lonlat`,new n(new Float32Array(t*2),2)),r.setAttribute(`flatPos`,new n(new Float32Array(t*2),2)),r.boundingSphere=new y(new a,10),r}build(){let e=this.ctx;if(!e||!this.material)return;this.object&&e.group.remove(this.object),this.geometry?.dispose();let t=this.dots.length,r=this.makeGeometry(this.dots),i=new Float32Array(t*3),a=new Float32Array(t*4),o=new Float32Array(t),s=new Map,c=e=>{let t=s.get(e);return t||(t=new f(e),s.set(e,t)),t};this.dots.forEach((e,t)=>{let n=c(e.fill);i[t*3]=n.r,i[t*3+1]=n.g,i[t*3+2]=n.b;let r=c(e.edge);a[t*4]=r.r,a[t*4+1]=r.g,a[t*4+2]=r.b,a[t*4+3]=e.edgeOpacity??1,o[t]=e.radius}),r.setAttribute(`aFill`,new n(i,3)),r.setAttribute(`aEdge`,new n(a,4)),r.setAttribute(`aRadius`,new n(o,1)),this.geometry=r,this.object=new x(r,this.material),this.object.frustumCulled=!1,e.group.add(this.object),this.updateFlat(r,this.dots)}buildRing(){let e=this.ctx;if(!e||!this.ringMaterial)return;this.ringObject&&e.group.remove(this.ringObject),this.ringGeometry?.dispose(),this.ringGeometry=null,this.ringObject=null;let t=this.selected===null?null:this.dots[this.selected];if(!t)return;let n=this.makeGeometry([t]);this.ringGeometry=n,this.ringObject=new x(n,this.ringMaterial),this.ringObject.frustumCulled=!1,this.ringObject.renderOrder=1,e.group.add(this.ringObject),this.updateFlat(n,[t]),this.updateRingSize()}updateRingSize(){let e=this.selected===null?null:this.dots[this.selected];this.ringMaterial&&e&&(this.ringMaterial.uniforms.uRing.value=e.radius*this.scale+5)}updateFlat(e,t){let n=this.ctx;if(!n||!e)return;let r=n.projection,i=e.getAttribute(`lonlat`),a=e.getAttribute(`flatPos`),o=i.array,s=a.array;t.forEach((e,t)=>{o[t*2]=r.relativeLon(e.lon)*A,o[t*2+1]=e.lat*A,r.forwardRad(o[t*2],o[t*2+1],s,t*2)}),i.needsUpdate=!0,a.needsUpdate=!0,n.requestRender()}},On=5.5;function kn(e){return e>0?(On/e)**.7:1}var An=`
  ${u}
  ${Ae}
  attribute vec4 iTip;   // 箭頭尖端：相對經度、緯度（弧度）、平面座標
  attribute vec4 iFrom;  // 尖端之前的一點，決定方向
  attribute vec4 iColor;
  attribute vec2 iSize;  // 箭頭長度、外擴（CSS 像素）
  uniform vec2 uResolution;
  uniform float uPixelRatio;
  uniform float uLift;
  varying vec4 vColor;
  void main() {
    vColor = iColor;
    // 2026-12-02：深度改用 PathLayer 的做法（ARROW_HEAD_DEPTH_GLSL）——指向球緣時頭不再被
    // 腳下的球面擋住；尖端在背面時整個頭不畫。螢幕上的形狀與大小不變。
    vec4 tipV = modelViewMatrix * vec4(morphPos(iTip.xy, iTip.zw, uLift), 1.0);
    vec3 nV = normalize(normalMatrix * morphNormal(iTip.xy, iTip.zw));
    if (arrowHeadBack(tipV.xyz, nV)) {
      gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
      return;
    }
    vec4 c1 = projectionMatrix * tipV;
    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(morphPos(iFrom.xy, iFrom.zw, uLift), 1.0);
    vec2 halfRes = uResolution * 0.5;
    vec2 s1 = c1.xy / c1.w * halfRes;
    vec2 s0 = c0.xy / c0.w * halfRes;
    vec2 d = s1 - s0;
    float len = length(d);
    vec2 dir = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);
    float size = iSize.x * uPixelRatio;
    float grow = iSize.y * uPixelRatio;
    // 以箭頭的重心為中心外擴，襯邊才會四周等寬
    vec2 local = (position.xy - vec2(-0.6, 0.0)) * (size + grow * 2.6) + vec2(-0.6, 0.0) * size;
    // 尖端往前伸一點，蓋住線的末端
    vec2 s = s1 + dir * (local.x + 0.35 * size) + nrm * local.y;
    gl_Position = arrowHeadClip(s, halfRes, c1, tipV.xyz, nV, uLift);
  }
`,jn=`
  varying vec4 vColor;
  void main() {
    gl_FragColor = vColor;
    #include <colorspace_fragment>
  }
`,Mn=class extends p{specs=[];built=[];casing=null;core=null;headMaterial=null;headUnder=null;headTop=null;lift;fadeTo;casingColor;casingWidth;dotSpacing;dotSpeed;flowing=!1;clock=0;lastTime=-1;ribbons;ribbonScale=1;constructor(e=`flow-lines`,t={}){super(e),this.ribbons=new Sn(`${e}:ribbons`,{lift:t.lift??.0042,edgeWidth:1,shadow:.2}),this.lift=t.lift??.0042,this.casingColor=t.casingColor??`#ffffff`,this.casingWidth=t.casingWidth??1.5,this.dotSpacing=t.dotSpacing??64,this.dotSpeed=t.dotSpeed??40,this.fadeTo=t.fadeTo??`#eef3f6`}setLines(e){this.specs=[...e],this.rebuild()}getRibbons(){return this.ribbons.getArrows()}getLines(){return this.specs}setCasingWidth(e){this.casingWidth=e,this.rebuild()}setFlowing(e){e!==this.flowing&&(this.flowing=e,this.lastTime=-1,this.ribbons.setFlowing(e),this.applyFlow(),this.ctx?.requestRender())}applyFlow(){this.core?.setFlow(this.flowing,this.clock,this.dotSpacing,18,this.dotSpeed)}hitTest(e,t,n=18){let r=this.ctx;if(!r||!this.visible)return null;let i=r.overlay.getBoundingClientRect(),a=e-i.left,o=t-i.top,s=null,c=n;for(let e of this.built){let t=e.spec.ribbon?e.spec.ribbon.widthPx/2:0,n=null;for(let i=0;i<e.path.length;i+=2){let l=e.path[i],u=r.project(l[0],l[1],this.lift);if(n&&n.visible&&u.visible){let r=In(a,o,n.x,n.y,u.x,u.y)-t;r<c&&(c=r,s=e.spec.id)}n=u}}return s}maxFlatSegmentLength(){return this.core?.maxFlatSegmentLength()??0}onAttach(e){let t={lift:this.lift,perPartStyle:!0};this.casing=new P(e.uniforms,{color:`#fff`,width:3,cap:`round`},t),this.core=new P(e.uniforms,{color:`#000`,width:3,cap:`round`},{...t,flow:!0}),this.casing.mesh.renderOrder=0,this.core.mesh.renderOrder=2,this.applyFlow(),this.headMaterial=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uResolution:e.uniforms.uResolution,uPixelRatio:e.uniforms.uPixelRatio,uLift:{value:this.lift}},vertexShader:An,fragmentShader:jn,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),e.group.add(this.casing.mesh,this.core.mesh),this.ribbons.attach(e),this.rebuild()}onDetach(){this.ribbons.detach(),this.casing?.dispose(),this.core?.dispose(),this.headUnder?.geometry.dispose(),this.headTop?.geometry.dispose(),this.headMaterial?.dispose(),this.casing=null,this.core=null,this.headMaterial=null,this.headUnder=null,this.headTop=null}onProjectionChange(){this.ribbons.onProjectionChange(),this.rebuild()}onFrame(e){let t=this.ctx;if(!t)return;let n=kn(t.uniforms.uDashScale.value*A/Math.max(e.pixelRatio,1e-6)),r=Math.exp(Math.round(Math.log(n)*40)/40);Number.isFinite(r)&&Math.abs(r-this.ribbonScale)>1e-6&&(this.ribbonScale=r,this.ribbons.setWidthScale(r)),this.ribbons.onFrame(e),this.flowing&&(this.lastTime>=0&&(this.clock+=Math.min(.1,(e.time-this.lastTime)/1e3)),this.lastTime=e.time,this.applyFlow(),this.coreParts>0&&on(t))}coreParts=0;rebuild(){let e=this.ctx;if(!e||!this.casing||!this.core||!this.headMaterial)return;let t=e.projection,n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[];this.built=[];for(let e of this.specs){if(e.points.length<2)continue;let u=cn(e.points,.5),d=ln(u),f=d[d.length-1]??0;if(f<=0)continue;if(this.built.push({spec:e,path:u,lengths:d}),e.ribbon){l.push(Pn(e,e.ribbon));continue}let p=e.opacity??1,m=p<1?Fn(e.color,this.fadeTo,1-p):e.color,h=le(u,t.centralLon,d.map(e=>e*A)),g={color:m,width:e.width,opacity:1,dash:e.dash},_={color:this.casingColor,width:e.width+this.casingWidth*2,opacity:.92,dash:null};h.parts.forEach((t,s)=>{n.push(t),r.push(h.distances[s]),i.push(g),a.push(_),o.push(e.dots===!1?0:f*A)});let v=e.arrowSize??e.width*3.2;for(let t of e.arrows??[1]){let e=Math.max(0,Math.min(1,t))*f,n=un(u,d,e),r=un(u,d,Math.max(0,e-Math.max(.3,f*.02)));c.push({tip:n,from:r,color:this.casingColor,opacity:.92,size:v,grow:this.casingWidth}),s.push({tip:n,from:r,color:m,opacity:1,size:v,grow:0})}}this.coreParts=n.length,this.ribbons.setArrows(l),this.casing.setParts(n,t,{distances:r,styles:a}),this.core.setParts(n,t,{distances:r,styles:i,loops:o}),this.headUnder=this.setHeads(this.headUnder,c,t,e,1),this.headTop=this.setHeads(this.headTop,s,t,e,3),this.lastTime=-1,e.requestRender()}setHeads(e,t,r,i,o){e?.geometry.dispose();let s=new _;s.setAttribute(`position`,new n(new Float32Array([0,0,0,-1,.44,0,-.7,0,0,-1,-.44,0]),3)),s.setIndex([0,1,2,0,2,3]);let c=Math.max(1,t.length),l=new Float32Array(c*4),u=new Float32Array(c*4),d=new Float32Array(c*4),p=new Float32Array(c*2),m=new f;t.forEach((e,t)=>{let n=t*4,i=r.relativeLon(e.tip[0]),a=i+(e.from[0]-e.tip[0]);l[n]=i*A,l[n+1]=e.tip[1]*A,u[n]=a*A,u[n+1]=e.from[1]*A,r.forwardRad(l[n],l[n+1],l,n+2),r.forwardRad(u[n],u[n+1],u,n+2),m.set(e.color),d[n]=m.r,d[n+1]=m.g,d[n+2]=m.b,d[n+3]=e.opacity,p[t*2]=e.size,p[t*2+1]=e.grow}),s.setAttribute(`iTip`,new E(l,4)),s.setAttribute(`iFrom`,new E(u,4)),s.setAttribute(`iColor`,new E(d,4)),s.setAttribute(`iSize`,new E(p,2)),s.instanceCount=t.length,s.boundingSphere=new y(new a,10);let h=e;return h?h.geometry=s:(h=new O(s,this.headMaterial),h.frustumCulled=!1,h.renderOrder=o,i.group.add(h)),h.visible=t.length>0,h}},Nn={width:2.6,length:2.4,maxFraction:.4,midSpacing:40};function Pn(e,t){let n=t.widthPx/On;return{id:e.id,points:e.points,width:n,headWidth:n*Nn.width,headLength:n*Nn.length,maxHeadFraction:Nn.maxFraction,shrinkHead:!0,midHeadSpacing:Nn.midSpacing,taper:t.taper??1,color:e.color,edgeColor:t.edge??e.color,...t.edgeScale===void 0?{}:{edgeScale:t.edgeScale},opacity:(e.opacity??1)*.92,gradient:!1,stripe:t.stripe}}function Fn(e,t,n){let r=new f(e),i=new f(t);return`#${r.lerp(i,Math.max(0,Math.min(1,n))).getHexString()}`}function In(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c)):0;return Math.hypot(e-n-o*l,t-r-s*l)}var Ln={high:{fill:`#8a96a3`,fillOpacity:.2,edge:`#4a5560`,texture:`#4a5560`,textureOpacity:.3},low:{fill:`#8a96a3`,fillOpacity:.12,edge:`#4a5560`,texture:`#1f2933`,textureOpacity:.5}},Rn=8,zn=`
  ${he}
  #define MAX_BELTS ${Rn}
  uniform vec4 uBelts[MAX_BELTS]; // 中心緯度（弧度）、種類（1 高壓、0 低壓；漸層帶再加 2）、顯示程度（0 到 1）、半寬（弧度）
  uniform vec4 uBeltEdges[MAX_BELTS]; // 漸層帶：看得到的南界、濃的南界、濃的北界、看得到的北界（弧度）
  uniform vec4 uHighFill;  // rgb、不透明度
  uniform vec4 uHighTex;
  uniform vec3 uHighEdge;
  uniform vec4 uLowFill;
  uniform vec4 uLowTex;
  uniform vec3 uLowEdge;
  uniform float uPixelRatio;
  uniform float uScale;    // 授課模式把線寬與紋理放大
  uniform float uOpacity;

  // 雨絲紋：一列列短斜線，隔列錯開
  float rain(vec2 p) {
    float s = uScale;
    vec2 dir = vec2(0.5, 0.8660254);          // 與水平夾 60 度
    vec2 nrm = vec2(-dir.y, dir.x);
    float u = dot(p, dir);
    float v = dot(p, nrm);
    float row = floor(v / (8.0 * s));
    u += mod(row, 2.0) * 7.0 * s;
    float across = abs(fract(v / (8.0 * s)) - 0.5) * 8.0 * s;
    float along = mod(u, 14.0 * s);
    float line = 1.0 - smoothstep(0.55 * s - 0.5, 0.55 * s + 0.5, across);
    float seg = smoothstep(0.0, 1.0, along) * (1.0 - smoothstep(6.5 * s, 7.5 * s, along));
    return line * seg;
  }

  // 細點：交錯排列的小圓點
  float dots(vec2 p) {
    float s = uScale;
    float g = 7.0 * s;
    float row = floor(p.y / g);
    vec2 q = vec2(p.x + mod(row, 2.0) * g * 0.5, p.y);
    vec2 f = mod(q, g) - 0.5 * g;
    return 1.0 - smoothstep(0.55 * s, 0.55 * s + 0.9, length(f));
  }

  // 預乘透明度的「疊在上面」
  vec4 over(vec4 top, vec4 under) {
    return top + under * (1.0 - top.a);
  }

  void main() {
    float lat = vLonLat.y;
    vec2 px = gl_FragCoord.xy / uPixelRatio;
    // 螢幕上一個 CSS 像素相當於幾弧度的緯度
    float latPerPx = max(fwidth(lat) / uPixelRatio, 1e-7);
    vec4 acc = vec4(0.0);
    for (int i = 0; i < MAX_BELTS; i++) {
      vec4 belt = uBelts[i];
      if (belt.z <= 0.0) continue;
      bool soft = belt.y > 1.5;
      bool high = soft ? belt.y > 2.5 : belt.y > 0.5;
      vec4 fillC = high ? uHighFill : uLowFill;
      vec4 texC = high ? uHighTex : uLowTex;
      vec3 edgeC = high ? uHighEdge : uLowEdge;
      if (soft) {
        vec4 e = uBeltEdges[i];
        if (lat < e.x || lat > e.w) continue;
        // 由看得到的邊界平順地升到濃的部分；極地的圓帽（邊界在極點）那一側不淡出
        float lo = e.y - e.x > 1e-5 ? smoothstep(e.x, e.y, lat) : 1.0;
        float hi = e.w - e.z > 1e-5 ? 1.0 - smoothstep(e.z, e.w, lat) : 1.0;
        // 濃的部分裡，中心再濃一點（離中心最遠的濃處約為中心的八成）
        float halfCore = max(max(belt.x - e.y, e.z - belt.x), 1e-4);
        float peak = 1.0 - 0.2 * clamp(abs(lat - belt.x) / halfCore, 0.0, 1.0);
        float w = lo * hi * peak;
        // 漸層帶只有濃的部分是滿的：填色約為硬邊帶的兩倍，在地形底圖上一眼看得出有一條帶
        vec4 c = vec4(fillC.rgb, 1.0) * min(0.85, fillC.a * 2.0) * w;
        float t = (high ? dots(px) : rain(px)) * min(1.0, texC.a * 1.3) * w;
        c = over(vec4(texC.rgb, 1.0) * t, c);
        acc = over(c * belt.z, acc);
        continue;
      }
      // 到邊界的距離（CSS 像素，帶內為正）
      float inside = (belt.w - abs(lat - belt.x)) / latPerPx;
      if (inside < -1.5) continue;
      // 帶內：均勻的淡色，邊界只有一像素的反鋸齒
      float body = smoothstep(-0.5, 0.5, inside);
      vec4 c = vec4(fillC.rgb, 1.0) * fillC.a * body;
      float t = (high ? dots(px) : rain(px)) * texC.a * smoothstep(1.5, 3.0, inside);
      c = over(vec4(texC.rgb, 1.0) * t, c);
      // 收邊：緊貼邊界內側的細線（極點那一側沒有邊界）
      float lw = 1.1 * uScale;
      float line = 1.0 - smoothstep(lw * 0.5 - 0.5, lw * 0.5 + 0.5, abs(inside - lw * 0.5));
      c = over(vec4(edgeC, 1.0) * line * 0.9, c);
      acc = over(c * belt.z, acc);
    }
    float alpha = acc.a * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(globeShade(acc.rgb / max(acc.a, 1e-4)), alpha);
    #include <colorspace_fragment>
  }
`,Bn=class extends p{belts=[];current=new Map;material=null;mesh=null;halfWidth;style;fadeMs;scale=1;lastTime=-1;constructor(e=`pressure-belts`,t={}){super(e),this.halfWidth=t.halfWidthDeg??7,this.style=t.style??Ln,this.fadeMs=t.fadeMs??300}setBelts(e){this.belts=e.slice(0,Rn);for(let e of[...this.current.keys()])this.belts.some(t=>t.id===e)||this.current.delete(e);if(this.fadeMs<=0)for(let e of this.belts)this.current.set(e.id,+!!e.shown);this.lastTime=-1,this.upload(),this.ctx?.requestRender()}getBelts(){return this.belts}setFadeMs(e){this.fadeMs=e}setScale(e){this.scale=e,this.material&&(this.material.uniforms.uScale.value=e),this.ctx?.requestRender()}setStyle(e){this.style=e,this.applyStyle(),this.ctx?.requestRender()}applyStyle(){let e=this.material?.uniforms;if(!e)return;let t=new f,n=(n,r,i)=>{t.set(r),e[n].value.set(t.r,t.g,t.b,i)};n(`uHighFill`,this.style.high.fill,this.style.high.fillOpacity),n(`uHighTex`,this.style.high.texture,this.style.high.textureOpacity),n(`uLowFill`,this.style.low.fill,this.style.low.fillOpacity),n(`uLowTex`,this.style.low.texture,this.style.low.textureOpacity),e.uHighEdge.value.set(this.style.high.edge),e.uLowEdge.value.set(this.style.low.edge)}onAttach(e){this.material=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uCentralLon:e.uniforms.uCentralLon,uLimbShade:e.uniforms.uLimbShade,uLight:e.uniforms.uLight,uPixelRatio:e.uniforms.uPixelRatio,uBelts:{value:Array.from({length:Rn},()=>new w(0,0,0,0))},uBeltEdges:{value:Array.from({length:Rn},()=>new w(0,0,0,0))},uHighFill:{value:new w},uHighTex:{value:new w},uHighEdge:{value:new f},uLowFill:{value:new w},uLowTex:{value:new w},uLowEdge:{value:new f},uScale:{value:this.scale},uOpacity:{value:1}},vertexShader:me,fragmentShader:zn,transparent:!0,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),this.applyStyle(),this.mesh=new O(e.surfaceGeometry,this.material),this.mesh.frustumCulled=!1,e.group.add(this.mesh),this.upload()}onDetach(){this.material?.dispose(),this.material=null,this.mesh=null}onFrame(e){if(!this.ctx)return;let t=this.lastTime<0?0:Math.min(100,e.time-this.lastTime);this.lastTime=e.time;let n=!1;for(let e of this.belts){let r=+!!e.shown,i=this.current.get(e.id)??0;if(i===r)continue;let a=this.fadeMs>0?t/this.fadeMs:1,o=r>i?Math.min(r,i+a):Math.max(r,i-a);this.current.set(e.id,o),o!==r&&(n=!0)}this.upload(),n?this.ctx.requestRender():this.lastTime=-1}upload(){if(!this.material||!this.mesh)return;let e=this.material.uniforms.uBelts.value,t=this.material.uniforms.uBeltEdges.value,n=!1;for(let r=0;r<Rn;r++){let i=this.belts[r],a=i?this.current.get(i.id)??0:0,o=i?.core!==void 0&&i.visible!==void 0;e[r].set(i?i.lat*A:0,(i&&i.kind===`high`?1:0)+(o?2:0),a,(i?.halfWidth??this.halfWidth)*A),o?t[r].set(i.visible[0]*A,i.core[0]*A,i.core[1]*A,i.visible[1]*A):t[r].set(0,0,0,0),i&&(a>0||i.shown)&&(n=!0)}this.mesh.visible=n}},L=128,Vn=126;function Hn(e,t,n=12){let{width:r,height:i,data:a}=e,o=new Uint8Array(r*i*2).fill(L),s=Uint8Array.from({length:256},(e,n)=>n===0?0:t(n)?2:1),c=Float64Array.from({length:i},(e,t)=>Math.cos((.5-(t+.5)/i)*Math.PI)**2),l=(n*2)**2,u=[],d=[],f=new Uint8Array(r*i),p=(e,t,n,i)=>{if(n>Vn||n<-126||i>Vn||i<-126)return;let a=n*n*c[t]+i*i;if(a>l)return;let s=t*r+e,u=o[s*2]-L,p=o[s*2+1]-L;(u!==0||p!==0)&&u*u*c[t]+p*p<=a+.01||(o[s*2]=n+L,o[s*2+1]=i+L,f[s]!==1&&(f[s]=1,d.push(s)))};for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=s[a[e*r+t]];if(n===0)continue;let o=t+1===r?0:t+1;n+s[a[e*r+o]]===3&&s[a[e*r+o]]!==0&&(p(t,e,1,0),p(o,e,-1,0)),e+1<i&&n+s[a[(e+1)*r+t]]===3&&s[a[(e+1)*r+t]]!==0&&(p(t,e,0,1),p(t,e+1,0,-1))}for(;d.length>0;){[u,d]=[d,[]];for(let e of u){f[e]=0;let t=e%r,n=(e-t)/r,a=o[e*2]-L,s=o[e*2+1]-L;for(let e=-1;e<=1;e++){let o=n+e;if(!(o<0||o>=i||e*s>0))for(let n=-1;n<=1;n++)n===0&&e===0||n*a>0||p((t+n+r)%r,o,a-2*n,s-2*e)}}}return o}var Un=`
  ${he}
  uniform sampler2D uClass;
  uniform sampler2D uPalette;
  uniform vec2 uSize;
  uniform vec4 uRegion;
  uniform float uRegionOn;
  uniform float uOpacity;
  uniform float uSoftOpacity;
  uniform sampler2D uMask;
  uniform float uHasMask;
  uniform vec4 uEdgeColor;
  uniform float uEdgeWidth;
  uniform vec4 uCasing; // rgb＋總寬（像素；0＝沒有襯邊）
  uniform sampler2D uNear; // 最近一段亮／不亮交界的位移（litEdgeField.ts）
  uniform float uWide;
  uniform float uSmooth;
  uniform float uOutsideAlpha;
  uniform float uEdgeOver;
  uniform float uEdgeLit;
  uniform float uPixelRatio;
  uniform float uHatchFrom;
  uniform vec4 uHatchColor;
  uniform vec4 uHatchCasing;
  uniform vec3 uHatchGeom;
  uniform float uHatchLand;
  uniform float uSweepOn;
  uniform float uSweep;
  uniform vec2 uSweepGeom;
  uniform sampler2D uSweepKey;
  uniform sampler2D uShadeTex;
  uniform float uShadeK;
  uniform float uEdgeSolid;
  // 選填的地形陰影（setShade）：灰階 128 為平地，算法同地形底圖烘陰影（sRGB 數值上：暗面相乘、亮面往白推）
  vec3 srgbOf(vec3 c) {
    return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  }
  vec3 linearOf(vec3 c) {
    return mix(c / 12.92, pow((max(c, 0.0) + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
  }
  vec3 applyShade(vec3 lin, vec2 uv) {
    float s = texture2D(uShadeTex, vec2(uv.x, 1.0 - uv.y)).r;
    // 緯度 80 度以上等距圓柱的陰影會拉成放射狀細線：漸漸回到平地值
    s = mix(s, 128.0 / 255.0, smoothstep(1.3963, 1.4661, abs(vLonLat.y)));
    float g = mix(1.0, s * (255.0 / 128.0), uShadeK);
    vec3 c = srgbOf(lin);
    c = g < 1.0 ? c * g : c + (1.0 - c) * (g - 1.0);
    return linearOf(clamp(c, 0.0, 1.0));
  }
  // 選填的斜線：編號 ≥ uHatchFrom 的類別當作「減掉 uHatchFrom 的那一類」（uHatchFrom 為 0 時不變）
  float baseId(float id) {
    return (uHatchFrom > 0.5 && id >= uHatchFrom) ? id - uHatchFrom : id;
  }
  float hatched(float id) {
    return (uHatchFrom > 0.5 && id >= uHatchFrom) ? 1.0 : 0.0;
  }
  float classId(ivec2 p) {
    ivec2 size = ivec2(uSize);
    // 水平方向環繞，垂直方向夾在邊界內
    p.x = p.x - size.x * int(floor(float(p.x) / float(size.x)));
    p.y = clamp(p.y, 0, size.y - 1);
    return floor(texelFetch(uClass, p, 0).r * 255.0 + 0.5);
  }
  vec4 paletteColor(float id) {
    vec4 c = texture2D(uPalette, vec2((id + 0.5) / 256.0, 0.5));
    return vec4(c.rgb * c.a, c.a); // 預乘透明度後再混色，透明的分類才不會把顏色帶進邊界
  }
  // 選填（uEdgeLit）：只有一邊是不透明分類（色表 alpha ≈ 1）時才算交界
  float litPair(float a, float b) {
    if (uEdgeLit < 0.5) return 1.0;
    bool la = texture2D(uPalette, vec2((a + 0.5) / 256.0, 0.5)).a > 0.995;
    bool lb = texture2D(uPalette, vec2((b + 0.5) / 256.0, 0.5)).a > 0.995;
    return la != lb ? 1.0 : 0.0;
  }
  // 兩格分類不同、而且都不是 0 時算交界
  float differs(float a, float b) {
    float x = baseId(a);
    float y = baseId(b);
    if (x == y || x < 0.5 || y < 0.5) return 0.0;
    return litPair(a, b);
  }
  // 選填（uWide）：到最近一段「亮 ↔ 不亮」格邊的螢幕像素距離；jx、jy＝往右、往上一個像素時格座標的變化
  float litEdgePx(vec2 st, vec2 jx, vec2 jy) {
    vec2 cell = floor(st + 0.5);
    ivec2 p = ivec2(cell);
    ivec2 size = ivec2(uSize);
    p.x = p.x - size.x * int(floor(float(p.x) / float(size.x)));
    p.y = clamp(p.y, 0, size.y - 1);
    vec2 o = floor(texelFetch(uNear, p, 0).rg * 255.0 + 0.5) - 128.0;
    float det = jx.x * jy.y - jy.x * jx.y;
    if ((o.x == 0.0 && o.y == 0.0) || abs(det) < 1e-9) return 1e4;
    vec2 d = cell + o * 0.5 - st;
    // 位移是奇數的那個方向和格邊垂直；另一個方向在格邊的長度（一格）之內都算貼著
    if (mod(abs(o.x), 2.0) > 0.5) d.y = sign(d.y) * max(abs(d.y) - 0.5, 0.0);
    else d.x = sign(d.x) * max(abs(d.x) - 0.5, 0.0);
    return length(vec2(jy.y * d.x - jy.x * d.y, jx.x * d.y - jx.y * d.x) / det);
  }
  void main() {
    vec2 uv = equirectUv();
    // 影像第一列是北極，所以垂直方向反過來
    vec2 q = vec2(uv.x, 1.0 - uv.y);
    float inRegion = 1.0;
    if (uRegionOn > 0.5) {
      // 只涵蓋一塊範圍的影像：換成範圍內的位置，範圍外算完 fwidth 就丟掉，後面的取樣都省下來
      q = (vec2(fract(q.x), q.y) - uRegion.xy) / uRegion.zw;
      inRegion = q.x >= 0.0 && q.x < 1.0 && q.y >= 0.0 && q.y < 1.0 ? 1.0 : 0.0;
    }
    vec2 st = q * uSize - 0.5;
    vec2 base = floor(st);
    vec2 fr = st - base;
    // 把內插範圍縮到螢幕上一個像素寬：放大時邊界仍然銳利，只留一像素的柔邊
    vec2 w = max(fwidth(st), vec2(1e-5));
    vec2 jx = dFdx(st);
    vec2 jy = dFdy(st);
    if (inRegion < 0.5) discard;
    vec2 f = clamp((fr - 0.5) / w + 0.5, 0.0, 1.0);
    ivec2 i0 = ivec2(base);
    float k00 = classId(i0);
    float k10 = classId(i0 + ivec2(1, 0));
    float k01 = classId(i0 + ivec2(0, 1));
    float k11 = classId(i0 + ivec2(1, 1));
    vec4 c00 = paletteColor(k00);
    vec4 c10 = paletteColor(k10);
    vec4 c01 = paletteColor(k01);
    vec4 c11 = paletteColor(k11);
    vec4 c = mix(mix(c00, c10, f.x), mix(c01, c11, f.x), f.y);
    float hatchW = mix(mix(hatched(k00), hatched(k10), f.x), mix(hatched(k01), hatched(k11), f.x), f.y);
    float near = f.x < 0.5 ? (f.y < 0.5 ? k00 : k01) : (f.y < 0.5 ? k10 : k11);
    // 交界細線用：離交界的螢幕像素距離，以及這個像素是不是在交界上
    vec2 dpx = abs(fr - 0.5) / w;
    float bx = fr.y < 0.5 ? differs(k00, k10) : differs(k01, k11);
    float by = fr.x < 0.5 ? differs(k00, k01) : differs(k10, k11);
    float edgeDist = min(bx > 0.5 ? dpx.x : 1e4, by > 0.5 ? dpx.y : 1e4);
    if (uSmooth > 0.5) {
      // 交界平滑（選填）：4×4 鄰格的帳篷權重投票（半徑 1.6 格，同原型 texColor），票數最多的類別上色。
      // 格子本身的類別不變；交界由格子的階梯變成平順的曲線，本來就是直線的界線（同一列或同一行）仍是直線。
      // 只在一格大於約 1.2 個螢幕像素時漸漸換成投票結果（縮小時看不出階梯，維持原本的畫法）。
      // 候選類別取最近的四格（帳篷權重以最近的四格最重，票數最多的類別實際上都在其中）。
      // 不用陣列與 continue：迴圈固定 16 次、每次對四個候選各加一份權重（著色器編譯器好最佳化）。
      vec4 cand = vec4(k00, k10, k01, k11);
      vec4 acc = vec4(0.0);
      for (int j = 0; j < 4; j++) {
        for (int i = 0; i < 4; i++) {
          vec2 cc = base + vec2(float(i - 1), float(j - 1));
          vec2 d = abs(cc - st);
          float wt = max(0.0, 1.0 - d.x / 1.6) * max(0.0, 1.0 - d.y / 1.6);
          float id = classId(ivec2(cc));
          acc += (id > 0.5 ? wt : 0.0) * vec4(equal(cand, vec4(id)));
        }
      }
      // 重複的候選只算一次；海（0）不參加
      if (cand.y == cand.x) acc.y = 0.0;
      if (cand.z == cand.x || cand.z == cand.y) acc.z = 0.0;
      if (cand.w == cand.x || cand.w == cand.y || cand.w == cand.z) acc.w = 0.0;
      acc *= vec4(greaterThan(cand, vec4(0.5)));
      // 四個裡面找票數最多與第二多的
      float best = cand.x;
      float bestW = acc.x;
      float second = 0.0;
      float secondW = 0.0;
      if (acc.y > bestW) { second = best; secondW = bestW; best = cand.y; bestW = acc.y; }
      else if (acc.y > secondW) { second = cand.y; secondW = acc.y; }
      if (acc.z > bestW) { second = best; secondW = bestW; best = cand.z; bestW = acc.z; }
      else if (acc.z > secondW) { second = cand.z; secondW = acc.z; }
      if (acc.w > bestW) { second = best; secondW = bestW; best = cand.w; bestW = acc.w; }
      else if (acc.w > secondW) { second = cand.w; secondW = acc.w; }
      if (secondW <= 0.0) second = 0.0;
      // 票數差在交界上是 0；用它在螢幕上的變化量換成約一像素的柔邊
      float margin = bestW - secondW;
      float mw = max(fwidth(margin), 1e-5);
      float k = second > 0.5 ? clamp(0.5 + margin / mw, 0.0, 1.0) : 1.0;
      vec4 sc = mix(paletteColor(second), paletteColor(best), k);
      if (bestW <= 0.0) sc = vec4(0.0);
      // 一格小於 1.2 像素時用原本的畫法，1.2 到 1.8 像素之間漸變
      float cellPx = 1.0 / max(w.x, w.y);
      float blend = smoothstep(1.2, 1.8, cellPx);
      c = mix(c, sc, blend);
      hatchW = mix(hatchW, mix(hatched(second), hatched(best), k), blend);
      if (blend > 0.5 && bestW > 0.0) near = best;
      if (second > 0.5 && baseId(second) != baseId(best) && litPair(second, best) > 0.5) {
        edgeDist = mix(edgeDist, margin / mw, blend);
      } else {
        edgeDist = mix(edgeDist, 1e4, blend);
      }
    }
    // 選填：線寬以 CSS 像素計，一格比線窄時改查距離表；放大到格子夠大才換回上面的（平滑後的交界）
    float edgePx = 1.0;
    if (uWide > 0.5) {
      edgePx = max(uPixelRatio, 1e-3);
      float reach = max(uCasing.a, uEdgeWidth) * 0.5 * edgePx;
      float far = uSmooth > 0.5 ? smoothstep(1.3 * reach, 2.0 * reach, 1.0 / max(w.x, w.y)) : 0.0;
      if (far < 1.0) edgeDist = mix(litEdgePx(st, jx, jy), min(edgeDist, reach + 2.0), far);
    }
    // 色表裡半透明的分類（例：氣候「只亮一類」時的褪色類）可以另給整層不透明度（setOpacity 的 soft）
    float a = c.a * (c.a > 0.99 ? uOpacity : uSoftOpacity);
    float landK = 1.0;
    if (uHasMask > 0.5) {
      // 陸地遮罩：雙線性取樣，0.5 為界，柔邊約一個螢幕像素
      float m = texture2D(uMask, vec2(uv.x, 1.0 - uv.y)).r;
      float mw = max(fwidth(m), 1e-3);
      landK = smoothstep(0.5 - mw * 0.5, 0.5 + mw * 0.5, m);
      // 遮罩外乘 uOutsideAlpha（預設 0：海上不上色）
      a *= mix(uOutsideAlpha, 1.0, landK);
    }
    // 選填：由經度帶往外展開的轉場（離自己那一類的經度帶越遠越晚出現）
    float sweepK = 1.0;
    if (uSweepOn > 0.5) {
      vec4 key = texture2D(uSweepKey, vec2((baseId(near) + 0.5) / 256.0, 0.5));
      if (key.b > 0.5) {
        float lonC = (key.r * 255.0 * 256.0 + key.g * 255.0) / 65535.0 * 360.0 - 180.0;
        float lon = fract(uv.x) * 360.0 - 180.0;
        float dl = abs(mod(lon - lonC + 540.0, 360.0) - 180.0);
        float th = clamp(max(0.0, dl - uSweepGeom.x) / uSweepGeom.y, 0.0, 1.0);
        sweepK = clamp((uSweep * 1.08 - th) / 0.08, 0.0, 1.0);
      }
      a *= sweepK;
    }
    // 交界在格心之間（fr = 0.5）；離交界的螢幕像素距離 = |fr - 0.5| / w（平滑時用票數差換算的距離）
    float e = 0.0;
    if (uEdgeWidth > 0.0) {
      float hw = uEdgeWidth * 0.5 * edgePx;
      e = 1.0 - smoothstep(hw - 0.5, hw + 0.5, edgeDist);
    }
    vec3 edgeRgb = uEdgeColor.rgb;
    if (uCasing.a > uEdgeWidth) {
      float cw = uCasing.a * 0.5 * edgePx;
      edgeRgb = mix(uCasing.rgb, edgeRgb, e);
      e = 1.0 - smoothstep(cw - 0.5, cw + 0.5, edgeDist);
    }
    // 選填：透明的分類上也畫交界線
    if (uEdgeOver > 0.5) a = max(a, e * uEdgeColor.a);
    vec3 rgb = c.rgb / max(c.a, 1e-4);
    // 選填：地形陰影疊在色塊上（交界線、斜線不加陰影）
    if (uShadeK > 0.0) rgb = applyShade(rgb, uv);
    if (uEdgeOver > 0.5 && c.a < 1e-3) rgb = edgeRgb;
    if (uEdgeWidth > 0.0) rgb = mix(rgb, edgeRgb, e * uEdgeColor.a);
    // 選填：交界線不跟著整層不透明度變淡（色塊調淡時被選類的外框仍清楚）
    if (uEdgeSolid > 0.5 && uEdgeWidth > 0.0) a = max(a, e * uEdgeColor.a * landK * sweepK);
    // 選填：斜線（45 度，螢幕空間；線距與線寬以 CSS 像素計，縮放時在螢幕上固定）
    if (uHatchFrom > 0.5 && hatchW > 0.001) {
      float s = (gl_FragCoord.x + gl_FragCoord.y) * 0.70710678 / max(uPixelRatio, 1e-3);
      float sp = uHatchGeom.y;
      float dist = abs(fract(s / sp) - 0.5) * sp;
      float hw = uHatchGeom.x * 0.5;
      float core = 1.0 - smoothstep(hw - 0.5, hw + 0.5, dist);
      float cas = 1.0 - smoothstep(hw + uHatchGeom.z - 0.5, hw + uHatchGeom.z + 0.5, dist);
      float hk = hatchW * sweepK * (uHatchLand > 0.5 ? landK : 1.0);
      float ca = cas * uHatchCasing.a * hk;
      float la = core * uHatchColor.a * hk;
      vec3 pm = rgb * a;
      pm = uHatchCasing.rgb * ca + pm * (1.0 - ca);
      a = ca + a * (1.0 - ca);
      pm = uHatchColor.rgb * la + pm * (1.0 - la);
      a = la + a * (1.0 - la);
      rgb = pm / max(a, 1e-4);
    }
    if (a < 0.004) discard;
    gl_FragColor = vec4(rgb * limbShade(), a);
    #include <colorspace_fragment>
  }
`;function Wn([e,t,n,r]){return[(e+180)/360,(90-r)/180,(n-e)/360,(r-t)/180]}var Gn=class extends p{raster;palette;opacity;softOpacity=null;mesh=null;material=null;classTexture=null;paletteTexture=null;landMask=null;maskTexture=null;edge=null;nearTexture=null;nearDirty=!0;smooth=!1;outsideAlpha=0;hatch=null;sweep=null;sweepKeyTexture=null;sweepKeySig=``;shadeTexture=null;shadeStrength=0;constructor(e,t={}){super(e),this.raster=t.raster??null,this.palette=t.palette??[],this.opacity=t.opacity??.7}setRaster(e){if(e.data.length!==e.width*e.height)throw Error(`分類影像的資料長度與寬高不符`);this.raster=e,this.nearDirty=!0,this.uploadRaster(),this.ctx?.requestRender()}setPalette(e){this.palette=e,this.nearDirty=!0,this.uploadPalette(),this.ctx?.requestRender()}setOpacity(e,t={}){this.opacity=e,this.softOpacity=t.soft??null,this.material&&(this.material.uniforms.uOpacity.value=e,this.material.uniforms.uSoftOpacity.value=this.softOpacity??e),this.ctx?.requestRender()}setLandMask(e,t={}){if(e&&e.data.length!==e.width*e.height)throw Error(`陸地遮罩的資料長度與寬高不符`);this.outsideAlpha=Math.min(1,Math.max(0,t.outsideAlpha??0)),this.material&&(this.material.uniforms.uOutsideAlpha.value=this.outsideAlpha),this.landMask=e,this.uploadMask(),this.ctx?.requestRender()}setEdgeLine(e){this.edge=e,this.applyEdge(),this.ctx?.requestRender()}setSmoothing(e){e!==this.smooth&&(this.smooth=e,this.material&&(this.material.uniforms.uSmooth.value=+!!e),this.ctx?.requestRender())}setHatch(e){this.hatch=e,this.applyHatch(),this.ctx?.requestRender()}setSweep(e){this.sweep=e,this.applySweep(),this.ctx?.requestRender()}setShade(e,t){this.shadeTexture=e,this.shadeStrength=Math.min(1,Math.max(0,Number.isFinite(t)?t:0)),this.material&&(this.material.uniforms.uShadeTex.value=e,this.material.uniforms.uShadeK.value=e?this.shadeStrength:0),this.ctx?.requestRender()}classAt(e,t){let n=this.raster;if(!n)return null;let r=(ae(e)+180)/360,i=(90-t)/180;if(n.bounds){let[e,t,a,o]=Wn(n.bounds);if(r=(r-e)/a,i=(i-t)/o,r<0||r>=1||i<0||i>=1)return null}let a=Math.min(n.width-1,Math.max(0,Math.floor(r*n.width))),o=Math.min(n.height-1,Math.max(0,Math.floor(i*n.height)));return n.data[o*n.width+a]??null}onAttach(e){this.material=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uCentralLon:e.uniforms.uCentralLon,uLimbShade:e.uniforms.uLimbShade,uClass:{value:null},uPalette:{value:null},uSize:{value:new t(1,1)},uRegion:{value:new w(0,0,1,1)},uRegionOn:{value:0},uOpacity:{value:this.opacity},uSoftOpacity:{value:this.softOpacity??this.opacity},uMask:{value:null},uHasMask:{value:0},uEdgeColor:{value:new w(0,0,0,0)},uEdgeWidth:{value:0},uCasing:{value:new w(0,0,0,0)},uNear:{value:null},uWide:{value:0},uSmooth:{value:+!!this.smooth},uOutsideAlpha:{value:this.outsideAlpha},uEdgeOver:{value:0},uEdgeLit:{value:0},uPixelRatio:e.uniforms.uPixelRatio,uHatchFrom:{value:0},uHatchColor:{value:new w(0,0,0,0)},uHatchCasing:{value:new w(1,1,1,0)},uHatchGeom:{value:new a(1.4,7,1)},uHatchLand:{value:1},uSweepOn:{value:0},uSweep:{value:1},uSweepGeom:{value:new t(7.5,60)},uSweepKey:{value:null},uShadeTex:{value:this.shadeTexture},uShadeK:{value:this.shadeTexture?this.shadeStrength:0},uEdgeSolid:{value:0}},vertexShader:me,fragmentShader:Un,transparent:!0,blending:1,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),this.mesh=new O(e.surfaceGeometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.group.add(this.mesh),this.uploadPalette(),this.uploadRaster(),this.uploadMask(),this.applyEdge(),this.applyHatch(),this.applySweep()}onDetach(){this.material?.dispose(),this.classTexture?.dispose(),this.paletteTexture?.dispose(),this.maskTexture?.dispose(),this.nearTexture?.dispose(),this.nearTexture=null,this.nearDirty=!0,this.sweepKeyTexture?.dispose(),this.sweepKeyTexture=null,this.sweepKeySig=``,this.material=null,this.mesh=null,this.classTexture=null,this.paletteTexture=null,this.maskTexture=null}onFrame(){let e=this.raster,t=this.material?.uniforms;if(!t||!e||!this.nearDirty||!this.edge?.wide||!this.edge.litOnly||e.bounds)return;this.nearDirty=!1;let n=e=>{let t=this.palette[e];return t!==void 0&&(typeof t==`string`||t.alpha>.995)};this.nearTexture?.dispose();let r=new i(Hn(e,n),e.width,e.height,C,s);r.minFilter=l,r.magFilter=l,r.generateMipmaps=!1,r.unpackAlignment=1,r.needsUpdate=!0,this.nearTexture=r,t.uNear.value=r,t.uWide.value=1}uploadMask(){if(!this.material)return;this.maskTexture?.dispose(),this.maskTexture=null;let t=this.landMask;if(!t){this.material.uniforms.uMask.value=null,this.material.uniforms.uHasMask.value=0;return}let n=new i(t.data,t.width,t.height,m,s);n.minFilter=v,n.magFilter=v,n.wrapS=k,n.wrapT=e,n.generateMipmaps=!1,n.unpackAlignment=1,n.needsUpdate=!0,this.maskTexture=n,this.material.uniforms.uMask.value=n,this.material.uniforms.uHasMask.value=1}applyEdge(){if(!this.material)return;let e=this.edge;this.material.uniforms.uWide.value=e?.wide&&this.nearTexture&&!this.nearDirty?1:0;let t=this.material.uniforms.uEdgeColor.value;if(!e||!(e.widthPx>0)){t.set(0,0,0,0),this.material.uniforms.uCasing.value.set(0,0,0,0),this.material.uniforms.uEdgeWidth.value=0,this.material.uniforms.uEdgeOver.value=0,this.material.uniforms.uEdgeLit.value=0,this.material.uniforms.uEdgeSolid.value=0;return}this.material.uniforms.uEdgeSolid.value=+!!e.solid,this.material.uniforms.uEdgeOver.value=+!!e.overTransparent,this.material.uniforms.uEdgeLit.value=+!!e.litOnly;let n=new f(e.color);t.set(n.r,n.g,n.b,Math.min(1,Math.max(0,e.alpha??1))),this.material.uniforms.uEdgeWidth.value=e.widthPx;let r=new f(e.casing??`#000000`);this.material.uniforms.uCasing.value.set(r.r,r.g,r.b,e.casing?e.casingPx??0:0)}applyHatch(){if(!this.material)return;let e=this.material.uniforms,t=this.hatch;if(!t||!(t.fromClass>=1)){e.uHatchFrom.value=0;return}e.uHatchFrom.value=Math.min(255,Math.round(t.fromClass));let n=new f(t.color);e.uHatchColor.value.set(n.r,n.g,n.b,Math.min(1,Math.max(0,t.alpha??1)));let r=new f(t.casing??`#ffffff`);e.uHatchCasing.value.set(r.r,r.g,r.b,t.casing?Math.min(1,Math.max(0,t.casingAlpha??.55)):0),e.uHatchGeom.value.set(t.widthPx??1.4,Math.max(2,t.spacingPx??7),t.casing?t.casingPx??1:0),e.uHatchLand.value=t.landOnly===!1?0:1}applySweep(){if(!this.material)return;let e=this.material.uniforms,t=this.sweep;if(!t){e.uSweepOn.value=0;return}e.uSweepOn.value=1,e.uSweep.value=Math.min(1,Math.max(0,t.progress)),e.uSweepGeom.value.set(t.halfWidthDeg??7.5,Math.max(1,t.spanDeg??60));let n=t.classLon.join(`,`);if(n===this.sweepKeySig&&this.sweepKeyTexture)return;this.sweepKeyTexture?.dispose();let a=new i(Kn(t.classLon),256,1,r,s);a.minFilter=l,a.magFilter=l,a.generateMipmaps=!1,a.needsUpdate=!0,this.sweepKeyTexture=a,this.sweepKeySig=n,e.uSweepKey.value=a}uploadRaster(){let t=this.raster;if(!this.material||!this.mesh)return;if(this.classTexture?.dispose(),this.classTexture=null,!t){this.mesh.visible=!1;return}let n=new i(t.data,t.width,t.height,m,s);n.minFilter=l,n.magFilter=l,n.wrapS=e,n.wrapT=e,n.generateMipmaps=!1,n.unpackAlignment=1,n.needsUpdate=!0,this.classTexture=n,this.material.uniforms.uClass.value=n,this.material.uniforms.uSize.value.set(t.width,t.height),this.material.uniforms.uRegionOn.value=+!!t.bounds,t.bounds&&this.material.uniforms.uRegion.value.set(...Wn(t.bounds)),this.mesh.visible=!0}uploadPalette(){if(!this.material)return;let e=new Uint8Array(1024),t=new f;this.palette.forEach((n,r)=>{if(r>255)return;let i=typeof n==`string`?n:n.color,a=typeof n==`string`?1:n.alpha;t.set(i);let o=t.getHex(d);e[r*4]=o>>16&255,e[r*4+1]=o>>8&255,e[r*4+2]=o&255,e[r*4+3]=Math.round(Math.min(1,Math.max(0,a))*255)}),this.paletteTexture?.dispose();let n=new i(e,256,1,r,s);n.colorSpace=d,n.minFilter=l,n.magFilter=l,n.generateMipmaps=!1,n.needsUpdate=!0,this.paletteTexture=n,this.material.uniforms.uPalette.value=n}};function Kn(e){let t=new Uint8Array(1024);return e.forEach((e,n)=>{if(n>255||e===null||!Number.isFinite(e))return;let r=((e+180)%360+360)%360/360,i=Math.round(r*65535);t[n*4]=i>>8,t[n*4+1]=i&255,t[n*4+2]=255,t[n*4+3]=255}),t}var qn=`
  ${he}
  uniform vec3 uSun;
  uniform vec3 uNight;
  uniform float uMaxAlpha;
  uniform float uSoft;
  void main() {
    float lon = vLonLat.x + uCentralLon;
    float lat = vLonLat.y;
    vec3 n = vec3(cos(lat) * cos(lon), cos(lat) * sin(lon), sin(lat));
    float d = dot(n, uSun);
    if (d >= 0.0) discard;
    float a = min(1.0, -d / uSoft) * uMaxAlpha;
    gl_FragColor = vec4(uNight * limbShade(), a);
    #include <colorspace_fragment>
  }
`;function Jn(e,t){let n=e*Math.PI/180,r=t*Math.PI/180;return[Math.cos(r)*Math.cos(n),Math.cos(r)*Math.sin(n),Math.sin(r)]}var Yn=class extends p{material=null;mesh=null;sun=[1,0,0];color;maxAlpha;soft;constructor(e,t={}){super(e),this.color=t.color??`#14213d`,this.maxAlpha=t.maxAlpha??.55,this.soft=Math.sin((t.twilightDeg??6)*Math.PI/180)}setSun(e,t){this.sun=Jn(e,t),this.material&&this.material.uniforms.uSun.value.set(...this.sun),this.ctx?.requestRender()}onAttach(e){this.material=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uCentralLon:e.uniforms.uCentralLon,uLimbShade:e.uniforms.uLimbShade,uSun:{value:new a(...this.sun)},uNight:{value:new f(this.color)},uMaxAlpha:{value:this.maxAlpha},uSoft:{value:this.soft}},vertexShader:me,fragmentShader:qn,transparent:!0,blending:1,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-3}),this.mesh=new O(e.surfaceGeometry,this.material),this.mesh.frustumCulled=!1,e.group.add(this.mesh)}onDetach(){this.material?.dispose(),this.material=null,this.mesh=null}getSunDirection(){return this.sun}};function Xn(e){let t=Math.abs(e);return t<1e-6||Math.abs(t-23.5)<1e-6||Math.abs(t-66.5)<1e-6}function Zn(e){let t=Math.round(Math.abs(e)*10)/10;return t===0?`0°`:`${t}°${e>0?`N`:`S`}`}function Qn(e){let t=((e+180)%360+360)%360-180;t=Math.round(t*10)/10;let n=Math.abs(t);return n===0?`0°`:n===180?`180°`:`${n}°${t>0?`E`:`W`}`}var $n=4,er=3,tr=class{view=``;last=``;repeats=0;recent=new Map;next(e,t){let n=t.map(e=>[e.l,e.t,e.r,e.b].map(Math.round).join(`,`)).join(`|`);return e===this.view?n!==this.last&&(this.repeats=this.recent.has(n)?this.repeats+1:0):(this.view=e,this.recent.clear(),this.repeats=0),this.last=n,this.recent.set(n,t),this.recent.size>$n&&this.recent.delete(this.recent.keys().next().value),this.repeats>=er?[...this.recent.values()].flat():t}},nr=(e,t)=>e.l<t.r&&e.r>t.l&&e.t<t.b&&e.b>t.t;function rr(e,t,n,r){let i=Math.PI/180;return Math.sin(t*i)*Math.sin(r*i)+Math.cos(t*i)*Math.cos(r*i)*Math.cos((e-n)*i)}var ir=class extends p{options;root=null;items=[];linesKey=``;sizeKey=``;pending=!1;morph=0;animating=!1;width=0;height=0;laid=null;spots=new Map;settler=new tr;live={view:{lon:0,lat:0,zoom:1},circle:null};settleTimer=null;layoutCount=0;constructor(e,t){super(e),this.options=t}getVisibleTexts(){return this.items.filter(e=>e.shown).map(e=>e.text)}onAttach(e){this.root=document.createElement(`div`),this.root.className=`de-gratlabel-layer`,this.root.dataset.layer=this.id,e.overlay.appendChild(this.root)}onDetach(){this.ctx&&j(this.ctx.overlay).clear(this.id),this.root?.remove(),this.root=null,this.items=[],this.linesKey=``,this.forget()}onVisibilityChange(e){this.root&&(this.root.style.display=e?``:`none`),this.forget(),!e&&this.ctx&&j(this.ctx.overlay).clear(this.id)}onFrame(e){this.morph=e.morph,this.animating=e.animating!==!1,this.width=e.width,this.height=e.height,this.pending||(this.pending=!0,queueMicrotask(()=>{this.pending=!1,this.tick()}))}forget(){this.laid=null,this.spots.clear(),this.settleTimer!==null&&clearTimeout(this.settleTimer),this.settleTimer=null}tick(){let e=this.ctx;if(!e||!this.root||!this.visible)return;let t=performance.now(),n=this.layoutKey(e),r=this.laid;r&&r.key===n&&t>=r.at&&t-r.at<100?(this.follow(e),this.settleTimer??=setTimeout(()=>{this.settleTimer=null,this.ctx?.requestRender()},Math.ceil(100-(t-r.at)))):(this.forget(),this.layoutCount++,this.place(),this.laid={at:t,key:n})}layoutKey(e){let t=this.options.source(),n=t?.visible?t.getLabelLines():null,r=document.documentElement.dataset,i=e.projection;return[this.morph,this.animating,this.width,this.height,r.mode??``,r.contrast??``,i.shapeKey,i.centralLon,n?`${n.lons.join(`,`)};${n.lats.join(`,`)};${n.parallels.join(`,`)}`:`off`,...j(e.overlay).priority().map(e=>`${e.l},${e.t},${e.r},${e.b}`)].join(`|`)}refreshLive(e){this.live.view=this.options.view();let t=this.morph>.02&&e.projection.family===`azimuthal`;this.live.circle=t?or(e):null}follow(e){if(this.spots.size===0)return;this.refreshLive(e);let t=new Map;for(let[e,n]of this.spots){let r=n();r&&ar(e,r[0],r[1],this.width,this.height)&&t.set(e,{x:r[0],y:r[1]})}this.write(e,t)}hideAll(){for(let e of this.items)e.shown&&=(e.el.style.visibility=`hidden`,!1);this.ctx&&j(this.ctx.overlay).clear(this.id)}sync(e,t){let n=`${t?`f`:`g`}|${e.lons.join(`,`)}|${e.lats.join(`,`)}`;if(n===this.linesKey||!this.root)return;this.linesKey=n;let r=[],i=(e,t,n,i,a)=>{let o=document.createElement(`div`);o.className=`de-gratlabel de-gratlabel--${e}${this.options.className?` ${this.options.className}`:``}`,o.textContent=i,o.dataset.gratlabel=i,o.style.visibility=`hidden`,r.push({key:`${e}:${t}:${n??``}`,text:i,kind:e,value:t,side:n,rank:a,el:o,w:0,h:0,shown:!1,at:``})};for(let n of e.lats){let e=n===0?0:ur(n)?3:1;t?(i(`lat`,n,`left`,Zn(n),e),i(`lat`,n,`right`,Zn(n),e)):i(`lat`,n,null,Zn(n),e)}for(let t of e.lons)i(`lon`,t,null,Qn(t),t===0?0:2);r.sort((e,t)=>e.rank-t.rank),this.root.replaceChildren(...r.map(e=>e.el)),this.items=r,this.sizeKey=``}place(){let e=this.ctx;if(!e||!this.root||!this.visible)return;let t=this.options.source();if(!t||!t.visible){this.hideAll();return}let n=this.morph,r=n>.02&&n<.98;if(r&&(this.animating||e.projection.family===`azimuthal`||e.projection.wrapsY)){this.hideAll();return}let i=r||n>=.5,a=i&&e.projection.family===`azimuthal`;this.sync(t.getLabelLines(),i&&!a);let o=e.overlay,s=o.clientWidth,c=o.clientHeight;if(s===0||c===0)return;let l=o.getBoundingClientRect(),u=[];for(let e of o.querySelectorAll(`.de-label`)){if(e.style.visibility===`hidden`||e.style.display===`none`)continue;let t=e.getBoundingClientRect();t.width!==0&&t.height!==0&&u.push({l:t.left-l.left,t:t.top-l.top,r:t.right-l.left,b:t.bottom-l.top})}let d=this.options.view();u.push(...this.settler.next(`${d.lon}|${d.lat}|${d.zoom}|${n}|${s}x${c}|${e.projection.shapeKey}|${e.projection.centralLon}`,j(o).priority()));for(let e of this.options.avoid?.()??[])e.right-e.left<=0||e.bottom-e.top<=0||u.push({l:e.left-l.left-2,t:e.top-l.top-2,r:e.right-l.left+2,b:e.bottom-l.top+2});let f=`${document.documentElement.dataset.mode??``}|${document.documentElement.dataset.contrast??``}|${this.linesKey}`;if(f!==this.sizeKey){this.sizeKey=f;for(let e of this.items)e.w=e.el.offsetWidth,e.h=e.el.offsetHeight}this.refreshLive(e);let p=this.live,m=p.view,h=t.getLabelLines(),g=Math.max(2,Math.round((this.items[0]?.h??14)*.18)),_=[],v=new Map,y=i?null:o.getBoundingClientRect(),b=p.circle,x=(e,t)=>{if(!b)return!0;let n=(b.r-t)*(b.r-t);for(let[t,r]of[[e.l,e.t],[e.r,e.t],[e.l,e.b],[e.r,e.b]])if((t-b.cx)*(t-b.cx)+(r-b.cy)*(r-b.cy)>n)return!1;return!0},S=(t,n,r)=>{let i={l:n-4,t:r-1,r:n+t.w+4,b:r+t.h+1};if(!ar(t,n,r,s,c)||!x({l:n,t:i.t,r:n+t.w,b:i.b},4))return null;for(let e of u)if(nr(i,e))return null;for(let e of _)if(nr(i,e))return null;if(y){for(let[r,a]of[[n-1,i.t],[n+t.w+1,i.t],[n-1,i.b],[n+t.w+1,i.b]])if(!e.pick(y.left+r,y.top+a))return null}return i},C=(e,t,n)=>{_.push(t),v.set(e,{x:t.l+4,y:t.t+1}),this.spots.set(e,n)},w=(e,t,n)=>{let r=_.length,i=[];for(let n of e)for(let[e,[r,a]]of t(n).entries()){let o=S(n,r,a);if(o){i.push([n,o,()=>t(n)[e]]),_.push(o);break}}if(_.length=r,!n)for(let[e,t,n]of i)C(e,t,n);return i.length},T=this.items.filter(e=>e.kind===`lat`),E=this.items.filter(e=>e.kind===`lon`);if(!i){let t=()=>Math.max(.2,p.view.zoom),n=(e,n)=>rr(e,n,p.view.lon,p.view.lat)>=(t()>1.5?.5:.26),r=r=>i=>{let a=Math.asin(Math.min(.95,r/t()))*180/Math.PI,o=p.view.lon-a;if(!n(o,i.value))return[];let s=e.project(o,i.value);return s.visible?[[s.x+g,s.y-i.h-1]]:[]},i=r(.55),a=w(T,i,!0);for(let e of[.75,.3]){if(a>=T.length)break;let t=r(e),n=w(T,t,!0);n>a&&(i=t,a=n)}w(T,i,!1);let o=[...h.lats].sort((e,t)=>Math.abs(e-m.lat)-Math.abs(t-m.lat)),s=t=>r=>{if(!n(r.value,t))return[];let i=e.project(r.value,t);return i.visible?[[i.x+g,i.y+1],[i.x-g-r.w,i.y+1]]:[]},c=null,l=0;for(let e of o.slice(0,3)){let t=w(E,s(e),!0);t>l+(c===null?0:1)&&(c=e,l=t)}c!==null&&w(E,s(c),!1)}else if(b&&Math.abs(e.projection.center.lat)<90-1e-9){let t=e.projection,n=t.centralLon,r=(e,n)=>ce(t.center.lon,t.center.lat,e,n)<=90;for(let e of o.querySelectorAll(`.de-label[data-point-id]`)){if(e.style.visibility===`hidden`||e.style.display===`none`)continue;let t=e.getBoundingClientRect();t.width!==0&&t.height!==0&&u.push({l:t.left-l.left-20,t:t.top-l.top,r:t.left-l.left,b:t.bottom-l.top})}w(T.filter(e=>Xn(e.value)),t=>{if(!r(n,t.value))return[];let i=e.project(n,t.value),a=i.y>=(p.circle??b).cy?i.y-t.h-1:i.y+1;return[[i.x+g,a],[i.x-g-t.w,a]]},!1),w(E.filter(e=>sr(e.value,30)),t=>{if(!r(t.value,0))return[];let n=e.project(t.value,0);return[[n.x+g,n.y+1],[n.x-g-t.w,n.y+1],[n.x+g,n.y-t.h-1],[n.x-g-t.w,n.y-t.h-1]]},!1)}else if(b){let t=e.projection,n=t.centralLon,r=ze(t);w(T,r=>{if(!t.inView(n,r.value))return[];let i=e.project(n,r.value),a=i.y>=(p.circle??b).cy?i.y-r.h-1:i.y+1;return[[i.x+g,a],[i.x-g-r.w,a]]},!1);let i=Math.max(1,...E.map(e=>e.w)),a=cr(b.r,i,h.lons);w(E.filter(e=>sr(e.value,a)),t=>{let n=lr(p.circle??b,e.project(t.value,r),t.w,t.h,g);if(!n)return[];let i=-n.uy,a=n.ux,o=t.w/2+g+2;return[[n.x,n.y],[n.x+i*o,n.y+a*o],[n.x-i*o,n.y-a*o]]},!1)}else if(e.projection.wrapsY){let t=e.projection,n=t.centralLon;w(T.filter(e=>e.side===`left`||e.value!==0),t=>{let r=e.project(t.side===`left`?n:n+180,t.value);return[[r.x+g,r.y-t.h-1],[r.x-g-t.w,r.y-t.h-1]]},!1);let r=this.items[0]?.h??14,i=h.parallels.map(t=>({lat:t,y:e.project(n,t).y})).filter(e=>e.y>=0&&e.y+r+8<=c).sort((e,t)=>+(t.lat===0)-(e.lat===0)||t.y-e.y)[0];i&&w(E.filter(e=>Math.abs(t.relativeLon(e.value))<=75),t=>{let n=e.project(t.value,i.lat);return[[n.x+g,n.y+1],[n.x-g-t.w,n.y+1]]},!1)}else{let t=e.projection.centralLon;w(T,n=>{let i=e.project(n.side===`left`?t-179.999:t+179.999,n.value);return i.y<0||i.y>c||r&&!i.visible?[]:[[n.side===`left`?Math.max(i.x,0)+g+2:Math.min(i.x,s)-g-2-n.w,i.y-n.h-1]]},!1);let n=this.items[0]?.h??14,i=h.parallels.map(n=>({lat:n,y:e.project(t,n).y})).filter(e=>e.y>=0&&e.y+n+8<=c).sort((e,t)=>t.y-e.y),a=t=>n=>{let i=e.project(n.value,t);return i.x<0||i.x>s||r&&!i.visible?[]:[[i.x+g,i.y+1],[i.x-g-n.w,i.y+1]]};for(let e of i.slice(0,3))if(w(E,a(e.lat),!0)>=Math.min(4,E.length)){w(E,a(e.lat),!1);break}}this.write(e,v)}write(e,t){j(e.overlay).set(this.id,[...t.entries()].map(([e,t])=>({l:t.x,t:t.y,r:t.x+e.w,b:t.y+e.h})),!0);for(let e of this.items){let n=t.get(e);if(n){let t=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`;t!==e.at&&(e.el.style.transform=t),e.at=t}let r=n!==void 0;r!==e.shown&&(e.el.style.visibility=r?`visible`:`hidden`,e.shown=r)}}};function ar(e,t,n,r,i){return!(t<2||n-1<2||t+e.w>r-2||n+e.h+1>i-2)}function or(e){let t=e.projection,n=e.project(t.center.lon,t.center.lat),[r,i]=Be(t),a=e.project(r,i),o=Math.hypot(a.x-n.x,a.y-n.y);return!Number.isFinite(o)||o<10?null:{cx:n.x,cy:n.y,r:o}}function sr(e,t){let n=e/t;return Math.abs(n-Math.round(n))<1e-6}function cr(e,t,n){let r=e=>n.some(t=>Math.abs(t-e)<1e-6),i=n.length>1?Math.abs(n[1]-n[0]):30;for(let n of[30,60,90])if(!(n<i-1e-6||!r(0)||!r(n))&&e*n*(Math.PI/180)>=t+24)return n;return 90}function lr(e,t,n,r,i){let a=t.x-e.cx,o=t.y-e.cy,s=Math.hypot(a,o);if(s<1e-6)return null;let c=a/s,l=o/s,u=e.r-i-4,d=(Math.abs(c)*n+Math.abs(l)*r)/2+i;for(let t=0;t<40;t++){let t=e.cx+c*(e.r-d),i=e.cy+l*(e.r-d),a=!0;for(let[o,s]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let c=t+o*n/2-e.cx,l=i+s*r/2-e.cy;if(c*c+l*l>u*u){a=!1;break}}if(a)return{x:t-n/2,y:i-r/2,ux:c,uy:l};d+=1}return null}function ur(e){let t=Math.abs(e);return Math.abs(t-23.5)<1e-6||Math.abs(t-66.5)<1e-6}var dr=`
  ${u}
  ${Ae}
  attribute vec4 iTip;   // 箭頭尖端：相對經度、緯度（弧度）、平面座標
  attribute vec4 iFrom;  // 尖端之前的一個點，用來決定箭頭方向
  attribute vec4 iColor;
  attribute float iSize; // 箭頭長度（CSS 像素）
  uniform vec2 uResolution;
  uniform float uPixelRatio;
  uniform float uLift;
  varying vec4 vColor;
  void main() {
    vColor = iColor;
    vec4 tipV = modelViewMatrix * vec4(morphPos(iTip.xy, iTip.zw, uLift), 1.0);
    vec3 nV = normalize(normalMatrix * morphNormal(iTip.xy, iTip.zw));
    if (arrowHeadBack(tipV.xyz, nV)) {
      gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
      return;
    }
    vec4 c1 = projectionMatrix * tipV;
    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(morphPos(iFrom.xy, iFrom.zw, uLift), 1.0);
    vec2 halfRes = uResolution * 0.5;
    vec2 s1 = c1.xy / c1.w * halfRes;
    vec2 s0 = c0.xy / c0.w * halfRes;
    vec2 d = s1 - s0;
    float len = length(d);
    vec2 dir = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);
    float size = iSize * uPixelRatio;
    // 尖端稍微往前，蓋住線段末端的半圓
    vec2 s = s1 + dir * (position.x + ${M.forward.toFixed(6)}) * size + nrm * position.y * size;
    gl_Position = arrowHeadClip(s, halfRes, c1, tipV.xyz, nV, uLift);
  }
`,fr=`
  varying vec4 vColor;
  void main() {
    gl_FragColor = vColor;
    #include <colorspace_fragment>
  }
`,pr=class{mesh;geometry;material;count=0;constructor(e,t){this.material=new c({uniforms:{uMorph:e.uMorph,uLiftCut:e.uLiftCut,uResolution:e.uResolution,uPixelRatio:e.uPixelRatio,uLift:{value:t}},vertexShader:dr,fragmentShader:fr,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.geometry=this.createGeometry(0),this.mesh=new O(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}createGeometry(e){let t=new _,{half:r,notch:i}=M;t.setAttribute(`position`,new n(new Float32Array([0,0,0,-1,r,0,-i,0,0,-1,-r,0]),3)),t.setIndex([0,1,2,0,2,3]);let o=Math.max(1,e);return t.setAttribute(`iTip`,new E(new Float32Array(o*4),4)),t.setAttribute(`iFrom`,new E(new Float32Array(o*4),4)),t.setAttribute(`iColor`,new E(new Float32Array(o*4),4)),t.setAttribute(`iSize`,new E(new Float32Array(o),1)),t.instanceCount=e,t.boundingSphere=new y(new a,10),t}setArrows(e,t){if(this.geometry.dispose(),this.geometry=this.createGeometry(e.length),this.mesh.geometry=this.geometry,this.count=e.length,this.mesh.visible=this.count>0,this.count===0)return;let n=this.geometry.getAttribute(`iTip`).array,r=this.geometry.getAttribute(`iFrom`).array,i=this.geometry.getAttribute(`iColor`).array,a=this.geometry.getAttribute(`iSize`).array,o=new f;e.forEach((e,s)=>{let c=s*4;n[c]=e.tipLon*A,n[c+1]=e.tipLat*A,r[c]=e.fromLon*A,r[c+1]=e.fromLat*A,t.forwardRad(n[c],n[c+1],n,c+2),t.forwardRad(r[c],r[c+1],r,c+2),o.set(e.color),i[c]=o.r,i[c+1]=o.g,i[c+2]=o.b,i[c+3]=e.opacity,a[s]=e.size})}dispose(){this.geometry.dispose(),this.material.dispose()}},mr=class extends p{paths=new Map;lines=null;arrows=null;lift;cap;opacity=1;constructor(e=`paths`,t=[],n={}){super(e),this.lift=n.lift??.004,this.cap=n.cap??`butt`;for(let e of t)this.paths.set(e.id,e)}setPath(e){this.paths.set(e.id,e),this.rebuild()}setPaths(e){this.paths.clear();for(let t of e)this.paths.set(t.id,t);this.rebuild()}removePath(e){this.paths.delete(e)&&this.rebuild()}clear(){this.paths.clear(),this.rebuild()}setOpacity(e){e!==this.opacity&&(this.opacity=e,this.lines?.setStyle({opacity:e}),this.ctx?.requestRender())}getPathIds(){return[...this.paths.keys()]}maxFlatSegmentLength(){return this.lines?.maxFlatSegmentLength()??0}onAttach(e){this.lines=new P(e.uniforms,{color:`#000`,width:3,cap:this.cap,opacity:this.opacity},{lift:this.lift,perPartStyle:!0}),this.arrows=new pr(e.uniforms,this.lift),e.group.add(this.lines.mesh,this.arrows.mesh),this.rebuild()}onDetach(){this.lines?.dispose(),this.arrows?.dispose(),this.lines=null,this.arrows=null}onProjectionChange(){this.rebuild()}rebuild(){let e=this.ctx;if(!e||!this.lines||!this.arrows)return;let t=e.projection,n=[],r=[],i=[],a=[];for(let e of this.paths.values()){if(e.points.length<2)continue;let o=g(e.points,e.maxStepDeg??1,e.interpolation),s=le(o,t.centralLon,ee(o));if(s.parts.length===0)continue;let c=e.width??3,l={color:e.color??`#b3261e`,width:c,opacity:e.opacity??1,dash:e.dash??null},u=e.arrow??`none`,d=e.arrowSize??Math.max(12,c*4),f={color:l.color,opacity:l.opacity??1,size:d},p=s.parts.length-1,m=null,h=null;if(u===`end`||u===`both`){let e=s.parts[p],t=e.length;m={tipLon:e[t-2],tipLat:e[t-1],fromLon:e[t-4],fromLat:e[t-3],...f},a.push(m)}if(u===`start`||u===`both`){let e=s.parts[0];h={tipLon:e[0],tipLat:e[1],fromLon:e[2],fromLat:e[3],...f},a.push(h)}let _=f.opacity<1;s.parts.forEach((e,t)=>{n.push(e),r.push(s.distances[t]),i.push(_&&(t===p&&m||t===0&&h)?{...l,headEnd:t===p?m:null,headStart:t===0?h:null}:l)})}this.lines.setParts(n,t,{distances:r,styles:i}),this.arrows.setArrows(a,t),e.requestRender()}};function hr(e){return Math.max(0,Math.min(60,e+50))}function gr(e,t,n){let r=n*A,i=1+t*Math.cos(r),a=t*Math.sin(r);return{lat:e+Math.atan2(a,i)/A,lift:Math.hypot(i,a)-1}}var _r={body:`#b4c8de`,rise:`#c3b8f0`,sink:`#f3d39a`,edge:`#6d87a6`,mark:`#3f5d80`,fillOpacity:.72,edgeOpacity:.9,guide:`#4a5564`},vr=`
  uniform float uShown;
  const float HALF_PI = 1.5707963;
  // 鏡頭在地球座標裡的位置（地球座標：+y 北極，相對經度 0 在 +z）
  vec3 cameraInModel() {
    mat3 r = mat3(modelViewMatrix);
    return -(transpose(r) * modelViewMatrix[3].xyz);
  }
  float wrapPi(float x) {
    return x - 6.2831853 * floor((x + 3.14159265) / 6.2831853);
  }
  // mer.x = 1：跟著視角，mer.y 為 ±1（右、左）；mer.x = 0：固定經線，mer.y 為相對經度（弧度）。
  float meridianLon(vec2 mer) {
    if (mer.x < 0.5) return mer.y;
    vec3 c = cameraInModel();
    return wrapPi(atan(c.x, c.z) + mer.y * HALF_PI);
  }
  // 模型座標 → 視圖座標。跟著視角的剖面再繞「過地球中心、畫面的垂直軸」往鏡頭轉 δ = asin(1 / 鏡頭距離)：
  // 透視下地球的輪廓離畫面中央只有 90 度 − δ（倍率 1 時約 76 度），正好 ±90 度的經線在輪廓後面，
  // 圈的底部會被地球擋住、看起來變矮。轉到輪廓上，圈剛好從球緣長出來；
  // 只繞畫面的垂直軸轉，畫面上的上下位置幾乎不變，所以「上升」「下沉」等標註仍放在 ±90 度的經線上。
  // 轉的角度隨緯度遞減（乘上 cos 緯度）：到極點不轉，左右兩側的剖面在極點不會交叉。
  vec4 toView(vec3 p, vec2 mer, float lat) {
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    if (mer.x < 0.5) return mv;
    vec3 c = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    float dl = asin(clamp(1.0 / max(length(c), 1.0001), 0.0, 1.0)) * (1.0 - uMorph) * cos(lat);
    float s = sin(dl) * mer.y;
    float co = cos(dl);
    vec3 r = mv.xyz - c;
    r = vec3(r.x * co - r.z * s, r.y, r.x * s + r.z * co);
    return vec4(c + r, 1.0);
  }
  // 這一點是否疊在球面上（視線先經過這一點、再碰到地球）：1 是在球面範圍內，0 是在球緣外。
  // 背面的點本來就被深度測試擋住，所以只用「視線離地球中心多遠」判斷
  float overFace(vec3 viewPos) {
    vec3 center = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    vec3 ray = normalize(viewPos);
    float miss = length(center - ray * dot(center, ray));
    return 1.0 - smoothstep(0.93, 0.99, miss);
  }
  float loopVisibility(float lon, float lat) {
    // 經線平面的法線（地球本身的座標，東向）
    vec3 e = vec3(cos(lon), 0.0, -sin(lon));
    vec3 eView = normalize(normalMatrix * e);
    // 圈中心所在的地表點
    vec3 p0 = vec3(sin(lon) * cos(lat), sin(lat), cos(lon) * cos(lat));
    vec4 mv0 = modelViewMatrix * vec4(p0, 1.0);
    vec3 toCam = normalize(-mv0.xyz);
    vec3 n0 = normalize(normalMatrix * p0);
    // 1：平面和視線垂直（整個圈攤在眼前）；0：平面對著鏡頭（壓成一條線）
    float side = abs(dot(eView, toCam));
    // 正面或剛好在地球邊緣的圈都看得到；轉到背面的淡出。
    // 用「地球中心往鏡頭」的方向判斷（不用圈中心往鏡頭）：透視下，畫面中央經度 ±90 度的經線
    // 本來就在輪廓後面一點，用圈中心判斷會把球緣的剖面誤當成背面
    vec3 camDir = normalize(-(modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz);
    float front = dot(n0, camDir);
    float v = smoothstep(0.42, 0.78, side) * smoothstep(-0.34, -0.04, front);
    return v * uShown * (1.0 - smoothstep(0.0, 0.3, uMorph));
  }
`,yr=`
  ${u}
  ${vr}
  attribute vec2 aMer;
  attribute vec2 aFlat;   // 固定經線時的平面座標（跟著視角時改用近似值，反正攤平途中已淡出）
  attribute vec3 aLLH;    // 緯度（弧度）、高度、圈中心的緯度（弧度）
  attribute vec4 aBand;   // 橫向位置（-1 內緣、+1 外緣）、沿線距離、上下分量、往外法線的高度分量
  attribute vec3 aCell;   // 小箭頭間距、半厚度（地球半徑的倍數）、是否在直線段（圓角處為 0）
  attribute float aStrength; // 強弱（0 到 1）
  varying float vAcross;
  varying float vS;
  varying float vTone;
  varying float vUp;
  varying float vOver;
  varying vec3 vCell;
  varying float vVis;
  varying float vStrength;
  // 東西向的圈往北傾斜的角度（弧度）：鏡頭緯度 + 50 度，夾在 0 到 60 度（和 zonalLean() 相同）
  float zonalLeanRad() {
    vec3 c = cameraInModel();
    float phi = asin(clamp(c.y / max(length(c), 1e-4), -1.0, 1.0));
    return clamp(phi + ${50*Math.PI/180}, 0.0, ${60*Math.PI/180});
  }
  void main() {
    vAcross = aBand.x;
    vS = aBand.y;
    vTone = aBand.z;
    vUp = aBand.w;
    vCell = aCell;
    vStrength = aStrength;
    if (aMer.x > 1.5) {
      // 東西向的圈：aMer.y 是這一點的相對經度，aLLH.x 是緯度（固定），aLLH.y 是高度
      float zl = aMer.y;
      float zlat = aLLH.x;
      float h = aLLH.y;
      float beta = zonalLeanRad();
      vec3 p = morphPos(vec2(zl, zlat), aFlat, h * cos(beta));
      vec3 north = vec3(-sin(zl) * sin(zlat), cos(zlat), -cos(zl) * sin(zlat));
      p += north * h * sin(beta) * (1.0 - uMorph);
      vec4 zmv = modelViewMatrix * vec4(p, 1.0);
      vec3 r0 = vec3(sin(zl) * cos(zlat), sin(zlat), cos(zl) * cos(zlat));
      vec3 camDir = normalize(-(modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz);
      float front = dot(normalize(normalMatrix * r0), camDir);
      vVis = smoothstep(-0.3, 0.02, front) * uShown * (1.0 - smoothstep(0.0, 0.3, uMorph));
      vOver = 0.0;
      gl_Position = projectionMatrix * zmv;
      return;
    }
    float lon = meridianLon(aMer);
    vec2 flatPos = aMer.x > 0.5 ? vec2(lon, aLLH.x) : aFlat;
    vVis = loopVisibility(lon, aLLH.z);
    vec4 mv = toView(morphPos(vec2(lon, aLLH.x), flatPos, aLLH.y), aMer, aLLH.x);
    // 疊在球面上（視線先經過這一點、再碰到地球）的部分：例如視角往極區傾斜時的極地圈。
    // 這些部分調淡，球面上的徽章與箭頭仍看得清楚；球緣外的剖面不受影響
    vOver = overFace(mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,br=`
  uniform vec3 uBody;
  uniform vec3 uRise;
  uniform vec3 uSink;
  uniform vec3 uEdgeColor;
  uniform vec3 uMark;
  uniform float uFill;
  uniform float uEdge;
  uniform float uOpacity;
  uniform float uTime;     // 秒（暫停時不前進）
  uniform float uSpeed;    // 小箭頭前進的速度（地球半徑／秒）
  uniform float uFlow;     // 1：播放中（箭頭後面拖一道光）
  uniform float uMarkPx;   // 小箭頭線條的半寬（裝置像素）
  varying float vAcross;
  varying float vS;
  varying float vTone;
  varying float vUp;
  varying float vOver;
  varying vec3 vCell;
  varying float vVis;
  varying float vStrength;
  void main() {
    if (vVis < 0.003) discard;
    float a = clamp(vAcross, -1.0, 1.0);
    float aa = abs(a);
    float fw = max(fwidth(vAcross), 1e-4);
    // 外緣、內緣的反鋸齒
    float coverage = 1.0 - smoothstep(1.0 - fw, 1.0, aa);
    // 顏色：單一色相的淡藍灰本體；只在上升、下沉的那一端淡淡染上紫、琥珀。
    // 換色時經過稍亮的白，不讓兩種顏色直接相混（琥珀混藍灰會變成濁褐色）
    float up = smoothstep(0.55, 0.95, vTone);
    float down = smoothstep(0.55, 0.95, -vTone);
    float k = max(up, down);
    vec3 base = mix(uBody, up > down ? uRise : uSink, k);
    base = mix(base, vec3(1.0), 0.9 * k * (1.0 - k));
    // 體積感（柔和）：把環帶當成一根管子，光從「離地方向偏前」照來；外上方略亮、內側略暗，
    // 明暗只差一成多，不出現深淺條紋
    float z = sqrt(max(0.0, 1.0 - aa * aa));
    float lit = a * vUp * 0.5 + a * 0.2 + z * 0.4;
    vec3 c = base * (0.94 + 0.09 * lit) + vec3(0.05) * smoothstep(0.3, 1.0, lit);
    float alpha = uFill * (0.92 + 0.12 * aa * aa);
    // 乾淨的細邊線（約 1 像素）
    float edge = 1.0 - smoothstep(fw * 0.7, fw * 1.9, 1.0 - aa);
    c = mix(c, uEdgeColor, edge * uEdge);
    alpha = mix(alpha, 0.92, edge * uEdge);
    // 中線上的方向小箭頭（「›」形，尖端朝流向），間距在每個圈上剛好整除，接縫處不會斷
    float sp = vCell.x;
    float ht = vCell.y;
    float rPerPx = max(fwidth(vS), 1e-6);
    // 弱的圈（vStrength 小）小箭頭走得慢；強度 1 時和原本相同
    float phase = (vS - uTime * uSpeed * (0.4 + 0.6 * vStrength)) / sp;
    float f = fract(phase);
    // 尖端在 f = 0.5、a = 0；兩翼往後掠
    float d = (f - 0.5) * sp + aa * ht * 0.9;
    float dpx = abs(d) / rPerPx;
    float arm = 1.0 - smoothstep(0.6, 0.74, aa);
    // 圓角處內緣被壓縮、箭頭會變形，只畫在直線段上
    float mark = (1.0 - smoothstep(uMarkPx - 0.8, uMarkPx + 0.8, dpx)) * arm * smoothstep(0.6, 0.95, vCell.z);
    // 播放時箭頭後面拖一道柔和的光
    float trail = d;
    float glow = uFlow * exp(-pow((trail + sp * 0.16) / (sp * 0.13), 2.0)) * (1.0 - aa * 0.6);
    c = mix(c, vec3(1.0), glow * 0.4);
    c = mix(c, uMark, mark * 0.85);
    alpha = mix(alpha, 0.92, mark);
    // 疊在球面上的部分整個淡出：視角往極區傾斜時，左右兩側的剖面在極點附近才不會交疊
    alpha *= coverage * vVis * uOpacity * (1.0 - vOver) * (0.5 + 0.5 * vStrength);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(c, alpha);
    #include <colorspace_fragment>
  }
`,xr=`
  ${u}
  ${vr}
  attribute vec2 aCorner; // 沿線位置（0、1）、左右（-1、+1）
  attribute vec2 aMer;
  attribute vec3 aA;      // 起點：緯度（弧度）、高度、沿線距離
  attribute vec3 aB;
  uniform vec2 uResolution;
  uniform float uPixelRatio;
  uniform float uWidth;   // CSS 像素
  varying float vAcross;
  varying float vHalf;
  varying float vS;
  varying float vVis;
  void main() {
    float lon = meridianLon(aMer);
    vec4 v0 = toView(morphPos(vec2(lon, aA.x), vec2(lon, aA.x), aA.y), aMer, aA.x);
    vec4 v1 = toView(morphPos(vec2(lon, aB.x), vec2(lon, aB.x), aB.y), aMer, aB.x);
    vec4 c0 = projectionMatrix * v0;
    vec4 c1 = projectionMatrix * v1;
    vec2 halfRes = uResolution * 0.5;
    vec2 s0 = c0.xy / c0.w * halfRes;
    vec2 s1 = c1.xy / c1.w * halfRes;
    vec2 d = s1 - s0;
    float len = length(d);
    vec2 dir = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);
    float hw = uWidth * uPixelRatio * 0.5;
    float r = hw + 1.0;
    float along = aCorner.x;
    vec2 s = mix(s0, s1, along) + nrm * aCorner.y * r;
    vec4 c = mix(c0, c1, along);
    gl_Position = vec4(s / halfRes * c.w, c.z, c.w);
    vAcross = aCorner.y * r;
    vHalf = hw;
    vS = mix(aA.z, aB.z, along);
    // 疊在球面上的那一段不畫（和環帶相同）
    vVis = loopVisibility(lon, mix(aA.x, aB.x, along)) * (1.0 - overFace(mix(v0, v1, along).xyz));
  }
`,Sr=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uDash;     // 虛線一個週期的長度（地球半徑的倍數）
  varying float vAcross;
  varying float vHalf;
  varying float vS;
  varying float vVis;
  void main() {
    if (vVis < 0.003) discard;
    float alpha = 1.0 - smoothstep(vHalf - 0.5, vHalf + 0.5, abs(vAcross));
    float f = fract(vS / uDash);
    float w = max(fwidth(vS / uDash), 1e-4);
    alpha *= smoothstep(0.0, w, f) * (1.0 - smoothstep(0.58 - w, 0.58, f));
    alpha *= vVis * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(uColor, alpha);
    #include <colorspace_fragment>
  }
`,Cr=[0,-1,1,-1,1,1,0,1],wr=1,Tr=.006,Er=.12;function Dr(e){let t=Math.min(e.top,e.topDown??e.top);return Math.max(.012,Math.min(.064,.36*(t-Tr)))}function Or(e){let t=e.thickness??Dr(e),n=e.topDown??e.top,r=pn({upLat:e.upLon,downLat:e.downLon,top:e.top-t/2,topDown:n-t/2,bottom:Tr+t/2,insetDeg:wr+t/2/A,step:.004});return{loop:r,band:mn(r,t),thickness:t}}function kr(e){let t=e.length,n=e.map(([e,t])=>[e*A,t]),r=n.map((e,r)=>{let i=n[r===0?t-2:r-1],a=n[r],o=n[r===t-1?1:r+1],s=Math.atan2(a[1]-i[1],a[0]-i[0]),c=Math.atan2(o[1]-a[1],o[0]-a[0]),l=Math.abs(c-s);return l>Math.PI&&(l=2*Math.PI-l),l});return r.map((e,n)=>{for(let e=-3;e<=3;e++){let i=((n+e)%(t-1)+(t-1))%(t-1);if(r[i]>2*A)return 0}return 1})}var Ar=class extends p{specs=[];zonal=[];guides=[];style;fadeMs;shownTarget=!1;shown=0;flowing=!1;scale=1;clock=0;lastTime=-1;bandGeometry=null;guideGeometry=null;bandMaterial=null;guideMaterial=null;meshes=[];shownUniform={value:0};timeUniform={value:0};flowUniform={value:0};constructor(e=`vertical-loops`,t={}){super(e),this.style=t.style??_r,this.fadeMs=t.fadeMs??400}setLoops(e){this.specs=[...e],this.rebuild()}getLoops(){return this.specs}setZonalLoops(e){this.zonal=[...e],this.rebuild()}getZonalLoops(){return this.zonal}setGuides(e){this.guides=[...e],this.rebuild()}getGuides(){return this.guides}setShown(e){e!==this.shownTarget&&(this.shownTarget=e,this.fadeMs<=0&&(this.shown=+!!e),this.lastTime=-1,this.ctx?.requestRender())}getShown(){return this.shown}setFadeMs(e){this.fadeMs=e}setFlowing(e){e!==this.flowing&&(this.flowing=e,this.lastTime=-1,this.flowUniform.value=+!!e,this.ctx?.requestRender())}isAnimating(){return this.flowing&&this.shown>0}setScale(e){this.scale=e,this.applyStyle(),this.ctx?.requestRender()}setStyle(e){this.style=e,this.applyStyle(),this.ctx?.requestRender()}applyStyle(){let e=this.style,t=this.bandMaterial;t&&(t.uniforms.uBody.value.set(e.body),t.uniforms.uRise.value.set(e.rise),t.uniforms.uSink.value.set(e.sink),t.uniforms.uEdgeColor.value.set(e.edge),t.uniforms.uMark.value.set(e.mark),t.uniforms.uFill.value=e.fillOpacity,t.uniforms.uEdge.value=e.edgeOpacity);let n=this.guideMaterial;n&&(n.uniforms.uColor.value.set(e.guide),n.uniforms.uWidth.value=1.6*this.scale)}onAttach(e){let t=e.uniforms,n={transparent:!0,depthWrite:!1,depthTest:!0,side:2};this.bandMaterial=new c({...n,uniforms:{uMorph:t.uMorph,uLiftCut:t.uLiftCut,uShown:this.shownUniform,uTime:this.timeUniform,uFlow:this.flowUniform,uSpeed:{value:.045},uBody:{value:new f},uRise:{value:new f},uSink:{value:new f},uEdgeColor:{value:new f},uMark:{value:new f},uFill:{value:.7},uEdge:{value:.9},uOpacity:{value:1},uMarkPx:{value:1.3}},vertexShader:yr,fragmentShader:br}),this.guideMaterial=new c({...n,uniforms:{uMorph:t.uMorph,uLiftCut:t.uLiftCut,uResolution:t.uResolution,uPixelRatio:t.uPixelRatio,uShown:this.shownUniform,uWidth:{value:1.6},uColor:{value:new f},uOpacity:{value:.85},uDash:{value:.022}},vertexShader:xr,fragmentShader:Sr}),this.applyStyle(),this.rebuild()}onDetach(){this.bandGeometry?.dispose(),this.guideGeometry?.dispose(),this.bandMaterial?.dispose(),this.guideMaterial?.dispose(),this.bandGeometry=this.guideGeometry=null,this.bandMaterial=this.guideMaterial=null,this.meshes=[]}onProjectionChange(){this.rebuild()}onFrame(e){let t=this.ctx;if(!t)return;let n=this.lastTime<0?0:Math.min(100,e.time-this.lastTime);this.lastTime=e.time;let r=+!!this.shownTarget,i=!1;if(this.shown!==r){let e=this.fadeMs>0?n/this.fadeMs:1;this.shown=r>this.shown?Math.min(r,this.shown+e):Math.max(r,this.shown-e),i=this.shown!==r}this.shownUniform.value=this.shown,this.bandMaterial&&(this.bandMaterial.uniforms.uMarkPx.value=1.5*this.scale*e.pixelRatio);let a=this.specs.length>0||this.zonal.length>0||this.guides.length>0;for(let e of this.meshes)e.visible=this.shown>0&&a;let o=!1;this.flowing&&this.shown>0&&e.morph<.3&&(this.clock+=n/1e3,this.timeUniform.value=this.clock,o=!0),i?t.requestRender():o?on(t):this.lastTime=-1}rebuild(){let e=this.ctx;if(!e||!this.bandMaterial||!this.guideMaterial)return;let t=e.projection,r=(e,n)=>{let r=[0,0];return t.forwardRad(e,n,r,0),[r[0],r[1]]},i=e=>e.limb===void 0?[0,t.relativeLon(e.lon??0)*A]:[1,e.limb],s=[],c=[],l=[],u=[],d=[],f=[],p=[];for(let e of this.specs){let t=e.thickness??Dr(e),n=e.topDown??e.top,a=pn({upLat:e.upLat,downLat:e.downLat,top:e.top-t/2,topDown:n-t/2,bottom:Tr+t/2,insetDeg:wr+t/2/A,step:.004}),o=mn(a,t),m=i(e),h=a.center[0]*A,g=Math.max(3,Math.round(a.length/Er)),_=a.length/g,v=s.length/2,y=kr(a.points);for(let e=0;e<a.points.length;e++){for(let[n,i]of[[o.inner[e],-1],[o.outer[e],1]]){let p=n[0]*A;s.push(m[0],m[1]),m[0]>.5?c.push(0,0):c.push(...r(m[1],p)),l.push(p,n[1],h),u.push(i,a.along[e],a.vertical[e],o.outwardUp[e]),d.push(_,t/2,y[e]),f.push(1)}if(e>0){let t=v+(e-1)*2;p.push(t,t+1,t+3,t,t+3,t+2)}}}for(let e of this.zonal){let{loop:n,band:i,thickness:a}=Or(e),o=e.lat*A,m=Math.max(3,Math.round(n.length/Er)),h=n.length/m,g=s.length/2,_=kr(n.points),v=Math.max(0,Math.min(1,e.strength??1));for(let e=0;e<n.points.length;e++){for(let[p,m]of[[i.inner[e],-1],[i.outer[e],1]]){let g=t.relativeLon(p[0])*A;s.push(2,g),c.push(...r(g,o)),l.push(o,p[1],o),u.push(m,n.along[e],n.vertical[e],i.outwardUp[e]),d.push(h,a/2,_[e]),f.push(v)}if(e>0){let t=g+(e-1)*2;p.push(t,t+1,t+3,t,t+3,t+2)}}}this.bandGeometry?.dispose();let m=new o,h=s.length/2;m.setAttribute(`position`,new n(new Float32Array(h*3),3)),m.setAttribute(`aMer`,new n(new Float32Array(s),2)),m.setAttribute(`aFlat`,new n(new Float32Array(c),2)),m.setAttribute(`aLLH`,new n(new Float32Array(l),3)),m.setAttribute(`aBand`,new n(new Float32Array(u),4)),m.setAttribute(`aCell`,new n(new Float32Array(d),3)),m.setAttribute(`aStrength`,new n(new Float32Array(f),1)),m.setIndex(p),m.boundingSphere=new y(new a,10),this.bandGeometry=m;let g=[],_=[],v=[],b=[],x=[],S=0;for(let e of this.guides){let t=i(e),n=0;for(let r=0;r+1<e.points.length;r++){let[i,a]=e.points[r],[o,s]=e.points[r+1],c=i*A,l=o*A,u=Math.hypot(l-c,s-a);for(let e=0;e<4;e++)g.push(Cr[e*2],Cr[e*2+1]),_.push(t[0],t[1]),v.push(c,a,n),b.push(l,s,n+u);let d=S*4;x.push(d,d+1,d+2,d,d+2,d+3),n+=u,S++}}this.guideGeometry?.dispose();let C=new o;C.setAttribute(`position`,new n(new Float32Array(S*4*3),3)),C.setAttribute(`aCorner`,new n(new Float32Array(g),2)),C.setAttribute(`aMer`,new n(new Float32Array(_),2)),C.setAttribute(`aA`,new n(new Float32Array(v),3)),C.setAttribute(`aB`,new n(new Float32Array(b),3)),C.setIndex(x),C.boundingSphere=new y(new a,10),this.guideGeometry=C;for(let t of this.meshes)e.group.remove(t);let w=this.specs.length>0||this.zonal.length>0||this.guides.length>0,T=(t,n,r)=>{let i=new O(t,n);return i.frustumCulled=!1,i.renderOrder=r,i.visible=this.shown>0&&w,e.group.add(i),i};this.meshes=[T(m,this.bandMaterial,0),T(C,this.guideMaterial,1)],e.requestRender()}},jr=6,Mr=8,Nr=class extends p{lines;style;lift;pixelTolerance;levels;active=-1;warmUpPending=!1;projectionStale=!1;job=null;constructor(e,t=[],n={}){super(e),this.lines=t,this.style=n.style??{color:`#3d4a5c`,width:1.5},this.lift=n.lift??.002,this.pixelTolerance=n.pixelTolerance??.6;let r=[...n.detailLevels??[.2,.1,.04]].filter(e=>e>0).sort((e,t)=>t-e);r.push(0),this.levels=r.map(e=>({tolerance:e,lines:null,batch:null,builtFor:null}))}setData(e){this.lines=e;for(let e of this.levels)e.lines=null,e.builtFor=null;this.update()}setStyle(e){this.style={...this.style,...e};for(let t of this.levels)t.batch?.setStyle(e);this.ctx?.requestRender()}setPixelTolerance(e){this.pixelTolerance=e,this.update()}get sourceSegmentCount(){let e=0;for(let t=0;t<this.lines.length;t++)e+=Math.max(0,this.lines[t].length-1);return e}get segmentCount(){return this.levels[this.active]?.batch?.segmentCount??0}get activeTolerance(){return this.levels[this.active]?.tolerance??0}maxFlatSegmentLength(){return this.levels[this.active]?.batch?.maxFlatSegmentLength()??0}onAttach(){this.update()}onDetach(){this.job=null;for(let e of this.levels)e.batch?.dispose(),e.batch=null,e.builtFor=null;this.active=-1}onProjectionChange(){this.visible?this.update():this.projectionStale=!0}onVisibilityChange(e){e&&this.projectionStale&&this.update()}onFrame(e){let t=this.pickLevel();t===this.active?this.job&&this.job.urgent&&(this.job.urgent=!1,this.scheduleWarmUp()):this.isReady(t)||!this.isReady(this.active)?this.update():(this.job&&this.job.index===t||this.startJob(t),this.job.urgent=!0),this.job?.urgent&&(this.runJob(jr),this.job&&this.ctx?.requestRender())}isReady(e){let t=this.levels[e];return!!t&&!!t.batch&&t.builtFor===this.ctx?.projection}startJob(e){this.job={index:e,steps:this.prepareSteps(e),urgent:!1}}runJob(e){let t=this.job;if(!t||!this.ctx)return;let n=performance.now()+e;do if(t.steps.next().done){this.job=null,this.pickLevel()===t.index&&this.active!==t.index?this.update():this.scheduleWarmUp();return}while(performance.now()<n)}pickLevel(){let e=this.ctx;if(!e)return this.levels.length-1;let t=e.uniforms,n=t.uDashScale.value*A/Math.max(t.uPixelRatio.value,1e-6),r=this.pixelTolerance/Math.max(n,1e-6);for(let e=0;e<this.levels.length;e++)if(this.levels[e].tolerance<=r)return e;return this.levels.length-1}prepare(e){this.job?.index===e&&(this.job=null);let t=this.prepareSteps(e);for(;!t.next().done;);}*prepareSteps(e){let t=this.ctx,n=this.levels[e];if(!t||!n)return;let r=t.projection;if(!n.lines){if(n.tolerance>0){let e=this.lines,t=[],r=0;for(let i=0;i<e.length;i++)if(t.push(ye(e[i],n.tolerance)),r+=e[i].length,r>=2048&&(r=0,yield,e!==this.lines))return;n.lines=t}else n.lines=this.lines}n.batch||(n.batch=new P(t.uniforms,this.style,{lift:this.lift}),n.batch.mesh.visible=!1,t.group.add(n.batch.mesh));let i=n.batch;if(n.builtFor!==r){if(n.builtFor&&n.builtFor.centralLon===r.centralLon)yield*i.reprojectSteps(r);else{n.builtFor=null;let e=n.lines,t=[],a=0;for(let n=0;n<e.length;n++){for(let i of le(e[n],r.centralLon).parts)t.push(r.wrapsY?oe(i):i);a+=e[n].length,a>=2048&&(a=0,yield)}yield*i.setPartsSteps(t,r)}n.builtFor=r}}update(){let e=this.ctx;if(!e)return;this.job=null,this.projectionStale=!1;let t=this.pickLevel();this.prepare(t),this.active=t,this.levels.forEach((e,n)=>{e.batch&&(e.batch.mesh.visible=n===t)}),e.requestRender(),this.scheduleWarmUp()}scheduleWarmUp(){if(this.warmUpPending||!this.ctx)return;if(!this.job){let e=this.levels.length-1,t=this.levels.findIndex((t,n)=>n!==this.active&&(n!==e||this.active>=e-1)&&!this.isReady(n));if(t<0)return;this.startJob(t)}this.warmUpPending=!0;let e=e=>{if(this.warmUpPending=!1,!this.ctx)return;if(!this.job){this.scheduleWarmUp();return}let t=e&&!e.didTimeout?Math.max(e.timeRemaining()-1,2):Mr;this.runJob(t),this.job&&this.scheduleWarmUp()};typeof requestIdleCallback==`function`?requestIdleCallback(e,{timeout:1e3}):setTimeout(e,200)}},Pr={warm:`#ee8a3c`,cool:`#3f7fc8`,opacity:.5,stripe:`#1d4f8a`,stripeOpacity:.35},Fr=6,Ir=`
  ${he}
  #define MAX_PATCHES ${Fr}
  uniform vec4 uGeo[MAX_PATCHES];   // 中心經度、緯度（弧度，經度為絕對值）、東西半徑、南北半徑（弧度）
  uniform vec2 uKind[MAX_PATCHES];  // 種類（1 暖、0 冷）、濃淡
  uniform vec3 uWarm;
  uniform vec3 uCool;
  uniform vec3 uStripe;
  uniform float uStripeOpacity;
  uniform float uOpacity;
  uniform float uPixelRatio;
  uniform float uScale;
  uniform sampler2D uLand;
  uniform float uHasLand;

  float wrapPi(float x) {
    return x - 6.2831853 * floor((x + 3.14159265) / 6.2831853);
  }

  void main() {
    float lon = vLonLat.x + uCentralLon;
    float lat = vLonLat.y;
    vec3 warm = vec3(0.0);
    float aw = 0.0;
    vec3 cool = vec3(0.0);
    float ac = 0.0;
    for (int i = 0; i < MAX_PATCHES; i++) {
      vec4 g = uGeo[i];
      vec2 k = uKind[i];
      if (k.y <= 0.001) continue;
      vec2 d = vec2(wrapPi(lon - g.x) / g.z, (lat - g.y) / g.w);
      float r = length(d);
      if (r >= 1.0) continue;
      // 中央均勻、外圈三成柔和淡出
      float a = (1.0 - smoothstep(0.62, 1.0, r)) * k.y;
      if (k.x > 0.5) aw = max(aw, a);
      else ac = max(ac, a);
    }
    if (aw + ac < 0.004) discard;
    // 冷暖相遇的地方：較濃的那一個在上面，不混成灰紫色
    float total = max(aw, ac);
    vec3 col = aw >= ac ? uWarm : uCool;
    float alpha = total * uOpacity;
    if (ac > aw) {
      // 較冷的水：細橫紋（螢幕上每 6 像素一條，授課模式放大）
      float y = gl_FragCoord.y / uPixelRatio;
      float s = 6.0 * uScale;
      float line = 1.0 - smoothstep(0.55 * uScale, 0.55 * uScale + 0.9, abs(mod(y, s) - s * 0.5));
      col = mix(col, uStripe, line * uStripeOpacity);
    }
    if (uHasLand > 0.5) {
      float land = texture2D(uLand, equirectUv()).r;
      alpha *= 1.0 - smoothstep(0.35, 0.75, land);
    }
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(globeShade(col), alpha);
    #include <colorspace_fragment>
  }
`,Lr=class extends p{live=[];material=null;mesh=null;style;shownTarget=!1;shown=0;fadeMs=300;morphMs=700;t=1;lastTime=-1;scale=1;land=null;constructor(e=`sea-patches`,t={}){super(e),this.style=t.style??Pr}setPatches(e,t={}){let n=e.slice(0,Fr).map(e=>{let t=this.live.find(t=>t.spec.id===e.id),n=t?{...t.now}:{...e,strength:0};return{spec:{...e},now:{...n},from:n}});if(this.live=n,this.t=t.instant||this.morphMs<=0?1:0,this.t>=1)for(let e of this.live)e.now={...e.spec};this.lastTime=-1,this.upload(),this.ctx?.requestRender()}getPatches(){return this.live.map(e=>({...e.now}))}setShown(e){e!==this.shownTarget&&(this.shownTarget=e,this.fadeMs<=0&&(this.shown=+!!e),this.lastTime=-1,this.ctx?.requestRender())}getShown(){return this.shown}setFadeMs(e,t=e*2.3){this.fadeMs=e,this.morphMs=t}setScale(e){this.scale=e,this.material&&(this.material.uniforms.uScale.value=e),this.ctx?.requestRender()}setStyle(e){this.style=e,this.applyStyle(),this.ctx?.requestRender()}setLandMask(e){this.land?.dispose();let t=new te(e);t.wrapS=k,t.minFilter=v,t.magFilter=v,t.generateMipmaps=!1,this.land=t,this.material&&(this.material.uniforms.uLand.value=t,this.material.uniforms.uHasLand.value=1),this.ctx?.requestRender()}hasLandMask(){return this.land!==null}applyStyle(){let e=this.material?.uniforms;e&&(e.uWarm.value.set(this.style.warm),e.uCool.value.set(this.style.cool),e.uStripe.value.set(this.style.stripe),e.uStripeOpacity.value=this.style.stripeOpacity)}onAttach(e){this.material=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uCentralLon:e.uniforms.uCentralLon,uLimbShade:e.uniforms.uLimbShade,uLight:e.uniforms.uLight,uPixelRatio:e.uniforms.uPixelRatio,uGeo:{value:Array.from({length:Fr},()=>new w)},uKind:{value:Array.from({length:Fr},()=>new t)},uWarm:{value:new f},uCool:{value:new f},uStripe:{value:new f},uStripeOpacity:{value:.3},uOpacity:{value:0},uScale:{value:this.scale},uLand:{value:this.land},uHasLand:{value:+!!this.land}},vertexShader:me,fragmentShader:Ir,transparent:!0,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),this.applyStyle(),this.mesh=new O(e.surfaceGeometry,this.material),this.mesh.frustumCulled=!1,e.group.add(this.mesh),this.upload()}onDetach(){this.material?.dispose(),this.land?.dispose(),this.land=null,this.material=null,this.mesh=null}onFrame(e){if(!this.ctx)return;let t=this.lastTime<0?0:Math.min(100,e.time-this.lastTime);this.lastTime=e.time;let n=!1,r=+!!this.shownTarget;if(this.shown!==r){let e=this.fadeMs>0?t/this.fadeMs:1;this.shown=r>this.shown?Math.min(1,this.shown+e):Math.max(0,this.shown-e),n=this.shown!==r}if(this.t<1){this.t=Math.min(1,this.t+(this.morphMs>0?t/this.morphMs:1));let e=this.t*this.t*(3-2*this.t);for(let t of this.live){let n=(t,n)=>t+(n-t)*e;t.now={...t.spec,lon:n(t.from.lon,t.spec.lon),lat:n(t.from.lat,t.spec.lat),rx:n(t.from.rx,t.spec.rx),ry:n(t.from.ry,t.spec.ry),strength:n(t.from.strength,t.spec.strength)}}this.t<1&&(n=!0)}this.upload(),n?this.ctx.requestRender():this.lastTime=-1}upload(){if(!this.material||!this.mesh)return;let e=this.material.uniforms.uGeo.value,t=this.material.uniforms.uKind.value;for(let n=0;n<Fr;n++){let r=this.live[n]?.now;e[n].set(r?r.lon*A:0,r?r.lat*A:0,r?Math.max(.01,r.rx*A):1,r?Math.max(.01,r.ry*A):1),t[n].x=+(r?.kind===`warm`),t[n].y=r?r.strength:0}this.material.uniforms.uOpacity.value=this.style.opacity*this.shown,this.mesh.visible=this.shown>0&&this.live.some(e=>e.now.strength>0)}},Rr=(e,t)=>((t-e+180)%360+360)%360-180;function zr(e){let t=[];for(let n of e)if(t.length===0)t.push([n[0],n[1]]);else{let e=t[t.length-1];t.push([e[0]+Rr(e[0],n[0]),n[1]])}if(t.length>1){let e=t[0],n=t[t.length-1];Math.abs(Rr(e[0],n[0]))<1e-12&&Math.abs(e[1]-n[1])<1e-12&&t.pop()}return t}function Br(e,n=1.5){if(e.length===0)return{pts:[],tris:[]};let r=zr(e[0]);if(r.length<3)return{pts:[],tris:[]};let i=r[0][0],a=e.slice(1).map(e=>{let t=zr(e);if(t.length===0)return t;let n=360*Math.round((i-t[0][0])/360);return t.map(([e,t])=>[e+n,t])}).filter(e=>e.length>=3),o=r.map(([e,n])=>new t(e,n)),s=a.map(e=>e.map(([e,n])=>new t(e,n))),c=b.triangulateShape(o,s),l=[...r,...a.flat()],u=[],d=[],f=Math.max(.001,n),p=(e,t)=>Math.max(Math.abs(e[0]-t[0]),Math.abs(e[1]-t[1]));for(let[e,t,n]of c){let r=l[e],i=l[t],a=l[n],o=Math.min(64,Math.max(1,Math.ceil(Math.max(p(r,i),p(i,a),p(a,r))/f))),s=[];for(let e=0;e<=o;e++){s.push([]);for(let t=0;t<=o-e;t++)s[e].push(u.length),u.push([r[0]+(i[0]-r[0])*e/o+(a[0]-r[0])*t/o,r[1]+(i[1]-r[1])*e/o+(a[1]-r[1])*t/o])}for(let e=0;e<o;e++)for(let t=0;t<o-e;t++)d.push(s[e][t],s[e+1][t],s[e][t+1]),e+t<o-1&&d.push(s[e+1][t],s[e+1][t+1],s[e][t+1])}return{pts:u,tris:d}}function Vr(e){let t=1/0,n=-1/0;for(let r of e)r<t&&(t=r),r>n&&(n=r);let r=[0];return n>180&&r.push(-360),t<-180&&r.push(360),r}function Hr(e,t,n){let r=[0,0],i=null;return n.map((n,a)=>{e.forwardRad(t[a]*A,n[1]*A,r);let o=i===null?r[1]:se(r[1],i);return i??=o,o})}function Ur(e){let t=[0];return e.some(e=>e>Math.PI)&&t.push(-2*Math.PI),e.some(e=>e<-Math.PI)&&t.push(2*Math.PI),t}var Wr=`
  ${u}
  attribute vec2 lonlat;
  attribute vec2 flatPos;
  attribute vec4 aColor;
  uniform float uLift;
  varying vec4 vColor;
  varying float vRel;
  void main() {
    vColor = aColor;
    vRel = lonlat.x;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(morphPos(lonlat, flatPos, uLift), 1.0);
  }
`,Gr=`
  varying vec4 vColor;
  varying float vRel;
  void main() {
    // 超出平面圖左右邊界的部分交給另一份（經度差 360 度）去畫
    if (abs(vRel) > 3.14159265) discard;
    gl_FragColor = vColor;
    #include <colorspace_fragment>
  }
`,Kr=class extends p{specs=[];meshes=new Map;geometry=null;material=null;mesh=null;lift;maxStepDeg;constructor(e=`polygon-fill`,t={}){super(e),this.lift=t.lift??.0015,this.maxStepDeg=t.maxStepDeg??1.5}setPolygons(e){this.specs=[...e];let t=new Set(e.map(e=>e.id));for(let e of[...this.meshes.keys()])t.has(e)||this.meshes.delete(e);this.rebuild()}getPolygonIds(){return this.specs.map(e=>e.id)}triangleCount(){return this.geometry?(this.geometry.getIndex()?.count??0)/3:0}onAttach(e){this.material=new c({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uLift:{value:this.lift}},vertexShader:Wr,fragmentShader:Gr,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.rebuild()}onDetach(){this.geometry?.dispose(),this.material?.dispose(),this.geometry=null,this.material=null,this.mesh=null}onProjectionChange(){this.rebuild()}rebuild(){let e=this.ctx;if(!e||!this.material)return;let t=e.projection,r=[],i=[],s=[],c=[],l=new f;for(let e of this.specs){let n=this.meshes.get(e.id);if(n||(n=e.mesh??Br(e.rings,this.maxStepDeg),this.meshes.set(e.id,n)),n.tris.length===0)continue;l.set(e.color);let a=n.pts[0][0],o=t.relativeLon(a),u=n.pts.map(e=>o+(e[0]-a)),d=t.wrapsY?Hr(t,u,n.pts):null,f=Vr(u).flatMap(e=>(d?Ur(d):[0]).map(t=>({shift:e,dy:t})));for(let{shift:t,dy:a}of f){let o=r.length/2;n.pts.forEach((n,o)=>{r.push((u[o]+t)*A,n[1]*A),i.push(l.r,l.g,l.b,e.opacity),d&&c.push(d[o]+a)});for(let e of n.tris)s.push(o+e)}}this.geometry?.dispose();let u=new o,d=new Float32Array(r),p=new Float32Array(d.length);for(let e=0;e<d.length;e+=2)t.forwardRad(d[e],d[e+1],p,e);c.forEach((e,t)=>p[2*t+1]=e),u.setAttribute(`position`,new n(new Float32Array(d.length/2*3),3)),u.setAttribute(`lonlat`,new n(d,2)),u.setAttribute(`flatPos`,new n(p,2)),u.setAttribute(`aColor`,new n(new Float32Array(i),4)),u.setIndex(s),u.boundingSphere=new y(new a,10),this.geometry=u,this.mesh?this.mesh.geometry=u:(this.mesh=new O(u,this.material),this.mesh.frustumCulled=!1,e.group.add(this.mesh)),this.mesh.visible=s.length>0,e.requestRender()}},qr=.98,Jr=10,Yr=[0,60,-60,100,-100,140,-140];function Xr(e,t,n,r,i){let a=0,o=1,s=n-e,c=r-t,l=(e,t)=>{if(Math.abs(e)<1e-12)return t>=0;let n=t/e;if(e<0){if(n>o)return!1;n>a&&(a=n)}else{if(n<a)return!1;n<o&&(o=n)}return!0};return l(-s,e-i.l)&&l(s,i.r-e)&&l(-c,t-i.t)&&l(c,i.b-t)&&a<=o}var Zr=[-112.5,-67.5,-157.5,-22.5,157.5,22.5,112.5,67.5],Qr=6,$r=[-104,-76,-124,-56,-144,-36,-164,-16,164,16,144,36,124,56,104,76],ei=`.de-gratlabel`,ti=`.de-label[data-point-id]`,ni=20,ri=(e,t)=>e.l<t.r&&e.r>t.l&&e.t<t.b&&e.b>t.t,ii=class extends p{options;ringBatch=null;caseBatch=null;azBatch=null;azLabels=[];root=null;marker=null;centerLabel=null;centerSize={w:0,h:0};rings=[];ringsOn=!0;centerText=``;active=!1;avoidCache=null;readBatch=null;readCaseBatch=null;readEnd=null;readBox=null;readLines=[];readSize={w:0,h:0};reading=null;last={active:!1,rings:[],azimuths:[],center:null,centerLabel:!1,reading:null};constructor(e=`distance-rings`,t){super(e),this.options=t}setRingsVisible(e){this.ringsOn!==e&&(this.ringsOn=e,this.ctx?.requestRender())}setCenterLabel(e){this.centerText!==e&&(this.centerText=e,this.centerLabel&&(this.centerLabel.textContent=e,this.centerSize={w:0,h:0}),this.ctx?.requestRender())}setReading(e){this.reading=e,this.readSize={w:0,h:0},this.readLines.length===2&&(this.readLines[0].textContent=e?e.lines[0]:``,this.readLines[1].textContent=e?e.lines[1]:``),this.rebuildReading(),this.ctx?.requestRender()}getReading(){return this.reading}remeasure(){this.readSize={w:0,h:0};for(let e of[...this.rings,...this.azLabels])e.w=0,e.h=0;this.centerSize={w:0,h:0},this.ctx?.requestRender()}getState(){return this.last}onAttach(e){let{style:t,casing:n}=this.options;if(n&&(this.caseBatch=new P(e.uniforms,n,{lift:.0017}),this.caseBatch.mesh.renderOrder=0,e.group.add(this.caseBatch.mesh)),this.options.azimuthStyle&&(this.azBatch=new P(e.uniforms,this.options.azimuthStyle,{lift:.00175}),this.azBatch.mesh.renderOrder=0,e.group.add(this.azBatch.mesh)),this.ringBatch=new P(e.uniforms,t,{lift:.0018}),this.ringBatch.mesh.renderOrder=1,e.group.add(this.ringBatch.mesh),this.options.readingStyle&&(this.options.readingCasing&&(this.readCaseBatch=new P(e.uniforms,this.options.readingCasing,{lift:.0019}),this.readCaseBatch.mesh.renderOrder=2,e.group.add(this.readCaseBatch.mesh)),this.readBatch=new P(e.uniforms,this.options.readingStyle,{lift:.002}),this.readBatch.mesh.renderOrder=3,e.group.add(this.readBatch.mesh)),this.root=document.createElement(`div`),this.root.className=`de-label-layer`,this.root.dataset.layer=this.id,this.root.dataset.obstacles=`registered`,this.marker=document.createElement(`div`),this.marker.className=`aecenter`,this.marker.dataset.role=`ae-center-mark`,this.marker.setAttribute(`aria-hidden`,`true`),this.centerLabel=document.createElement(`div`),this.centerLabel.className=`de-label maplabel aecenter__label`,this.centerLabel.dataset.role=`ae-center-label`,this.centerLabel.textContent=this.centerText,this.root.append(this.marker,this.centerLabel),this.options.readingStyle){this.readEnd=document.createElement(`div`),this.readEnd.className=`aereading__end`,this.readEnd.dataset.role=`ae-reading-end`,this.readEnd.setAttribute(`aria-hidden`,`true`),this.readEnd.style.display=`none`,this.readBox=document.createElement(`div`),this.readBox.className=`aereading`,this.readBox.dataset.role=`ae-reading`,this.readBox.setAttribute(`role`,`status`),this.readBox.style.display=`none`;let e=document.createElement(`div`);e.className=`aereading__text`,this.readLines=[0,1].map(e=>{let t=document.createElement(`span`);return t.className=`aereading__line`,t.dataset.role=e===0?`ae-reading-distance`:`ae-reading-direction`,t.textContent=this.reading?this.reading.lines[e]:``,t}),e.append(...this.readLines),this.readBox.append(e);let t=this.options.readingClear;if(t){let e=document.createElement(`button`);e.type=`button`,e.className=`btn aereading__clear`,e.dataset.role=`ae-reading-clear`,e.textContent=t.label,e.addEventListener(`click`,()=>t.onClear()),this.readBox.append(e)}this.root.append(this.readEnd,this.readBox)}e.overlay.appendChild(this.root),this.rebuild()}onDetach(){this.ctx&&j(this.ctx.overlay).clear(this.id),this.ringBatch?.dispose(),this.caseBatch?.dispose(),this.readBatch?.dispose(),this.readCaseBatch?.dispose(),this.readBatch=null,this.readCaseBatch=null,this.readEnd=null,this.readBox=null,this.readLines=[],this.azBatch?.dispose(),this.azBatch=null,this.azLabels=[],this.ringBatch=null,this.caseBatch=null,this.root?.remove(),this.root=null,this.marker=null,this.centerLabel=null,this.rings=[]}onVisibilityChange(e){this.root&&(this.root.style.display=e&&this.active?``:`none`),!e&&this.ctx&&j(this.ctx.overlay).clear(this.id)}onProjectionChange(){this.rebuild()}rebuild(){let e=this.ctx;if(!e||!this.ringBatch||!this.root)return;let t=e.projection,n=t.family===`azimuthal`,r=n?Ee(t.extent):[],i=Math.abs(t.center.lat)>90-1e-9,a=r.map(e=>{if(i){let n=t.center.lat>0?90-e.angleDeg:-90+e.angleDeg,r=[];for(let e=-180;e<180;e+=2)r.push(e,n);return r.push(180,n),r}return Oe(t.center,e.angleDeg).flatMap(([e,n])=>{let r=e-t.centralLon;return r>180&&(r-=360),r<-180&&(r+=360),[r,n]})});this.ringBatch.setParts(a,t),this.caseBatch?.setParts(a,t);let o=e=>e.flatMap(([e,n])=>{let r=e-t.centralLon;return r>180&&(r-=360),r<-180&&(r+=360),[r,n]}),s=n&&this.azBatch?ke(t.center,t.extent):[];this.azBatch?.setParts(s.map(e=>o(e.points)),t);for(let e of this.azLabels)e.el.remove();let c=this.options.azimuthName;this.azLabels=c?s.map(e=>{let t=document.createElement(`div`);t.className=`de-label maplabel azlabel`,t.dataset.bearing=String(e.bearing),t.textContent=c(e.bearing),t.style.visibility=`hidden`;let n=e.points[e.points.length-1];return{bearing:e.bearing,el:t,w:0,h:0,shown:!1,end:[n[0],n[1]]}}):[],this.root.append(...this.azLabels.map(e=>e.el));let l=new Map(this.rings.map(e=>[e.km,e]));this.rings=r.map(e=>{let t=l.get(e.km);if(t)return l.delete(e.km),{...t,angleDeg:e.angleDeg};let n=document.createElement(`div`);return n.className=`de-label maplabel ringlabel`,n.dataset.ringKm=String(e.km),n.textContent=De(e.km),n.style.visibility=`hidden`,{km:e.km,angleDeg:e.angleDeg,el:n,w:0,h:0,shown:!1}});for(let e of l.values())e.el.remove();this.root.append(...this.rings.map(e=>e.el)),this.rebuildReading(),e.requestRender()}rebuildReading(){let e=this.ctx;if(!e||!this.readBatch)return;let t=e.projection,n=t.family===`azimuthal`?this.reading:null,r=n?[n.path.flatMap(([e,n])=>{let r=e-t.centralLon;return r>180&&(r-=360),r<-180&&(r+=360),[r,n]})]:[];this.readBatch.setParts(r,t),this.readCaseBatch?.setParts(r,t)}avoidBoxes(e,t){let n=this.avoidCache;if(n&&e-n.at<300&&e>=n.at)return n.boxes;let r=[];for(let e of this.options.avoid?.()??[])e.right-e.left<=0||e.bottom-e.top<=0||r.push({l:e.left-t.left,t:e.top-t.top,r:e.right-t.left,b:e.bottom-t.top});return this.avoidCache={at:e,boxes:r},r}blockedBoxes(e){let t=e.getBoundingClientRect(),n=[],r=(e,r)=>{if(e.style.visibility===`hidden`||e.style.display===`none`||e.closest(`[style*="display: none"]`))return;let i=e.getBoundingClientRect();i.width!==0&&i.height!==0&&n.push({l:i.left-t.left-r,t:i.top-t.top,r:i.right-t.left,b:i.bottom-t.top})};for(let t of e.querySelectorAll(ti))r(t,ni);for(let t of e.querySelectorAll(ei))r(t,0);return n.push(...this.avoidBoxes(performance.now(),t)),n}hideAll(){this.root&&(this.root.style.display=`none`),this.readEnd&&(this.readEnd.style.display=`none`),this.readBox&&(this.readBox.style.display=`none`);for(let e of[...this.rings,...this.azLabels])e.shown&&=(e.el.style.visibility=`hidden`,!1)}onFrame(e){let t=this.ctx;if(!t||!this.ringBatch||!this.root||!this.marker||!this.centerLabel)return;let n=t.projection,r=n.family===`azimuthal`&&e.morph>=.98,i=r&&this.ringsOn,a=this.ringsOn&&n.family===`azimuthal`&&e.morph>.02;this.ringBatch.mesh.visible=a,this.caseBatch&&(this.caseBatch.mesh.visible=a),this.azBatch&&(this.azBatch.mesh.visible=a);let o=r&&this.reading!==null;this.readBatch&&(this.readBatch.mesh.visible=o),this.readCaseBatch&&(this.readCaseBatch.mesh.visible=o),r!==this.active&&(this.active=r,this.root.style.display=r?``:`none`);let s=j(t.overlay);if(!r){this.hideAll(),s.clear(this.id),this.last={active:!1,rings:[],azimuths:[],center:null,centerLabel:!1,reading:null};return}let c=t.overlay.clientWidth,l=t.overlay.clientHeight,u=t.project(n.center.lon,n.center.lat);for(let e of[...this.rings,...this.azLabels])e.w===0&&i&&(e.el.style.visibility=`hidden`,e.shown=!1,e.w=e.el.offsetWidth,e.h=e.el.offsetHeight);this.centerSize.w===0&&this.centerText&&(this.centerSize={w:this.centerLabel.offsetWidth,h:this.centerLabel.offsetHeight}),o&&this.readBox&&this.readSize.w===0&&(this.readBox.style.display=``,this.readBox.style.visibility=`hidden`,this.readSize={w:this.readBox.offsetWidth,h:this.readBox.offsetHeight});let d=this.blockedBoxes(t.overlay),f=[],p=e=>e.l>=2&&e.t>=2&&e.r<=c-2&&e.b<=l-2,m=e=>p(e)&&!d.some(t=>ri(e,t))&&!f.some(t=>ri(e,t)),h={l:u.x-6,t:u.y-6,r:u.x+6,b:u.y+6};this.marker.style.transform=`translate(${(u.x-6).toFixed(1)}px, ${(u.y-6).toFixed(1)}px)`,f.push(h);let g=!1;if(this.centerText){let{w:e,h:t}=this.centerSize,n=[[u.x+6+8,u.y-t/2],[u.x-6-8-e,u.y-t/2],[u.x-e/2,u.y+6+4],[u.x-e/2,u.y-6-4-t]];for(let[r,i]of n){let n={l:r-2,t:i-2,r:r+e+2,b:i+t+2};if(m(n)){f.push(n),this.centerLabel.style.transform=`translate(${r.toFixed(1)}px, ${i.toFixed(1)}px)`,g=!0;break}}}this.centerLabel.style.visibility=g?`visible`:`hidden`;let _=null;if(o&&this.reading&&this.readBox&&this.readEnd){let e=this.reading,n=t.project(e.target.lon,e.target.lat),r=Jr/2;this.readEnd.style.display=``,this.readEnd.style.transform=`translate(${(n.x-r).toFixed(1)}px, ${(n.y-r).toFixed(1)}px)`;let i={l:n.x-r,t:n.y-r,r:n.x+r,b:n.y+r},{w:a,h:o}=this.readSize,s=Math.hypot(n.x-u.x,n.y-u.y)>1e-6?Math.atan2(n.y-u.y,n.x-u.x):-Math.PI/2,d=this.avoidBoxes(performance.now(),t.overlay.getBoundingClientRect()),h=Yr.map(e=>{let t=s+e*Math.PI/180,r=Math.cos(t),i=Math.sin(t),c=15+a/2*Math.abs(r)+o/2*Math.abs(i),l=n.x+r*c,u=n.y+i*c;return{l:l-a/2,t:u-o/2,r:l+a/2,b:u+o/2}}),g=e=>!Xr(u.x,u.y,n.x,n.y,e),v=e=>!d.some(t=>ri(e,t)),y=h.find(e=>m(e)&&g(e))??h.find(e=>p(e)&&g(e)&&v(e))??null;if(!y){let e=h[0],t=Math.max(4,Math.min(c-a-4,e.l)),n=Math.max(4,Math.min(l-o-4,e.t));y={l:t,t:n,r:t+a,b:n+o}}this.readBox.style.display=``,this.readBox.style.visibility=`visible`,this.readBox.style.transform=`translate(${y.l.toFixed(1)}px, ${y.t.toFixed(1)}px)`,f.push(i,y),_={end:{x:n.x,y:n.y},box:y,lines:[...e.lines]}}else this.readEnd&&(this.readEnd.style.display=`none`),this.readBox&&(this.readBox.style.display=`none`);let v=[];if(i&&this.azLabels.length>0)for(let e of this.azLabels){let n=t.project(e.end[0],e.end[1]),r=Math.hypot(n.x-u.x,n.y-u.y),i=r>0?(n.x-u.x)/r:0,a=r>0?(n.y-u.y)/r:0,o=Math.hypot(e.w/2,e.h/2),s=null;for(let t=0;t<4&&!s;t++){let n=r-Qr-o-t*(e.h+2);if(n<=0)break;let c=u.x+i*n,l=u.y+a*n,d={l:c-e.w/2-2,t:l-e.h/2-2,r:c+e.w/2+2,b:l+e.h/2+2};m(d)&&(s=d)}let c=s!==null;s&&(f.push(s),e.el.style.transform=`translate(${(s.l+2).toFixed(1)}px, ${(s.t+2).toFixed(1)}px)`),c!==e.shown&&(e.el.style.visibility=c?`visible`:`hidden`,e.shown=c),v.push({bearing:e.bearing,text:e.el.textContent??``,shown:c,box:s})}else for(let e of this.azLabels)e.shown&&=(e.el.style.visibility=`hidden`,!1);let y=[];if(i&&this.rings.length>0){let e=this.rings.map(e=>{let r=Oe(n.center,e.angleDeg,90)[0],i=t.project(r[0],r[1]);return Math.hypot(i.x-u.x,i.y-u.y)}),r=e[0]*n.extent/this.rings[0].angleDeg,i=e=>[[e.l+2,e.t+2],[e.r-2,e.t+2],[e.l+2,e.b-2],[e.r-2,e.b-2]].every(([e,t])=>Math.hypot(e-u.x,t-u.y)<=r),a=(t,n)=>{let r=this.rings[t],i=n*Math.PI/180,a=u.x+e[t]*Math.cos(i),o=u.y+e[t]*Math.sin(i);return{l:a-r.w/2-2,t:o-r.h/2-2,r:a+r.w/2+2,b:o+r.h/2+2}},o=this.rings.map(()=>null),s=!1,c=this.azLabels.length>0?Zr:$r;for(let e of c){let t=this.rings.map((t,n)=>a(n,e));if(t.every((e,n)=>m(e)&&i(e)&&!t.slice(0,n).some(t=>ri(e,t)))){t.forEach((t,n)=>o[n]=e),s=!0;break}}if(s)this.rings.forEach((e,t)=>f.push(a(t,o[t])));else for(let e=0;e<this.rings.length;e++)for(let t of c){let n=a(e,t);if(m(n)&&i(n)){o[e]=t,f.push(n);break}}this.rings.forEach((e,t)=>{let n=o[t],r=n!=null;if(r){let r=a(t,n);e.el.style.transform=`translate(${(r.l+2).toFixed(1)}px, ${(r.t+2).toFixed(1)}px)`}r!==e.shown&&(e.el.style.visibility=r?`visible`:`hidden`,e.shown=r),y.push({km:e.km,angleDeg:e.angleDeg,text:e.el.textContent??``,shown:r,screenAngle:r?n:null})})}else for(let e of this.rings)e.shown&&=(e.el.style.visibility=`hidden`,!1);s.set(this.id,f),this.last={active:!0,rings:y,azimuths:v,center:{x:u.x,y:u.y},centerLabel:g,reading:_}}};function ai(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`cardimg`)===`preview`}function oi(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`terrpt`)===`preview`}var si=1912;function ci(e){return e>=1912?e-si+1:null}function li(e,t,n=``){let r=t&&e>=1946?ci(e):null;return`${e}${n}年${r===null?``:`（民國${n}${r}${n}年）`}`}function ui(e,t,n,r,i=``){let a=li(e,r,i);return`${a}${a.endsWith(`）`)?``:i}${t}${i}月${i}${n}${i}日`}var R=`中央氣象署`,di=`日本氣象廳`,z={offset:8,name:`臺灣時間`},fi={offset:9,name:`日本時間`},B=e=>({offset:e,name:`當地時間`}),V=`內政部消防署天然災害損失統計`,pi=`中央氣象署災害性地震列表（參考內政部消防署）`,H=`USGS 事件頁`,U=[{id:`meishan1906`,name:`梅山地震`,utc:`1906-03-16T22:42Z`,tz:z,timeText:`清晨6點多`,lon:120.45,lat:23.55,depth:10,mag:6.9,usgsId:null,local:{agency:R,mag:6.7,scale:`ML`,depth:6,lon:120.45,lat:23.55,approx:!0},region:`tw`,place:`嘉義梅山一帶`,intensity:`有些地方達6級`,casualties:{text:`1,258人死亡`,basis:pi},priority:3,body:`清晨，嘉義梅山一帶發生強震，造成1,258人死亡。當時民房多是【土埆厝】，耐震效果很差，強震時容易倒塌。`,sections:[{title:`成因`,items:[`【梅山斷層】以水平錯動為主，屬於【平移（橫移）斷層】：站在一側看對面，對面向右移動。`]},{title:`重要紀錄`,items:[`日本地震學家【大森房吉】來臺調查，確認這次地震是【斷層】錯動造成的。`,`當時臺灣已經有【地震儀】，留下的紀錄保存到今天。`,`嘉義不少廟宇有這次地震後【重修】的紀錄，例如新港奉天宮。`]}],verified:!0},{id:`hsinchu1935`,name:`新竹—臺中地震`,utc:`1935-04-20T22:02Z`,tz:z,lon:120.82,lat:24.35,depth:15,mag:7.1,usgsId:null,local:{agency:R,mag:6.9,scale:`ML`,depth:5,lon:120.82,lat:24.35,approx:!0},region:`tw`,place:`苗栗、臺中一帶`,intensity:`有些地方達6級`,casualties:{text:`3,279人死亡`,basis:`${pi}；地震百問：3,276`},priority:2,body:`這是臺灣有紀錄以來【死亡最多】的地震，苗栗、臺中一帶共有3,279人死亡。鐵路的隧道和橋梁也嚴重毀損。`,sections:[{title:`成因`,items:[`【獅潭斷層】是逆斷層，【屯子腳斷層】是平移（橫移）斷層，兩條一起錯動，同一次地震出現兩種斷層。`]},{title:`重要紀錄`,items:[`縱貫鐵路舊山線有七座隧道、三座橋梁受損。苗栗的【龍騰斷橋】就是當時嚴重受損的橋，後來沒有修復；橋墩之間的磚拱，有一部分是震後為了安全才拆除的。`,`震後臺灣更重視地震觀測，添購【地震儀】，並增設【測候所】。`,`臺中后里的【追悼碑】和舊泰安車站的【復興紀念碑】，記錄了罹難者和重建的過程。`]}],verified:!0},{id:`zhongpu1941`,name:`中埔地震`,utc:`1941-12-16T19:19Z`,tz:z,lon:120.475,lat:23.375,depth:15,mag:7.2,usgsId:null,local:{agency:R,mag:7,scale:`ML`,depth:9,lon:120.475,lat:23.375,approx:!0},region:`tw`,place:`嘉義中埔附近`,intensity:`有些地方達6級`,casualties:{text:`約360人死亡`,basis:`${pi}、土壤液化資料庫：360；地震百問：358；NOAA：319`},body:`凌晨3點多，嘉義中埔附近發生強震，造成約360人死亡。草嶺的山坡大規模崩塌，堵住清水溪，形成【堰塞湖】。`,sections:[{title:`成因`,items:[`臺灣西部受【板塊擠壓】，地殼裡的斷層錯動引發地震。調查時沒有在地面找到【斷層錯動】的痕跡，但有很多大型山崩。`]},{title:`重要紀錄`,items:[`堰塞湖長約7公里、深約160公尺，氣象署稱為【震生湖】。`,`【1942年】豪雨又引發山崩，堰塞湖的天然壩變得更大。1951年（民國40年），草嶺潭在連日豪雨後【潰決】，74名整修壩體的官兵罹難。`,`1999年（民國88年）921地震時，草嶺【再次山崩】，又形成堰塞湖。`]}],history:{topic:`921之前災情第三嚴重`,text:`在921集集大地震之前，這是臺灣災情【第三嚴重】的地震。`,verified:!0},verified:!0},{id:`longitudinal1951`,name:`花東縱谷地震系列`,utc:`1951-10-21T21:34Z`,tz:z,lon:121.725,lat:23.875,depth:25,mag:7.5,usgsId:null,local:{agency:R,mag:7.1,scale:`ML`,depth:4,lon:121.725,lat:23.875,approx:!0},region:`tw`,place:`花蓮附近`,intensity:`有些地方達6級`,casualties:{text:`整個系列共85人死亡`,basis:`中央氣象署十大災害地震圖集（10-22死68、11-25死17）`},priority:4,body:`10月到12月，花東縱谷【接連發生】多次強震，共造成85人死亡。地震活動由花蓮往南，移到玉里和臺東。`,sections:[{title:`成因`,items:[`縱谷位在【菲律賓海板塊】和【歐亞板塊】的交界帶，兩板塊互相擠壓，斷層水平錯動，同時有一側往上抬。`]},{title:`重要紀錄`,items:[`這一系列共記錄到3,037次地震，其中735次是【有感地震】。`,`米崙、玉里、池上【三條斷層】都在這一系列地震中錯動。`]}],verified:!0},{id:`baihe1964`,name:`白河地震`,utc:`1964-01-18T12:04Z`,tz:z,lon:120.575,lat:23.15,depth:23.1,mag:6.5,usgsId:null,local:{agency:R,mag:6.3,scale:`ML`,depth:13,lon:120.575,lat:23.15,approx:!0},region:`tw`,place:`臺南、嘉義一帶`,intensity:`有些地方達6級`,casualties:{text:`106人死亡`,basis:`${pi}、${V}：死106、失蹤0；中央氣象署土壤液化資料庫：死亡與失蹤共106；NOAA：107`},priority:4,body:`晚上8點多，臺南、嘉義一帶發生強震，造成106人死亡。地震後嘉義市鬧區發生【大火】，災情擴大。`,sections:[{title:`成因`,items:[`臺灣位在菲律賓海板塊和歐亞板塊的【交界帶】，兩板塊互相擠壓，西部的地殼也會累積力量、發生地震。`]},{title:`重要紀錄`,items:[`嘉義市由搖晃直接造成的損害不大，但【餘震不斷】、人心慌亂，大家自顧不暇，沒有心思救火。`,`臺南白河的鎮公所、學校和市場有許多【老舊木造房屋】倒塌。`,`部分地區出現【噴砂】，噴出的黑砂堆成像小型泥火山的砂丘。`]}],verified:!0},{id:`hualien1986`,name:`1986花蓮外海地震`,utc:`1986-11-14T21:20Z`,tz:z,lon:121.6,lat:23.9,depth:33.8,mag:7.4,usgsId:`usp0003009`,local:{agency:R,mag:6.8,scale:`ML`,depth:15,lon:121.833,lat:23.992,approx:!0},region:`tw`,place:`花蓮外海`,intensity:`有些地方達6級`,casualties:{text:`十多人死亡、數十人受傷`,basis:`${V}：死13、傷45；中央氣象署圖集：死15、傷62`},body:`震央在【花蓮外海】，受災較重的卻是一百多公里外的【臺北】。地震造成十多人死亡，200多戶建築受損。`,sections:[{title:`成因`,items:[`菲律賓海板塊和歐亞板塊互相擠壓，可能是【逆斷層】活動。臺北盆地的地底是【鬆軟的沉積層】，會把搖晃放大。`]},{title:`重要紀錄`,items:[`花蓮港的水位上升1至2公尺，是一次小型【海嘯】。`,`宜蘭蘇澳港的【碼頭下陷】，海底通訊電纜也受損。`]}],verified:!0},{id:`chichi1999`,name:`921集集大地震`,utc:`1999-09-20T17:47Z`,tz:z,lon:121,lat:23.8,depth:33,mag:7.7,usgsId:`usp0009eq0`,local:{agency:R,mag:7.3,scale:`ML`,depth:8,lon:120.82,lat:23.85},region:`tw`,place:`南投縣集集鎮附近`,intensity:`7級`,casualties:{text:`2,415人死亡、29人失蹤、一萬多人受傷`,basis:`${V}、中央氣象署災害性地震列表：死2,415、失蹤29、重傷11,305（消防署分年表的輕傷欄沒有數字）；USGS、NOAA（較早的統計）：死2,297、傷8,700`},priority:1,body:`凌晨1點47分，臺灣中部發生強震，造成2,415人死亡、29人失蹤。震後，臺灣修改【耐震規範】，也制定了【災害防救法】。`,sections:[{title:`成因`,items:[`【車籠埔斷層】錯動，屬於【逆斷層】：板塊擠壓，讓斷層一側的地面抬升。地表裂開約100公里長。`]},{title:`重要紀錄`,items:[`1999年（民國88年）12月緊急修改【耐震設計規範】，臺灣幾乎所有地區的耐震要求都提高了。`,`2000年（民國89年）7月公布【災害防救法】，成為臺灣防災救災的主要法律。`,`每年9月21日訂為【國家防災日】。`,`臺中霧峰光復國中保留震毀的操場和校舍，成為【九二一地震教育園區】。`]}],history:{topic:`二十世紀陸地規模最大、損害最大`,text:`依中央氣象署的資料，這是二十世紀臺灣【陸地上】規模最大、損害最大的地震。`,verified:!0},verified:!0},{id:`hualien2002`,name:`331南澳地震`,utc:`2002-03-31T06:52Z`,tz:z,lon:122.2,lat:24.3,depth:32.8,mag:7.1,usgsId:`usp000b1e2`,local:{agency:R,mag:6.8,scale:`ML`,depth:13.8,lon:122.19,lat:24.14},region:`tw`,place:`花蓮外海`,intensity:`6級`,casualties:{text:`5人死亡`,basis:V},body:`震央在花蓮外海，最嚴重的災情卻在【臺北市】，全臺共5人死亡。興建中的【臺北101】頂樓起重機吊臂震落。`,sections:[{title:`成因`,items:[`【菲律賓海板塊】往北隱沒，和歐亞板塊的【交界面】錯動，屬於板塊邊界地震，是【逆斷層】活動。`]},{title:`重要紀錄`,items:[`臺北承德路有一棟大樓【嚴重傾斜】。`,`臺灣東部多處公路因【山崩】中斷。`,`日本與那國島測到約20公分的小型【海嘯】。`]}],verified:!0},{id:`hengchun2006`,name:`恆春地震`,utc:`2006-12-26T12:26Z`,tz:z,lon:120.5,lat:21.8,depth:10,mag:7.1,usgsId:`usp000f114`,local:{agency:R,mag:7,scale:`ML`,depth:44.1,lon:120.56,lat:21.69},region:`tw`,place:`恆春外海（第一次地震）`,intensity:`5級`,casualties:{text:`2人死亡、42人受傷`,basis:V},priority:4,body:`恆春外海在8分鐘內發生【兩次】強震，造成2人死亡。【海底電纜】斷裂，東亞許多地方的電話和網路中斷。`,sections:[{title:`成因`,items:[`第一次地震發生在往下隱沒的歐亞板塊【內部】，屬於【正斷層】活動，和臺灣常見的逆斷層不同。`]},{title:`重要紀錄`,items:[`地震引發海底山崩和【濁流】，沿著海底峽谷往下衝，11條電纜由淺到深依序斷裂。`,`恆春測到0.61公尺的【海嘯】。`]}],verified:!0},{id:`jiaxian2010`,name:`甲仙地震`,utc:`2010-03-04T00:18Z`,tz:z,lon:120.8,lat:22.9,depth:21,mag:6.3,usgsId:`usp000h8nd`,local:{agency:R,mag:6.4,scale:`ML`,depth:22.6,lon:120.71,lat:22.97},region:`tw`,place:`高雄甲仙附近`,intensity:`6級`,casualties:{text:`沒有人死亡，72人輕傷`,basis:`${V}：輕傷72；USGS、NOAA：傷96`},body:`上午8點多，高雄甲仙發生地震，72人輕傷，沒有人死亡。`,sections:[{title:`成因`,items:[`臺灣南部受【板塊擠壓】，地底的斷層斜向錯動：一側往上抬，也帶有水平移動。`]},{title:`重要紀錄`,items:[`臺南等地有7處出現【土壤液化】，虎頭埤水庫的壩頂出現裂縫。`,`臺鐵鹽水溪橋的【橋墩下沉】，軌道偏離原位，但災情較輕。`,`民房有207戶【全倒】。`]}],history:{topic:`高鐵列車出軌`,text:`這次地震造成【高鐵列車出軌】。`,verified:!0},verified:!0},{id:`meinong2016`,name:`0206美濃地震`,utc:`2016-02-05T19:57Z`,tz:z,lon:120.6,lat:22.9,depth:23,mag:6.4,usgsId:`us20004y6h`,local:{agency:R,mag:6.6,scale:`ML`,depth:14.6,lon:120.54,lat:22.92},region:`tw`,place:`高雄美濃附近`,intensity:`7級`,casualties:{text:`117人死亡、504人受傷`,basis:`${V}：死117、重傷63、輕傷441；USGS、NOAA：死117、傷525`},priority:3,body:`震央在高雄美濃，受災最重的卻是【臺南】，共117人死亡，其中115人在倒塌的【維冠金龍大樓】。`,sections:[{title:`成因`,items:[`臺灣南部受【板塊擠壓】，地底的斷層斜向錯動：一側往上抬，也帶有水平移動。`]},{title:`重要紀錄`,items:[`臺南有些房屋因【土壤液化】傾斜下陷，有一棟陷下約半層樓高。`,`地震後一個多月，政府公開【土壤液化潛勢區】資料，讓民眾查詢。`,`政府推動【安家固園】計畫，補助老房子做耐震評估、補強或重建。`,`地震後約12秒就算出震央，可為臺北爭取約49秒的【預警時間】。`]}],verified:!0},{id:`hualien2018`,name:`0206花蓮地震`,utc:`2018-02-06T15:50Z`,tz:z,lon:121.7,lat:24.1,depth:17,mag:6.4,usgsId:`us1000chhc`,local:{agency:R,mag:6.2,scale:`ML`,depth:6.3,lon:121.73,lat:24.1},region:`tw`,place:`花蓮近海`,intensity:`7級`,casualties:{text:`17人死亡、291人受傷`,basis:V},priority:4,body:`深夜11點50分，花蓮近海發生淺層地震，市區【4棟大樓倒塌】，17人死亡。`,sections:[{title:`成因`,items:[`震源在菲律賓海板塊和歐亞板塊的【交界附近】，斷層以水平錯動為主，也帶有上下移動。`]},{title:`重要紀錄`,items:[`倒塌的大樓都是1999年（民國88年）【以前】興建的，部分耐震細節不符合現在的規範。`,`低樓層的柱子和牆太少，形成【軟弱底層】，也是可能的倒塌原因。`,`倒塌的大樓都靠近【米崙斷層】。`,`震後政府呼籲民眾參加【老屋健檢】，加快危險老屋的重建。`]}],verified:!0},{id:`chishang2022`,name:`0918池上地震`,utc:`2022-09-18T06:44Z`,tz:z,lon:121.3,lat:23.1,depth:10,mag:6.9,usgsId:`us7000i90q`,local:{agency:R,mag:6.8,scale:`ML`,depth:7.8,lon:121.196,lat:23.137},region:`tw`,place:`臺東池上附近`,intensity:`6強`,casualties:{text:`1人死亡`,basis:V},priority:3,body:`前一天關山先發生地震，隔天池上又出現【更大的】地震，造成1人死亡。橋梁、校舍受損，列車出軌。`,sections:[{title:`成因`,items:[`主要錯動的是【中央山脈斷層】，池上和玉里一帶的地面出現大量破裂。這裡是兩個板塊的【交界帶】，斷層以水平錯動為主。`]},{title:`重要紀錄`,items:[`花蓮玉里的【高寮大橋】橋柱被剪斷，橋面翻落。`,`全臺有594所【學校】受損，春日國小較為嚴重。`]}],verified:!0},{id:`hualien2024`,name:`0403花蓮地震`,utc:`2024-04-02T23:58Z`,tz:z,lon:121.6,lat:23.8,depth:40,mag:7.4,usgsId:`us7000m9g4`,local:{agency:R,mag:7.1,scale:`ML`,depth:19.7,lon:121.574,lat:23.876},region:`tw`,place:`花蓮縣壽豐鄉`,intensity:`6強`,casualties:{text:`18人死亡、2人失蹤`,basis:`${V}（分年表；同檔總表寫死20、失蹤0）；NOAA：死18；USGS：死至少17`},priority:1,body:`上午7點58分，花蓮發生921集集大地震後臺灣最大的地震，18人死亡、2人失蹤，多數是在山區遇到【落石】。`,sections:[{title:`成因`,items:[`【菲律賓海板塊】和【歐亞板塊】互相擠壓，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`引發約779處【山崩】，太魯閣的步道因坍方封閉，部分到2026年（民國115年）才重新開放。`,`宜蘭烏石測到0.82公尺的【海嘯】。`,`預警系統低估規模，臺北等7個縣市沒收到【國家級警報】。之後氣象署調低了發布門檻。`]}],history:{topic:`海嘯警報發布時間`,text:`地震後13分鐘（8時11分），氣象署發布【海嘯警報】，提醒沿海民眾防範。`,verified:!0},verified:!0},{id:`chile1960`,name:`1960智利大地震`,utc:`1960-05-22T19:11Z`,tz:B(-4),lon:-73.407,lat:-38.143,depth:25,mag:9.5,usgsId:null,region:`world`,place:`智利南部`,casualties:{text:`超過1,600人死亡（含國外的海嘯死者）；其中夏威夷61人、日本約140人死亡，菲律賓32人死亡或失蹤`,basis:`${H}：1,655（已含智利以外的海嘯死者；日本死138，同頁另寫死亡或失蹤185）；NOAA：2,226（智利約2,000、日本139）；日本氣象廳：日本死亡與失蹤共142`},priority:2,body:`這是人類用儀器測到【規模最大】的地震。海嘯橫越太平洋，連夏威夷和日本都有人罹難。`,sections:[{title:`成因`,items:[`【納茲卡板塊】隱沒到【南美板塊】下方，長約1,000公里的交界面一起錯動，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`夏威夷有61人、日本約有140人死於這場【海嘯】。`,`各國因此合作，在1965年建立【太平洋海嘯警報系統】。`,`海嘯也傳到【臺灣】，基隆測到0.66公尺的波高。`]}],verified:!0},{id:`alaska1964`,name:`阿拉斯加大地震`,utc:`1964-03-28T03:36Z`,tz:B(-10),lon:-147.339,lat:60.908,depth:25,mag:9.2,usgsId:null,region:`world`,place:`美國阿拉斯加州中南部`,casualties:{text:`約130人死亡，其中約120人死於海嘯`,basis:`${H}：131（海嘯122、地震9）；USGS 2014年說明單：129；NOAA：139（地震15）`},priority:2,body:`這是有儀器紀錄以來【第二大】的地震。約有130人死亡，其中約120人死於【海嘯】。`,sections:[{title:`成因`,items:[`【太平洋板塊】隱沒到【北美板塊】下方，兩板塊的交界面錯動，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`安克拉治的山坡大規模【滑動】，約75棟民宅被毀。`,`美國因此在1967年於阿拉斯加設立【海嘯警報中心】。`,`科學家研究這次地震，確認它發生在【隱沒帶】，推動了板塊構造學說的發展。`]}],verified:!0},{id:`tangshan1976`,name:`唐山大地震`,utc:`1976-07-27T19:42Z`,tz:B(8),lon:118,lat:39.6,depth:23,mag:7.5,usgsId:`usp0000hjg`,local:{agency:`中國`,mag:7.8},region:`world`,place:`中國河北省唐山市`,casualties:{text:`官方統計242,769人死亡`,basis:`USGS 事件頁引中國官方數字`},priority:2,body:`凌晨3點多，震央幾乎就在【唐山市】，官方統計242,769人死亡。`,sections:[{title:`成因`,items:[`唐山不在板塊交界上，屬於【板塊內部】的地震；斷層水平錯動，是【平移（橫移）斷層】活動。`]},{title:`重要紀錄`,items:[`主震後約15小時又發生【強烈餘震】。`,`地面出現【土壤液化】，鐵軌被扭彎。`,`1978年，中國依這次震災的經驗修改了【建築耐震規範】。`]}],verified:!0},{id:`mexico1985`,name:`墨西哥大地震`,utc:`1985-09-19T13:17Z`,tz:B(-6),lon:-102.5,lat:18.2,depth:27.9,mag:8,usgsId:`usp0002jwe`,region:`world`,place:`墨西哥太平洋沿岸`,casualties:{text:`至少9,500人死亡`,basis:H},priority:3,body:`震央在太平洋岸，三百多公里外的【墨西哥市】卻災情慘重，至少9,500人死亡。`,sections:[{title:`成因`,items:[`【科克斯板塊】隱沒到【北美板塊】下方，屬於【逆斷層】活動。墨西哥市有一部分蓋在古代湖泊的【軟泥】上，會把搖晃放大。`]},{title:`重要紀錄`,items:[`墨西哥市有412棟建築倒塌，另有3,124棟【嚴重受損】。`,`震後，墨西哥市大幅修改【建築規範】。`,`隔年，墨西哥建立【國家民防系統】，統合各地的防災和救災工作。`]}],verified:!0},{id:`kobe1995`,name:`阪神大地震`,utc:`1995-01-16T20:46Z`,tz:fi,lon:135,lat:34.6,depth:21.9,mag:6.9,usgsId:`usp0006rew`,local:{agency:di,mag:7.3,scale:`Mj`,depth:16},region:`world`,place:`日本神戶附近`,intensity:`7（日本的震度分級）`,casualties:{text:`6,434人死亡（含震後因傷病去世的人）、3人失蹤`,basis:`日本總務省消防廳確定報，2006-05-19；含災害關聯死（兵庫縣調查：縣內919）；USGS（早期統計）：5,502`},priority:3,body:`清晨5點46分，神戶附近的【活動斷層】錯動，6,434人死亡，大部分是因為【房屋倒塌】。`,sections:[{title:`成因`,items:[`這是發生在陸地淺處的地震，不在板塊交界面上；斷層水平錯動，屬於【平移（橫移）斷層】。`]},{title:`重要紀錄`,items:[`倒塌的多是1981年以前興建的【老房子】。`,`震後日本制定【耐震改修促進法】，推動老房子補強。`,`一年內約有138萬人次投入救災，1995年被稱為日本的【志工元年】。`]}],verified:!0},{id:`sumatra2004`,name:`南亞大海嘯`,utc:`2004-12-26T00:58Z`,tz:B(7),lon:96,lat:3.3,depth:30,mag:9.1,usgsId:`official20041226005853450_30`,region:`world`,place:`印尼蘇門答臘外海`,casualties:{text:`超過22萬人死亡`,basis:`${H}：死283,100以上、失蹤14,100；NOAA：227,899；聯合國教科文組織總幹事致詞（2024）：超過200,000`},priority:1,body:`印尼蘇門答臘外海的地震引發【印度洋大海嘯】，超過22萬人死亡，是歷史紀錄中【傷亡最多】的海嘯。`,sections:[{title:`成因`,items:[`【印度板塊】隱沒到緬甸微板塊下方，交界面錯動，屬於【逆斷層】活動；海底突然抬升，推動海水形成海嘯。`]},{title:`重要紀錄`,items:[`受災範圍從【南亞】一直到【東非】。`,`2005年，聯合國啟動【印度洋海嘯預警系統】。`]}],verified:!0},{id:`kashmir2005`,name:`喀什米爾地震`,utc:`2005-10-08T03:50Z`,tz:B(5),lon:73.6,lat:34.5,depth:26,mag:7.6,usgsId:`usp000e12e`,region:`world`,place:`巴基斯坦北部山區`,casualties:{text:`巴基斯坦超過7萬人死亡`,basis:`${H}：至少86,000；NOAA：76,213；亞洲開發銀行與世界銀行評估（2005-11-03）：至少73,000。無家可歸：USGS 約400萬；亞洲開發銀行與世界銀行280萬`},priority:3,body:`【印度板塊】持續往北擠壓【歐亞板塊】，在巴基斯坦北部山區引發強震，超過7萬人死亡。`,sections:[{title:`成因`,items:[`這裡是兩個大陸板塊的【碰撞帶】，岩層受到擠壓，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`山區有些【村莊】整個被毀。`,`山崩和落石堵住道路，災區【對外中斷】好幾天。`,`有數百萬人【無家可歸】。`]}],verified:!0},{id:`wenchuan2008`,name:`汶川大地震`,utc:`2008-05-12T06:28Z`,tz:B(8),lon:103.3,lat:31,depth:19,mag:7.9,usgsId:`usp000g650`,local:{agency:`中國`,mag:8},region:`world`,place:`中國四川省汶川縣一帶`,casualties:{text:`約69,000人死亡、約18,000人失蹤`,basis:`${H}：死69,195、失蹤18,392；中國國務院新聞辦公室（2008-09-25）：死69,227、失蹤17,923；NOAA：87,652（約等於死亡加失蹤）`},priority:2,body:`中國四川的【龍門山斷層帶】錯動，約69,000人死亡，約18,000人失蹤，超過500萬人無家可歸。`,sections:[{title:`成因`,items:[`這裡離板塊交界較遠，但受到【印度板塊】往北擠壓的影響，龍門山斷層帶斜向往上錯動。`]},{title:`重要紀錄`,items:[`山崩堵住河流，形成34座【堰塞湖】，威脅下游約70萬人。`,`地震滿一週年時，中國迎來第一個全國【防災減災日】（5月12日）。`]}],verified:!0},{id:`haiti2010`,name:`海地大地震`,utc:`2010-01-12T21:53Z`,tz:B(-5),lon:-72.6,lat:18.4,depth:13,mag:7,usgsId:`usp000h60h`,region:`world`,place:`海地首都太子港附近`,casualties:{text:`官方統計約31.6萬人死亡，也有較低的估計`,basis:H},priority:2,body:`震源淺，又靠近首都【太子港】，許多不夠堅固的房屋倒塌。海地政府估計約31.6萬人死亡。`,sections:[{title:`成因`,items:[`位在加勒比板塊和北美板塊的【交界帶】，兩側的地殼水平錯動，以【平移（橫移）斷層】活動為主。`]},{title:`重要紀錄`,items:[`調查認為，房屋大量損壞主要是因為缺少【耐震設計】。`,`約有130萬人被迫【離開家園】。`,`聯合國在當地的大樓也倒塌，102名【聯合國人員】罹難。`,`死亡人數有【不同估計】，有些遠低於官方數字。`]}],verified:!0},{id:`chile2010`,name:`2010智利大地震`,utc:`2010-02-27T06:34Z`,tz:B(-3),lon:-72.9,lat:-36.1,depth:22.9,mag:8.8,usgsId:`official20100227063411530_30`,region:`world`,place:`智利中南部沿岸`,casualties:{text:`約520人死亡、24人失蹤`,basis:`${H}：至少523、失蹤24；NOAA：含海嘯共558`},priority:3,body:`【納茲卡板塊】隱沒到南美板塊下方，引發規模8.8的地震和海嘯，約520人死亡。`,sections:[{title:`成因`,items:[`兩個板塊的【交界面】錯動，屬於板塊邊界地震，是【逆斷層】活動。`]},{title:`重要紀錄`,items:[`能量比同年的海地地震大得多，死亡人數卻少很多。智利長期重視【耐震設計】，是重要原因。`,`仍有約37萬棟【房屋】受損或倒塌。`,`海嘯橫越太平洋，恆春測到0.72公尺的【波高】。`]}],verified:!0},{id:`tohoku2011`,name:`311東日本大地震`,utc:`2011-03-11T05:46Z`,tz:fi,lon:142.4,lat:38.3,depth:29,mag:9.1,usgsId:`official20110311054624120_30`,local:{agency:di,mag:9,scale:`Mw`},region:`world`,place:`日本東北地方外海`,intensity:`7（日本的震度分級）`,casualties:{text:`19,787人死亡（含震後因傷病去世的人）、2,549人失蹤`,basis:`日本總務省消防廳第166報，2026-03-01；含災害關聯死（復興廳：2025-12-31為3,810）；較早的統計：NOAA 死18,423，USGS 死15,703、失蹤4,647`},priority:1,body:`【太平洋板塊】隱沒到日本下方引發巨大地震，海嘯沖上最高約40公尺的陸地，19,787人死亡、2,549人失蹤。`,sections:[{title:`成因`,items:[`太平洋板塊和【北美板塊】的【交界面】錯動，屬於板塊邊界地震，是【逆斷層】活動。`]},{title:`重要紀錄`,items:[`海嘯後，福島第一【核電廠】發生重大事故。2012年，日本成立獨立的【原子力規制委員會】。`,`2011年，日本立法把11月5日訂為【海嘯防災日】。`,`防災觀念改變：不只靠海堤，也要靠避難和土地規劃的【多重防禦】，以人命優先。`,`東京灣沿岸的千葉、浦安等地出現【土壤液化】。`]}],verified:!0},{id:`nepal2015`,name:`尼泊爾大地震`,utc:`2015-04-25T06:11Z`,tz:B(5.75),lon:84.7,lat:28.2,depth:8.22,mag:7.8,usgsId:`us20002926`,region:`world`,place:`尼泊爾中部`,casualties:{text:`尼泊爾約8,700人死亡`,basis:`${H}：至少8,669（含5月12日餘震）；尼泊爾政府災後評估（2015）：超過8,790；紅十字會：8,896；NOAA：8,957`},priority:3,body:`【印度板塊】被推擠到【歐亞板塊】下方，在喜馬拉雅山南側引發強震，尼泊爾約8,700人死亡。`,sections:[{title:`成因`,items:[`兩個板塊的主要【交界面】錯動，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`加德滿都的歷史地標【達拉哈拉塔】倒塌，造成180人死亡。`,`珠穆朗瑪峰（聖母峰）的基地營遭到【雪崩】襲擊。`]}],verified:!0},{id:`kumamoto2016`,name:`2016熊本地震`,utc:`2016-04-15T16:25Z`,tz:fi,lon:130.8,lat:32.8,depth:10,mag:7,usgsId:`us20005iis`,local:{agency:di,mag:7.3,scale:`Mj`},region:`world`,place:`日本九州熊本縣`,intensity:`7（日本的震度分級）`,casualties:{text:`273人死亡（含震後因傷病去世的人）`,basis:`日本總務省消防廳第121報，2019-04-12；直接死50、災害關聯死218、同年6月豪雨中和地震有關的5`},priority:3,body:`熊本在28小時內【兩次】測到最大震度7，後來那次更強。連同震後病逝者，共273人死亡。`,sections:[{title:`成因`,items:[`九州陸地淺處的斷層水平錯動，屬於【平移（橫移）斷層】，不在板塊交界面上。`]},{title:`重要紀錄`,items:[`因為第二次更強，日本改變提醒方式：大地震後，要注意【同樣強度】的地震，不只提防較小的「餘震」。`,`【熊本城】和阿蘇神社嚴重受損。`,`熊本城天守閣在2021年修復，整座城預計到2052年度才【全部完成】。`,`2026年7月，熊本【再次】發生最大震度7的強震。`]}],verified:!0},{id:`turkey2023`,name:`土耳其與敘利亞大地震`,utc:`2023-02-06T01:17Z`,tz:B(3),lon:37,lat:37.2,depth:10,mag:7.8,usgsId:`us6000jllz`,region:`world`,place:`土耳其南部，靠近敘利亞`,casualties:{text:`土耳其約5萬人、敘利亞西北部約8,500人死亡`,basis:`${H}：至少50,399＋8,476＝58,875（含同日第二次強震）；NOAA：兩國合計56,697`},priority:2,body:`凌晨發生規模7.8的地震，約9小時後又出現【第二次強震】（規模7.5），兩國合計超過5萬6千人死亡。`,sections:[{title:`成因`,items:[`位在【東安納托利亞斷層帶】一帶，靠近三個板塊的交會處，兩側的地殼水平錯動，屬於【平移（橫移）斷層】。`]},{title:`重要紀錄`,items:[`土耳其有11個省受災，區內住了約1,400萬人，約占全國人口【六分之一】。`,`土耳其有32萬多棟建築嚴重受損或倒塌，150萬人【無家可歸】。`,`這次搖晃非常強，許多【老舊建築】耐震能力不足。`,`部分地區出現【土壤液化】和地面下陷。`]}],verified:!0},{id:`noto2024`,name:`能登半島大地震`,utc:`2024-01-01T07:10Z`,tz:fi,lon:137.3,lat:37.5,depth:10,mag:7.5,usgsId:`us6000m0xl`,local:{agency:di,mag:7.6,scale:`Mj`,depth:16},region:`world`,place:`日本石川縣能登半島`,intensity:`7（日本的震度分級）`,casualties:{text:`720人死亡（含震後因傷病去世的人）、2人失蹤`,basis:`日本總務省消防廳第123報，2026-03-31；其中災害關聯死492；較早的統計：NOAA 死549、失蹤2，USGS 死240、失蹤12`},priority:3,body:`元旦下午，日本能登半島發生淺層強震，引發海嘯、【火災】和山崩，連同震後病逝者，共720人死亡。`,sections:[{title:`成因`,items:[`日本海側的地殼淺處受到擠壓，屬於【逆斷層】活動，不在板塊交界面上。`]},{title:`重要紀錄`,items:[`輪島市的大火燒毀約240棟建築。地震造成【停水】，又因海嘯警報難以取用河水和海水，救火很困難。`,`輪島市西部的地面【抬升】約4公尺。`,`輪島市至少有9處山崩堵住河流，形成【天然壩】。`]}],verified:!0},{id:`myanmar2025`,name:`緬甸大地震`,utc:`2025-03-28T06:20Z`,tz:B(6.5),lon:95.9,lat:22,depth:10,mag:7.7,usgsId:`us7000pn9s`,region:`world`,place:`緬甸中部實皆附近`,casualties:{text:`緬甸約3,800人、泰國至少63人死亡`,basis:`${H}：緬甸至少3,791、泰國至少63；NOAA：3,815；聯合國人道事務協調廳（2025-04-25）：3,800`},priority:3,body:`緬甸的【實皆斷層】大規模水平錯動，約3,800人死亡。遠在泰國【曼谷】也有傷亡。`,sections:[{title:`成因`,items:[`實皆斷層在【印度板塊】和【歐亞板塊】的交界上，屬於【平移（橫移）斷層】：站在一側看對面，對面向右移動。`]},{title:`重要紀錄`,items:[`衛星影像顯示，【地表破裂】長約500公里。`,`約有2,500所學校、640所【醫療院所】受損或毀壞。`,`震央附近的實皆市，約七成的【建築】受損。`]}],verified:!0},{id:`kumamoto2026`,name:`2026熊本地震`,utc:`2026-07-28T07:27Z`,tz:fi,lon:130.66,lat:32.618,depth:8,mag:6.8,usgsId:null,local:{agency:di,mag:7.1,scale:`Mj`},region:`world`,place:`日本九州熊本縣南部`,intensity:`7（日本的震度分級）`,casualties:{text:`49人死亡（含震後因傷病去世的人，截至2026年12月，之後仍可能增加）、390人受傷（截至2026年11月）`,basis:`死亡：熊本日日新聞2026-12-24（熊本市新認定災害關聯死3人後合計49：直接死36、關聯死12、可能為關聯死1）；受傷：日本總務省消防廳第67報，2026-11-18（該報死亡為43）`},priority:3,body:`熊本再次發生強震，【宇城市】和冰川町測到最大震度7，造成數十人死亡、數百人受傷。`,sections:[{title:`成因`,items:[`九州陸地淺處的斷層水平錯動，屬於【平移（橫移）斷層】，不在板塊交界面上。`]},{title:`重要紀錄`,items:[`一座工廠的【煙囪倒塌】，造成9人死亡。`,`熊本和長崎大範圍【停水】。`,`2016年4月，熊本也曾在28小時內【兩次】測到最大震度7。`]}],verified:!0},{id:`kamchatka2025`,name:`堪察加大地震`,utc:`2025-07-29T23:24Z`,tz:B(12),lon:160.2,lat:52.5,depth:35,mag:8.8,usgsId:`us6000qw60`,region:`world`,place:`俄羅斯堪察加半島東方外海`,casualties:{text:`堪察加4人受傷；日本1人死亡、19人受傷`,basis:`${H}：堪察加邊疆區傷4；日本總務省消防廳第12報（2025-11-14）：死1（三重縣熊野市）、傷19；NOAA：死1、傷13`},priority:3,body:`這是2011年之後全球【規模最大】的地震，但傷亡很少。震央在俄羅斯堪察加半島的【外海】。`,sections:[{title:`成因`,items:[`【太平洋板塊】隱沒到【北美板塊】下方，兩板塊的交界面錯動，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`1900年以來，這次地震的規模【並列第六大】。`,`海嘯傳遍太平洋，【蘭嶼】也測到約12公分。`]}],verified:!0}].filter(e=>!e.hidden),mi={title:`延伸說明`,items:[`【地震儀收到的震動，不一定是地震】。下面兩個例子都不是地震。`,`2023年9月，格陵蘭東部的岩石和冰從山坡崩落，衝進峽灣，激起【海嘯】。海水在峽灣裡來回晃動，世界各地的地震儀都收到訊號，最長持續【9天】。`,`2026年8月，尼泊爾靠近中國邊界的山區，【山體和冰河一起崩塌】，引發土石流，世界各地的地震儀都收到震動。一開始被當成地震，科學家再分析地震波和衛星影像，才判定當時【沒有發生地震】。`]};function hi(e=!0,t=!1){if(mi&&(e||t))return e?mi:{...mi,title:`${mi.title}（未親核）`}}var gi=`#191919`,_i=[{key:`veryShallow`,name:`極淺地震`,short:`極淺`,min:0,max:30,range:`0–30公里`,fill:`#fde725`,edge:gi,edgeOpacity:.85},{key:`shallow`,name:`淺層地震`,short:`淺層`,min:30,max:70,range:`30–70公里`,fill:`#4ac16d`,edge:gi,edgeOpacity:.85},{key:`intermediate`,name:`中層地震`,short:`中層`,min:70,max:300,range:`70–300公里`,fill:`#21918c`,edge:gi,edgeOpacity:.85},{key:`deep`,name:`深層地震`,short:`深層`,min:300,max:700,range:`300–700公里`,fill:`#440154`,edge:`#ffffff`,edgeOpacity:.92}];function vi(e){return e<30?0:e<70?1:e<300?2:3}function yi(e){return e<7?0:e<8?1:2}var bi=[1.7,2.9,4.6],xi=.9,Si=[`6–6.9`,`7–7.9`,`8以上`];function Ci(e,t){let n=t?e/1.3:e;return Math.min(2.2,1+.42*Math.log2(Math.max(1,n)))}var wi=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,Ti=(()=>{let e=new Int8Array(128).fill(-1);for(let t=0;t<64;t++)e[wi.charCodeAt(t)]=t;return e})(),Ei=Date.UTC(1976,0,1),Di=11;function Oi(e){let t=e;if(!t||t.version!==1||typeof t.n!=`number`||typeof t.q!=`string`)throw Error(`地震資料格式不對`);if(t.epoch!==`1976-01-01`)throw Error(`地震資料的起算日不對`);let n=t.n,r=t.q;if(r.length!==n*Di)throw Error(`地震資料長度不對`);let i=new Float32Array(n),a=new Float32Array(n),o=new Float32Array(n),s=new Float32Array(n),c=new Int32Array(n),l=new Uint8Array(n),u=new Uint8Array(n),d=(e,t)=>{let n=0;for(let i=0;i<t;i++){let t=Ti[r.charCodeAt(e+i)]??-1;if(t<0)throw Error(`地震資料有不認得的字元`);n=n*64+t}return n};for(let e=0;e<n;e++){let t=e*Di;i[e]=(d(t,2)-1800)/10,a[e]=(d(t+2,2)-900)/10;let n=(d(t+4,3)-100)/100,r=(d(t+7,1)+60)/10;o[e]=n,s[e]=r,c[e]=d(t+8,3),l[e]=vi(n),u[e]=yi(r)}return{n,lon:i,lat:a,depth:o,mag:s,day:c,cls:l,lev:u}}function ki(e,t){let n=e;if(!n||n.version!==1||n.n!==t||!Array.isArray(n.rows)||n.rows.length!==t)throw Error(`地震細節資料格式不對`);return n.rows}function Ai(e){let t=Array.from({length:e.n},(e,t)=>t);return t.sort((t,n)=>e.cls[t]-e.cls[n]||e.mag[n]-e.mag[t]||t-n),Int32Array.from(t)}function ji(e,t){let n=Array(t.length);for(let r=0;r<t.length;r++){let i=t[r],a=_i[e.cls[i]];n[r]={lon:e.lon[i],lat:e.lat[i],radius:bi[e.lev[i]],fill:a.fill,edge:a.edge,edgeOpacity:a.edgeOpacity}}return n}function Mi(e,t,n){let r=-1,i=1/0;for(let a=e.length-1;a>=0;a--){let o=e[a];if(!o.visible)continue;let s=Math.hypot(o.x-t,o.y-n);s<=Math.max(5,o.r+2.5)&&s<i-1.5&&(i=s,r=a)}return r}function Ni(e){return`quake:${e}`}function Pi(e){let t=e?/^quake:(\d{1,5})$/.exec(e):null;return t?Number(t[1]):null}var Fi=`美國國家公園署〈Inner Earth Model〉`,Ii=`美國地質調查所〈At what depth do earthquakes occur?〉`,Li=`中央氣象署地震測報中心〈地震百問〉52.何謂地震帶?`,Ri=`資料：美國地質調查所 ANSS 綜合地震目錄（ComCat），規模6以上、1976–2025年，下載2026-11-29，公有領域。規模為目錄所列值（大地震多為地震矩規模）。`,zi=`地震：USGS 地震目錄⁠（公有領域）`,W={title:`地震發生在哪裡？`,chip:`地震分布（規模6以上・1976–2025）`,say:[`世界上大多數地震的震央，集中排成一條條長長的帶子，叫做「地震帶」；這些地震多半和相鄰板塊的互相作用有關。`,`在板塊隱沒的地方，地震的震源可以從很淺一直到大約700公里深。`],sayBasis:[`依據：${Li}、${Fi}`,`依據：${Ii}`],colors:`點的顏色＝震源深度：黃色極淺（0–30公里）、綠色淺層（30–70公里）、藍綠色中層（70–300公里）、深紫色深層（300–700公里）。`,size:`點越大，規模越大。`,ask:`看一看：南美洲西岸、日本東方的地震，顏色從海溝往陸地那一側怎麼變？`,click:`點地圖上任何一個地震，這裡會顯示它的資料。`},Bi=[`多數震央集中成一條條地震帶`,`多半和相鄰板塊的互相作用有關`,`點的顏色＝震源深度`];function Vi(){let e=hi();return{explore:[{title:W.title,tag:`規模6以上`,conclusion:W.say[0],...e?{extra:e}:{},points:[W.say[1],`${W.colors}${W.size}`,W.ask,W.click],note:`全球地震的帶狀分布與板塊交界的關係：中央氣象署〈地震百問〉52、${Fi}；震源可深到約700公里：${Ii}；震源深度四級：〈地震百問〉14。${Ri}`}],lecture:[{title:W.title,points:Bi}]}}function Hi(e){let t=new Date(Ei+e*864e5);return`${t.getUTCFullYear()}年${t.getUTCMonth()+1}月${t.getUTCDate()}日`}function Ui(e){return Number.isInteger(e)?String(e):e.toFixed(1)}function Wi(e){return e===10||e===33}function Gi(e){return`深度剛好${e}公里：USGS 在資料不足、算不出可靠深度時，會把深度定為固定值（現在用10公里，以前用33公里），所以這個深度可能不是實際量到的。`}var Ki=`依據：USGS〈Why do so many earthquakes occur at a depth of 10km?〉`,qi=`（地點資料載入失敗）`,Ji=`USGS 原文（英文，未翻譯）`;function Yi(e,t,n,r=!1){if(!Number.isInteger(t)||t<0||t>=e.n)return null;let i=_i[e.cls[t]],a=Ui(e.depth[t]),o=e.mag[t].toFixed(1),s=Hi(e.day[t]),c=r?qi:(n??`載入中…`)||`（無）`;return{name:`${s}　規模${o}`,titleLines:[s,`規模${o}`],kicker:`地震`,tagline:`${i.name}（${i.range}）`,fields:[{label:`日期`,value:`${s}（世界標準時間）`},{label:`規模`,value:o},{label:`震源深度`,value:`${a}公里`},{label:`深度級別`,value:`${i.name}（${i.range}）`},{label:`地點`,value:c}],...Wi(e.depth[t])?{body:Gi(a)}:{},anchor:{lon:e.lon[t],lat:e.lat[t]},notes:{summary:`資料說明`,lines:[Ri,`地點：${Ji}。`,...Wi(e.depth[t])?[`固定深度的說明${Ki}。`]:[]]}}}var Xi={trans:`線旁已經有一對箭頭表示錯開的方向，所以不畫金黃色箭頭。`,transNoSense:`這一段兩側如何移動未定，所以暫不畫箭頭。`,convNoTeeth:`這一段沒有畫三角形。看不出哪一個板塊在上面，所以不畫箭頭。`},Zi=(e,t)=>({k:null,code:e,why:t}),Qi=e=>({k:e,code:`draw-${e}`,why:``});function $i(e,t){return e.t===`trans`&&!e.sense?Zi(`trans-nosense`,Xi.transNoSense):e.t===`trans`?Zi(`trans`,Xi.trans):e.t===`conv`?e.side?Qi(`conv`):Zi(`conv-noteeth`,Xi.convNoTeeth):Qi(`div`)}var ea=3.15;function ta(e,t){return t?e/ea:e}function na(e,t){return ta(e,t)>=2.199999999}var ra=1.7,ia=`#ffd54a`,aa=`rgba(59,42,0,0.92)`,oa=3.2;function sa(e,t,n=18){let r=t[0]-e[0],i=t[1]-e[1],a=Math.hypot(r,i)||1,o=r/a,s=i/a,c=-s,l=o,u=n*.5,d=n*.36,f=n*.14,p=[t[0]-o*u,t[1]-s*u];return[[e[0]+c*f,e[1]+l*f],[p[0]+c*f,p[1]+l*f],[p[0]+c*d,p[1]+l*d],t,[p[0]-c*d,p[1]-l*d],[p[0]-c*f,p[1]-l*f],[e[0]-c*f,e[1]-l*f]]}function ca(e,t,n,r,i=18){let[a,o]=n,s=[-o,a],c=[o,-a],[l,u]=t;if(e===`conv`||e===`div`){let t=r+5;return[c,s].map(n=>{let r=[l+n[0]*t,u+n[1]*t],a=[l+n[0]*(t+i),u+n[1]*(t+i)];return e===`conv`?[a,r]:[r,a]})}let d=r+i*.36*.75+2,f=i*ra;return[[c,1],[s,-1]].map(([e,t])=>{let n=[l+e[0]*d,u+e[1]*d];return[[n[0]-a*t*(f/2),n[1]-o*t*(f/2)],[n[0]+a*t*(f/2),n[1]+o*t*(f/2)]]})}function la(e,t,n){let r=n*.36,i=n*.14;return[0,.25,.5,.75,1].map(n=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,n===1?1.5:n===.75?r*.8:i+1.5])}var ua=32;function da(e,t,n){let r=n.len??18,i=n.spacing??160,a=n.width,o=n.height,s=new Map,c=e=>{let[t,n,r,i,c]=e;if(Math.max(t,r)<-40||Math.min(t,r)>a+40||Math.max(n,i)<-40||Math.min(n,i)>o+40)return;let l=Math.floor((Math.min(t,r)-c)/ua),u=Math.floor((Math.max(t,r)+c)/ua),d=Math.floor((Math.min(n,i)-c)/ua),f=Math.floor((Math.max(n,i)+c)/ua);if(!((u-l)*(f-d)>400))for(let t=l;t<=u;t++)for(let n=d;n<=f;n++){let r=t*100003+n,i=s.get(r);i||s.set(r,i=[]),i.push(e)}};for(let e of t.segs)c(e);let l=[],u=(e,t,n)=>{let r=n[2]-n[0],i=n[3]-n[1],a=r*r+i*i||1,o=Math.max(0,Math.min(1,((e-n[0])*r+(t-n[1])*i)/a));return Math.hypot(e-n[0]-r*o,t-n[1]-i*o)-n[4]},d=(e,n,r)=>{if(e<4||n<4||e>a-4||n>o-4)return!1;for(let i of t.boxes)if(e>i.l-r&&e<i.r+r&&n>i.t-r&&n<i.b+r)return!1;let i=s.get(Math.floor(e/ua)*100003+Math.floor(n/ua));if(i){for(let t of i)if(u(e,n,t)<r)return!1}for(let t of l)if(Math.hypot(e-t[0],n-t[1])<r+t[2]+2)return!1;return!0},f=[],p=0,m=e=>{let t=e.xy.length/2,n=new Float64Array(t);for(let r=1;r<t;r++)n[r]=n[r-1]+Math.hypot(e.xy[2*r]-e.xy[2*r-2],e.xy[2*r+1]-e.xy[2*r-1]);let r=t>0?n[t-1]:0;return{tot:r,at:i=>{let a=Math.max(0,Math.min(r,i)),o=1;for(;o<t-1&&n[o]<a;)o++;let s=(a-n[o-1])/(n[o]-n[o-1]||1),c=(e,t)=>e[2*(o-1)+t]+(e[2*o+t]-e[2*(o-1)+t])*s,l=e.ll[2*o]-e.ll[2*(o-1)];return l>180?l-=360:l<-180&&(l+=360),{p:[c(e.xy,0),c(e.xy,1)],ll:[e.ll[2*(o-1)]+l*s,c(e.ll,1)]}}}},h=(e,t,n)=>{let i=t.at(n);if(i.p[0]<0||i.p[1]<0||i.p[0]>a||i.p[1]>o)return null;let s=t.at(n-12).p,c=t.at(n+12).p,u=Math.hypot(c[0]-s[0],c[1]-s[1]);if(u<4)return null;let p=[(c[0]-s[0])/u,(c[1]-s[1])/u],m=ca(e.k,i.p,p,e.lineR,r),h=m.flatMap(e=>la(e[0],e[1],r));if(!h.every(e=>d(e[0],e[1],e[2])))return!1;for(let e of h)l.push(e);return f.push({k:e.k,group:e.group,at:i.p,ll:i.ll,arrows:m,polys:m.map(e=>sa(e[0],e[1],r))}),!0};for(let t of e){if(t.xy.length<4)continue;let e=m(t);if(e.tot<r*2.2)continue;let n=Math.floor(e.tot/i),a=[];if(n===0)a.push(e.tot/2);else for(let t=0;t<n;t++)a.push(e.tot/2+(t-(n-1)/2)*i);for(let n of a)h(t,e,n)===!1&&p++}let g=new Set(e.filter(e=>e.k===`dex`).map(e=>e.group));for(let t of g){if(f.some(e=>e.group===t))continue;let n=[];for(let r of e){if(r.group!==t||r.xy.length<4)continue;let e=m(r);for(let t=30;t<=e.tot-30;t+=6){let i=e.at(t-30).p,a=e.at(t+30).p;n.push({r,g:e,d:t,s:Math.hypot(a[0]-i[0],a[1]-i[1])/60})}}n.sort((e,t)=>t.s-e.s);for(let e of n.slice(0,80))if(h(e.r,e.g,e.d)===!0)break}return{pairs:f,blocked:p}}var fa=`相對運動`,pa={conv:`兩側板塊互相靠近。金黃色箭頭只表示「靠近」，不是真正的移動方向和速度。`,div:`兩側板塊互相分開。金黃色箭頭只表示「分開」，不是真正的移動方向和速度。`,dex:`兩側板塊沿交界反向水平錯動。`,trans:`兩側板塊水平錯開。錯開的方向看線旁的一對箭頭。`,skip:`這一段不畫箭頭。`},ma=`這一段的錯動屬於「右移」：站在交界一側看，對面的板塊往右移動。`,ha=`這一段的錯動屬於「左移」：站在交界一側看，對面的板塊往左移動。`;function ga(e){return e.code===`trans`?pa.trans:e.k?pa[e.k]:e.why||pa.skip}function _a(e){return null}var va={label:`交界兩側的相對運動（示意）`,short:`相對運動`,hidden:`放大後出現`,shown:`已顯示`};function ya(){let e=(e,t)=>`<polygon points="${sa(e,t,15).map(([e,t])=>`${e.toFixed(2)},${t.toFixed(2)}`).join(` `)}" fill="${ia}" stroke="${aa}" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke"/>`;return e([3,9],[22,9])+e([51,9],[32,9])}var ba=`著名地震`,xa=`臺灣著名地震`;function Sa(e,t=!1){return e.verified||t}function Ca(e){return Math.floor((Date.parse(e)-Date.UTC(1976,0,1))/864e5)}function wa(e,t){if(e.usgsId===null)return-1;let n=Ca(e.utc),r=-1,i=1/0;for(let a=0;a<t.n;a++){if(t.day[a]!==n)continue;let o=Math.abs(t.lon[a]-e.lon),s=Math.abs(t.lat[a]-e.lat),c=Math.abs(t.mag[a]-e.mag);if(o>.15||s>.15||c>.15)continue;let l=o+s+c;l<i&&(i=l,r=a)}return r}function Ta(e,t=U){let n=new Map;for(let r of t){let t=wa(r,e);t>=0&&n.set(t,r.id)}return n}var Ea=/^[a-z0-9]{1,40}$/,Da=e=>`fq:${e}`,Oa=e=>`fql:${e}`,ka=`fqg:tw`;function Aa(e,t,n){if(!t?.startsWith(e))return null;let r=t.slice(e.length);return Ea.test(r)?n.find(e=>e.id===r)??null:null}var ja=(e,t=U)=>Aa(`fq:`,e,t),Ma=(e,t=U)=>Aa(`fql:`,e,t);function Na(e=U){return e.map(e=>({id:Oa(e.id),name:e.name,group:ba}))}var Pa=2.2,Fa=(e,t)=>t?e/ea:e;function Ia(e,t,n,r){let i=r?ea:1,a=n?Math.max(e,20*i):Math.min(Math.max(e,Pa*i),6*i);return Math.min(a,t)}function La(e,t=U){let n=e=>({key:Da(e.id),ids:[e.id],lon:e.lon,lat:e.lat,label:e.label??e.name,depth:e.depth,priority:e.priority??5,merged:!1,tw:e.region===`tw`}),r=t.filter(e=>e.region===`tw`);if(r.length<2||e>=12)return t.map(n);let i=e=>r.reduce((t,n)=>t+e(n),0)/r.length;return[{key:ka,ids:r.map(e=>e.id),lon:i(e=>e.lon),lat:i(e=>e.lat),label:xa,depth:i(e=>e.depth),priority:0,merged:!0,tw:!0},...t.filter(e=>e.region!==`tw`).map(n)]}var Ra=6.5;function za(e,t=!1){return(t?9:Ra)*(e?1.25:1)}function Ba(e,t){return e.r===void 0?za(t,e.merged):e.r*(t?1.25:1)}var Va=`#ffffff`,Ha=`#141414`,Ua=e=>`M${-e} 0a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0Z`;function Wa(e){return Array.from({length:10},(t,n)=>{let r=-Math.PI/2+n*Math.PI/5,i=n%2==0?e:e*.45;return[i*Math.cos(r),i*Math.sin(r)]})}function Ga(e,t){let n=t.selected?S(e+1):[];if((t.style??`star`)===`star`)return[...n,{pts:Wa(e),fill:Va,stroke:Ha,strokeWidth:2.4}];let r=_i[vi(t.depth)];return[...n,...t.hasDot?[]:[{d:Ua(e*.42),fill:r.fill,stroke:r.edge,strokeWidth:1.6}],...[e*.68,e].flatMap(e=>[{d:Ua(e),stroke:Ha,strokeWidth:3},{d:Ua(e),stroke:Va,strokeWidth:1.6}])]}function Ka(){return Ga(7,{depth:10,hasDot:!1,selected:!1})}function qa(e,t){return[...e].reduce((e,n)=>e+(n.charCodeAt(0)<128?.6*t:t)+.5,0)}function Ja(e,t){return e.volc&&e.tw?!1:e.merged||t>=(e.tw?18:2.2)-1e-9}function Ya(e,t,n){let r=t?18:13.5;return e.filter(e=>e.key!==n.selected&&(e.key===n.hover||Ja(e,n.zoomEq))).flatMap(e=>{let i=Ba(e,t),a=qa(e.label,r)/2+i+5,o=i+r*.6+4,s=[[a,0],[-a,0],[0,o],[0,-o]];return e.key===n.hover?[{id:`${e.key}-hover`,lon:e.lon,lat:e.lat,lift:0,text:e.label,className:`plt-famous`,offset:[0,-o],priority:-1,always:!0,group:e.key,data:{famous:e.key}}]:s.map((t,n)=>({id:`${e.key}-${n}`,lon:e.lon,lat:e.lat,lift:0,text:e.label,className:`plt-famous${e.merged?` plt-famous--merged`:``}`,offset:t,priority:e.priority*10+n,group:e.key,data:{famous:e.key}}))})}var Xa=e=>new Date(Date.parse(e.utc)+e.tz.offset*36e5);function Za(e){let t=Xa(e);return{date:`${t.getUTCFullYear()}年${t.getUTCMonth()+1}月${t.getUTCDate()}日`,time:e.timeText??`${t.getUTCHours()}時${t.getUTCMinutes()}分`}}function Qa(e,t,n=1){return`${t<0?`南緯`:`北緯`}${Math.abs(t).toFixed(n)}度、${e<0?`西經`:`東經`}${Math.abs(e).toFixed(n)}度`}function $a(e,t){return Sa(e,t)?so(e):ro(e)}var eo=e=>e.usgsId!==null&&Wi(e.depth);function to(e){return{name:e.name,titleLines:[e.name,Za(e).date],kicker:ba,marked:!0,anchor:{lon:e.lon,lat:e.lat}}}function no(e){let t=Xa(e),n=ui(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate(),e.region===`tw`),{time:r}=Za(e);return{label:`發生時間`,value:`${n}${r}（${e.tz.name}）`}}function ro(e){let t=e.local;if(e.region===`tw`&&t?.mag!==void 0&&t.scale&&t.depth!==void 0){let{tagline:n,mag:r,depth:i}=ao(e),a=t.lon!==void 0&&t.lat!==void 0?Qa(t.lon,t.lat,2):Qa(e.lon,e.lat);return{...to(e),tagline:n,fields:[no(e),{label:`規模`,value:r},{label:`震源深度`,value:i},{label:`震央位置`,value:a}]}}let n=e.mag.toFixed(1),r=eo(e),i=Ui(e.depth);return{...to(e),tagline:`規模${n}（地震矩規模 Mw）`,fields:[no(e),{label:`規模`,value:`${n}（USGS，Mw）`},{label:`震源深度`,value:`${i}公里（USGS${r?`，固定值`:``}）`},{label:`震央位置`,value:Qa(e.lon,e.lat)}],...r?{extra:{items:[Gi(i)]}}:{}}}var io={ML:`芮氏規模 ML`,Mj:`日本氣象廳規模 Mj`,Mw:`地震矩規模 Mw`};function ao(e){let t=e.local,n=e.mag.toFixed(1);if(e.region===`tw`&&t?.mag!==void 0&&t.scale&&t.depth!==void 0){let e=t.mag.toFixed(1);return{tagline:`規模${e}（${io[t.scale]}）`,mag:`${e}（${t.agency} ${t.scale}；USGS Mw ${n}）`,depth:`${t.approx?`約`:``}${Ui(t.depth)}公里`}}let r=t?.mag===void 0?``:`；${[t.agency,t.scale,t.mag.toFixed(1)].filter(Boolean).join(` `).replace(/(?<=[\u4e00-\u9fff]) (?=\d)/,``)}`,i=t?.depth===void 0?``:`${t.agency}${/[A-Za-z]$/.test(t.agency)?` `:``}${Ui(t.depth)}公里`,a=[eo(e)?`USGS 資料不足時的固定值`:i?`USGS`:``,i].filter(Boolean).join(`；`);return{tagline:`規模${n}（${io.Mw}）`,mag:`${n}（USGS Mw${r}）`,depth:`${Ui(e.depth)}公里${a?`（${a}）`:``}`}}function oo(e){let t=e.history,n=t?.verified?t.text:t&&!e.verified?t.text?`${t.text}（這句未親核）`:`（歷史定位「${t.topic}」核實中，未親核）`:null,r=e.sections.length-1;return e.sections.map((e,t)=>({title:e.title,items:t===r&&n?[...e.items,n]:e.items}))}function so(e){let{tagline:t,mag:n,depth:r}=ao(e),i=e.local,a=i?.lon!==void 0&&i.lat!==void 0?Qa(i.lon,i.lat,2):Qa(e.lon,e.lat);return{...to(e),...e.verified?{}:{flags:[`未親核`]},tagline:t,fields:[no(e),{label:`震央位置`,value:`${e.place}（${a}）`},{label:`震源深度`,value:r},{label:`規模`,value:n},...e.intensity?[{label:`最大震度`,value:e.intensity}]:[],{label:`傷亡`,value:e.casualties.text}],body:e.body,extras:oo(e)}}var co=`世界著名地震`;function lo(e,t){let n=Za(e).date.slice(0,4),r=e.region===`tw`&&e.local?.scale&&e.local.depth!==void 0&&e.local.mag||e.mag;return{id:Oa(e.id),selectedId:Da(e.id),lead:n,name:e.name.startsWith(n)?e.name.slice(4).trimStart():e.name,trail:`規模${r.toFixed(1)}`}}function uo(e=U,t){let n=n=>e.filter(e=>e.region===n).sort((e,t)=>Date.parse(e.utc)-Date.parse(t.utc)).map(e=>lo(e,t));return[{id:`famous-tw`,title:xa,items:n(`tw`)},{id:`famous-world`,title:co,items:n(`world`)}]}var G=`https://www.data.jma.go.jp/vois/data/filing/souran_eng/volcanoes/`,K=`https://science.nasa.gov/earth/earth-observatory/`,q=`https://www.ngdc.noaa.gov/hazel/hazard-service/api/v1/volcanoes?nameInclude=`,J=`https://www.usgs.gov/volcanoes/`,Y=`https://pubs.usgs.gov/`,X=`https://whc.unesco.org/en/list/`,fo=`${Y}gip/volc/types.html`,po=`${Y}gip/msh/comparisons.html`,Z=`${Y}gip/dynamic/tectonics.html`,mo=`${Y}gip/dynamic/hotspots.html`,Q=[{id:`fuji`,name:`富士山`,en:`Fujisan`,gvp:283030,lon:138.728,lat:35.361,elev:3776,country:`日本`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1707年`,impact:`大量火山灰落到江戶（今天的東京），造成嚴重損害`},body:`富士山是日本【最高】的山，也是一座【層狀火山】：熔岩流和火山灰一層一層堆疊，長成又高又對稱的圓錐形。1707年，山的東南側噴發，大量【火山灰】飄落到江戶（今天的東京）。`,extra:[`現在的富士山蓋在更早的火山上面。`,`864～866年，大量熔岩從富士山的西北側山腳流出。`],priority:1,sources:[{what:`層狀火山，蓋在較早的火山上`,url:`${G}055_fujisan.pdf`,frag:`Fujisan is a stratovolcano which overlies`},{what:`日本最高的山`,url:`${G}055_fujisan.pdf`,frag:`highest mountain in Japan`},{what:`1707年東南側噴發，火山灰落到江戶`,url:`${G}055_fujisan.pdf`,frag:`large amount of ash fall towards Edo`},{what:`864～866年熔岩流`,url:`${G}055_fujisan.pdf`,frag:`effused at the northwestern foot`},{what:`層狀火山的構造與外形`,url:fo,frag:`alternating layers of lava flows, volcanic ash`}],check:`VEI 兩個來源不同（日本氣象廳5、NOAA 4），不寫。`,verified:!0},{id:`sakurajima`,name:`櫻島`,en:`Sakurajima (Aira)`,gvp:282080,lon:130.659,lat:31.577,elev:1117,country:`日本`,type:`層狀火山（位在姶良破火山口的南緣）`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1914年`,impact:`噴發和伴隨的地震共造成58人死亡、112人受傷`},body:`櫻島原本是鹿兒島灣裡的一座火山島。1914年大噴發，流出的【熔岩】填滿海峽，把櫻島和大隅半島【連在一起】。櫻島離鹿兒島市的市區很近，1955年以來山頂的火山口一直很活躍，噴出的火山灰和石塊常造成附近地區的損害。`,extra:[`櫻島長在姶良破火山口的南緣。這個破火山口南北約17公里、東西約23公里。`],priority:4,sources:[{what:`火山類型與位置`,url:`${G}090_sakurajima.pdf`,frag:`composite volcano located on the southern rim of the Aira caldera`},{what:`1914年熔岩連接大隅半島`,url:`${G}090_sakurajima.pdf`,frag:`connected the island to the Osumi peninsula`},{what:`1914年傷亡（噴發與地震合計）`,url:`${G}090_sakurajima.pdf`,frag:`killed 58 and injured 112`},{what:`1955年以來山頂火山口活躍`,url:`${G}090_sakurajima.pdf`,frag:`since October 1955, and volcanic products`}],check:`火山點資料把這一筆記成「Aira」（姶良破火山口），類型是破火山口；日本氣象廳把櫻島本身寫成 composite volcano（層狀火山）。NOAA 的死亡數不同（28／63），採日本氣象廳。VEI 兩個來源不同，不寫。`,verified:!0},{id:`aso`,name:`阿蘇山`,en:`Asosan`,gvp:282110,lon:131.085,lat:32.885,elev:1592,country:`日本`,type:`破火山口（裡面有較新的火山）`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`約27萬到9萬年前`,impact:`四次規模巨大的噴發，形成南北約25公里、東西約18公里的破火山口`},body:`阿蘇山有一個很大的【破火山口】：火山大規模噴發後，地面往下塌陷，形成寬廣的凹地。凹地裡後來又長出新的火山，其中的【中岳】到現在仍會噴發，是日本最活躍的火山之一。`,extra:[`1979年9月，中岳爆炸性噴發，造成3人死亡。`,`破火山口也叫做火山臼。`],priority:5,sources:[{what:`破火山口大小`,url:`${G}084_asosan.pdf`,frag:`25 km north-south and 18 km east-west`},{what:`四次巨大噴發與年代`,url:`${G}084_asosan.pdf`,frag:`four gigantic pyroclastic-flow eruptions`},{what:`中岳是目前活動的火山`,url:`${G}084_asosan.pdf`,frag:`one of the most active volcanoes in Japan`},{what:`1979年死亡人數`,url:`${G}084_asosan.pdf`,frag:`explosion killed 3 people`},{what:`破火山口的成因（塌陷）`,url:mo,frag:`large craters formed by the ground collapse`}],check:`「火山臼」是樂詞網並列的譯名。`,verified:!0},{id:`unzen`,name:`雲仙岳`,en:`Unzendake`,gvp:282100,lon:130.299,lat:32.761,elev:1483,country:`日本`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1792年、1990～1996年`,impact:`1792年約15,000人死亡；1991年6月3日的火山碎屑流造成43人死亡`},body:`1990年，雲仙岳在平靜約200年後再次噴發，山頂的熔岩堆成【熔岩穹丘】。穹丘一再崩塌，高溫的岩石碎屑和火山灰高速衝下山坡，這種現象叫做【火山碎屑流】。1792年，附近的山體崩塌、落入有明海，引發【海嘯】，約15,000人死亡，是日本史上最嚴重的火山災害。`,extra:[`雲仙岳的火山碎屑流，速度最快可達每小時200公里。`],priority:6,sources:[{what:`層狀火山`,url:`${G}085_unzendake.pdf`,frag:`Unzendake is a stratovolcano`},{what:`1991年6月3日死亡人數`,url:`${G}085_unzendake.pdf`,frag:`June 3 pyroclastic flows killed 43 people`},{what:`熔岩穹丘與部分崩塌`,url:`${G}085_unzendake.pdf`,frag:`lava dome was formed between 1990 and 1996`},{what:`1792年海嘯與死亡人數`,url:`${G}085_unzendake.pdf`,frag:`killing approximately 15,000 people`},{what:`平靜約200年`,url:Z,frag:`awakened from its 200-year slumber`},{what:`日本史上最嚴重的火山災害`,url:Z,frag:`the worst volcanic disaster in the country's history`},{what:`火山碎屑流速度`,url:Z,frag:`at speeds as high as 200 km per hour`}],check:`火山點資料的類型是複火山（Complex），日本氣象廳寫層狀火山，採日本氣象廳。`,verified:!0},{id:`tatun`,name:`大屯火山群`,en:`Tatun Volcanic Group`,gvp:281032,lon:121.553,lat:25.178,elev:1120,country:`臺灣`,type:`熔岩穹丘（多座）`,setting:`subduction`,settingText:`隱沒帶`,last:`約5,000到6,000年前（另有較晚的估計）`,body:`大屯火山群緊鄰大臺北地區。研究人員長期監測，發現它在距今1萬年內噴發過，地底也還有【岩漿庫】，所以認定它是【活火山】，也就是以後仍有可能再噴發。`,extra:[`最近一次噴發的年代，各研究的估計不同：測定火山灰的研究認為是約5,000到6,000年前，國際火山資料庫則記為西元648年。`],priority:0,sources:[{what:`噴發年代`,url:`https://research.sinica.edu.tw/lin-cheng-horng-tatun-volcano-seismic-wave/`,frag:`大約 5 千到 6 千年前`},{what:`活火山、岩漿庫`,url:`https://research.sinica.edu.tw/lin-cheng-horng-tatun-volcano-seismic-wave/`,frag:`地底有岩漿庫，這些都可以證實大屯火山群是活火山`},{what:`判斷標準：1萬年內是否噴發`,url:`https://research.sinica.edu.tw/lin-cheng-horng-tatun-volcano-seismic-wave/`,frag:`1 萬年內是否曾經噴發`},{what:`緊鄰大臺北地區`,url:`https://research.sinica.edu.tw/lin-cheng-horng-tatun-volcano-seismic-wave/`,frag:`大屯火山群緊鄰大台北地區`},{what:`仍有再次噴發的可能`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=148205&ctNode=1407&mp=6`,frag:`仍有再次噴發的可能`}],check:`最近噴發年代：中央研究院5,000～6,000年前，火山點資料648 CE，兩者並列在延伸說明。`,verified:!0},{id:`guishan`,name:`龜山島`,en:`Kueishantao`,gvp:281031,lon:121.953,lat:24.841,elev:398,country:`臺灣`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶，靠近正在張裂（分離）的沖繩海槽`,eruption:{when:`約7,000年來`,impact:`島上的主體（龜甲）至少噴發過4次`},body:`龜山島在宜蘭東北方約12公里的海上，是一座【火山島】。它和大屯火山群是臺灣目前已確認的兩處【活火山】，仍有可能再次噴發。`,extra:[`龜山島的成因有兩種說法：一種認為它屬於琉球島弧的火山；另一種認為和沖繩海槽的張裂（分離）有關。`],priority:1,sources:[{what:`兩處活火山`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=148205&ctNode=1407&mp=6`,frag:`是目前已被確認的兩處活火山`},{what:`7,000年來至少噴發4次`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=148205&ctNode=1407&mp=6`,frag:`推斷7,000年來，龜甲火山至少噴發了4次`},{what:`位置`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=148205&ctNode=1407&mp=6`,frag:`龜山島座落在宜蘭東北方12公里的海面上`},{what:`沖繩海槽的說法`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=148205&ctNode=1407&mp=6`,frag:`龜山島可能是沖繩海槽海底活動造成的火山`},{what:`海拔398公尺；401＝加上山頂3公尺高的碉堡`,url:`https://events.necoast-nsa.gov.tw/coast/Articles.aspx?a=2656`,frag:`整座龜山島最高點其實只有398公尺，再加上3公尺高的頂端碉堡，就是真正的「401高地」`},{what:`海拔398公尺`,url:`https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/138041f0-1180-11ea-8482-2760f1289ae7/`,frag:`最高點398公尺，也是全島最高的地方`}],check:`海拔：398公尺，和站上地形卡一致（東北角管理處、蘭陽博物館、海巡署）；地礦中心寫約401公尺，應是加上山頂碉堡的高度；火山點資料361公尺沒有採用。最近噴發：點資料1853年。`,verified:!0},{id:`changbai`,name:`長白山`,en:`Changbaishan (Paektu)`,gvp:305060,lon:128.08,lat:41.98,elev:2744,country:`中國、北韓`,type:`層狀火山`,setting:`intraplate`,settingText:`板塊內部`,eruption:{when:`約946年`,impact:`有紀錄以來最猛烈的噴發之一，火山灰遠達日本`},body:`長白山在中國和北韓的邊界上。約西元946年的大噴發非常猛烈，火山灰遠遠飄到日本，山頂也留下一個很大的【破火山口】，現在的【天池】就在裡面。多數火山靠近板塊交界，長白山卻離板塊邊界【超過500公里】，是比較特別的例子。`,priority:5,sources:[{what:`位置與噴發年代`,url:`${K}mount-paektu-north-koreas-slumbering-giant-88020/`,frag:`along what is now the border of North Korea and China`},{what:`噴發規模、火山灰到日本`,url:`${K}mount-paektu-north-koreas-slumbering-giant-88020/`,frag:`flung ash as far away as Japan`},{what:`天池在破火山口裡`,url:`${K}mount-paektu-north-koreas-slumbering-giant-88020/`,frag:`Heaven Lake sits within the caldera`},{what:`離板塊邊界遠`,url:`${K}mount-paektu-north-koreas-slumbering-giant-88020/`,frag:`is well over 500 kilometers to the east of Paektu`}],check:`NOAA 資料庫記 VEI 7，沒有第二個一致的來源，不寫。北韓稱白頭山。`,verified:!0},{id:`pinatubo`,name:`皮納圖博火山`,en:`Pinatubo`,gvp:273083,lon:120.35,lat:15.13,elev:1486,country:`菲律賓`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1991年6月15日`,impact:`20世紀規模第二大的噴發，數百人死亡；事前預報讓許多人及時撤離`},vei:6,body:`皮納圖博火山平靜了約600年，1991年大噴發，是20世紀規模【第二大】的噴發。噴到高空的大量火山氣體散布全球，讓全球氣溫在1991～1993年間約【下降0.5°C】。噴發前科學家成功預報，大批居民及時撤離，救了至少5,000人。`,extra:[`噴發後，大雨把山坡上的火山灰沖下來，形成【火山泥流】，造成的破壞比噴發本身還大。`],priority:1,sources:[{what:`20世紀第二大噴發`,url:`${Y}fs/1997/fs113-97/`,frag:`second-largest volcanic eruption of this century`},{what:`全球降溫`,url:`${Y}fs/1997/fs113-97/`,frag:`temporarily (1991 through 1993) by about 1°F (0.5°C)`},{what:`火山泥流破壞更大`,url:`${Y}fs/1997/fs113-97/`,frag:`caused more destruction than the eruption itself`},{what:`預報救了至少5,000人`,url:`${Y}fs/1997/fs115-97/`,frag:`saved at least 5, 000 lives`},{what:`平靜600年`,url:Z,frag:`had been dormant for 600 years`},{what:`VEI 與死亡人數`,url:`${q}Pinatubo`,frag:`"vei":6`}],check:`死亡人數來源不同（USGS 不到300；NOAA 350、合計800），只寫「數百人」。譯名樂詞網查無，沿用站上「皮納圖博」。`,verified:!0},{id:`taal`,name:`塔阿爾火山`,en:`Taal`,gvp:273070,lon:120.998,lat:14.011,elev:311,country:`菲律賓`,type:`破火山口`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1911年`,impact:`造成超過1,300人死亡`},body:`塔阿爾火山是「湖中有火山」的景觀：大型【破火山口】積水成為塔阿爾湖，湖中的火山島就是有紀錄以來歷次噴發的地點。2020年1月噴發時，菲律賓當局要求島上和附近高風險地區的居民全部撤離。`,extra:[`火山島上還有一座主火山口湖。`],priority:6,sources:[{what:`湖填滿破火山口`,url:`${K}volcano-island-of-taal-85670/`,frag:`in turn fills the much broader Taal caldera`},{what:`歷次噴發都在火山島`,url:`${K}volcano-island-of-taal-85670/`,frag:`All recorded eruptions from Taal have stemmed from Volcano Island`},{what:`主火山口湖`,url:`${K}volcano-island-of-taal-85670/`,frag:`Main Crater Lake fills the old crater floor`},{what:`2020年1月噴發`,url:`https://www.phivolcs.dost.gov.ph/taal-volcano-bulletin-13-january-2020-8-00-a-m/`,frag:`1:00 PM of 12 January 2020`},{what:`撤離`,url:`https://www.phivolcs.dost.gov.ph/taal-volcano-bulletin-13-january-2020-8-00-a-m/`,frag:`total evacuation of Taal Volcano Island`},{what:`1911年死亡1,335人`,url:`${q}Taal`,frag:`"deathsTotal":1335`}],check:`譯名：樂詞網有「塔阿爾湖」，火山照同一譯法。`,verified:!0},{id:`mayon`,name:`馬榮火山`,en:`Mayon`,gvp:273030,lon:123.685,lat:13.257,elev:2462,country:`菲律賓`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1814年`,impact:`造成超過1,000人死亡`},vei:4,body:`馬榮火山在呂宋島，外形是幾乎左右【對稱】的圓錐，是典型的【層狀火山】。它也是菲律賓【最活躍】的火山，噴發時會有熔岩和火山碎屑流沿山坡流下，附近居民常要撤離。`,priority:5,sources:[{what:`最活躍`,url:`${K}eruption-at-mayon/`,frag:`the most active volcano in the Philippines`},{what:`對稱的層狀火山`,url:`${K}eruption-at-mayon/`,frag:`nearly symmetrical stratovolcano`},{what:`1814年死亡人數`,url:`${K}eruption-at-mayon/`,frag:`more than 1,000 deaths in 1814`},{what:`熔岩、火山碎屑流與撤離`,url:`${K}eruption-at-mayon/`,frag:`prompted evacuations in nearby communities`},{what:`VEI`,url:`${q}Mayon`,frag:`"year":1814`}],check:`譯名樂詞網查無，「馬榮」是通行譯法，譯名待定。`,verified:!0},{id:`krakatau`,name:`克拉卡托火山`,en:`Krakatau`,gvp:262e3,lon:105.423,lat:-6.101,elev:157,country:`印尼`,type:`破火山口`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1883年8月`,impact:`約36,000人死亡，大多死於噴發引起的海嘯`},vei:6,body:`1883年，克拉卡托火山大噴發，島嶼北側約【三分之二】塌陷到海裡，引發巨大的【海嘯】，約36,000人死亡。1930年前後，海面上又長出一座新的火山島，名字的意思是「克拉卡托之子」。`,extra:[`2018年12月，「克拉卡托之子」的一側山體崩塌，再次引發海嘯，造成數百人死亡。`,`1883年的噴發讓全球氣溫下降，最多約0.5°C。`],priority:1,sources:[{what:`島嶼塌陷`,url:`https://www.ncei.noaa.gov/news/day-historic-krakatau-eruption-1883`,frag:`northern two-thirds of the island collapsed`},{what:`死亡人數`,url:`https://www.ncei.noaa.gov/news/day-historic-krakatau-eruption-1883`,frag:`the death of approximately 36,000 people`},{what:`多數死於海嘯`,url:`https://www.ncei.noaa.gov/news/day-historic-krakatau-eruption-1883`,frag:`more than 34,000 deaths were attributed to tsunamis`},{what:`全球降溫`,url:`https://www.ncei.noaa.gov/news/day-historic-krakatau-eruption-1883`,frag:`global temperatures by as much as 0.5`},{what:`新火山島`,url:`${K}closeup-of-anak-krakatau-5022/`,frag:`By August of 1930, a small island had broken the surface`},{what:`2018年崩塌與海嘯`,url:`https://earthobservatory.nasa.gov/images/152157/unrest-at-anak-krakatau`,frag:`hundreds of people died and thousands were injured`},{what:`VEI 6`,url:po,frag:`four of VEI 6 (including Krakatau in 1883)`},{what:`海拔（克拉卡托之子，2026-12-27通報）`,url:`https://magma.esdm.go.id/v1/gunung-api/laporan/334168?signature=49d38ceaf25e94870eafd8cf9dd6b2cf069353ca669fa74e9a1068b3a30454b6`,frag:`memiliki ketinggian 157 mdpl`}],check:`譯名：樂詞網「克拉卡托島」、站上既有「克拉卡托」；坊間也寫「喀拉喀托」，譯名待定。海拔157公尺量的是「克拉卡托之子」，不是整個群島（印尼官方現行通報；點資料285；萬丹省政府寫約158，2018年崩塌前約337）；仍在噴發，實際高度可能已經改變。`,verified:!0},{id:`merapi`,name:`麥拉匹火山`,en:`Merapi`,gvp:263250,lon:110.446,lat:-7.54,elev:2968,country:`印尼`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`2010年`,impact:`造成三百多人死亡；及時撤離救了1萬到2萬人`},vei:4,body:`麥拉匹火山在爪哇島，是印尼最活躍的火山之一，周圍也是世界上【人口最密集】的地區之一。2010年發生約100年來最大的一次噴發，【火山碎屑流】衝到離山頂約15公里的地方。因為事前擴大撤離範圍，估計救了1萬到2萬人。`,priority:6,sources:[{what:`活躍與人口密集`,url:`${K}eruption-at-mount-merapi-indonesia-46837/`,frag:`Merapi sits in one of the world’s most densely populated areas`},{what:`100年來最大`,url:`https://volcanoes.usgs.gov/vdap/merapi.html`,frag:`the largest eruption in 100 years at Merapi`},{what:`火山碎屑流距離`,url:`https://volcanoes.usgs.gov/vdap/merapi.html`,frag:`traveling as far as 15 km`},{what:`撤離救人`,url:`https://volcanoes.usgs.gov/vdap/merapi.html`,frag:`saved between 10,000 and 20,000`},{what:`死亡367人、VEI 4`,url:`${q}Merapi`,frag:`"deathsTotal":367`},{what:`海拔（2026-12-28通報）`,url:`https://magma.esdm.go.id/v1/gunung-api/laporan/334196?signature=f98bb97872de8ee826b84d288216656fabd1a39bdcf29e433454d6cb1b6d9589`,frag:`memiliki ketinggian 2968 mdpl`}],check:`死亡人數 USGS 341、NOAA 367，寫「三百多人」。譯名：樂詞網「麥拉匹」，常見「默拉皮」「梅拉皮」，譯名待定。海拔採印尼官方現行通報的2,968公尺（點資料2,910；印尼其他官方文件只見摘要，寫2,930～2,986）。`,verified:!0},{id:`tambora`,name:`坦博拉火山`,en:`Tambora`,gvp:264040,lon:118,lat:-8.25,elev:2850,country:`印尼`,type:`層狀火山（山頂有破火山口）`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1815年4月`,impact:`有紀錄以來最大的噴發，數萬人死亡，隔年全球氣溫下降`},vei:7,body:`1815年，坦博拉火山發生有紀錄以來【最大】的噴發，數萬人死亡，山頂塌陷成直徑約6公里的【破火山口】。大量火山灰和氣體微粒進入高空、減少到達地面的陽光，1816年因此被稱為【無夏之年】。`,extra:[`1816年夏天，美國東北部的新英格蘭地區還下了雪。`],priority:1,sources:[{what:`有紀錄以來最大噴發`,url:`${K}mount-tambora-volcano-sumbawa-island-indonesia-39412/`,frag:`the largest eruption in recorded history`},{what:`無夏之年`,url:`${K}mount-tambora-volcano-sumbawa-island-indonesia-39412/`,frag:`causing global cooling, which resulted in the 1816`},{what:`破火山口直徑`,url:`${K}mount-tambora-volcano-sumbawa-island-indonesia-39412/`,frag:`6 kilometers (3.7 miles) in diameter`},{what:`新英格蘭夏天下雪`,url:`https://scied.ucar.edu/learning-zone/how-climate-works/mount-tambora-and-year-without-summer`,frag:`Snow fell in New England`},{what:`VEI 7`,url:po,frag:`one VEI 7 (the 1815 Tambora eruption)`},{what:`死亡人數（合計）`,url:`${q}Tambora`,frag:`"deathsTotal":60000`}],check:`死亡人數差距大（NOAA 直接11,000、合計60,000；USGS 92,000），只寫「數萬人」。譯名樂詞網查無，譯名待定。`,verified:!0},{id:`vesuvius`,name:`維蘇威火山`,en:`Vesuvius`,gvp:211020,lon:14.426,lat:40.821,elev:1281,country:`義大利`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`西元79年`,impact:`掩埋龐貝、赫庫蘭尼姆兩座羅馬城鎮`},vei:5,body:`西元79年，維蘇威火山大噴發，掩埋了繁榮的羅馬城鎮【龐貝】和赫庫蘭尼姆。18世紀中葉起，人們陸續把城鎮挖掘出來，讓我們看見古羅馬人的生活。它最近一次噴發是在1944年。`,priority:0,sources:[{what:`掩埋兩座城鎮`,url:`${X}829`,frag:`it engulfed the two flourishing Roman towns`},{what:`挖掘時間`,url:`${X}829`,frag:`since the mid-18th century`},{what:`最近一次噴發1944年`,url:`https://www.ov.ingv.it/index.php/storia-vesuvio/1944`,frag:`è l'ultima eruzione del Vesuvio`},{what:`VEI 5`,url:po,frag:`only rates a VEI of 5`}],check:`79年噴發的月日學界有不同說法，只寫年份。赫庫蘭尼姆譯名待核。`,verified:!0},{id:`etna`,name:`埃特納火山`,en:`Etna`,gvp:211060,lon:14.999,lat:37.748,elev:3369,country:`義大利`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`幾乎持續噴發`,impact:`噴發活動有至少2,700年的紀錄`},body:`埃特納火山在西西里島東岸，是地中海島嶼上【最高】的山。它是世界上最活躍的【層狀火山】，山頂的火山口幾乎一直在活動，人們記錄它的噴發已經有至少2,700年。`,extra:[`埃特納火山除了山頂，山腰的火山口和裂縫也常流出熔岩。`],priority:3,sources:[{what:`最高、最活躍`,url:`${X}1427`,frag:`the most active stratovolcano in the world`},{what:`地中海島嶼最高`,url:`${X}1427`,frag:`the highest Mediterranean island mountain`},{what:`2,700年紀錄`,url:`${X}1427`,frag:`at least 2,700 years of this activity has been documented`},{what:`山腰的熔岩流`,url:`${X}1427`,frag:`fairly frequent lava flow eruptions from craters and fissures on its flanks`},{what:`海拔（2024年7月8日測量）`,url:`https://ingvvulcani.com/2024/07/15/etna-come-varia-la-quota-di-un-vulcano-attivo/`,frag:`corrispondente ad una quota geoidica di 3369 m s.l.m.`}],check:`板塊環境照火山點資料歸隱沒帶；這座火山的成因學界仍有討論。樂詞網「埃特納峰」，站上既有「埃特納火山」。海拔會隨噴發改變：採義大利國家地球物理與火山學研究所2024年7月測得的3,369公尺（當時的最高紀錄）；點資料3,357公尺是同一機構2021年的數字。之後另有會議摘要寫3,403公尺，原文沒有讀到，不採用。`,verified:!0},{id:`santorini`,name:`聖托里尼火山`,en:`Santorini`,gvp:212040,lon:25.396,lat:36.404,elev:367,country:`希臘`,type:`盾狀火山（中央是破火山口）`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`約3,600年前`,impact:`摧毀島上繁榮的青銅時代城鎮，並引發海嘯`},body:`希臘觀光勝地聖托里尼島，其實是一個大型【破火山口】的邊緣。約3,600年前的大噴發把大量火山灰噴上高空，並引發海嘯，摧毀島上的青銅時代城鎮。塌陷的凹地有一部分被海水淹沒，形成現在環抱海灣的地形。`,extra:[`破火山口中央的兩座小島比較年輕，是約2,000年前開始的噴發堆成的。`],priority:4,sources:[{what:`噴發年代`,url:`${K}santorinis-hidden-worlds-154523/`,frag:`cataclysmic eruption about 3,600 years ago`},{what:`破火山口`,url:`${K}santorinis-hidden-worlds-154523/`,frag:`created a crater-shaped depression called a caldera`},{what:`海水淹沒`,url:`${K}santorinis-hidden-worlds-154523/`,frag:`flooded by the Aegean Sea`},{what:`摧毀青銅時代聚落`,url:`${K}santorinis-hidden-worlds-154523/`,frag:`the thriving Bronze Age settlement`},{what:`中央小島`,url:`${K}santorinis-hidden-worlds-154523/`,frag:`less explosive eruption beginning about 2,000 years ago`}],check:`NOAA 記 VEI 7，其他來源不同，不寫。樂詞網「桑托里尼島」，站上既有「聖托里尼」。`,verified:!0},{id:`eyjafjallajokull`,name:`艾雅法拉火山`,en:`Eyjafjallajökull`,gvp:372020,lon:-19.633,lat:63.633,elev:1651,country:`冰島`,type:`層狀火山`,setting:`rift`,settingText:`張裂（分離）帶：冰島橫跨大西洋中洋脊`,eruption:{when:`2010年4月`,impact:`歐洲多國關閉機場與領空，超過10萬個航班取消，約700萬名旅客受影響`},body:`冰島橫跨【大西洋中洋脊】，板塊在這裡向兩側分開，所以火山很多。2010年，平靜187年的艾雅法拉火山噴發，【火山灰】飄到歐洲上空。火山灰會堵塞飛機引擎，歐洲因此大範圍停飛，超過10萬個航班取消。`,priority:1,sources:[{what:`冰島橫跨中洋脊`,url:`${Y}gip/dynamic/understanding.html`,frag:`Iceland, which straddles the Mid-Atlantic Ridge`},{what:`沿擴張中心分開`,url:`${Y}gip/dynamic/understanding.html`,frag:`Iceland is splitting along the spreading center`},{what:`平靜187年`,url:`${K}eruption-of-eyjafjallajokull-volcano-iceland-43684/`,frag:`after 187 years of quiet`},{what:`火山灰堵塞引擎`,url:`${K}eruption-of-eyjafjallajokull-volcano-iceland-43684/`,frag:`Fine volcanic ash can clog jet engines`},{what:`航班取消`,url:`https://volcanoes.usgs.gov/volcanic_ash/ash_clouds_air_routes_eyjafjallajokull.html`,frag:`Over 100,000 flights were cancelled`},{what:`受影響旅客`,url:`https://volcanoes.usgs.gov/volcanic_ash/ash_clouds_air_routes_eyjafjallajokull.html`,frag:`affecting 7 million passengers`}],check:`譯名樂詞網查無這座火山，譯名待定。冰川融水引發洪水的說法沒有放進卡文。`,verified:!0},{id:`kilauea`,name:`基拉韋亞火山`,en:`Kilauea`,gvp:332010,lon:-155.287,lat:19.421,elev:1247,country:`美國`,type:`盾狀火山`,setting:`hotspot`,settingText:`熱點（板塊內部）`,eruption:{when:`2018年`,impact:`熔岩覆蓋約35.5平方公里、七百多棟建築物`},body:`基拉韋亞火山在夏威夷島，是世界上最活躍的火山之一。夏威夷不在板塊邊界，而是在太平洋板塊內部的【熱點】上：地函深處的熱源一直供應岩漿。2018年噴發時，熔岩覆蓋了七百多棟建築物，流進海裡的熔岩也讓島嶼多出一塊【新的陸地】。`,extra:[`板塊慢慢移過位置幾乎不變的熱點，就會留下一長串火山島，夏威夷群島就是這樣形成的。`],priority:1,sources:[{what:`最活躍的火山之一`,url:`${J}kilauea`,frag:`one of the world's most active volcanoes`},{what:`離板塊邊界很遠`,url:mo,frag:`in the middle of the Pacific Ocean more than 3,200 km from the nearest plate boundary`},{what:`熱點成因`,url:mo,frag:`the Pacific Plate moving over a deep, stationary hotspot`},{what:`2018年熔岩面積`,url:`${J}kilauea/science/2018-lower-east-rift-zone-eruption-and-summit-collapse`,frag:`An area of 35.5 square kilometers`},{what:`覆蓋建築物`,url:`${J}kilauea/science/2018-lower-east-rift-zone-eruption-and-summit-collapse`,frag:`lava covered over 700 structures`},{what:`新生陸地`,url:`${J}kilauea/science/2018-lower-east-rift-zone-eruption-and-summit-collapse`,frag:`875 acres of new land`},{what:`海拔（2026-12-27通報）`,url:`https://volcanoes.usgs.gov/hans-public/volcano/hi3`,frag:`Summit Elevation 4091 ft (1247 m)`}],check:`火山點資料的板塊環境是板塊內部，熱點依 USGS。譯名：樂詞網「基勞厄亞」，全站統一用「基拉韋亞」（地標景點、氣候圖說相同）。海拔採夏威夷火山觀測所現行通報的1,247公尺（點資料與 USGS 介紹頁1,222，介紹頁只見摘要）。`,verified:!0},{id:`maunaloa`,name:`茂納羅亞火山`,en:`Mauna Loa`,gvp:332020,lon:-155.608,lat:19.475,elev:4170,country:`美國`,type:`盾狀火山`,setting:`hotspot`,settingText:`熱點（板塊內部）`,eruption:{when:`2022年11月`,impact:`熔岩流到離島上一條重要公路約2.8公里處`},body:`茂納羅亞火山是地球上【最大】的活火山，占了夏威夷島約一半的面積。它是典型的【盾狀火山】：容易流動的熔岩一層又一層向四周流開，堆成又寬又緩的山形，像一面平放的盾牌。`,extra:[`如果從底部算到山頂，茂納羅亞火山的高度約有17公里，因為大部分的山體在海面下，海底也被它的重量壓得下陷。`],priority:2,sources:[{what:`最大的活火山`,url:`${J}mauna-loa`,frag:`the largest active volcano on our planet`},{what:`占夏威夷島一半`,url:`${J}mauna-loa`,frag:`covers half of the Island of Hawai‘i`},{what:`從底部算約17公里`,url:`${J}mauna-loa`,frag:`summit about 17 km (55,700 ft) above its base`},{what:`2022年噴發`,url:`${J}mauna-loa`,frag:`Began Nov. 27, 2022`},{what:`2022年熔岩離公路的距離`,url:`${J}mauna-loa`,frag:`1.7 miles (2.8 kilometers) of the Daniel K. Inouye Highway`},{what:`盾狀火山的形成`,url:fo,frag:`broad, gently sloping cone of flat, domical shape`},{what:`熱點成因`,url:mo,frag:`the Pacific Plate moving over a deep, stationary hotspot`}],check:`譯名：樂詞網「茂納羅亞火山」；氣候圖說同樣用「茂納羅亞」。海拔點資料4,170、USGS 4,169公尺。`,verified:!0},{id:`sthelens`,name:`聖海倫斯火山`,en:`Mount St. Helens`,gvp:321050,lon:-122.18,lat:46.2,elev:2539,country:`美國`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1980年5月18日`,impact:`山體北側崩塌後大爆發，造成57人死亡`},vei:5,body:`1980年5月18日，一場規模約5的地震讓聖海倫斯火山的北側崩塌，成為有紀錄以來地球上【最大的山崩】。山裡的壓力突然減小，高溫的氣體和岩石碎屑從側面噴出，造成57人死亡。`,extra:[`2004～2008年，聖海倫斯火山又再度噴發。`],priority:2,sources:[{what:`最大的山崩`,url:`${J}mount-st.-helens/science/1980-cataclysmic-eruption`,frag:`largest debris avalanche on Earth in recorded history`},{what:`地震與日期`,url:`${J}mount-st.-helens/science/1980-cataclysmic-eruption`,frag:`On May 18, 1980, a magnitude-5+ earthquake`},{what:`側向爆發`,url:`${J}mount-st.-helens/science/1980-cataclysmic-eruption`,frag:`hydrothermal blast directed laterally`},{what:`死亡人數`,url:`${Y}gip/msh/impact.html`,frag:`the loss of 57 lives`},{what:`2004～2008年噴發`,url:`${J}mount-st.-helens`,frag:`1980, 2004-2008`},{what:`VEI 5`,url:po,frag:`The May 1980 eruption of Mount St. Helens rated a VEI of 5`},{what:`海拔（2009年光達測量）`,url:`${J}mount-st.-helens`,frag:`a lidar survey done in 2009 found the maximum elevation to be 2539 m (8330 ft)`}],check:`海拔採 USGS 火山頁的2,539公尺（2009年光達測量）；點資料2,549公尺是1982年測得的高度，同頁說明後來因侵蝕與火口壁崩落變低，不採用（USGS 的活動通報仍寫2,549）。譯名：樂詞網「聖海倫斯山」；坊間也寫「聖海倫火山」。`,verified:!0},{id:`yellowstone`,name:`黃石火山`,en:`Yellowstone`,gvp:null,lon:-110.6,lat:44.615,elev:2805,country:`美國`,type:`破火山口`,setting:`hotspot`,settingText:`熱點（板塊內部）`,last:`約7萬年前（熔岩流）`,eruption:{when:`約63萬年前`,impact:`形成約48 × 72公里的破火山口`},body:`黃石國家公園底下有一座大型火山，由北美洲板塊內部的【熱點】造成。約210萬年來，它有過三次規模特別大的噴發，每一次都形成巨大的【破火山口】。地底的熱量讓公園裡有一萬多處溫泉、噴泉等地熱景觀。`,priority:1,sources:[{what:`熱點火山`,url:`${J}yellowstone/science/summary-yellowstone-eruption-history`,frag:`Hot spot volcanism is responsible for Yellowstone eruptions`},{what:`三次大噴發`,url:`${J}yellowstone/science/summary-yellowstone-eruption-history`,frag:`Three extraordinarily large explosive eruptions in the past 2.1 million years`},{what:`最近一次大噴發與破火山口大小`,url:`https://www.nps.gov/yell/learn/nature/volcano.htm`,frag:`631,000 years ago created the present 30- by 45-mile-wide Yellowstone Caldera`},{what:`最近的熔岩流`,url:`${J}yellowstone`,frag:`70,000 years ago (lava)`},{what:`一萬多處地熱景觀`,url:mo,frag:`fuels more than 10,000 hot pools and springs`}],check:`不在火山點資料裡（最近一次熔岩噴發約7萬年前，早於全新世）。座標與高度依 USGS；破火山口大小由30×45英里換算。`,verified:!0},{id:`pelee`,name:`培雷火山`,en:`Pelée`,gvp:360120,lon:-61.166,lat:14.809,elev:1397,country:`法國（馬丁尼克島）`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1902年5月8日`,impact:`摧毀聖皮耶市，近30,000人死亡`},vei:4,body:`培雷火山在加勒比海的馬丁尼克島。1902年的噴發摧毀了山下的【聖皮耶市】，近30,000人死亡，是20世紀【死亡人數最多】的火山災害，也是火山學歷史上的重要事件。`,extra:[`火山學把這類噴發稱為「培雷式噴發」。`],priority:2,sources:[{what:`20世紀死亡最多`,url:`${X}1657`,frag:`the deadliest volcanic event of the 20th century`},{what:`死亡人數`,url:`${X}1657`,frag:`the death of nearly 30,000 people`},{what:`摧毀聖皮耶`,url:`${X}1657`,frag:`destruction of the city of Saint-Pierre on 8 May`},{what:`培雷式噴發`,url:`${X}1657`,frag:`gave its name to the Pelean eruptive type`},{what:`VEI 4`,url:po,frag:`Mont Pelée, Martinique 1902 4 30,000`},{what:`海拔1,397公尺`,url:`https://www.martinique.developpement-durable.gouv.fr/IMG/pdf/Pages_de_Annexe2_Fiches_5f_cle17512e.pdf`,frag:`culminant à 1397 m`}],check:`海拔：採法國地質礦產調查局的1,397公尺；UNESCO 世界遺產頁寫1,396公尺，點資料1,372公尺沒有採用。譯名：火山與聖皮耶樂詞網查無；馬丁尼克照站上既有寫法（樂詞網「馬提尼克」）。`,verified:!0},{id:`ruiz`,name:`內瓦多德魯伊斯火山`,en:`Nevado del Ruiz`,gvp:351020,lon:-75.324,lat:4.892,elev:5321,country:`哥倫比亞`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1985年11月13日`,impact:`火山泥流掩埋阿爾梅羅鎮，超過2萬3千人死亡`},vei:3,body:`內瓦多德魯伊斯火山很高，山頂終年有冰雪。1985年的噴發規模不大，卻融化了山頂的冰雪，混合火山灰和泥土成為【火山泥流】，沿著河谷沖下山，掩埋了阿爾梅羅鎮，超過2萬3千人死亡。這說明火山災害的大小，不一定和噴發規模成正比。`,priority:3,sources:[{what:`冰雪融化`,url:Z,frag:`melted snow and ice atop the 5,390-m-high Andean peak`},{what:`泥流掩埋阿爾梅羅`,url:Z,frag:`mudflows buried the city of Armero`},{what:`死亡23,080人`,url:`${q}Ruiz`,frag:`"deathsTotal":23080`},{what:`VEI 3`,url:po,frag:`Nevado del Ruiz, Colombia 1985 3 25,000`},{what:`海拔（2024年報告）`,url:`https://www2.sgc.gov.co/Publicaciones/Informes%20tcnicos/Informe_de_actividad_volcanica_segmento_norte_2024.pdf`,frag:`con una altura de 5321 m s.n.m.`}],check:`死亡人數 USGS 25,000、NOAA 23,080，寫「超過2萬3千人」。海拔採哥倫比亞地質調查局的5,321公尺（三份文件一致；點資料與 USGS 的舊文章數字不同，不採用）。譯名（火山、阿爾梅羅）待定。`,verified:!0},{id:`cotopaxi`,name:`哥多伯西火山`,en:`Cotopaxi`,gvp:352050,lon:-78.436,lat:-.677,elev:5897,country:`厄瓜多`,type:`層狀火山`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`1877年`,impact:`火山泥流造成數百人死亡`},vei:4,body:`哥多伯西火山在赤道附近，但海拔將近6,000公尺，山頂有【冰河】。噴發時冰雪融化，容易形成大規模的【火山泥流】，沖向人口密集的谷地；估計有超過30萬人住在受威脅的地區，因此被認為是世界上最危險的火山之一。`,extra:[`16世紀以來，哥多伯西火山有五段主要的噴發時期；最近一次噴發是2022年10月到2023年7月。`],priority:4,sources:[{what:`最危險的火山之一`,url:`https://www.igepn.edu.ec/cotopaxi`,frag:`uno de los volcanes más peligrosos del mundo`},{what:`山頂冰河`,url:`https://www.igepn.edu.ec/cotopaxi`,frag:`su cobertura glaciar`},{what:`30萬人受威脅`,url:`https://www.igepn.edu.ec/cotopaxi`,frag:`más de 300.000 personas viven en zonas amenazadas por lahares`},{what:`五段噴發時期`,url:`https://www.igepn.edu.ec/cotopaxi`,frag:`cinco grandes periodos eruptivos`},{what:`最近一次噴發`,url:`https://www.igepn.edu.ec/cotopaxi`,frag:`Octubre 2022- Julio 2023`},{what:`1877年死亡340人`,url:`${q}Cotopaxi`,frag:`"deathsTotal":340`},{what:`海拔5,897公尺`,url:`https://www.igepn.edu.ec/cotopaxi`,frag:`Altura 5897 m snm`}],check:`海拔：採厄瓜多地球物理研究所的5,897公尺（2026-12-28 FACTFIX4）；點資料5,911公尺沒有採用。譯名：樂詞網「哥多伯西火山」，常見「科多帕希」「科托帕希」，譯名待定。`,verified:!0},{id:`nyiragongo`,name:`尼拉貢戈火山`,en:`Nyiragongo`,gvp:223030,lon:29.25,lat:-1.52,elev:3470,country:`剛果民主共和國`,type:`層狀火山`,setting:`rift`,settingText:`張裂（分離）帶：東非大裂谷`,eruption:{when:`2002年1月17日`,impact:`熔岩流進戈馬市，超過100人死亡、12,000多間房屋被毀`},body:`尼拉貢戈火山在【東非大裂谷】，非洲大陸正從這裡被拉開。它的熔岩很容易流動，曾觀察到每小時約60公里的速度。2002年，熔岩流進山下的戈馬市，數十萬人被迫逃離家園。`,extra:[`尼拉貢戈火山的火山口裡，有時會出現【熔岩湖】。`],priority:2,sources:[{what:`東非裂谷上的層狀火山`,url:`${K}nyiragongo-volcano-before-the-eruption-2126/`,frag:`active stratovolcano situated on the Eastern AfricanRift`},{what:`熔岩流速度`,url:`${K}nyiragongo-volcano-before-the-eruption-2126/`,frag:`up to 40 miles perhour (60 kph)`},{what:`熔岩湖`,url:`${K}nyiragongo-volcano-before-the-eruption-2126/`,frag:`there was a large lava lake`},{what:`死亡與房屋`,url:`https://science.nasa.gov/photojournal/nyiragongo-volcano-congo-perspective-view-with-lava-srtm-aster-landsat/`,frag:`More than 100 people were killed, more than 12,000 homes were destroyed`},{what:`數十萬人逃離`,url:`https://science.nasa.gov/photojournal/nyiragongo-volcano-congo-perspective-view-with-lava-srtm-aster-landsat/`,frag:`hundreds of thousands were forced to flee`},{what:`東非正在張裂`,url:`${Y}gip/dynamic/East_Africa.html`,frag:`splitting along the East African Rift Zone`}],check:`譯名（火山、戈馬市）樂詞網查無，譯名待定。`,verified:!0},{id:`kilimanjaro`,name:`吉力馬札羅山`,en:`Kilimanjaro`,gvp:null,lon:37.36,lat:-3.08,elev:5895,country:`坦尚尼亞`,type:`層狀火山`,setting:`rift`,settingText:`張裂（分離）帶：東非大裂谷`,last:`年代不詳，目前是休眠火山`,body:`吉力馬札羅山是非洲【最高】的山，也是世界上最大的獨立火山體，從平原上單獨隆起。它由三座火山組成，屬於【東非大裂谷】的火山。山雖然靠近赤道，山頂卻有冰雪和冰河。`,priority:2,sources:[{what:`非洲最高、最大獨立火山體`,url:`${X}403`,frag:`the largest free standing volcanic mass in the world`},{what:`三座火山`,url:`${X}403`,frag:`It has three main volcanic peaks, Kibo, Mawenzi, and Shira`},{what:`冰河`,url:`${X}403`,frag:`With its snow-capped peak and glaciers`},{what:`休眠的層狀火山`,url:`https://earthobservatory.nasa.gov/images/79641/kilimanjaros-shrinking-ice-fields`,frag:`dormant stratovolcano in Tanzania`},{what:`屬於東非裂谷`,url:`https://eol.jsc.nasa.gov/Collections/EarthFromSpace/photoinfo.pl?PHOTO=STS097-701-17`,frag:`in the Kenya branch of the East African rift`}],check:`不在火山點資料裡（沒有確認的全新世噴發）。類型 NASA 寫層狀火山、USGS 專業論文1386-G 寫盾狀火山，採 NASA。`,verified:!0},{id:`hunga`,name:`洪加東加－洪加哈派火山`,en:`Hunga Tonga-Hunga Ha'apai`,gvp:243040,lon:-175.384,lat:-20.553,elev:114,country:`東加`,type:`破火山口（海底火山）`,setting:`subduction`,settingText:`隱沒帶`,eruption:{when:`2022年1月15日`,impact:`海嘯橫越太平洋，造成東加4人、秘魯2人死亡`},body:`這是南太平洋的一座【海底火山】，噴發前露出海面的小島，噴發後大部分消失了。2022年的大噴發引發【海嘯】，連太平洋對岸的秘魯都有人死亡；震波也在大氣中傳遍全球。噴發還把大量【水蒸氣】送進平流層，約等於平流層原有水蒸氣的10%。`,priority:2,sources:[{what:`東加死亡人數`,url:`https://www.ncei.noaa.gov/news/january-15-2022-tonga-volcanic-eruption-and-tsunami`,frag:`four fatalities in Tonga`},{what:`秘魯死亡人數`,url:`https://www.ncei.noaa.gov/news/january-15-2022-tonga-volcanic-eruption-and-tsunami`,frag:`two fatalities reported in Peru`},{what:`震波`,url:`https://www.ncei.noaa.gov/news/january-15-2022-tonga-volcanic-eruption-and-tsunami`,frag:`shock waves through the atmosphere`},{what:`傳遍全球、海底噴發`,url:`https://www.nasa.gov/earth/tonga-eruption-blasted-unprecedented-amount-of-water-into-stratosphere/`,frag:`a sonic boom that circled the globe twice`},{what:`小島大部分消失`,url:`https://www.nasa.gov/earth/tonga-eruption-blasted-unprecedented-amount-of-water-into-stratosphere/`,frag:`obliterated most of the Polynesian island`},{what:`平流層水氣`,url:`https://www.nasa.gov/earth/tonga-eruption-blasted-unprecedented-amount-of-water-into-stratosphere/`,frag:`equal to 10% of the water already present`}],check:`VEI 不一致（NOAA 專文5、NOAA 資料庫6），不寫。譯名樂詞網查無，譯名待定。`,verified:!0}],ho=`#ff5a1f`,go=`#151515`,_o=3.4,vo=1.8;function yo(e,t){let n=t?e/1.3:e;return Math.max(.8,Math.min(2,1+.42*Math.log2(Math.max(.01,n))))}function bo(e,t=vo){return t*Math.min(e,1.25)}function xo(e){let t=e*Math.sqrt(3);return[[0,-t*2/3],[e,t/3],[-e,t/3]]}function So(e){let t=e;if(!t||t.version!==1||typeof t.n!=`number`||!Array.isArray(t.rows)||!t.dict||!t.meta)throw Error(`火山資料格式不對`);if(t.rows.length!==t.n)throw Error(`火山資料筆數不對`);let n=t.dict;for(let e of[`country`,`type`,`evidence`,`tectonic`])if(!Array.isArray(n[e]))throw Error(`火山資料缺字典 ${e}`);for(let e of t.rows)if(!Array.isArray(e)||e.length!==10||typeof e[0]!=`number`||typeof e[1]!=`string`||typeof e[6]!=`number`||typeof e[7]!=`number`||n.country[e[2]]===void 0||n.type[e[3]]===void 0||n.evidence[e[4]]===void 0||n.tectonic[e[9]]===void 0)throw Error(`火山資料有一列格式不對`);return t}function Co(e){return`volc:${e}`}function wo(e){let t=e?/^volc:(\d{6})$/.exec(e):null;return t?Number(t[1]):null}function To(e){return new Map(e.rows.map((e,t)=>[e[0],t]))}var Eo={Stratovolcano:{zh:`層狀火山`,own:!1},"Volcanic field":{zh:`火山區`,own:!0},Shield:{zh:`盾狀火山`,own:!1},"Shield(pyroclastic)":{zh:`盾狀火山（火山碎屑構成）`,own:!0},Caldera:{zh:`破火山口`,own:!1},Complex:{zh:`複火山`,own:!1},Compound:{zh:`複合火山`,own:!1},"Fissure vent":{zh:`裂隙噴發口`,own:!0},"Pyroclastic cone":{zh:`火山碎屑錐`,own:!1},"Lava dome":{zh:`熔岩穹丘`,own:!1},Maar:{zh:`低平火山口`,own:!1},"Crater rows":{zh:`成列的火山口`,own:!0},"Tuff cone":{zh:`凝灰岩錐`,own:!0},"Tuff ring":{zh:`凝灰岩環`,own:!0},Cone:{zh:`火山錐`,own:!1},"Lava cone":{zh:`熔岩錐`,own:!1},"Explosion crater":{zh:`爆裂火山口`,own:!1}},Do={"Eruption Observed":{zh:`有噴發的觀測紀錄`,own:!0},"Eruption Dated":{zh:`噴發年代經過測定`,own:!0},"Evidence Credible":{zh:`有可信的活動證據`,own:!0},"Evidence Uncertain":{zh:`活動證據不確定`,own:!0},"Unrest / Holocene":{zh:`有異常活動的跡象`,own:!0}},Oo={"Subduction zone":{zh:`隱沒帶`,own:!1},"Rift zone":{zh:`張裂（分離）帶`,own:!1},Intraplate:{zh:`板塊內部`,own:!1}},ko={"Continental crust (>25 km)":{zh:`大陸地殼（厚度25公里以上）`,own:!1},"Oceanic crust (< 15 km)":{zh:`海洋地殼（厚度15公里以下）`,own:!1},"Intermediate crust (15-25 km)":{zh:`中等厚度地殼（15–25公里）`,own:!0},"Crustal thickness unknown":{zh:`地殼厚度不明`,own:!0}},Ao=`資料庫未填`;function jo(e){if(!e)return Ao;let t=/^(.*?)(\((?:s|es)\))?(\?)?$/.exec(e),n=Eo[e]??Eo[t[1].trim()];return n?n.zh+(t[2]?`（多座）`:``)+(t[3]?`（未確定）`:``):null}function Mo(e){return Do[e]?.zh??null}function No(e){if(!e)return{main:Ao,crust:null};let[t,n]=e.split(`/`).map(e=>e.trim()),r=Oo[t]?.zh,i=n?ko[n]?.zh:null;return!r||i===void 0?null:{main:r,crust:i??null}}var Po={283030:`西元1707年12月到1708年1月`},Fo={281031:398,352050:5897,213040:5137,341090:5419,360120:1397,351020:5321,262e3:157,263250:2968,332010:1247,211060:3369,321050:2539},Io=`龜山島的海拔用國內官方資料的398公尺（資料庫記361公尺）。`;function Lo(e,t){if(e===281031)return Io;let n=Fo[e];return n===void 0?null:`海拔採用核對過的${Bo(n)}（資料庫記${Bo(t)}）。`}var Ro=`「最近已知噴發年份」照資料庫；噴發跨年時，記的是停止的那一年（例如富士山記1708年）。`;function zo(e){if(e===`0 CE`)return`資料庫記為0 CE`;let t=/^(\d+) CE$/.exec(e);return t?`西元${t[1]}年`:(t=/^(\d+) BCE$/.exec(e),t?`西元前${t[1]}年`:e===`Unknown`?`不詳`:e)}function Bo(e){if(e===null)return Ao;let t=Math.abs(e).toLocaleString(`en-US`);return e<0?`海平面下${t}公尺`:`${t}公尺`}var Vo={"United States":`United States of America`,Turkiye:`Turkey`,"DR Congo":`Dem. Rep. Congo`,"Union of the Comoros":`Comoros`,"Burma (Myanmar)":`Myanmar`,"Solomon Islands":`Solomon Is.`,"Saint Kitts and Nevis":`St. Kitts and Nevis`,"Saint Vincent and the Grenadines":`St. Vin. and Gren.`,"Equatorial Guinea":`Eq. Guinea`},Ho=[`Japan - administered by Russia`,`France - claimed by Vanuatu`],Uo={Antarctica:`南極洲`,"Undersea Features":`海底地形`},Wo=null;function Go(e){if(!Wo){Wo=new Map;for(let e of ue){let t=e.atlas;t&&Wo.set(t,e.name)}}return Wo.get(Vo[e]??e)??null}function Ko(e){if(Ho.includes(e))return``;if(Uo[e])return Uo[e];let t=e.split(`-`).map(e=>e.trim()).map(Go);return t.every(e=>e!==null)?t.join(`、`):null}var qo={281032:{zh:`大屯火山群`,side:-1},281031:{zh:`龜山島`,side:1}},Jo=`資料：Global Volcanism Program, Smithsonian Institution（https://volcano.si.edu/），Volcanoes of the World 5.4.1 全新世火山清單（2026-11-28下載）。`,Yo=`火山：Global Volcanism Program, Smithsonian Institution`,Xo=`美國國家公園署〈Inner Earth Model〉`,Zo={title:`火山在哪裡？`,lead:`火山多分布在板塊的交界附近。環繞太平洋邊緣的地帶，火山和地震都特別多，叫做「環太平洋火山／地震帶」。`,points:[`相鄰的板塊互相作用，是多數地震、火山和造山運動發生的原因。`,`全球地震、火山分布在特定的地帶，且兩者相當吻合。`,`這個地帶也常被叫做「環太平洋火山帶」。`,`橘紅色的三角形＝一座火山。`,`看一看：沿著太平洋四周繞一圈，火山多不多？有哪些火山離板塊邊界很遠？`,`打開「地震分布」，比一比火山和地震的位置。`,`點地圖上任何一座火山，這裡會顯示它的資料。`]},Qo=[`火山多分布在板塊交界附近`,`環太平洋火山／地震帶火山多`,`橘紅三角形＝一座火山`];function $o(){return{explore:[{title:Zo.title,tag:`全新世火山`,conclusion:Zo.lead,points:Zo.points,note:`第一點依${Xo}；第二點依十二年國教自然科學領域課綱學習內容 Ia-Ⅳ-4。「環太平洋火山帶」依國家教育研究院樂詞網（ring of fire）。${Jo}`}],lecture:[{title:Zo.title,points:Qo}]}}var es=16;function ts(e){return e.split(` `).flatMap(e=>e.split(/(?<=-)|(?=\[)/)).filter(e=>e.length>0)}function $(e,t){let n=``;for(let r of e)n===``?n=r:n+=t.includes(n+r)?r:` `+r;return n}function ns(e){if(e.length<=es)return null;let t=ts(e);if(t.length<2)return null;let n=-1,r=1/0;for(let i=1;i<t.length;i++){let a=$(t.slice(0,i),e).length,o=$(t.slice(i),e).length,s=t[i],c=Math.abs(a-o);(s.startsWith(`[`)||s===`at`||s===`of`||s===`NNE`||s===`NNW`)&&(c-=6),c<r&&(r=c,n=i)}let i=[$(t.slice(0,n),e),$(t.slice(n),e)];if(i.every(e=>e.length<=es))return i;let a=[],o=[];for(let n of t)o.length>0&&$([...o,n],e).length>es?(a.push($(o,e)),o=[n]):o.push(n);return o.length>0&&a.push($(o,e)),a.length>1?a:null}var rs=`　`,is=`板塊環境分三類：隱沒帶是板塊隱沒的地方，張裂（分離）帶是板塊分開的地方，板塊內部是離板塊交界比較遠的地方。這是資料庫的分類，和本圖畫的板塊邊界不一定完全一致。`;function as(e,t=No(e)){return e?`資料庫把這座火山的板塊環境歸為：${t?`${t.main}${t.crust?`、${t.crust}`:``}`:e}。`:`資料庫沒有填這座火山的板塊環境。`}function os(e,t){let n=e.rows[t];if(!n)return null;let[r,i,a,o,s,c,l,u,d,f]=n,p=e.dict.country[a],m=Ko(p),h=e.dict.type[o],g=jo(h)??h,_=e.dict.evidence[s],v=Mo(_)??_,y=e.dict.tectonic[f],b=No(y),x=qo[r],S=m===``?`—`:m===null?p:`${m}${rs}${p}`,C=Po[r]??zo(c),w=Lo(r,d);return{name:x?`${x.zh} ${i}`:i,...x?{titleLines:[x.zh,i]}:ns(i)?{titleLines:ns(i)}:{},kicker:`火山`,tagline:g,fields:[{label:`國家`,value:S},{label:`類型`,value:h?`${g}${rs}${h}`:g},{label:`最近已知噴發年份`,value:C===c||c===`0 CE`?C:`${C}${rs}${c}`},{label:`活動證據`,value:`${v}${rs}${_}`},{label:`海拔`,value:Bo(Fo[r]??d)}],anchor:{lon:u,lat:l},extra:{title:`延伸說明`,items:[as(y,b),is]},notes:{summary:`資料說明`,lines:[Jo,Ro,...w?[w]:[],`名稱、國家與類別的英文為資料庫原文；類別的中文是本站的對照。`,...y?[`板塊環境的資料庫原文：${y}。`]:[],`火山編號 ${r}。`]}}}var ss=`著名火山`,cs=`世界著名火山`;function ls(e,t=!1){return e.verified||t}var us=`fv:`,ds=`fvl:`,fs=e=>e.gvp===null?us+e.id:Co(e.gvp),ps=e=>ds+e.id,ms=new Map(Q.flatMap(e=>e.gvp===null?[]:[[e.gvp,e]])),hs=e=>ms.get(e)??null,gs=e=>e?.startsWith(us)?Q.find(t=>t.gvp===null&&t.id===e.slice(3))??null:null,_s=e=>e?.startsWith(ds)?Q.find(t=>t.id===e.slice(4))??null:null,vs=3;function ys(e,t=Q){let n=Math.max(8,e+vs);return t.map(e=>({key:fs(e),ids:[e.id],lon:e.lon,lat:e.lat,label:e.name,depth:0,priority:e.priority,merged:!1,tw:e.gvp!==null&&qo[e.gvp]!==void 0,volc:!0,r:n}))}function bs(e){return[[-e,e*.72],[-e*.42,-e*.78],[0,-e*.3],[e*.42,-e*.78],[e,e*.72]]}var xs=`#141414`;function Ss(e,t){return[...t?S(e+1):[],{pts:bs(e),fill:`#ffffff`,stroke:xs,strokeWidth:3}]}var Cs=()=>Ss(7,!1),ws=`名稱、國家與類別的英文`,Ts=`最近已知噴發年份`,Es=`火山分布圖的點只收全新世（約1萬1700年來）活動過的火山，這一座不在那份清單裡，另外標出。`;function Ds(e,t,n){let r={name:e.name,titleLines:[e.name,e.en],kicker:ss,anchor:{lon:e.lon,lat:e.lat}},i={label:`海拔`,value:Bo(e.elev)};if(!ls(e,n))return t?{...t,...r}:{...r,tagline:ss,fields:[{label:`位置`,value:Qa(e.lon,e.lat)},i],notes:{summary:`資料說明`,lines:[Es]}};let a=e.last??t?.fields?.find(e=>e.label===Ts)?.value.split(`　`)[0];return{...r,marked:!0,...e.verified?{}:{flags:[`未親核`]},tagline:e.type,fields:[{label:`國家`,value:e.country},{label:`類型`,value:e.type},{label:`板塊環境`,value:e.settingText},i,...a?[{label:`最近噴發`,value:a}]:[],...e.eruption?[{label:`著名噴發`,value:e.eruption.when},{label:`影響`,value:e.eruption.impact}]:[],...e.vei===void 0?[]:[{label:`火山爆發指數`,value:`${e.vei}（分0～8級，數字越大噴發越猛烈）`}]],body:e.body,...e.extra?{extra:{title:`延伸說明`,items:e.extra}}:{},notes:{summary:`資料說明`,lines:t?.notes?.lines.filter(e=>!e.startsWith(ws))??[`火山分布圖的點只收全新世（約1萬1700年來）活動過的火山，這一座不在那份清單裡，另外標出。`]}}}var Os={subduction:`隱沒帶`,rift:`張裂帶`,hotspot:`熱點`,intraplate:`板塊內部`};function ks(e=Q,t){let n=Object.keys(Os);return{id:`famous-volc`,title:cs,unit:`座`,items:[...e].sort((e,t)=>n.indexOf(e.setting)-n.indexOf(t.setting)).map(e=>({id:ps(e),selectedId:fs(e),lead:ls(e,t)?Os[e.setting]:`火山`,name:e.name,trail:e.country.replace(/（.*）$/,``)}))}}function As(){return Q.map(e=>({id:ps(e),name:e.name,group:ss}))}function js(e=typeof location>`u`?``:location.search,t=!0){let n=new URLSearchParams(e).get(`cnnet`);return n===`preview`||t&&n!==`off`}var Ms=[{id:`A-1`,name:`東京`,en:`Tokyo`,country:`日本`,kind:`capital`,tier:1,lon:139.7495,lat:35.687},{id:`A-2`,name:`首爾`,en:`Seoul`,country:`南韓`,kind:`capital`,tier:1,lon:126.9978,lat:37.5683},{id:`A-3`,name:`北京`,en:`Beijing`,country:`中國`,kind:`capital`,tier:1,lon:116.3863,lat:39.9308},{id:`A-4`,name:`烏蘭巴托`,en:`Ulaanbaatar`,country:`蒙古`,kind:`capital`,tier:1,lon:106.9147,lat:47.9186},{id:`A-5`,name:`曼谷`,en:`Bangkok`,country:`泰國`,kind:`capital`,tier:1,lon:100.5147,lat:13.7519},{id:`A-6`,name:`河內`,en:`Hanoi`,country:`越南`,kind:`capital`,tier:1,lon:105.8481,lat:21.0353},{id:`A-7`,name:`馬尼拉`,en:`Manila`,country:`菲律賓`,kind:`capital`,tier:1,lon:120.9803,lat:14.6061},{id:`A-8`,name:`雅加達`,en:`Jakarta`,country:`印尼`,kind:`capital`,tier:1,lon:106.8275,lat:-6.1725},{id:`A-9`,name:`新加坡`,en:`Singapore`,country:`新加坡`,kind:`capital`,tier:1,lon:103.8539,lat:1.295},{id:`A-10`,name:`吉隆坡`,en:`Kuala Lumpur`,country:`馬來西亞`,kind:`capital`,tier:1,lon:101.698,lat:3.1686},{id:`A-11`,name:`新德里`,en:`New Delhi`,country:`印度`,kind:`capital`,tier:1,lon:77.2,lat:28.6},{id:`A-12`,name:`利雅德`,en:`Riyadh`,country:`沙烏地阿拉伯`,kind:`capital`,tier:1,lon:46.7708,lat:24.6428},{id:`A-13`,name:`阿布達比`,en:`Abu Dhabi`,country:`阿拉伯聯合大公國`,kind:`capital`,tier:1,lon:54.3666,lat:24.4667},{id:`A-14`,name:`安卡拉`,en:`Ankara`,country:`土耳其`,kind:`capital`,tier:1,lon:32.8624,lat:39.9292},{id:`A-15`,name:`倫敦`,en:`London`,country:`英國`,kind:`capital`,tier:1,lon:-.1187,lat:51.5019},{id:`A-16`,name:`巴黎`,en:`Paris`,country:`法國`,kind:`capital`,tier:1,lon:2.3314,lat:48.8686},{id:`A-17`,name:`柏林`,en:`Berlin`,country:`德國`,kind:`capital`,tier:1,lon:13.3996,lat:52.5238},{id:`A-18`,name:`阿姆斯特丹`,en:`Amsterdam`,country:`荷蘭`,kind:`capital`,tier:1,lon:4.9147,lat:52.3519},{id:`A-19`,name:`伯恩`,en:`Bern`,country:`瑞士`,kind:`capital`,tier:1,lon:7.467,lat:46.9167},{id:`A-20`,name:`羅馬`,en:`Rome`,country:`義大利`,kind:`capital`,tier:1,lon:12.4813,lat:41.8979},{id:`A-21`,name:`馬德里`,en:`Madrid`,country:`西班牙`,kind:`capital`,tier:1,lon:-3.6853,lat:40.402},{id:`A-22`,name:`雅典`,en:`Athens`,country:`希臘`,kind:`capital`,tier:1,lon:23.7314,lat:37.9853},{id:`A-23`,name:`奧斯陸`,en:`Oslo`,country:`挪威`,kind:`capital`,tier:1,lon:10.748,lat:59.9186},{id:`A-24`,name:`莫斯科`,en:`Moscow`,country:`俄羅斯`,kind:`capital`,tier:1,lon:37.6136,lat:55.7541},{id:`A-25`,name:`開羅`,en:`Cairo`,country:`埃及`,kind:`capital`,tier:1,lon:31.248,lat:30.0519},{id:`A-26`,name:`拉巴特`,en:`Rabat`,country:`摩洛哥`,kind:`capital`,tier:1,lon:-6.8364,lat:34.0253},{id:`A-27`,name:`奈洛比`,en:`Nairobi`,country:`肯亞`,kind:`capital`,tier:1,lon:36.8147,lat:-1.2814},{id:`A-28`,name:`阿迪斯阿貝巴`,en:`Addis Ababa`,country:`衣索比亞`,kind:`capital`,tier:1,lon:38.6981,lat:9.0353},{id:`A-29`,name:`普利托利亞`,en:`Pretoria`,country:`南非`,kind:`capital`,tier:1,lon:28.2275,lat:-25.705},{id:`A-30`,name:`華盛頓特區`,en:`Washington, D.C.`,country:`美國`,kind:`capital`,tier:1,lon:-77.0114,lat:38.9015},{id:`A-31`,name:`渥太華`,en:`Ottawa`,country:`加拿大`,kind:`capital`,tier:1,lon:-75.702,lat:45.4186},{id:`A-32`,name:`墨西哥市`,en:`Mexico City`,country:`墨西哥`,kind:`capital`,tier:1,lon:-99.1329,lat:19.4444},{id:`A-33`,name:`巴西利亞`,en:`Brasilia`,country:`巴西`,kind:`capital`,tier:1,lon:-47.918,lat:-15.7814},{id:`A-34`,name:`布宜諾斯艾利斯`,en:`Buenos Aires`,country:`阿根廷`,kind:`capital`,tier:1,lon:-58.3995,lat:-34.6006},{id:`A-35`,name:`利馬`,en:`Lima`,country:`秘魯`,kind:`capital`,tier:1,lon:-77.052,lat:-12.0461},{id:`A-36`,name:`聖地牙哥`,en:`Santiago`,country:`智利`,kind:`capital`,tier:1,lon:-70.669,lat:-33.4481},{id:`A-37`,name:`坎培拉`,en:`Canberra`,country:`澳大利亞`,kind:`capital`,tier:1,lon:149.129,lat:-35.283},{id:`A-38`,name:`威靈頓`,en:`Wellington`,country:`紐西蘭`,kind:`capital`,tier:1,lon:174.7833,lat:-41.3},{id:`A-39`,name:`恩吉魯穆德`,en:`Ngerulmud`,country:`帛琉`,kind:`capital`,tier:1,lon:134.6265,lat:7.4874},{id:`A-TPE`,name:`臺北`,en:`Taipei`,country:`臺灣`,kind:`capital`,tier:1,lon:121.5683,lat:25.0358},{id:`B-1`,name:`天津`,en:`Tianjin`,country:`中國`,kind:`major`,tier:3,lon:117.1981,lat:39.132},{id:`B-2`,name:`上海`,en:`Shanghai`,country:`中國`,kind:`major`,tier:3,lon:121.4346,lat:31.2184},{id:`B-3`,name:`重慶`,en:`Chongqing`,country:`中國`,kind:`major`,tier:3,lon:106.593,lat:29.5669},{id:`B-4`,name:`南京`,en:`Nanjing`,country:`中國`,kind:`major`,tier:3,lon:118.778,lat:32.052},{id:`B-5`,name:`深圳`,en:`Shenzhen`,country:`中國`,kind:`major`,tier:3,lon:114.1202,lat:22.5543},{id:`B-6`,name:`廣州`,en:`Guangzhou`,country:`中國`,kind:`major`,tier:3,lon:113.3231,lat:23.1469},{id:`B-7`,name:`香港`,en:`Hong Kong`,country:`中國`,kind:`major`,tier:3,lon:114.1831,lat:22.3069},{id:`B-8`,name:`澳門`,en:`Macau`,country:`中國`,kind:`major`,tier:3,lon:113.545,lat:22.203},{id:`B-9`,name:`武漢`,en:`Wuhan`,country:`中國`,kind:`major`,tier:3,lon:114.2681,lat:30.582},{id:`B-10`,name:`哈爾濱`,en:`Harbin`,country:`中國`,kind:`major`,tier:3,lon:126.648,lat:45.7519},{id:`B-11`,name:`蘭州`,en:`Lanzhou`,country:`中國`,kind:`major`,tier:3,lon:103.7901,lat:36.058},{id:`B-12`,name:`烏魯木齊`,en:`Urumqi`,country:`中國`,kind:`major`,tier:3,lon:87.5731,lat:43.807},{id:`B-13`,name:`拉薩`,en:`Lhasa`,country:`中國`,kind:`major`,tier:3,lon:91.1,lat:29.645},{id:`B-14`,name:`海口`,en:`Haikou`,country:`中國`,kind:`major`,tier:3,lon:110.32,lat:20.05},{id:`B-15`,name:`和闐`,en:`Hotan`,country:`中國`,kind:`major`,tier:3,lon:79.9269,lat:37.0997},{id:`B-16`,name:`黑河`,en:`Heihe`,country:`中國`,kind:`major`,tier:3,lon:127.446,lat:50.25},{id:`B-17`,name:`騰衝`,en:`Tengchong`,country:`中國`,kind:`major`,tier:3,lon:98.4666,lat:25.0333},{id:`B-18`,name:`喀什`,en:`Kashgar`,country:`中國`,kind:`major`,tier:3,lon:75.9699,lat:39.4763},{id:`B-19`,name:`西寧`,en:`Xining`,country:`中國`,kind:`major`,tier:3,lon:101.7681,lat:36.6219},{id:`B-20`,name:`紐約`,en:`New York`,country:`美國`,kind:`major`,tier:3,lon:-73.982,lat:40.7519},{id:`B-21`,name:`西雅圖`,en:`Seattle`,country:`美國`,kind:`major`,tier:3,lon:-122.3419,lat:47.5719},{id:`B-22`,name:`舊金山`,en:`San Francisco`,country:`美國`,kind:`major`,tier:3,lon:-122.4172,lat:37.7692},{id:`B-23`,name:`洛杉磯`,en:`Los Angeles`,country:`美國`,kind:`major`,tier:3,lon:-118.1819,lat:33.9919},{id:`B-24`,name:`邁阿密`,en:`Miami`,country:`美國`,kind:`major`,tier:3,lon:-80.2261,lat:25.7896},{id:`B-25`,name:`檀香山`,en:`Honolulu`,country:`美國`,kind:`major`,tier:3,lon:-157.8599,lat:21.3088},{id:`B-26`,name:`安克拉治`,en:`Anchorage`,country:`美國`,kind:`major`,tier:3,lon:-149.9002,lat:61.22},{id:`B-27`,name:`多倫多`,en:`Toronto`,country:`加拿大`,kind:`major`,tier:3,lon:-79.422,lat:43.7019},{id:`B-28`,name:`溫哥華`,en:`Vancouver`,country:`加拿大`,kind:`major`,tier:3,lon:-123.1236,lat:49.2754},{id:`B-29`,name:`札幌`,en:`Sapporo`,country:`日本`,kind:`major`,tier:3,lon:141.3381,lat:43.0769},{id:`B-30`,name:`函館`,en:`Hakodate`,country:`日本`,kind:`major`,tier:3,lon:140.74,lat:41.795},{id:`B-31`,name:`青森`,en:`Aomori`,country:`日本`,kind:`major`,tier:3,lon:140.71,lat:40.825},{id:`B-32`,name:`仙台`,en:`Sendai`,country:`日本`,kind:`major`,tier:3,lon:140.8695,lat:38.2682},{id:`B-33`,name:`新潟`,en:`Niigata`,country:`日本`,kind:`major`,tier:3,lon:139.04,lat:37.92},{id:`B-34`,name:`長野`,en:`Nagano`,country:`日本`,kind:`major`,tier:3,lon:138.17,lat:36.65},{id:`B-35`,name:`橫濱`,en:`Yokohama`,country:`日本`,kind:`major`,tier:3,lon:139.602,lat:35.4307},{id:`B-36`,name:`名古屋`,en:`Nagoya`,country:`日本`,kind:`major`,tier:3,lon:136.913,lat:35.1569},{id:`B-37`,name:`京都`,en:`Kyoto`,country:`日本`,kind:`major`,tier:3,lon:135.7481,lat:35.0319},{id:`B-38`,name:`大阪`,en:`Osaka`,country:`日本`,kind:`major`,tier:3,lon:135.4582,lat:34.752},{id:`B-39`,name:`神戶`,en:`Kobe`,country:`日本`,kind:`major`,tier:3,lon:135.17,lat:34.68},{id:`B-40`,name:`廣島`,en:`Hiroshima`,country:`日本`,kind:`major`,tier:3,lon:132.441,lat:34.3898},{id:`B-41`,name:`福岡`,en:`Fukuoka`,country:`日本`,kind:`major`,tier:3,lon:130.4081,lat:33.597},{id:`B-42`,name:`長崎`,en:`Nagasaki`,country:`日本`,kind:`major`,tier:3,lon:129.885,lat:32.765},{id:`B-43`,name:`鹿兒島`,en:`Kagoshima`,country:`日本`,kind:`major`,tier:3,lon:130.5611,lat:31.586},{id:`B-44`,name:`仁川`,en:`Incheon`,country:`南韓`,kind:`major`,tier:3,lon:126.6403,lat:37.4781},{id:`B-45`,name:`釜山`,en:`Busan`,country:`南韓`,kind:`major`,tier:3,lon:129.0081,lat:35.097},{id:`B-46`,name:`光州`,en:`Gwangju`,country:`南韓`,kind:`major`,tier:3,lon:126.9085,lat:35.1729},{id:`B-47`,name:`平壤`,en:`Pyongyang`,country:`北韓`,kind:`capital`,tier:2,lon:125.7527,lat:39.0214},{id:`B-48`,name:`開城`,en:`Kaesong`,country:`北韓`,kind:`major`,tier:3,lon:126.5644,lat:37.964},{id:`B-49`,name:`新義州`,en:`Sinuiju`,country:`北韓`,kind:`major`,tier:3,lon:124.4213,lat:40.0859},{id:`B-50`,name:`鹿特丹`,en:`Rotterdam`,country:`荷蘭`,kind:`major`,tier:3,lon:4.478,lat:51.9219},{id:`B-51`,name:`布魯塞爾`,en:`Brussels`,country:`比利時`,kind:`capital`,tier:2,lon:4.3314,lat:50.8353},{id:`B-52`,name:`威尼斯`,en:`Venice`,country:`義大利`,kind:`major`,tier:3,lon:12.335,lat:45.4387},{id:`B-53`,name:`聖彼得堡`,en:`St. Petersburg`,country:`俄羅斯`,kind:`major`,tier:3,lon:30.3141,lat:59.941},{id:`B-54`,name:`孟買`,en:`Mumbai`,country:`印度`,kind:`major`,tier:3,lon:72.855,lat:19.0189},{id:`B-55`,name:`邦加羅爾`,en:`Bangalore`,country:`印度`,kind:`major`,tier:3,lon:77.5581,lat:12.9719},{id:`B-56`,name:`雪梨`,en:`Sydney`,country:`澳大利亞`,kind:`major`,tier:3,lon:151.1832,lat:-33.9181},{id:`B-57`,name:`墨爾本`,en:`Melbourne`,country:`澳大利亞`,kind:`major`,tier:3,lon:144.9731,lat:-37.8181},{id:`B-58`,name:`伯斯`,en:`Perth`,country:`澳大利亞`,kind:`major`,tier:3,lon:115.8381,lat:-31.9531},{id:`B-59`,name:`達爾文`,en:`Darwin`,country:`澳大利亞`,kind:`major`,tier:3,lon:130.85,lat:-12.4254},{id:`B-60`,name:`愛麗斯泉`,en:`Alice Springs`,country:`澳大利亞`,kind:`major`,tier:3,lon:133.88,lat:-23.701},{id:`B-61`,name:`杜拜`,en:`Dubai`,country:`阿拉伯聯合大公國`,kind:`major`,tier:3,lon:55.278,lat:25.2319},{id:`B-62`,name:`伊斯坦堡`,en:`Istanbul`,country:`土耳其`,kind:`major`,tier:3,lon:29.0081,lat:41.1069},{id:`B-63`,name:`約翰尼斯堡`,en:`Johannesburg`,country:`南非`,kind:`major`,tier:3,lon:28.0281,lat:-26.1681},{id:`B-64`,name:`開普敦`,en:`Cape Town`,country:`南非`,kind:`capital`,tier:2,lon:18.433,lat:-33.9181},{id:`B-65`,name:`里約熱內盧`,en:`Rio de Janeiro`,country:`巴西`,kind:`major`,tier:3,lon:-43.227,lat:-22.9231},{id:`B-66`,name:`奧克蘭`,en:`Auckland`,country:`紐西蘭`,kind:`major`,tier:3,lon:174.763,lat:-36.8481},{id:`B-67`,name:`阿得雷德`,en:`Adelaide`,country:`澳大利亞`,kind:`major`,tier:3,lon:138.5981,lat:-34.933},{id:`C-1`,name:`芝加哥`,en:`Chicago`,country:`美國`,kind:`major`,tier:3,lon:-87.752,lat:41.8319},{id:`C-2`,name:`休士頓`,en:`Houston`,country:`美國`,kind:`major`,tier:3,lon:-95.3419,lat:29.8219},{id:`C-3`,name:`波士頓`,en:`Boston`,country:`美國`,kind:`major`,tier:3,lon:-71.072,lat:42.3319},{id:`C-4`,name:`聖保羅`,en:`Sao Paulo`,country:`巴西`,kind:`major`,tier:3,lon:-46.627,lat:-23.5567},{id:`C-5`,name:`胡志明市`,en:`Ho Chi Minh City`,country:`越南`,kind:`major`,tier:3,lon:106.6931,lat:10.782},{id:`C-6`,name:`法蘭克福`,en:`Frankfurt`,country:`德國`,kind:`major`,tier:3,lon:8.675,lat:50.1},{id:`C-7`,name:`巴塞隆納`,en:`Barcelona`,country:`西班牙`,kind:`major`,tier:3,lon:2.1814,lat:41.3852},{id:`C-8`,name:`米蘭`,en:`Milan`,country:`義大利`,kind:`major`,tier:3,lon:9.2031,lat:45.4719},{id:`N-1`,name:`峴港`,en:`Da Nang`,country:`越南`,kind:`major`,tier:3,lon:108.25,lat:16.06},{id:`N-2`,name:`檳城`,en:`George Town`,country:`馬來西亞`,kind:`major`,tier:3,lon:100.3294,lat:5.4136},{id:`N-3`,name:`古晉`,en:`Kuching`,country:`馬來西亞`,kind:`major`,tier:3,lon:110.33,lat:1.53},{id:`N-4`,name:`慕尼黑`,en:`Munich`,country:`德國`,kind:`major`,tier:3,lon:11.573,lat:48.1319},{id:`N-5`,name:`蘇黎世`,en:`Zurich`,country:`瑞士`,kind:`major`,tier:3,lon:8.5481,lat:47.3819},{id:`N-6`,name:`佛羅倫斯`,en:`Florence`,country:`義大利`,kind:`major`,tier:3,lon:11.25,lat:43.78},{id:`N-7`,name:`海參崴`,en:`Vladivostok`,country:`俄羅斯`,kind:`major`,tier:3,lon:131.91,lat:43.13},{id:`N-8`,name:`底特律`,en:`Detroit`,country:`美國`,kind:`major`,tier:3,lon:-83.082,lat:42.3319},{id:`N-9`,name:`奧蘭多`,en:`Orlando`,country:`美國`,kind:`major`,tier:3,lon:-81.382,lat:28.5119},{id:`N-10`,name:`鳳凰城`,en:`Phoenix`,country:`美國`,kind:`major`,tier:3,lon:-112.0719,lat:33.5419},{id:`N-11`,name:`費城`,en:`Philadelphia`,country:`美國`,kind:`major`,tier:3,lon:-75.1719,lat:40.0019},{id:`N-12`,name:`匹茲堡`,en:`Pittsburgh`,country:`美國`,kind:`major`,tier:3,lon:-80.0019,lat:40.4319},{id:`N-13`,name:`蒙特婁`,en:`Montreal`,country:`加拿大`,kind:`major`,tier:3,lon:-73.5852,lat:45.5019},{id:`N-14`,name:`薩爾瓦多`,en:`Salvador`,country:`巴西`,kind:`major`,tier:3,lon:-38.4819,lat:-12.968},{id:`N-15`,name:`基多`,en:`Quito`,country:`厄瓜多`,kind:`capital`,tier:2,lon:-78.502,lat:-.213},{id:`N-16`,name:`基督城`,en:`Christchurch`,country:`紐西蘭`,kind:`major`,tier:3,lon:172.63,lat:-43.535},{id:`N-17`,name:`皇后鎮`,en:`Queenstown`,country:`紐西蘭`,kind:`major`,tier:3,lon:168.7251,lat:-45.0227},{id:`N-18`,name:`加德滿都`,en:`Kathmandu`,country:`尼泊爾`,kind:`capital`,tier:2,lon:85.3147,lat:27.7186},{id:`N-19`,name:`鄭州`,en:`Zhengzhou`,country:`中國`,kind:`major`,tier:3,lon:113.6631,lat:34.7569},{id:`N-20`,name:`西安`,en:`Xian`,country:`中國`,kind:`major`,tier:3,lon:108.8931,lat:34.277},{id:`N-21`,name:`成都`,en:`Chengdu`,country:`中國`,kind:`major`,tier:3,lon:104.0681,lat:30.6719},{id:`N-22`,name:`昆明`,en:`Kunming`,country:`中國`,kind:`major`,tier:3,lon:102.678,lat:25.0719},{id:`N-23`,name:`福州`,en:`Fuzhou`,country:`中國`,kind:`major`,tier:3,lon:119.2981,lat:26.0819},{id:`N-24`,name:`杭州`,en:`Hangzhou`,country:`中國`,kind:`major`,tier:3,lon:120.1681,lat:30.2519},{id:`N-25`,name:`瀋陽`,en:`Shenyang`,country:`中國`,kind:`major`,tier:3,lon:123.448,lat:41.8069},{id:`N-26`,name:`三亞`,en:`Sanya`,country:`中國`,kind:`major`,tier:3,lon:109.504,lat:18.2591},{id:`N-27`,name:`包頭`,en:`Baotou`,country:`中國`,kind:`major`,tier:3,lon:109.8201,lat:40.6542},{id:`N-28`,name:`洛陽`,en:`Luoyang`,country:`中國`,kind:`major`,tier:3,lon:112.4681,lat:34.6819},{id:`N-29`,name:`大連`,en:`Dalian`,country:`中國`,kind:`major`,tier:3,lon:121.6279,lat:38.9248},{id:`N-30`,name:`青島`,en:`Qingdao`,country:`中國`,kind:`major`,tier:3,lon:120.3281,lat:36.0919},{id:`N-31`,name:`張掖`,en:`Zhangye`,country:`中國`,kind:`major`,tier:3,lon:100.45,lat:38.93},{id:`N-32`,name:`酒泉`,en:`Jiuquan`,country:`中國`,kind:`major`,tier:3,lon:98.48,lat:39.77},{id:`N-33`,name:`開封`,en:`Kaifeng`,country:`中國`,kind:`major`,tier:3,lon:114.3481,lat:34.8519},{id:`N-34`,name:`邯鄲`,en:`Handan`,country:`中國`,kind:`major`,tier:3,lon:114.478,lat:36.5819},{id:`N-35`,name:`稚內`,en:`Wakkanai`,country:`日本`,kind:`major`,tier:3,lon:141.6783,lat:45.415},{id:`N-36`,name:`小樽`,en:`Otaru`,country:`日本`,kind:`major`,tier:3,lon:140.9783,lat:43.1887},{id:`N-37`,name:`千歲`,en:`Chitose`,country:`日本`,kind:`major`,tier:3,lon:141.6917,lat:42.775},{id:`N-38`,name:`秋田`,en:`Akita`,country:`日本`,kind:`major`,tier:3,lon:140.09,lat:39.71},{id:`N-39`,name:`福島`,en:`Fukushima`,country:`日本`,kind:`major`,tier:3,lon:140.47,lat:37.74},{id:`N-40`,name:`宇都宮`,en:`Utsunomiya`,country:`日本`,kind:`major`,tier:3,lon:139.87,lat:36.55},{id:`N-41`,name:`千葉`,en:`Chiba`,country:`日本`,kind:`major`,tier:3,lon:140.1033,lat:35.6017},{id:`N-42`,name:`川越`,en:`Kawagoe`,country:`日本`,kind:`major`,tier:3,lon:139.4911,lat:35.9177},{id:`N-43`,name:`富山`,en:`Toyama`,country:`日本`,kind:`major`,tier:3,lon:137.23,lat:36.7},{id:`N-44`,name:`金澤`,en:`Kanazawa`,country:`日本`,kind:`major`,tier:3,lon:136.64,lat:36.56},{id:`N-45`,name:`輕井澤`,en:`Karuizawa`,country:`日本`,kind:`major`,tier:3,lon:138.5467,lat:36.3417},{id:`N-46`,name:`御殿場`,en:`Gotemba`,country:`日本`,kind:`major`,tier:3,lon:138.9267,lat:35.305},{id:`N-47`,name:`靜岡`,en:`Shizuoka`,country:`日本`,kind:`major`,tier:3,lon:138.3854,lat:34.9858},{id:`N-48`,name:`和歌山`,en:`Wakayama`,country:`日本`,kind:`major`,tier:3,lon:135.1677,lat:34.2231},{id:`N-49`,name:`高松`,en:`Takamatsu`,country:`日本`,kind:`major`,tier:3,lon:134.0448,lat:34.3447},{id:`N-50`,name:`岡山`,en:`Okayama`,country:`日本`,kind:`major`,tier:3,lon:133.9171,lat:34.672},{id:`N-51`,name:`熊本`,en:`Kumamoto`,country:`日本`,kind:`major`,tier:3,lon:130.7006,lat:32.8009},{id:`N-52`,name:`那霸`,en:`Naha`,country:`日本`,kind:`major`,tier:3,lon:127.673,lat:26.2072},{id:`K-1`,name:`麥納瑪`,en:`Manama`,country:`巴林`,kind:`capital`,tier:2,lon:50.5831,lat:26.2361},{id:`K-2`,name:`杜哈`,en:`Doha`,country:`卡達`,kind:`capital`,tier:2,lon:51.533,lat:25.2866},{id:`K-3`,name:`巴格達`,en:`Baghdad`,country:`伊拉克`,kind:`capital`,tier:2,lon:44.3919,lat:33.3406},{id:`K-4`,name:`科威特市`,en:`Kuwait`,country:`科威特`,kind:`capital`,tier:2,lon:47.9764,lat:29.3717},{id:`K-5`,name:`德黑蘭`,en:`Tehran`,country:`伊朗`,kind:`capital`,tier:2,lon:51.4224,lat:35.6739},{id:`K-6`,name:`斯德哥爾摩`,en:`Stockholm`,country:`瑞典`,kind:`capital`,tier:2,lon:18.0954,lat:59.3527},{id:`K-7`,name:`赫爾辛基`,en:`Helsinki`,country:`芬蘭`,kind:`capital`,tier:2,lon:24.9322,lat:60.1775},{id:`K-8`,name:`維也納`,en:`Vienna`,country:`奧地利`,kind:`capital`,tier:2,lon:16.3647,lat:48.202},{id:`K-9`,name:`布達佩斯`,en:`Budapest`,country:`匈牙利`,kind:`capital`,tier:2,lon:19.0814,lat:47.502},{id:`K-10`,name:`布拉格`,en:`Prague`,country:`捷克`,kind:`capital`,tier:2,lon:14.464,lat:50.0853},{id:`K-11`,name:`基輔`,en:`Kyiv`,country:`烏克蘭`,kind:`capital`,tier:2,lon:30.5147,lat:50.4353},{id:`K-12`,name:`華沙`,en:`Warsaw`,country:`波蘭`,kind:`capital`,tier:2,lon:20.9981,lat:52.2519},{id:`K-13`,name:`哈瓦那`,en:`Havana`,country:`古巴`,kind:`capital`,tier:2,lon:-82.3661,lat:23.1339},{id:`K-14`,name:`太子港`,en:`Port-au-Prince`,country:`海地`,kind:`capital`,tier:2,lon:-72.338,lat:18.543},{id:`K-15`,name:`德古西加巴`,en:`Tegucigalpa`,country:`宏都拉斯`,kind:`capital`,tier:2,lon:-87.2195,lat:14.104},{id:`K-16`,name:`巴拿馬市`,en:`Panama City`,country:`巴拿馬`,kind:`capital`,tier:2,lon:-79.535,lat:8.97},{id:`K-17`,name:`布隆泉`,en:`Bloemfontein`,country:`南非`,kind:`capital`,tier:2,lon:26.2299,lat:-29.12},{id:`K-18`,name:`努山打拉`,en:`Nusantara`,country:`印尼`,kind:`capital`,tier:2,lon:116.7086,lat:-.9731},{id:`K-19`,name:`貝爾墨潘`,en:`Belmopan`,country:`貝里斯`,kind:`capital`,tier:2,lon:-88.7671,lat:17.252},{id:`K-20`,name:`瓜地馬拉市`,en:`Guatemala City`,country:`瓜地馬拉`,kind:`capital`,tier:2,lon:-90.5289,lat:14.6231},{id:`K-21`,name:`聖薩爾瓦多`,en:`San Salvador`,country:`薩爾瓦多`,kind:`capital`,tier:2,lon:-89.205,lat:13.7119},{id:`K-22`,name:`馬納瓜`,en:`Managua`,country:`尼加拉瓜`,kind:`capital`,tier:2,lon:-86.2704,lat:12.155},{id:`K-23`,name:`聖荷西`,en:`San Jose`,country:`哥斯大黎加`,kind:`capital`,tier:2,lon:-84.086,lat:9.937},{id:`K-24`,name:`拿騷`,en:`Nassau`,country:`巴哈馬`,kind:`capital`,tier:2,lon:-77.35,lat:25.0834},{id:`K-25`,name:`京斯敦`,en:`Kingston`,country:`牙買加`,kind:`capital`,tier:2,lon:-76.7674,lat:17.9771},{id:`K-26`,name:`聖多明哥`,en:`Santo Domingo`,country:`多明尼加`,kind:`capital`,tier:2,lon:-69.902,lat:18.472},{id:`K-27`,name:`巴士底`,en:`Basseterre`,country:`聖克里斯多福及尼維斯`,kind:`capital`,tier:3,lon:-62.717,lat:17.302},{id:`K-28`,name:`聖約翰`,en:`St. John's`,country:`安地卡`,kind:`capital`,tier:3,lon:-61.85,lat:17.118},{id:`K-29`,name:`羅梭`,en:`Roseau`,country:`多米尼克`,kind:`capital`,tier:3,lon:-61.387,lat:15.301},{id:`K-30`,name:`卡斯翠`,en:`Castries`,country:`聖露西亞`,kind:`capital`,tier:3,lon:-61,lat:14.002},{id:`K-31`,name:`金石城`,en:`Kingstown`,country:`聖文森及格瑞那丁`,kind:`capital`,tier:3,lon:-61.2121,lat:13.1483},{id:`K-32`,name:`橋鎮`,en:`Bridgetown`,country:`巴貝多`,kind:`capital`,tier:3,lon:-59.6165,lat:13.102},{id:`K-33`,name:`聖喬治市`,en:`St. George's`,country:`格瑞那達`,kind:`capital`,tier:3,lon:-61.7416,lat:12.0526},{id:`K-34`,name:`西班牙港`,en:`Port of Spain`,country:`千里達`,kind:`capital`,tier:3,lon:-61.517,lat:10.652}];function Ns(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`trans`)===`preview`}function Ps(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`worldlm`)===`preview`}var Fs=()=>typeof location>`u`?``:location.search,Is=(e=Fs())=>new URLSearchParams(e).get(`ports`)===`preview`,Ls=(e=Fs(),t=!0)=>t||Is(e);export{oa as $,cn as $t,Co as A,oi as At,Ya as B,hr as Bt,_o as C,Yi as Ct,xo as D,Ci as Dt,So as E,Vi as Et,ka as F,Br as Ft,Na as G,Bn as Gt,Oa as H,ir as Ht,Fa as I,Lr as It,Ba as J,Sn as Jt,Ga as K,Mn as Kt,Ta as L,Nr as Lt,yo as M,ii as Mt,Q as N,qr as Nt,os as O,U as Ot,ba as P,Kr as Pt,aa as Q,dn as Qt,$a as R,Ar as Rt,ho as S,Oi as St,wo as T,Ni as Tt,uo as U,Yn as Ut,Ka as V,mr as Vt,La as W,Gn as Wt,Ma as X,gn as Xt,ja as Y,hn as Yt,ma as Z,fn as Zt,_s as _,ye as _n,vi as _t,Ms as a,jt as an,da as at,go as b,ki as bt,hs as c,st as cn,ya as ct,Cs as d,Je as dn,na as dt,an as en,fa as et,ks as f,Ce as fn,_i as ft,gs as g,j as gn,bi as gt,Ss as h,Oe as hn,xi as ht,Ns as i,Mt as in,ca as it,$o as j,ai as jt,bo as k,li as kt,Ds as l,ut as ln,_a as lt,As as m,De as mn,zi as mt,Is as n,Jt as nn,va as nt,js as o,Nt as on,ga as ot,ys as p,Ee as pn,Si as pt,Ia as q,Dn as qt,Ps as r,Dt as rn,ha as rt,ss as s,ct as sn,$i as st,Ls as t,Yt as tn,ia as tt,fs as u,Ye as un,sa as ut,qo as v,_e as vn,Ai as vt,To as w,ji as wt,vo as x,Pi as xt,Yo as y,Mi as yt,Da as z,gr as zt};