import{$ as e,$n as t,At as n,B as r,Bt as i,C as a,Cr as o,Ct as s,E as c,Er as l,Et as u,Fn as d,Ft as f,G as p,Gn as m,Gt as h,H as g,Ht as _,I as v,In as y,It as b,J as x,Jt as S,K as C,Kn as w,Kt as T,Ln as E,Lt as D,M as O,Mn as k,Mt as A,N as j,Nn as ee,Nt as te,Ot as ne,P as re,Pn as ie,Pt as M,Q as ae,Qn as oe,R as N,Rn as se,Rt as ce,S as le,Sr as ue,T as de,Tr as P,Tt as fe,U as pe,Un as me,Ut as he,V as ge,Vt as _e,W as ve,Wn as ye,Wt as be,X as xe,Xn as Se,Xt as Ce,Y as we,Yn as Te,Zn as Ee,_ as De,_r as Oe,_t as ke,ar as Ae,at as F,b as je,br as I,bt as Me,c as Ne,cr as Pe,ct as L,dr as R,dt as Fe,en as z,er as Ie,et as B,fr as Le,ft as V,g as Re,gr as ze,gt as Be,h as H,hr as Ve,ht as He,it as Ue,j as We,jn as Ge,jt as Ke,kt as U,l as qe,lr as W,lt as Je,mr as Ye,mt as Xe,or as Ze,ot as Qe,pr as $e,pt as et,q as tt,qn as nt,qt as rt,rr as it,rt as at,s as ot,sr as st,st as ct,tn as lt,tr as ut,tt as dt,u as ft,ur as G,ut as pt,vr as mt,vt as ht,w as gt,wr as _t,wt as vt,x as yt,xr as bt,xt,y as St,yr as Ct,yt as wt,z as Tt,zt as Et}from"./shared-Zw-V0AHH.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function Dt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ot(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`},q={common:{diffuse:{value:new F(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new M},alphaMap:{value:null},alphaMapTransform:{value:new M},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new M}},envmap:{envMap:{value:null},envMapRotation:{value:new M},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new M}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new M}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new M},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new M},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new M},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new M}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new M}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new M}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new F(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new F(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new M},alphaTest:{value:0},uvTransform:{value:new M}},sprite:{diffuse:{value:new F(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new M},alphaMap:{value:null},alphaMapTransform:{value:new M},alphaTest:{value:0}}},kt={basic:{uniforms:o([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:o([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new F(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:o([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new F(0)},specular:{value:new F(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:o([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new F(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:o([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new F(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:o([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:o([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:o([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:o([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:o([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:o([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new M},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new M}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:o([q.common,q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:o([q.lights,q.fog,{color:{value:new F(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};kt.physical={uniforms:o([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new M},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new M},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new M},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new M},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new M},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new M},sheen:{value:0},sheenColor:{value:new F(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new M},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new M},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new M},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new M},attenuationDistance:{value:0},attenuationColor:{value:new F(0)},specularColor:{value:new F(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new M},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new M},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new M}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var At={r:0,b:0,g:0},jt=new f,Mt=new M;Mt.set(-1,0,0,0,1,0,0,0,1);function Nt(t,n,r,i,a,o){let s=new F(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=e.backgroundBlurriness>0;t=n.get(t,r)}return t}function h(e){let n=!1,i=m(e);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=t.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(t.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(n,r){let a=m(r);a&&a.isCubeTexture?(u===void 0&&(u=new b(new e(1,1,1),new w({name:`BackgroundCubeMaterial`,uniforms:Ve(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jt.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Mt),u.material.toneMapped=Qe.getTransfer(a.colorSpace)!==ye,(d!==a||f!==a.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=t.toneMapping),u.layers.enableAll(),n.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new b(new T(2,2),new w({name:`BackgroundMaterial`,uniforms:Ve(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(a.colorSpace)!==ye,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=t.toneMapping),l.layers.enableAll(),n.unshift(l,l.geometry,l.material,0,0,null))}function _(e,n){e.getRGB(At,bt(t)),r.buffers.color.setClear(At.r,At.g,At.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Pt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ft(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function It(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(P(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Lt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new h,s=new M,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Rt=class extends $e{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Je(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new e(5,5,5),a=new w({name:`CubemapFromEquirect`,uniforms:Ve(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let o=new b(i,a),s=n.minFilter;return n.minFilter===1008&&(n.minFilter=U),new ct(1,10,this).update(t,o),n.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},zt=256,Bt=3,Vt=20,Ht=256,Ut=16,Wt=3,Gt=new G,Kt=new F,qt=class t{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ct(1,10,null),this._boxMesh=new b(new e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Gt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Kt));let h=new ct(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=en(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$t(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zt,Ct(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?zt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jt(e,!1,!1),n=Math.log2(e)-Bt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=en()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$t()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xt(),this._integrationMaterial=Zt());let n=this._cubeSize,r=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ut);for(let o=0;o<=r;o++){let s=t.lodToRoughness(o,r);if(o>r-Wt)a.roughness.value=s,this._renderCube(e,o,this._integrationMaterial);else{let t=s>0?Math.log2(n)+.5*Math.log2(6/(Ht*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=t,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Jt(e,t,r){return new Rt(e,{minFilter:n,generateMipmaps:t,type:vt,colorSpace:A,depthBuffer:r})}function Yt(e,t,n){return new w({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Xt(){return Yt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ht}u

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
	`)}function Zt(){return Yt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ut}},`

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
	`)}function Qt(){return Yt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vt}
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
	`)}function $t(){return Yt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function en(){return Yt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Rt(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new qt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new qt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function nn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&l(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rn(e,n,r,i){let a={},o=new WeakMap,s=new FinalizationRegistry(e=>delete a[e]);function c(e){l(e.target)}function l(e){e.index!==null&&n.remove(e.index);for(let t in e.attributes)n.remove(e.attributes[t]);e.removeEventListener(`dispose`,c),delete a[e.id],s.unregister(e);let t=o.get(e);t&&(n.remove(t),o.delete(e)),i.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,r.memory.geometries--}function u(e,t){return a[t.id]===void 0&&(t.addEventListener(`dispose`,c),a[t.id]=new WeakRef(t),s.register(t,t.id,t),r.memory.geometries++),t}function d(t){let r=t.attributes;for(let t in r)n.update(r[t],e.ARRAY_BUFFER)}function f(e){let r=e.index,i=e.attributes.position,a=0;if(i===void 0)return;let s=r===null?i.array.length/3-1:r.array.length,c=new(i.count>=65535?t:oe)(Math.ceil(s/3)*6,1),l=c.array;if(r!==null){let e=r.array;a=r.version;for(let t=0,n=0;t<s;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{a=i.version;for(let e=0,t=0;e<s;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}c.version=a;let u=o.get(e);u&&n.remove(u),o.set(e,c)}function p(e){let t=o.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&f(e)}else f(e);return o.get(e)}function m(){for(let e in a){let t=a[e].deref();t!==void 0&&l(t)}}return{get:u,update:d,getWireframeAttribute:p,dispose:m}}function an(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function on(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:mt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function sn(e,t,n){let r=new WeakMap,i=new R;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Fe(h,p,m,u);g.type=wt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function cn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ln={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function un(e,t,n,r,i,a){let o=new $e(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new dt;u.setAttribute(`position`,new ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ht([0,2,0,0,2,0],2));let d=new ee({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new b(u,d),p=new he(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,x=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new $e(t,n,{type:vt,depthBuffer:!1,stencilBuffer:!1}),c=new $e(t,n,{type:vt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new He(t,n),a===!0&&(l.format=Xe,l.type=it)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Qe.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ln[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var dn=new Se,fn=new He(1,1),pn=new L(1),mn=new Fe,hn=new pt,gn=new Je,_n=[],vn=[],yn=new Float32Array(16),bn=new Float32Array(9),xn=new Float32Array(4);function Sn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_n[i];if(a===void 0&&(a=new Float32Array(i),_n[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tn(e,t){let n=vn[t];n===void 0&&(n=new Int32Array(t),vn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function En(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cn(n,t))return;e.uniform2fv(this.addr,t),wn(n,t)}}function On(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cn(n,t))return;e.uniform3fv(this.addr,t),wn(n,t)}}function kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cn(n,t))return;e.uniform4fv(this.addr,t),wn(n,t)}}function An(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wn(n,t)}else{if(Cn(n,r))return;xn.set(r),e.uniformMatrix2fv(this.addr,!1,xn),wn(n,r)}}function jn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wn(n,t)}else{if(Cn(n,r))return;bn.set(r),e.uniformMatrix3fv(this.addr,!1,bn),wn(n,r)}}function Mn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wn(n,t)}else{if(Cn(n,r))return;yn.set(r),e.uniformMatrix4fv(this.addr,!1,yn),wn(n,r)}}function Nn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Pn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cn(n,t))return;e.uniform2iv(this.addr,t),wn(n,t)}}function Fn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cn(n,t))return;e.uniform3iv(this.addr,t),wn(n,t)}}function In(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cn(n,t))return;e.uniform4iv(this.addr,t),wn(n,t)}}function Ln(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Rn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cn(n,t))return;e.uniform2uiv(this.addr,t),wn(n,t)}}function zn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cn(n,t))return;e.uniform3uiv(this.addr,t),wn(n,t)}}function Bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cn(n,t))return;e.uniform4uiv(this.addr,t),wn(n,t)}}function Vn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Hn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Vn(fn):dn,n.setTexture2D(t||a,i)}function Un(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hn,i)}function Wn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Vn(pn):gn,n.setTextureCube(t||a,i)}function Gn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mn,i)}function Kn(e){switch(e){case 5126:return En;case 35664:return Dn;case 35665:return On;case 35666:return kn;case 35674:return An;case 35675:return jn;case 35676:return Mn;case 5124:case 35670:return Nn;case 35667:case 35671:return Pn;case 35668:case 35672:return Fn;case 35669:case 35673:return In;case 5125:return Ln;case 36294:return Rn;case 36295:return zn;case 36296:return Bn;case 35678:case 36198:case 36298:case 36306:case 35682:return Hn;case 35679:case 36299:case 36307:return Un;case 35680:case 36300:case 36308:case 36293:return Wn;case 36289:case 36303:case 36311:case 36292:return Gn}}function qn(e,t){e.uniform1fv(this.addr,t)}function Jn(e,t){let n=Sn(t,this.size,2);e.uniform2fv(this.addr,n)}function Yn(e,t){let n=Sn(t,this.size,3);e.uniform3fv(this.addr,n)}function Xn(e,t){let n=Sn(t,this.size,4);e.uniform4fv(this.addr,n)}function Zn(e,t){let n=Sn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Qn(e,t){let n=Sn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function $n(e,t){let n=Sn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function er(e,t){e.uniform1iv(this.addr,t)}function tr(e,t){e.uniform2iv(this.addr,t)}function nr(e,t){e.uniform3iv(this.addr,t)}function rr(e,t){e.uniform4iv(this.addr,t)}function ir(e,t){e.uniform1uiv(this.addr,t)}function ar(e,t){e.uniform2uiv(this.addr,t)}function or(e,t){e.uniform3uiv(this.addr,t)}function sr(e,t){e.uniform4uiv(this.addr,t)}function cr(e,t,n){let r=this.cache,i=t.length,a=Tn(n,i);Cn(r,a)||(e.uniform1iv(this.addr,a),wn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Vn(fn):dn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function lr(e,t,n){let r=this.cache,i=t.length,a=Tn(n,i);Cn(r,a)||(e.uniform1iv(this.addr,a),wn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hn,a[e])}function ur(e,t,n){let r=this.cache,i=t.length,a=Tn(n,i);Cn(r,a)||(e.uniform1iv(this.addr,a),wn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Vn(pn):gn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dr(e,t,n){let r=this.cache,i=t.length,a=Tn(n,i);Cn(r,a)||(e.uniform1iv(this.addr,a),wn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mn,a[e])}function fr(e){switch(e){case 5126:return qn;case 35664:return Jn;case 35665:return Yn;case 35666:return Xn;case 35674:return Zn;case 35675:return Qn;case 35676:return $n;case 5124:case 35670:return er;case 35667:case 35671:return tr;case 35668:case 35672:return nr;case 35669:case 35673:return rr;case 5125:return ir;case 36294:return ar;case 36295:return or;case 36296:return sr;case 35678:case 36198:case 36298:case 36306:case 35682:return cr;case 35679:case 36299:case 36307:return lr;case 35680:case 36300:case 36308:case 36293:return ur;case 36289:case 36303:case 36311:case 36292:return dr}}var pr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kn(t.type)}},mr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fr(t.type)}},hr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gr=/(\w+)(\])?(\[|\.)?/g;function _r(e,t){e.seq.push(t),e.map[t.id]=t}function vr(e,t,n){let r=e.name,i=r.length;for(gr.lastIndex=0;;){let a=gr.exec(r),o=gr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_r(n,l===void 0?new pr(s,e,t):new mr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hr(s),_r(n,e)),n=e}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function br(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xr=37297,Sr=0;function Cr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var wr=new M;function Tr(e){Qe._getMatrix(wr,Qe.workingColorSpace,e);let t=`mat3( ${wr.elements.map(e=>e.toFixed(4))} )`;switch(Qe.getTransfer(e)){case te:return[t,`LinearTransferOETF`];case ye:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Er(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Cr(e.getShaderSource(t),r)}return i}function Dr(e,t){let n=Tr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Or={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function kr(e,t){let n=Or[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ar=new G;function jr(){return Qe.getLuminanceCoefficients(Ar),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ar.x.toFixed(4)}, ${Ar.y.toFixed(4)}, ${Ar.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Mr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Fr).join(`
`)}function Nr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Pr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Fr(e){return e!==``}function Ir(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rr=/^[ \t]*#include +<([\w\d./]+)>/gm;function zr(e){return e.replace(Rr,Br)}function Br(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return zr(n)}var Vr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hr(e){return e.replace(Vr,Ur)}function Ur(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Wr(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Gr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Kr(e){return Gr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var qr={302:`ENVMAP_MODE_REFRACTION`};function Jr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:qr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Yr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Xr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Yr[e.combine]||`ENVMAP_BLENDING_NONE`}function Zr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Kr(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Jr(n),d=Xr(n),f=Mr(n),p=Nr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fr).join(`
`),g.length>0&&(g+=`
`)):(h=[Wr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Fr).join(`
`),g=[Wr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:kr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,Dr(`linearToOutputTexel`,n.outputColorSpace),jr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Fr).join(`
`)),o=zr(o),o=Ir(o,n),o=Lr(o,n),s=zr(s),s=Ir(s,n),s=Lr(s,n),o=Hr(o),s=Hr(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=br(i,i.VERTEX_SHADER,v),x=br(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Er(i,b,`vertex`),n=Er(i,x,`fragment`);mt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new yr(i,m),w=Pr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,xr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Qr=0,$r=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ei(e),t.set(e,n)),n}},ei=class{constructor(e){this.id=Qr++,this.code=e,this.usedTimes=0}};function ti(e){return e===1030||e===37490||e===36285}function ni(e,t,n,r,i,a){let o=new ne,s=new $r,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=kt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!b,M=ie&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,N=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,F=!!i.specularIntensityMap,je=ye&&!!i.transmissionMap,I=ye&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,Pe=i.alphaTest>0,L=!!i.alphaHash,R=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let z=M?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&b.mapping,envMapPMREM:M,envMapMaxLod:M?z.length-1:null,envMapSize:M?z[0].width:null,aoMap:ae,lightMap:oe,bumpMap:N,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&ti(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:F,transmission:ye,transmissionMap:je,thicknessMap:I,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Pe,alphaHash:L,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:N&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:F&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:I&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ne||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Qe.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:R&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(R&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=kt[t];n=Ie.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Zr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ri(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ii(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ai(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function oi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ii),r.length>1&&r.sort(t||ai),i.length>1&&i.sort(t||ai)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function si(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new oi,e.set(t,[i])):n>=r.length?(i=new oi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ci(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new F};break;case`SpotLight`:n={position:new G,direction:new G,color:new F,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new F,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new F,groundColor:new F};break;case`RectAreaLight`:n={color:new F,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function li(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ui=0;function di(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fi(e){let t=new ci,n=li(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new f,o=new f;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(di);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ui++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function pi(e){let t=new fi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function mi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pi(e),t.set(n,[a])):r>=i.length?(a=new pi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var hi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gi=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_i=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],vi=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],yi=new f,bi=new G,xi=new G;function Si(e,t,n){let r=new Me,a=new W,o=new W,s=new R,c=new D,l=new ce,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new w({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:hi,fragmentShader:gi}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new dt;h.setAttribute(`position`,new B(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new b(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){P(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let h=f.getFrameExtents();a.multiply(h),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/h.x),a.x=o.x*h.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/h.y),a.y=o.y*h.y,f.mapSize.y=o.y));let g=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new $e(a.x,a.y,{format:Ge,type:vt,minFilter:U,magFilter:U,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new He(a.x,a.y,wt),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=et,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=i,f.map.depthTexture.magFilter=i}else u.isPointLight?(f.map=new Rt(a.x),f.map.depthTexture=new L(a.x,Ae)):(f.map=new $e(a.x,a.y),f.map.depthTexture=new He(a.x,a.y,Ae)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=et,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=U,f.map.depthTexture.magFilter=U):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=i,f.map.depthTexture.magFilter=i);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==a.x||f.map.height!==a.y)&&f.map.setSize(a.x,a.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let v=f.camera.layers.mask&4294967294?f.camera.layers:c.layers;for(let t=0;t<_;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bi.setFromMatrixPosition(u.matrixWorld),e.position.copy(bi),xi.copy(e.position),xi.add(_i[t]),e.up.copy(vi[t]),e.lookAt(xi),e.updateMatrixWorld(),n.makeTranslation(-bi.x,-bi.y,-bi.z),yi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(yi,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),p.viewport(s)}r=f.getFrustum(t),S(n,c,i,u,v,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new $e(a.x,a.y,{format:Ge,type:vt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ci(e,t){function n(){let t=!1,n=new R,r=null,i=new R(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=se[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new F(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),te=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),te=ne>=1);let ie=null,M={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),N=new R().fromArray(ae),ce=new R().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),de(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),de(e.CULL_FACE),_e(0);function de(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function P(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(P(e.BLEND),g=!1);else if(g===!1&&(de(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:mt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:mt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:mt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:mt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?P(e.CULL_FACE):de(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?P(e.CULL_FACE):(de(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(te&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(de(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):P(e.POLYGON_OFFSET_FILL)}function Ce(t){t?de(e.SCISSOR_TEST):P(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ee-1),ie!==t&&(e.activeTexture(t),ie=t)}function Te(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ee-1:ie);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=M[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function z(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))}function B(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function V(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,M={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new F(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,N.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:de,disable:P,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Pe,texImage3D:L,pixelStorei:z,getParameter:Fe,updateUBOMapping:Le,uniformBlockBinding:V,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:I,scissor:Ie,viewport:B,reset:Re}}function wi(e,t,r,a,o,s,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new W,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,v=new FinalizationRegistry(e=>g.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):Oe(`canvas`)}function x(e,t,n){let r=1,i=Ie(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=b(n,a));let o=t?b(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?te:Qe.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);a.get(e).__ref=t,g.add(t),v.register(e,t,t)}function A(e){let t=a.get(e).__ref;t!==void 0&&(g.delete(t),v.unregister(t))}function j(e){ne(e.target)}function ee(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,j),A(e),M(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function re(e){e.removeEventListener(`dispose`,ee),A(e),oe(e)}function ie(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}g.clear(),p.clear()}function M(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=h.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&h.delete(n)}a.remove(e)}function ae(t){let n=a.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=h.get(r);delete i[n.__cacheKey],c.memory.textures--}function oe(t){let n=a.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ne(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=a.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),a.remove(i[t])}a.remove(t)}let N=0;function se(){N=0}function ce(){return N}function le(e){N=e}function ue(){let e=N;return e>=o.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),N+=1,e}function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,n){let i=a.get(t);if(t.isVideoTexture&&Fe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{we(i,t,n);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+n)}function pe(t,n){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?we(i,t,n):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+n))}function me(t,n){let i=a.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?we(i,t,n):r.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+n)}function he(t,n){let i=a.get(t);t.version>0&&i.__version!==t.version?Te(i,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+n)}let ge={[E]:e.REPEAT,[Ue]:e.CLAMP_TO_EDGE,[Et]:e.MIRRORED_REPEAT},ve={[i]:e.NEAREST,[_]:e.NEAREST_MIPMAP_NEAREST,[_e]:e.NEAREST_MIPMAP_LINEAR,[U]:e.LINEAR,[Ke]:e.LINEAR_MIPMAP_NEAREST,[n]:e.LINEAR_MIPMAP_LINEAR},ye={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function be(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&P(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ge[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ge[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ge[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ve[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ve[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ye[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||a.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy}}}function xe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),k(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function Se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ce(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=Se(r.start,n.width,4),c=Se(t.start,n.width,4);r.start<=i+1&&a===c&&Se(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function we(t,n,i){let c=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(c=e.TEXTURE_3D);let l=xe(t,n),u=n.source;r.bindTexture(c,t.__webglTexture,e.TEXTURE0+i);let d=a.get(u);if(u.version!==d.__version||l===!0){if(r.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Qe.getPrimaries(Qe.workingColorSpace),i=n.colorSpace===``?null:Qe.getPrimaries(n.colorSpace),a=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=x(n.image,!1,o.maxTextureSize);t=z(n,t);let a=s.convert(n.format,n.colorSpace),f=s.convert(n.type),m=T(n.internalFormat,a,f,n.normalized,n.colorSpace,n.isVideoTexture);be(c,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,b=O(n,t);if(n.isDepthTexture)m=D(n.format===Xe,n.type),v&&(_?r.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):r.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,a,f,null));else if(n.isDataTexture){if(g.length>0){_&&v&&r.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,a,f,h.data):r.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,a,f,h.data);n.generateMipmaps=!1}else _?(v&&r.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&Ce(n,t,a,f)):r.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,a,f,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&r.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,o=g.length;i<o;i++)if(h=g[i],n.format!==1023){if(a!==null){if(_){if(y){if(n.layerUpdates.size>0){let t=I(h.width,h.height,n.format,n.type);for(let o of n.layerUpdates){let n=h.data.subarray(o*t/h.data.BYTES_PER_ELEMENT,(o+1)*t/h.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,o,h.width,h.height,1,a,n)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,a,h.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,a,f,h.data):r.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,a,f,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&r.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],n.format===1023?_?y&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,a,f,h.data):r.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,a,f,h.data):a===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,a,h.data):r.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&r.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(n.layerUpdates.size>0){let i=I(t.width,t.height,n.format,n.type);for(let o of n.layerUpdates){let n=t.data.subarray(o*i/t.data.BYTES_PER_ELEMENT,(o+1)*i/t.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,a,f,n)}n.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,a,f,t.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,a,f,t.data)}else if(n.isData3DTexture)_?(v&&r.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,a,f,t.data)):r.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,a,f,t.data);else if(n.isFramebufferTexture){if(v){if(_)r.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let n=t.width,i=t.height;for(let t=0;t<b;t++)r.texImage2D(e.TEXTURE_2D,t,m,n,i,0,a,f,null),n>>=1,i>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),p.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ie(g[0]);r.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,a,f,h):r.texImage2D(e.TEXTURE_2D,t,m,a,f,h);n.generateMipmaps=!1}else if(_){if(v){let n=Ie(t);r.texStorage2D(e.TEXTURE_2D,b,m,n.width,n.height)}y&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,a,f,t)}else r.texImage2D(e.TEXTURE_2D,0,m,a,f,t);S(n)&&n.mipmapsAutoUpdate===!0&&C(c),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Te(t,n,i){if(n.image.length!==6)return;let c=xe(t,n),l=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let u=a.get(l);if(l.version!==u.__version||c===!0){r.activeTexture(e.TEXTURE0+i);let t=Qe.getPrimaries(Qe.workingColorSpace),a=n.colorSpace===``?null:Qe.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===a?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=x(n.image[e],!0,o.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=z(n,m[e]);let h=m[0],g=s.convert(n.format,n.colorSpace),_=s.convert(n.type),v=T(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=u.__version===void 0||c===!0,w=l.dataReady,E=O(n,h);be(e.TEXTURE_CUBE_MAP,n);let k;if(n.isDepthTexture){if(v=D(n.format===Xe,n.type),b){if(y)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&r.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let i=0;i<k.length;i++){let a=k[i];n.format===1023?y?w&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?w&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(k=n.mipmaps,y&&b){k.length>0&&E++;let t=Ie(m[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?w&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let n=0;n<k.length;n++){let i=k[n].image[t].image;y?w&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,g,_,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,i.width,i.height,0,g,_,i.data)}}else{y?w&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let n=0;n<k.length;n++){let i=k[n];y?w&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,i.image[t])}}}S(n)&&n.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ee(t,n,i,o,c,u){let d=s.convert(i.format,i.colorSpace),f=s.convert(i.type),p=T(i.internalFormat,d,f,i.normalized,i.colorSpace),m=a.get(n),h=a.get(i);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?r.texImage3D(c,u,p,t,i,n.depth,0,d,f,null):r.texImage2D(c,u,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),R(n)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,L(n)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,u),r.bindFramebuffer(e.FRAMEBUFFER,null)}function De(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;R(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=T(a.internalFormat,o,c,a.normalized,a.colorSpace);R(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ke(t,n,i){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=a.get(n.depthTexture);s.__renderTarget=n;let c=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),o?he(n.depthTexture,0):fe(n.depthTexture,0);let u=s.__webglTexture,d=L(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)R(n)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)R(n)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ae(t){let n=a.get(t),i=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)ke(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ke(n.__webglFramebuffer[0],t,0):ke(n.__webglFramebuffer,t,0)}else if(i){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),De(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),De(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,r){let i=a.get(t);n!==void 0&&Ee(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ae(t)}function je(t){let n=t.texture,i=a.get(t),o=a.get(n);t.addEventListener(`dispose`,ee),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=n.version,c.memory.textures++),u){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)i.__webglFramebuffer[t][r]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=a.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&R(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=s.convert(r.format,r.colorSpace),o=s.convert(r.type),c=T(r.internalFormat,a,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=L(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),De(i.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),be(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ee(i.__webglFramebuffer[r][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,a);else Ee(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);S(n)?C(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=a.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),be(c,o),Ee(i.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),S(o)&&C(c)}r.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(a,o.__webglTexture),be(a,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)Ee(i.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,a,r);else Ee(i.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);S(n)?C(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&Ae(t)}function Me(e){let t=e.textures;for(let n=0,i=t.length;n<i;n++){let i=t[n];if(S(i)&&i.mipmapsAutoUpdate===!0){let t=w(e),n=a.get(i).__webglTexture;r.bindTexture(t,n),C(t),r.unbindTexture()}}}let Ne=[];function Pe(t){if(t.samples>0){if(R(t)===!1){let n=t.textures,i=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=a.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[r]);let t=a.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,o,0,0,i,o,s,e.NEAREST),u===!0&&(Ne.length=0,Ne.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ne.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let i=a.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function L(e){return Math.min(o.maxSamples,e.samples)}function R(e){let n=a.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Fe(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Qe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):mt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ie(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=ue,this.resetTextureUnits=se,this.getTextureUnits=ce,this.setTextureUnits=le,this.setTexture2D=fe,this.setTexture2DArray=pe,this.setTexture3D=me,this.setTextureCube=he,this.rebindTextures=F,this.setupRenderTarget=je,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=R,this.dispose=ie}function Ti(e,t){function n(n,r=``){let i,a=Qe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ei=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Di=`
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

}`,Oi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ke(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new w({vertexShader:Ei,fragmentShader:Di,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new b(new T(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ki=class extends Be{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Oi,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new be;T.viewport=new R;let E=new be;E.viewport=new R;let D=[T,E],O=new ae,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ye,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ye,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ye,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Xe:et,a=_.stencil?it:Ae);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new $e(d.textureWidth,d.textureHeight,{format:z,type:ut,depthTexture:new He(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $e(f.framebufferWidth,f.framebufferHeight,{format:z,type:ut,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ne(O,i);for(let e=0;e<a.length;e++)ne(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),re(e,O,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ce*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ie=null;function M(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new be,o.layers.enable(n),o.viewport=new R,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ke,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let oe=new Dt;oe.setAnimationLoop(M),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Ai=new f,ji=new M;ji.set(-1,0,0,0,1,0,0,0,1);function Mi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,bt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ai.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ji),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ni(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Pi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Ii(){return Fi===null&&(Fi=new V(Pi,16,16,Ge,vt),Fi.name=`DFG_LUT`,Fi.minFilter=U,Fi.magFilter=U,Fi.wrapS=Ue,Fi.wrapT=Ue,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Li=class{constructor(e={}){let{canvas:t=ze(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:m=ut}=e;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=o;let g=m,_=new Set([lt,k,y]),v=new Set([ut,Ae,Pe,it,Ze,st]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,w=null,T=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,A=!1,j=null,ee=null,te=null,ne=null;this._outputColorSpace=me;let re=0,ie=0,M=null,ae=-1,oe=null,N=new R,se=new R,ce=null,le=new F(0),de=0,fe=t.width,pe=t.height,he=1,ge=null,_e=null,ve=new R(0,0,fe,pe),ye=new R(0,0,fe,pe),be=!1,xe=new Me,Se=new xt,Ce=!1,we=!1,Te=new f,Ee=new G,De=new R,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function je(){return M===null?he:1}let I=r;function Ne(e,n){return t.getContext(e,n)}let L,Fe,z,Ie,B,V,Re,Be,H,Ve,He,Ue,We,Ge,Ke,U,qe,W,Je,Ye,Xe,et,tt;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),I===null){let t=`webgl2`;if(I=Ne(t,e),I===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),mt(`WebGLRenderer: `+e.message),e}function nt(){L=new nn(I),L.init(),Xe=new Ti(I,L),Fe=new It(I,L,e,Xe),z=new Ci(I,L),Fe.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),ee=I.createFramebuffer(),te=I.createFramebuffer(),ne=I.createFramebuffer(),Ie=new on(I),B=new ri,V=new wi(I,L,z,B,Fe,Xe,Ie),Re=new tn(O),Be=new Ot(I),et=new Pt(I,Be),H=new rn(I,Be,Ie,et),Ve=new cn(I,H,Be,et,Ie),W=new sn(I,Fe,V),Ke=new Lt(B),He=new ni(O,Re,L,Fe,et,Ke),Ue=new Mi(O,B),We=new si,Ge=new mi(L),qe=new Nt(O,Re,z,Ve,h,c),U=new Si(O,Ve,Fe),tt=new Ni(I,Ie,Fe,z),Je=new Ft(I,L,Ie),Ye=new an(I,L,Ie),Ie.programs=He.programs,O.capabilities=Fe,O.extensions=L,O.properties=B,O.renderLists=We,O.shadowMap=U,O.state=z,O.info=Ie}g!==1009&&(D=new un(g,t.width,t.height,s,i,a));let rt=new ki(O,I);this.xr=rt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=L.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=L.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){rt.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*he,pe*he).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)mt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),z.viewport(N.copy(ve).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.scissor(se.copy(ye).multiplyScalar(je()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){z.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=_.has(t)}if(e){let e=M.texture.type,t=v.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,I.clearBufferuiv(I.COLOR,0,b)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,I.clearBufferiv(I.COLOR,0,x))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),qe.dispose(),We.dispose(),Ge.dispose(),V.dispose(),B.dispose(),Re.dispose(),Ve.dispose(),H.dispose(),et.dispose(),tt.dispose(),He.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,bt),rt.removeEventListener(`sessionend`,St),Ct.stop()};function at(e){e.preventDefault(),ue(`WebGLRenderer: Context Lost.`),A=!0}function ot(){ue(`WebGLRenderer: Context Restored.`),A=!1;let e=Ie.autoReset,t=U.enabled,n=U.autoUpdate,r=U.needsUpdate,i=U.type;nt(),Ie.autoReset=e,U.enabled=t,U.autoUpdate=n,U.needsUpdate=r,U.type=i}function ct(e){mt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),B.remove(e)}function pt(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=zt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=H.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=Je;if(c!==null&&(h=Be.get(c),g=Ye,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*je()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*je()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(L.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),Ce===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),w=Ge.get(n),w.init(t),E.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),j!==null&&j.updateLights(w.state.lightsArray),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),Ce===!0&&Ke.setGlobalState(this.clippingPlanes,t),j!==null&&U.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),w=E.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}L.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function yt(e){gt&&gt(e)}function bt(){Ct.stop()}function St(){Ct.start()}let Ct=new Dt;Ct.setAnimationLoop(yt),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){gt=e,rt.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},rt.addEventListener(`sessionstart`,bt),rt.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){mt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;j!==null&&j.renderStart(e,t);let n=rt.enabled===!0&&rt.isPresenting===!0,r=D!==null&&(M===null||n)&&D.begin(O,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,M),w=Ge.get(e,E.length),w.init(t),w.state.textureUnits=V.getTextureUnits(),E.push(w),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,Le,t.reversedDepth),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),C=We.get(e,T.length),C.init(),T.push(C),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,O.sortObjects)}wt(e,t,0,O.sortObjects),C.finish(),j!==null&&j.updateLights(w.state.lightsArray),O.sortObjects===!0&&C.sort(ge,_e),ke=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ke&&qe.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Ke.beginShadows();let i=w.state.shadowsArray;if(U.render(i,e,t),Ce===!0&&Ke.endShadows(),(r&&D.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Et(n,r,e,a)}ke&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(C,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),ke&&qe.render(e),Tt(C,e,t)}M!==null&&ie===0&&(V.updateMultisampleRenderTarget(M),V.updateRenderTargetMipmap(M)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),et.resetDefaultState(),ae=-1,oe=null,E.pop(),E.length>0?(w=E[E.length-1],V.setTextureUnits(w.state.textureUnits),Ce===!0&&Ke.setGlobalState(O.clippingPlanes,w.state.camera)):w=null,T.pop(),C=T.length>0?T[T.length-1]:null,j!==null&&j.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Ve.update(e),a=e.material;a.visible&&C.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,De.z,s,t)}}else a.visible&&C.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),Ce===!0&&Ke.setGlobalState(O.clippingPlanes,n),r&&z.viewport(N.copy(r)),i.length>0&&K(i,t,n),a.length>0&&K(a,t,n),o.length>0&&K(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Et(e,t,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[i.id]===void 0){let e=L.has(`EXT_color_buffer_half_float`)||L.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[i.id]=new $e(1,1,{generateMipmaps:!0,type:e?vt:ut,minFilter:n,samples:Math.max(4,Fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let o=w.state.transmissionRenderTarget[i.id],s=i.viewport||N;o.setSize(s.z*O.transmissionResolutionScale,s.w*O.transmissionResolutionScale);let c=O.getRenderTarget(),l=O.getActiveCubeFace(),u=O.getActiveMipmapLevel();O.setRenderTarget(o),O.getClearColor(le),de=O.getClearAlpha(),de<1&&O.setClearColor(16777215,.5),O.clear(),ke&&qe.render(r);let d=O.toneMapping;O.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),w.setupLightsView(i),Ce===!0&&Ke.setGlobalState(O.clippingPlanes,i),K(e,r,i),V.updateMultisampleRenderTarget(o),V.updateRenderTargetMipmap(o),L.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let n=0,a=t.length;n<a;n++){let{object:a,geometry:o,material:s,group:c}=t[n];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,q(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(o),V.updateRenderTargetMipmap(o))}O.setRenderTarget(c,l,u),O.setClearColor(le,de),f!==void 0&&(i.viewport=f),O.toneMapping=d}function K(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&q(o,t,n,s,l,c)}}function q(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=Oe);let r=B.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Rt(e,s),d}else s.uniforms=He.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,O),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Rt(e,s),r.needsLights=Vt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=yr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Rt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function zt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?O.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Qe.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),y=w.state.lights;if(Ce===!0&&(we===!0||e!==oe)){let t=e===oe&&r.id===ae;Ke.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?jt(r,t,i,s,h):At(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,k=C.getUniforms(),A=v.uniforms;if(z.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==ae&&(ae=r.id,E=!0),T||oe!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(I,`projectionMatrix`,e.projectionMatrix),k.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(I,Ee.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&k.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(I,`sunShadowMap`,y.state.sunShadowMap,V),y.state.directionalShadowMap.length>0&&k.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,V),y.state.spotShadowMap.length>0&&k.setValue(I,`spotShadowMap`,y.state.spotShadowMap,V),y.state.pointShadowMap.length>0&&k.setValue(I,`pointShadowMap`,y.state.pointShadowMap,V)),i.isSkinnedMesh){k.setOptional(I,i,`bindMatrix`),k.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(I,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(k.setOptional(I,i,`batchingTexture`),k.setValue(I,`batchingTexture`,i._matricesTexture,V),k.setOptional(I,i,`batchingIdTexture`),k.setValue(I,`batchingIdTexture`,i._indirectTexture,V),k.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(I,`batchingColorTexture`,i._colorsTexture,V));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&W.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=Ii()),E){if(k.setValue(I,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&Bt(A,D),a&&r.fog===!0&&Ue.refreshFogUniforms(A,a),Ue.refreshMaterialUniforms(A,r,he,pe,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}yr.upload(I,Mt(v),A,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(yr.upload(I,Mt(v),A,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(I,`center`,i.center),k.setValue(I,`modelViewMatrix`,i.modelViewMatrix),k.setValue(I,`normalMatrix`,i.normalMatrix),k.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,C),tt.bind(n,C)}}return C}function Bt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Vt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,z.viewport(N),z.scissor(se),z.setScissorTest(ce),ae=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else N.copy(ve).multiplyScalar(he).floor(),se.copy(ye).multiplyScalar(he).floor(),ce=be;if(n!==0&&(r=ee),z.bindFramebuffer(I.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(N),z.scissor(se),z.setScissorTest(ce),i){let r=B.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function Ht(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Ht(o);if(u.__formatReadable===!1){mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,Xe.convert(c),Xe.convert(l),a)}finally{let e=M===null?null:B.get(M).__webglFramebuffer;z.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Ht(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,Xe.convert(l),Xe.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=M===null?null:B.get(M).__webglFramebuffer;z.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await _t(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Xe.convert(t.format),_=Xe.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=I.TEXTURE_2D),z.activeTexture(I.TEXTURE0),z.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(I.UNPACK_ROW_LENGTH),b=z.getParameter(I.UNPACK_IMAGE_HEIGHT),x=z.getParameter(I.UNPACK_SKIP_PIXELS),S=z.getParameter(I.UNPACK_SKIP_ROWS),C=z.getParameter(I.UNPACK_SKIP_IMAGES);z.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(I.UNPACK_SKIP_PIXELS,l),z.pixelStorei(I.UNPACK_SKIP_ROWS,u),z.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);z.bindFramebuffer(I.READ_FRAMEBUFFER,null),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(I.READ_FRAMEBUFFER,te),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);z.bindFramebuffer(I.READ_FRAMEBUFFER,null),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(I.UNPACK_ROW_LENGTH,y),z.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(I.UNPACK_SKIP_PIXELS,x),z.pixelStorei(I.UNPACK_SKIP_ROWS,S),z.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){re=0,ie=0,M=null,z.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Le}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}},Ri={slopPx:10,maxDurationMs:300,doubleTapMs:350,doubleTapSlopPx:30};function zi(e,t,n=Ri){return e<n.slopPx&&t<n.maxDurationMs?`tap`:`drag`}var Bi=class{config;startX=0;startY=0;startTime=0;maxDistance=0;dragging=!1;cancelled=!1;constructor(e=Ri){this.config=e}setConfig(e){this.config=e}down(e,t,n){this.startX=e,this.startY=t,this.startTime=n,this.maxDistance=0,this.dragging=!1,this.cancelled=!1}move(e,t){let n=Math.hypot(e-this.startX,t-this.startY);return n>this.maxDistance&&(this.maxDistance=n),!this.dragging&&this.maxDistance>=this.config.slopPx&&(this.dragging=!0,!0)}cancel(){this.cancelled=!0}get isDragging(){return this.dragging}up(e,t,n){return this.move(e,t),this.cancelled?`drag`:zi(this.maxDistance,n-this.startTime,this.config)}},Vi=class{config;lastTime=-1/0;lastX=0;lastY=0;constructor(e=Ri){this.config=e}setConfig(e){this.config=e}tap(e,t,n){let r=n-this.lastTime<=this.config.doubleTapMs&&Math.hypot(e-this.lastX,t-this.lastY)<=this.config.doubleTapSlopPx;return r?this.lastTime=-1/0:(this.lastTime=n,this.lastX=e,this.lastY=t),r}},Hi=40,Ui=class{el;target;pointers=new Map;press;doubleTap;config;pinchDistance=0;pinchMidX=0;pinchMidY=0;multiTouch=!1;lastMoveTime=0;velX=0;velY=0;enabled=!0;dragMode=`rotate`;panGesture=!1;secondaryButton=!1;constructor(e,t,n={}){this.el=e,this.target=t,this.config={...Ri,...n},this.press=new Bi(this.config),this.doubleTap=new Vi(this.config),e.addEventListener(`pointerdown`,this.onPointerDown),e.addEventListener(`pointermove`,this.onPointerMove),e.addEventListener(`pointerup`,this.onPointerUp),e.addEventListener(`pointercancel`,this.onPointerCancel),e.addEventListener(`pointerleave`,this.onPointerLeave),e.addEventListener(`wheel`,this.onWheel,{passive:!1}),e.addEventListener(`keydown`,this.onKeyDown),e.addEventListener(`dblclick`,this.preventDefault),e.addEventListener(`contextmenu`,this.preventDefault)}setDragMode(e){this.dragMode=e}getDragMode(){return this.dragMode}setTapConfig(e){this.config={...this.config,...e},this.press.setConfig(this.config),this.doubleTap.setConfig(this.config)}setEnabled(e){this.enabled=e,e||(this.pointers.clear(),this.el.classList.remove(`is-dragging`))}dispose(){let e=this.el;e.removeEventListener(`pointerdown`,this.onPointerDown),e.removeEventListener(`pointermove`,this.onPointerMove),e.removeEventListener(`pointerup`,this.onPointerUp),e.removeEventListener(`pointercancel`,this.onPointerCancel),e.removeEventListener(`pointerleave`,this.onPointerLeave),e.removeEventListener(`wheel`,this.onWheel),e.removeEventListener(`keydown`,this.onKeyDown),e.removeEventListener(`dblclick`,this.preventDefault),e.removeEventListener(`contextmenu`,this.preventDefault)}preventDefault=e=>{e.preventDefault()};onPointerDown=e=>{if(this.enabled&&(e.pointerType!==`mouse`||e.button===0||e.button===2)&&!(this.pointers.size>=2)){this.pointers.size===0&&(this.secondaryButton=e.pointerType===`mouse`&&e.button===2,this.panGesture=this.secondaryButton||e.shiftKey||this.dragMode===`pan`);try{this.el.setPointerCapture(e.pointerId)}catch{}this.target.interruptMotion(),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1?(this.multiTouch=!1,this.press.down(e.clientX,e.clientY,e.timeStamp),this.velX=0,this.velY=0,this.lastMoveTime=e.timeStamp):(this.multiTouch=!0,this.press.cancel(),this.beginPinch())}};beginPinch(){let[e,t]=[...this.pointers.values()];e&&t&&(this.pinchDistance=Math.hypot(e.x-t.x,e.y-t.y),this.pinchMidX=(e.x+t.x)/2,this.pinchMidY=(e.y+t.y)/2)}onPointerMove=e=>{let t=this.pointers.get(e.pointerId);if(!t){this.enabled&&e.pointerType===`mouse`&&this.target.handleHover(e.clientX,e.clientY);return}let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.pointers.size>=2){let[e,t]=[...this.pointers.values()];if(!e||!t)return;let n=Math.hypot(e.x-t.x,e.y-t.y),r=(e.x+t.x)/2,i=(e.y+t.y)/2;this.pinchDistance>0&&n>0&&(this.target.panScreenBy(r-this.pinchMidX,i-this.pinchMidY),this.target.zoomBy(n/this.pinchDistance,r,i)),this.pinchDistance=n,this.pinchMidX=r,this.pinchMidY=i;return}if(this.press.move(e.clientX,e.clientY)){this.el.classList.add(`is-dragging`),this.lastMoveTime=e.timeStamp;return}if(!this.press.isDragging)return;if(this.panGesture){this.target.panScreenBy(n,r);return}this.target.panByPixels(n,r);let i=e.timeStamp-this.lastMoveTime;if(i>0){let t=Math.min(1,i/60);this.velX+=(n/i-this.velX)*t,this.velY+=(r/i-this.velY)*t,this.lastMoveTime=e.timeStamp}};onPointerUp=e=>{if(!this.pointers.get(e.pointerId))return;if(this.pointers.delete(e.pointerId),this.releaseCapture(e.pointerId),this.pointers.size===1){this.pinchDistance=0;return}if(this.pointers.size>0||(this.el.classList.remove(`is-dragging`),this.multiTouch))return;let t=this.press.up(e.clientX,e.clientY,e.timeStamp);this.secondaryButton||(t===`tap`?(this.target.handleTap(e.clientX,e.clientY,e.pointerType),this.doubleTap.tap(e.clientX,e.clientY,e.timeStamp)&&this.target.handleDoubleTap(e.clientX,e.clientY)):!this.panGesture&&this.press.isDragging&&e.timeStamp-this.lastMoveTime<80&&this.target.startInertia(this.velX,this.velY))};onPointerCancel=e=>{this.pointers.delete(e.pointerId)&&(this.releaseCapture(e.pointerId),this.press.cancel(),this.pinchDistance=0,this.pointers.size===0&&this.el.classList.remove(`is-dragging`))};onPointerLeave=e=>{e.pointerType===`mouse`&&!this.pointers.has(e.pointerId)&&this.target.handleHoverEnd()};releaseCapture(e){try{this.el.releasePointerCapture(e)}catch{}}onWheel=e=>{if(!this.enabled||e.ctrlKey)return;e.preventDefault();let t=e.deltaY;e.deltaMode===1?t*=16:e.deltaMode===2&&(t*=400),t=Math.max(-300,Math.min(300,t)),this.target.interruptMotion(),this.target.zoomBy(Math.exp(-t*.0015),e.clientX,e.clientY)};onKeyDown=e=>{if(!this.enabled||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.shiftKey?15:5;if(this.dragMode===`pan`&&e.key.startsWith(`Arrow`)){let t=Hi*(e.shiftKey?3:1),n={ArrowLeft:[-t,0],ArrowRight:[t,0],ArrowUp:[0,-t],ArrowDown:[0,t]}[e.key];if(n){this.target.interruptMotion(),this.target.panScreenBy(n[0],n[1]),e.preventDefault();return}}switch(e.key){case`ArrowLeft`:this.target.panByDegrees(-t,0);break;case`ArrowRight`:this.target.panByDegrees(t,0);break;case`ArrowUp`:this.target.panByDegrees(0,t);break;case`ArrowDown`:this.target.panByDegrees(0,-t);break;case`+`:case`=`:this.target.zoomBy(1.5);break;case`-`:case`_`:this.target.zoomBy(1/1.5);break;case`0`:this.target.resetView();break;default:return}e.preventDefault()}},Wi=Math.PI/2;function Gi(e,t,n,r){if(!(n>0&&n<1)||!r.unfolds)return null;let i=1-n,a=1/i,o=e[2]-(i-a),s=e[0]*t[0]+e[1]*t[1]+o*t[2],c=e[0]**2+e[1]**2+o*o-a*a,l=s*s-c;if(l<0)return null;let u=-s-Math.sqrt(l);if(u<0)return null;let d=(e[0]+t[0]*u)/a,f=(e[1]+t[1]*u)/a,p=(o+t[2]*u)/a,m=Math.atan2(d,p)/i,h=Math.asin(Math.min(1,Math.max(-1,f)))/i,g=[0,0],_=e=>(r.forwardRad(0,e,g),e*i+g[1]*n),v=-Wi,y=Wi;if(h<_(v)||h>_(y))return null;for(let e=0;e<48;e++){let e=(v+y)/2;_(e)<h?v=e:y=e}let b=(v+y)/2;r.forwardRad(1,b,g);let x=m/(i+g[0]*n);return Math.abs(x)<=Math.PI?{relLon:x,lat:b}:null}function Ki(e,t,n){if(!(n>0&&n<1))return null;let r=1-n,i=1/r,a=e[2]-(r-i),o=e[0]*t[0]+e[1]*t[1]+a*t[2],s=o*o-(e[0]**2+e[1]**2+a*a-i*i);if(s<0)return null;let c=-o-Math.sqrt(s);if(c<0)return null;let l=(e[0]+t[0]*c)/i,u=(e[1]+t[1]*c)/i,d=(a+t[2]*c)/i,f=Math.atan2(u,d)/r;if(Math.abs(f)>Math.PI+1e-9)return null;let p=Math.asin(Math.min(1,Math.max(-1,l)))/r,m=e=>e*r+Math.min(C,Math.atanh(Math.min(Math.sin(e),1-1e-12)))*n,h=Math.abs(p);if(h>m(Wi))return null;let g=0,_=Wi;for(let e=0;e<48;e++){let e=(g+_)/2;m(e)<h?g=e:_=e}let v=Math.sign(p)*(g+_)/2,y=Math.cos(v);return{relLon:Math.atan2(Math.sin(v),y*Math.cos(f)),lat:Math.asin(y*Math.sin(f))}}function qi(e,t){let n=Math.cos(t)*Math.sin(e);return{turn:Math.atan2(Math.sin(t),Math.cos(t)*Math.cos(e)),tilt:Math.asin(Math.min(1,Math.max(-1,n))),roll:Math.atan2(-Math.sin(t)*Math.sin(e),Math.cos(e))}}function Ji(e,t){let n=Math.PI/180,r=e=>Math.abs(Math.cos(e.lat*n)*Math.sin(e.rel*n));if(r(t)>Math.sin(84*n)&&r(t)>r(e))return e;let i=e.lat>=0;return Math.cos(t.rel*n)<0&&t.lat>=0!==i?{rel:t.rel,lat:i?0:-.01}:t}function Yi(e,t,n,r){if(!(n>0&&n<1))return null;let i=1-n,a=1/i,o=e[2]-(i-a),s=e[0]*t[0]+e[1]*t[1]+o*t[2],c=s*s-(e[0]**2+e[1]**2+o*o-a*a);if(c<0)return null;let l=-s-Math.sqrt(c);if(l<0)return null;let u=(e[0]+t[0]*l)/a,d=(e[1]+t[1]*l)/a,f=(o+t[2]*l)/a,p=Math.hypot(u,d),m=Math.atan2(p,f)/i;return m>r?null:p<1e-15?[0,0]:[u/p*m,d/p*m]}var Xi=Math.abs,Zi=Math.cos,Qi=Math.floor,$i=Math.max,ea=Math.min,ta=Math.sign||function(e){return e>0?1:e<0?-1:0},na=Math.sin,ra=Math.PI,ia=ra/2;ra/4,ra*2;var aa=180/ra,oa=ra/180;function sa(e){return e>1?ia:e<-1?-ia:Math.asin(e)}function ca(e){var t=Zi(e);function n(e,n){return[e*t,na(n)/t]}return n.invert=function(e,n){return[e/t,sa(n*t)]},n}var la=[[.9986,-.062],[1,0],[.9986,.062],[.9954,.124],[.99,.186],[.9822,.248],[.973,.31],[.96,.372],[.9427,.434],[.9216,.4958],[.8962,.5571],[.8679,.6176],[.835,.6769],[.7986,.7346],[.7597,.7903],[.7186,.8435],[.6732,.8936],[.6213,.9394],[.5722,.9761],[.5322,1]];la.forEach(function(e){e[1]*=1.593415793900743});function ua(e,t){var n=ea(18,Xi(t)*36/ra),r=Qi(n),i=n-r,a=(d=la[r])[0],o=d[1],s=(d=la[++r])[0],c=d[1],l=(d=la[ea(19,++r)])[0],u=d[1],d;return[e*(s+i*(l-a)/2+i*i*(l-2*s+a)/2),ta(t)*(c+i*(u-o)/2+i*i*(u-2*c+o)/2)]}ua.invert=function(e,t){var n=t*90,r=ea(18,Xi(n/5)),i=$i(0,Qi(r));do{var a=la[i][1],o=la[i+1][1],s=la[ea(19,i+2)][1],c=s-a,l=s-2*o+a,u=2*(Xi(t)-o)/c,d=l/c,f=u*(1-d*u*(1-2*d*u));if(f>=0||i===1){n=(t>=0?5:-5)*(f+r);var p=50,m;do r=ea(18,Xi(n)/5),i=Qi(r),f=r-i,a=la[i][1],o=la[i+1][1],s=la[ea(19,i+2)][1],n-=(m=ta(t)*(o+f*(s-a)/2+f*f*(s-2*o+a)/2)-t)*aa;while(Xi(m)>1e-12&&--p>0);break}}while(--i>=0);var h=la[i][0],g=la[i+1][0],_=la[ea(19,i+2)][0];return[e/(g+f*(_-h)/2+f*f*(_-2*g+h)/2),n*oa]};var da=[{id:`taipei`,name:`臺北`,english:`Taipei`,lon:121.56,lat:25.04,group:`asia`},{id:`tokyo`,name:`東京`,english:`Tokyo`,lon:139.69,lat:35.69,group:`asia`},{id:`singapore`,name:`新加坡`,english:`Singapore`,lon:103.82,lat:1.35,group:`asia`},{id:`sydney`,name:`雪梨`,english:`Sydney`,lon:151.21,lat:-33.87,group:`oceania`},{id:`cairo`,name:`開羅`,english:`Cairo`,lon:31.24,lat:30.04,group:`africa`},{id:`london`,name:`倫敦`,english:`London`,lon:-.13,lat:51.51,group:`europe`,labelPos:`upper-right`},{id:`new-york`,name:`紐約`,english:`New York`,lon:-74.01,lat:40.71,group:`americas`},{id:`los-angeles`,name:`洛杉磯`,english:`Los Angeles`,lon:-118.24,lat:34.05,group:`americas`},{id:`rio`,name:`里約熱內盧`,english:`Rio de Janeiro`,lon:-43.17,lat:-22.91,group:`americas`},{id:`santiago`,name:`聖地牙哥`,english:`Santiago`,lon:-70.67,lat:-33.45,group:`americas`}],fa=`city:`,pa={asia:`#B3261E`,oceania:`#128877`,africa:`#D4A105`,europe:`#6B6CF5`,americas:`#8E5797`},ma=`#1F2933`;function ha(e){return da.map(t=>({id:fa+t.id,lon:t.lon,lat:t.lat,label:t.name,color:e?pa[t.group]:ma,...t.labelPos?{labelPos:t.labelPos}:{}}))}function ga(e){return Math.abs(e)<.05?`赤道`:`${e>0?`北緯`:`南緯`} ${Math.abs(e).toFixed(1)} 度`}function _a(e){return Math.abs(e)<.05?`經度 0 度`:Math.abs(e)>179.95?`經度 180 度`:`${e>0?`東經`:`西經`} ${Math.abs(e).toFixed(1)} 度`}function va(e,t){return`${ga(t)}，${_a(e)}`}function ya(){return da.map(e=>({id:fa+e.id,name:e.name,group:`城市`}))}function ba(e){if(!e.startsWith(`city:`))return null;let t=da.find(t=>t.id===e.slice(5));return t?{name:t.name,alias:t.english,tagline:va(t.lon,t.lat),fields:[{label:`緯度`,value:ga(t.lat)},{label:`經度`,value:_a(t.lon)}],anchor:{lon:t.lon,lat:t.lat}}:null}var xa={explore:[{title:`先選一個主題`,conclusion:`一顆地球，一次看一個主題。`,points:[`拖曳可以轉動地球，雙指開合或滾輪可以縮放。`,`地球上方的工具列可以把地球攤平成地圖，也可以換底圖。`,`點地球上的任何地方，可以看到那裡的經緯度。`]}],lecture:[{title:`先選一個主題`,points:[`一顆地球，一次看一個主題`,`上方工具列可以攤平成地圖`,`點地球看經緯度`]}]},Sa=[0,30,45];function Ca(e){return Sa.includes(e)}var wa=Object.freeze({lon:0,lat:90}),Ta=wa,Ea=(()=>{let e=da.find(e=>e.id===`taipei`);if(!e)throw Error(`底座城市清單裡找不到臺北（taipei），臺灣中心沒有座標`);return Object.freeze({lon:e.lon,lat:e.lat})})();function Da(e){return Math.abs(e.lat)>90-1e-9}function Oa(e,t){return Math.abs(e.lat-t.lat)<1e-9&&Math.abs(c(e.lon-t.lon))<1e-9}var ka=[180,150];function Aa(e){return ka.includes(e)}function ja(e,t){return Da(e)?Aa(t)?t:180:160}var Ma=`方格投影`,Na=`方格`,Pa=`等距圓柱投影`;function Fa(e){let t=Math.sin(e),n=Math.cos(e),r=Math.abs(e-Math.PI/2)<1e-12,i=Math.abs(e+Math.PI/2)<1e-12,a=(e,a)=>{if(r||i){let t=r?Math.PI/2-a:Math.PI/2+a;return r?[t*Math.sin(e),-t*Math.cos(e)]:[t*Math.sin(e),t*Math.cos(e)]}let o=Math.sin(a),s=Math.cos(a),c=Math.cos(e),l=n*o-t*s*c,u=s*Math.sin(e),d=t*o+n*s*c,f=Math.hypot(l,u),p=Math.atan2(f,d);if(f<1e-12)return d>0?[u,l]:[0,-Math.PI];let m=p/f;return[m*u,m*l]},o=(a,o)=>{let s=Math.hypot(a,o);if(s<1e-15)return[0,e];let c=s,l=Math.sin(c),u=Math.cos(c),d=u*t+o*l*n/s,f=Math.asin(d>1?1:d<-1?-1:d),p;return p=r?Math.atan2(a,-o):i?Math.atan2(a,o):Math.atan2(a*l,s*n*u-o*t*l),[p,f]},s=a;return s.invert=o,s}var Ia={equirectangular:{id:`equirectangular`,label:Ma,short:Na,family:`cylindrical`,property:`equidistant`,raw:j,equalArea:!1,meridiansVertical:!0,latLimit:90,roundTripTolerance:1e-9},equalEarth:{id:`equalEarth`,label:`Equal Earth 投影`,short:`Equal Earth`,family:`pseudocylindrical`,property:`equalArea`,raw:We,equalArea:!0,meridiansVertical:!1,latLimit:90,roundTripTolerance:1e-6},robinson:{id:`robinson`,label:`羅賓森投影`,short:`羅賓森`,family:`pseudocylindrical`,property:`compromise`,raw:ua,equalArea:!1,meridiansVertical:!1,latLimit:90,roundTripTolerance:1e-4},cylindricalEqualArea:{id:`cylindricalEqualArea`,label:`等積圓柱投影`,short:`等積圓柱`,family:`cylindrical`,property:`equalArea`,raw:ca(30*H),rawFor:e=>ca(e*H),equalArea:!0,meridiansVertical:!0,latLimit:90,roundTripTolerance:1e-9},mercator:{id:`mercator`,label:`麥卡托投影`,short:`麥卡托`,family:`cylindrical`,property:`conformal`,raw:v,equalArea:!1,meridiansVertical:!0,latLimit:82,roundTripTolerance:1e-9},azimuthalEquidistant:{id:`azimuthalEquidistant`,label:`等距方位投影`,short:`等距方位`,family:`azimuthal`,property:`equidistant`,raw:Fa(Math.PI/2),rawForCenter:e=>Fa(e*H),maxAngle:Math.PI,equalArea:!1,meridiansVertical:!1,latLimit:90,roundTripTolerance:1e-7},transverseMercator:{id:`transverseMercator`,label:`橫麥卡托投影`,short:`橫麥卡托`,family:`transverse`,property:`conformal`,raw:xe,equalArea:!1,meridiansVertical:!1,latLimit:90,roundTripTolerance:1e-7}},La=[`mercator`,`robinson`,`cylindricalEqualArea`,`equalEarth`,`equirectangular`],Ra=[`azimuthalEquidistant`],za=[`transverseMercator`];function Ba(e=globalThis.location?.search??``){return new URLSearchParams(e).get(`tm`)===`1`}[...La,...Ra];var Va=`equalEarth`;function Ha(e){return Ia[e].label}function Ua(e){return Ia[e].rawFor!==void 0}function Wa(e){return Ia[e].family===`azimuthal`}function Ga(e){let t=Ia[e].family;return t===`cylindrical`||t===`pseudocylindrical`}function Ka(e=globalThis.location?.search??``){return new URLSearchParams(e).get(`projc`)===`preview`}function qa(e,t=Ka(),n=Ba()){return Ga(e)||t&&Wa(e)||n&&e===`transverseMercator`}function Ja(e,t,n=Ta,r=180){if(Wa(e)){let t=ja(n,r),i=`${e}@${n.lat},${a(n.lon)}`;return t===180?i:`${i}/${t}`}return Ua(e)?`${e}@${t}`:e}function Ya(e){let t=Ia[e];return{id:t.id,label:t.label,short:t.short,family:t.family,property:t.property,equalArea:t.equalArea,meridiansVertical:t.meridiansVertical,latLimit:t.latLimit}}var Xa=Math.PI/2,Za=class{id;family;centralLon;halfWidth;halfHeight;center;maxRadius;extent;clipCaps;unfolds;wrapsY;equalArea;latLimit;standardParallel;shapeKey;latLimitRad;raw;tolerance;constructor(e=Va,t=150,n=30,r=Ta,i=180){let o=Ia[e];if(!o)throw Error(`不支援的投影：${String(e)}`);this.id=e,this.family=o.family;let s=r&&Number.isFinite(r.lon)&&Number.isFinite(r.lat)?{lon:a(r.lon),lat:Math.max(-90,Math.min(90,r.lat))}:{...Ta};if(this.center=Object.freeze(s),this.unfolds=Ga(e),this.wrapsY=o.family===`transverse`,this.centralLon=o.rawForCenter?s.lon:this.wrapsY?121:a(t),this.standardParallel=Ca(n)?n:30,this.extent=ja(s,i),this.shapeKey=Ja(e,this.standardParallel,s,this.extent),this.raw=o.rawForCenter?o.rawForCenter(s.lat):o.rawFor?o.rawFor(this.standardParallel):o.raw,this.equalArea=o.equalArea,this.tolerance=o.roundTripTolerance,this.latLimit=o.latLimit,this.latLimitRad=Math.min(Xa,o.latLimit*H),o.maxAngle!==void 0){let e=Math.min(o.maxAngle,this.extent*H);this.maxRadius=e,this.halfWidth=e,this.halfHeight=e,this.clipCaps=this.extent<180?Object.freeze([Object.freeze({lon:s.lon,lat:s.lat,radius:this.extent,keep:`inside`})]):Object.freeze([])}else this.wrapsY?(this.maxRadius=1/0,this.halfWidth=C,this.halfHeight=Math.PI,this.clipCaps=Object.freeze([90,-90].map(e=>Object.freeze({lon:a(this.centralLon+e),lat:0,radius:8,keep:`outside`})))):(this.clipCaps=Object.freeze([]),this.maxRadius=1/0,this.halfWidth=this.raw(Math.PI,0)[0],this.halfHeight=this.raw(0,this.latLimitRad)[1])}inView(e,t){return je(e,t,this.clipCaps,1e-7)}relativeLon(e){return gt(e,this.centralLon)}clampLatRad(e){let t=this.latLimitRad;return e>t?t:e<-t?-t:e}forwardRad(e,t,n,r=0){let i=this.raw(e,this.clampLatRad(t));n[r]=i[0],n[r+1]=i[1]}project(e,t){let n=this.raw(this.relativeLon(e)*H,this.clampLatRad(t*H));return[n[0],n[1]]}unproject(e,t){let n=this.raw.invert;if(!n)return null;let r=n(e,t);if(!r)return null;let i=r[0],o=r[1];if(!Number.isFinite(i)||!Number.isFinite(o))return null;let s=1e-9;if(this.family===`azimuthal`&&Math.hypot(e,t)>this.maxRadius+s||this.wrapsY&&(Math.abs(e)>this.halfWidth+s||Math.abs(t)>Math.PI+s)||Math.abs(i)>Math.PI+s||Math.abs(o)>this.latLimitRad+s)return null;let c=this.raw(i,o),l=this.wrapsY?x(c[1],t)-t:c[1]-t;return Math.hypot(c[0]-e,l)>this.tolerance?null:{lon:a(i*Re+this.centralLon),lat:o*Re}}},Qa=class extends Error{constructor(){super(`此瀏覽器或裝置不支援 WebGL2，無法顯示地球。`),this.name=`WebGLUnsupportedError`}},$a=`這台裝置無法顯示立體地球`,eo=`這個瀏覽器或這台電腦不支援顯示地球需要的繪圖功能（WebGL2）。請改用新版的 Chrome、Edge 或 Safari；如果還是看不到，請告訴老師，或換一台電腦試試看。`,to=`畫面暫時中斷`,no=`繪圖裝置正在恢復。如果等一下還是沒有畫面，請重新整理這一頁。`;function ro(e,t,n){let r=document.createElement(`div`);r.className=`de-globe-message`,r.setAttribute(`role`,`alert`);let i=document.createElement(`p`);i.className=`de-globe-message-title`,i.textContent=t;let a=document.createElement(`p`);return a.className=`de-globe-message-body`,a.textContent=n,r.append(i,a),e.appendChild(r),r}function io(e,t){try{return e.getContext(`webgl2`,t)}catch{return null}}var ao=`
  attribute vec2 corner;
  void main() {
    gl_Position = vec4(corner, 0.0, 1.0);
  }
`,oo=`
  uniform vec2 uResolution;   // 繪圖緩衝區（裝置像素）
  uniform vec2 uCenter;       // 地球中心（裝置像素，左下為原點）
  uniform float uRadius;      // 地球輪廓半徑（裝置像素）
  uniform float uSphere;      // 1 立體、0 平面（變形途中介於兩者）
  uniform vec3 uBase;
  uniform vec3 uGlow;
  uniform vec3 uShadow;
  uniform float uGlowStrength;
  uniform float uShadowStrength;
  uniform vec3 uRim;
  uniform float uRimOpacity;
  uniform float uRimWidth;    // 裝置像素
  void main() {
    vec2 p = gl_FragCoord.xy;
    // 放射狀漸層：中央略亮、四角略暗（差距很小，只是不再是一片死平的灰）
    float span = 0.62 * length(uResolution);
    float r = length(p - uResolution * vec2(0.5, 0.55)) / span;
    vec3 col = uBase * mix(1.03, 0.975, smoothstep(0.0, 1.0, r));
    // 地球下方的投影：扁橢圓、高斯淡出
    vec2 sc = uCenter - vec2(0.0, uRadius * 1.035);
    vec2 q = (p - sc) / vec2(uRadius * 0.78, uRadius * 0.1);
    float shadow = exp(-dot(q, q) * 1.6) * uShadowStrength * uSphere;
    col = mix(col, uShadow, shadow);
    // 大氣光暈：只在輪廓外側，向外快速淡出
    float d = length(p - uCenter) - uRadius;
    float glow = d > 0.0 ? exp(-d / max(1.0, uRadius * 0.028)) : 0.0;
    col = mix(col, uGlow, glow * uGlowStrength * uSphere);
    // 輪廓外緊貼的一圈細線（地球本身蓋住內側，只看得到外側這一圈）
    float rim = smoothstep(-0.5, 0.5, d) * (1.0 - smoothstep(uRimWidth - 0.5, uRimWidth + 0.5, d));
    col = mix(col, uRim, rim * uRimOpacity * uSphere);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`,so=class{mesh;material;constructor(e,t){let n=new dt;n.setAttribute(`corner`,new B(new Float32Array([-1,-1,3,-1,-1,3]),2)),n.setAttribute(`position`,new B(new Float32Array(9),3)),n.boundingSphere=new Te(new G,1e6),this.material=new w({uniforms:{uResolution:e,uCenter:{value:new W},uRadius:{value:1},uSphere:{value:1},uBase:{value:new F},uGlow:{value:new F},uShadow:{value:new F},uGlowStrength:{value:.55},uShadowStrength:{value:.18},uRim:{value:new F},uRimOpacity:{value:0},uRimWidth:{value:1}},vertexShader:ao,fragmentShader:oo,depthTest:!1,depthWrite:!1}),this.mesh=new b(n,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-2e3,this.setStyle(t)}setStyle(e){let t=this.material.uniforms;t.uBase.value.set(e.base),t.uGlow.value.set(e.glow??`#dcecf8`),t.uShadow.value.set(e.shadow??`#4b5b6b`),t.uGlowStrength.value=e.glowStrength??.55,t.uShadowStrength.value=e.shadowStrength??.18,t.uRim.value.set(e.rim??`#ffffff`),t.uRimOpacity.value=e.rim?e.rimOpacity??.16:0,this.rimWidth=e.rimWidth??1}rimWidth=1;update(e,t,n,r,i=1){let a=this.material.uniforms;a.uRimWidth.value=this.rimWidth*i,a.uCenter.value.set(e,t),a.uRadius.value=n,a.uSphere.value=r}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},co=512,lo=60,uo=`
  attribute vec2 aRing; // x：0 內緣、1 外緣；y：角度（弧度）
  uniform float uInner;
  uniform float uOuter;
  uniform vec2 uRect; // PROJ-B：長方形外框的半寬、半高；(0, 0)＝圓盤
  void main() {
    vec2 u = vec2(cos(aRing.y), sin(aRing.y));
    vec2 p = u * mix(uInner, uOuter, aRing.x);
    // 內緣由圓壓成正方形再拉成長方形（45 度的頂點正好是四個角）
    if (uRect.x > 0.0 && aRing.x < 0.5) p = u / max(abs(u.x), abs(u.y)) * uRect;
    vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
    // 深度放到最靠近鏡頭（NDC z ≈ -1），之後畫的東西落在環上的部分都通不過深度測試
    c.z = -0.9999 * c.w;
    gl_Position = c;
  }
`,fo=`
  void main() {
    gl_FragColor = vec4(0.0);
  }
`,po=class{mesh;material;constructor(){let e=new Float32Array(2052);for(let t=0;t<=co;t++){let n=2*Math.PI*t/co;e.set([0,n,1,n],t*4)}let t=new Uint32Array(co*6);for(let e=0;e<co;e++){let n=e*2;t.set([n,n+1,n+3,n,n+3,n+2],e*6)}let n=new dt;n.setAttribute(`aRing`,new B(e,2)),n.setAttribute(`position`,new B(new Float32Array(3078),3)),n.setIndex(new B(t,1)),n.boundingSphere=new Te(new G,lo),this.material=new w({uniforms:{uInner:{value:Math.PI},uOuter:{value:lo},uRect:{value:new W}},vertexShader:uo,fragmentShader:fo,colorWrite:!1,depthWrite:!0,depthTest:!0,depthFunc:1,transparent:!1,side:2}),this.mesh=new b(n,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1500,this.mesh.visible=!1}update(e,t){let n=mo(e,t);if(this.mesh.visible=n,n){let t=this.material.uniforms.uRect.value;e.wrapsY?t.set(e.halfWidth,e.halfHeight):(t.set(0,0),this.material.uniforms.uInner.value=e.maxRadius)}return n}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}};function mo(e,t){return t<1?!1:e.wrapsY||e.family===`azimuthal`&&e.clipCaps.length>0}function ho(e=180,t=90){let n=new Float32Array((e+1)*(t+1)*2),r=0;for(let i=0;i<=t;i++)for(let a=0;a<=e;a++)n[r++]=-Math.PI+2*Math.PI*a/e,n[r++]=-Math.PI/2+Math.PI*i/t;let i=new Uint32Array(e*t*6),a=0;for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*(e+1)+t,o=r+1,s=r+e+1,c=s+1;i[a++]=r,i[a++]=o,i[a++]=c,i[a++]=r,i[a++]=c,i[a++]=s}let o=new dt;return o.setAttribute(`lonlat`,new B(n,2)),o.setAttribute(`flatPos`,new B(new Float32Array(n.length),2)),o.setIndex(new B(i,1)),o.boundingSphere=new Te(new G,10),o}function go(e,t){let n=e.getAttribute(`lonlat`),r=e.getAttribute(`flatPos`),i=n.array,a=r.array;for(let e=0;e<i.length;e+=2)t.forwardRad(i[e],i[e+1],a,e);r.needsUpdate=!0}function _o(e){let t=e.getAttribute(`lonlat`).array,n=e.getAttribute(`flatPos`),r=n.array;for(let e=0;e<t.length;e+=2)r[e]=xe(t[e+1],0)[0],r[e+1]=-t[e];n.needsUpdate=!0}var vo=`
  #define MORPH_KEEP_RIM
  ${N}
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
`,yo=`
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
`;function bo(e){return e.family===`azimuthal`&&Math.abs(e.center.lat)<90-1e-9&&e.clipCaps.length>0}var xo=class{geometry;mesh;material;constructor(e,t){this.geometry=ho(),this.material=new w({uniforms:{uMorph:e.uMorph,uLiftCut:e.uLiftCut,uCentralLon:e.uCentralLon,uLimbShade:e.uLimbShade,uLight:e.uLight,uColor:{value:new F(t)},uTexA:{value:null},uTexB:{value:null},uHasA:{value:0},uHasB:{value:0},uMix:{value:0},uWash:{value:new F(`#ffffff`)},uWashMix:{value:0},uReliefA:{value:0},uReliefB:{value:0},uShade:{value:null},uHasShade:{value:0},uShadeKeep:{value:1},uDesat:{value:0},uWashRelief:{value:0},uClipOn:{value:0},uClipLat:{value:0},uClipCos:{value:-1}},side:0,vertexShader:vo,fragmentShader:`
        ${yo}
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
      `}),this.mesh=new b(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3}updateProjection(e){e.wrapsY?_o(this.geometry):go(this.geometry,e),e.wrapsY!==`TRANSVERSE_FLAT`in this.material.defines&&(e.wrapsY?this.material.defines.TRANSVERSE_FLAT=``:delete this.material.defines.TRANSVERSE_FLAT,this.material.needsUpdate=!0);let t=this.material.uniforms,n=e.family===`azimuthal`&&e.clipCaps.length>0;t.uClipOn.value=bo(e)?1:n?.25:0,t.uClipLat.value=e.center.lat*(Math.PI/180),t.uClipCos.value=n?Math.cos(e.extent*(Math.PI/180)):-2}setTextures(e,t,n,r={a:!1,b:!1}){let i=this.material.uniforms;i.uTexA.value=e,i.uTexB.value=t,i.uHasA.value=+!!e,i.uHasB.value=+!!t,i.uReliefA.value=e&&r.a?1:0,i.uReliefB.value=t&&r.b?1:0,i.uMix.value=n}setRelief(e){let t=this.material.uniforms,n=e=>Math.min(1,Math.max(0,e));t.uShade.value=e.shade,t.uHasShade.value=+!!e.shade,t.uShadeKeep.value=n(e.shadeKeep),t.uDesat.value=n(e.desat),t.uWashRelief.value=n(e.wash)}setWash(e,t){let n=this.material.uniforms;n.uWash.value.set(e),n.uWashMix.value=Math.min(1,Math.max(0,t))}setColor(e){this.material.uniforms.uColor.value.set(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function So(e,t,n=.86){let r=Math.tan(e/2),i=1/(n*Math.min(1,t)*r);return Math.sqrt(i*i+1)}function Co(e,t){return 1+(t-1)/e}function wo(e,t,n,r,i=.04){let a=Math.tan(e/2),o=n*(1+i)/(a*t),s=r*(1+i)/a;return Math.max(o,s)}function To(e,t,n){let r=n*Math.tan(e/2);return{halfW:r*t,halfH:r}}function Eo(e,t,n,r,i,a){let o=Math.max(0,n-i),s=Math.max(0,r-a);return[Math.min(o,Math.max(-o,e)),Math.min(s,Math.max(-s,t))]}var Do=.9;function Oo(e,t){if(!(e>.9)||!(t>1))return 0;let n=Math.min(1,(e-Do)/.09999999999999998);return(1-1/t)*n*n*(3-2*n)}function J(e,t,n){return Math.min(n,Math.max(t,e))}var ko=1.15;function Ao(e){return Math.max(1,e)}var jo=35,Mo=new G(1,0,0),No=new G(0,0,1),Po=new G(0,1,0),Fo=900,Io=320,Lo=85,Ro=600,zo=120,Bo=2,Vo=class{container;canvas;overlay;renderer;scene=new m;camera=new be(jo,1,.05,50);globe=new s;surface;discMask=new po;surfaceControl;uniforms;input;layers=new Map;handlers=new Map;resizeObserver;reducedMotionQuery;projection;centralMeridianSetting;mode;morph;unfold=1;sphere;flat={x:0,y:0,zoom:1};home;morphDurationMs;maxPixelRatio;globeZoomRange;flatZoomRange;globeFill;respectReducedMotion;inertiaEnabled;limbShade;lighting;backdrop;lowPower;width=1;height=1;pixelRatio=1;rafId=0;continuous=!1;morphAnim=null;viewAnim=null;inertia=null;roll=0;rollAnim=null;latLock=null;screenPan={x:0,y:0};frameOffset={x:0,y:0};flatInset={top:0,bottom:0};viewChanged=!1;projectionToken=0;nextOrder=0;disposed=!1;contextLostMessage=null;framesRendered=0;lastFrameCpuMs=0;frameLog=null;gpuName=``;discUnfold=Ka();raycaster=new ie;tmpV=new G;tmpN=new G;tmpNdc=new W;tmpQuat=new S;tmpP=[0,0,0];tmpNormal=[0,0,0];tmpFlat=[0,0];unitSphere=new Te(new G,1);flatPlane=new h(new G(0,0,1),0);constructor(e,t={}){this.container=e,e.classList.add(`de-globe`),this.morphDurationMs=t.morphDurationMs??1200,this.maxPixelRatio=t.maxPixelRatio??2,this.globeZoomRange=t.globeZoomRange??[.8,8],this.flatZoomRange=t.flatZoomRange??[1,16],this.globeFill=t.globeFill??.86,this.respectReducedMotion=t.respectReducedMotion??!0,this.inertiaEnabled=t.inertia??!0,this.limbShade=t.limbShade??.3,this.lighting=t.lighting??0,this.lowPower=t.lowPower??!1,this.mode=t.mode??`globe`,this.morph=+(this.mode===`flat`),this.centralMeridianSetting=a(t.centralMeridian??150),this.projection=new Za(t.projection??`equalEarth`,this.centralMeridianSetting,t.standardParallel,t.projectionCenter,t.projectionExtent);let n=t.home??{lon:121,lat:23.5,zoom:1};this.home={lon:a(n.lon),lat:J(n.lat,-85,Lo),zoom:J(n.zoom??1,this.globeZoomRange[0],this.globeZoomRange[1])},this.sphere={...this.home},this.canvas=document.createElement(`canvas`),this.canvas.className=`de-globe-canvas`,this.canvas.tabIndex=0,this.canvas.setAttribute(`role`,`application`),this.canvas.setAttribute(`aria-label`,`地球畫布。方向鍵旋轉（平移模式時平移畫面），加號與減號縮放，數字 0 回到預設視角。`),e.appendChild(this.canvas);let r=t.antialias??!0,i=io(this.canvas,{alpha:!1,antialias:r,depth:!0,stencil:!1,powerPreference:`default`,premultipliedAlpha:!0});if(!i)throw this.canvas.remove(),ro(e,$a,eo),new Qa;this.renderer=new Li({canvas:this.canvas,context:i,antialias:r}),this.scene.background=new F(t.backgroundColor??`#f2f4f7`);let o=i.getExtension(`WEBGL_debug_renderer_info`);this.gpuName=String(o?i.getParameter(o.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)),this.overlay=document.createElement(`div`),this.overlay.className=`de-globe-overlay`,e.appendChild(this.overlay),this.uniforms={uMorph:{value:this.morph},uLiftCut:{value:0},uResolution:{value:new W(1,1)},uPixelRatio:{value:1},uCentralLon:{value:this.projection.centralLon*H},uDashScale:{value:1},uLimbShade:{value:this.limbShade},uLight:{value:this.lighting}},this.backdrop=t.backdrop?new so(this.uniforms.uResolution,t.backdrop):null,this.backdrop&&this.scene.add(this.backdrop.mesh),this.globe.rotation.order=`XYZ`,this.scene.add(this.globe),this.surface=new xo(this.uniforms,t.surfaceColor??`#cfe1f0`),this.surface.updateProjection(this.projection),this.globe.add(this.surface.mesh),this.globe.add(this.discMask.mesh);let s=this.surface,c=this.renderer,l=()=>this.requestRender();this.surfaceControl={setTextures(e,t,n,r){s.setTextures(e,t,n,r),l()},setRelief(e){s.setRelief(e),l()},setColor(e){s.setColor(e),l()},setWash(e,t){s.setWash(e,t),l()},get maxAnisotropy(){return c.capabilities.getMaxAnisotropy()},get maxTextureSize(){return c.capabilities.maxTextureSize}},this.reducedMotionQuery=typeof window.matchMedia==`function`?window.matchMedia(`(prefers-reduced-motion: reduce)`):null,this.input=new Ui(this.canvas,this,t.tap),this.canvas.addEventListener(`webglcontextlost`,this.onContextLost),this.canvas.addEventListener(`webglcontextrestored`,this.onContextRestored),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.resize()}on(e,t){let n=this.handlers.get(e);return n||(n=new Set,this.handlers.set(e,n)),n.add(t),()=>{n.delete(t)}}emit(e,t){let n=this.handlers.get(e);if(n)for(let e of n)e(t)}addLayer(e,t){if(this.layers.has(e.id))throw Error(`圖層代號重複：${e.id}`);let n=new s,r=t??this.nextOrder;return this.nextOrder=Math.max(this.nextOrder,r)+10,n.renderOrder=r,this.globe.add(n),this.layers.set(e.id,{layer:e,group:n,order:r}),e.attach(this.makeContext(n)),this.requestRender(),e}removeLayer(e){let t=this.layers.get(e);t&&(t.layer.detach(),this.globe.remove(t.group),this.layers.delete(e),this.requestRender())}getLayer(e){return this.layers.get(e)?.layer}getLayerIds(){return[...this.layers.values()].sort((e,t)=>e.order-t.order).map(e=>e.layer.id)}makeContext(e){let t=this;return{group:e,overlay:this.overlay,uniforms:this.uniforms,surface:this.surfaceControl,surfaceGeometry:this.surface.geometry,get projection(){return t.projection},get mode(){return t.mode},get morph(){return t.morph},project:(e,t,n)=>this.project(e,t,n),pick:(e,t)=>this.pick(e,t),requestRender:()=>this.requestRender()}}getMode(){return this.mode}getMorph(){return this.morph}isMorphing(){return this.morphAnim!==null}setMode(e,t={}){let n=+(e===`flat`),r=e!==this.mode;this.mode=e,this.unfold=1,this.finishMorphAnimation(),r&&(this.inertia=null,this.emit(`modechange`,{mode:e}));let i=(t.animate??!0)&&this.animationsAllowed(),a=t.durationMs??this.morphDurationMs;return i&&!this.projection.unfolds&&this.morph!==n?(this.applyMorph(n),this.fadeIn(),Promise.resolve()):!i||a<=0||this.morph===n?(this.applyMorph(n),Promise.resolve()):new Promise(e=>{let t=Math.abs(n-this.morph);this.morphAnim={from:this.morph,to:n,start:-1,duration:a*t,resolve:e},this.requestRender()})}toggleMode(e={}){return this.setMode(this.mode===`flat`?`globe`:`flat`,e)}setMorph(e){this.finishMorphAnimation();let t=J(e,0,1),n=t>=.5?`flat`:`globe`;n!==this.mode&&(this.mode=n,this.emit(`modechange`,{mode:n})),this.applyMorph(t)}setUnfold(e){if(this.mode!==`flat`||!qa(this.projection.id,this.discUnfold)||!Number.isFinite(e))return;let t=J(e,0,1);if(this.interruptMotion(),this.unfold===1&&t<1){let e=this.projection.unproject(this.flat.x,this.flat.y);e&&(this.sphere.lon=e.lon,this.sphere.lat=this.clampLat(e.lat))}this.unfold=t,this.finishMorphAnimation(),this.viewChanged=!0,this.applyMorph(t)}viewMode(){return this.mode===`flat`&&this.unfold>=.5?`flat`:`globe`}turnSphereLon(e){if(this.morph>0&&this.morph<1){let t=c(this.sphere.lon-this.projection.centralLon);this.sphere.lon=a(this.projection.centralLon+J(t+e,-179.9,179.9))}else this.sphere.lon=a(this.sphere.lon+e)}turnSphere(e,t){let n=this.projection.centralLon,r={rel:c(this.sphere.lon-n),lat:this.sphere.lat};if(this.turnSphereLon(e),this.sphere.lat=this.clampLat(this.sphere.lat+t),!this.transverseBetween())return;let i=Ji(r,{rel:c(this.sphere.lon-n),lat:this.sphere.lat});this.sphere.lon=a(n+i.rel),this.sphere.lat=i.lat}fadeIn(){if(this.animationsAllowed())for(let e of[this.canvas,this.overlay])typeof e.animate==`function`&&e.animate([{opacity:0},{opacity:1}],{duration:Io,easing:`ease-out`})}applyMorph(e){e!==this.morph&&(this.morph=e,this.emit(`morph`,{t:e})),this.updateCamera(),this.requestRender()}finishMorphAnimation(){let e=this.morphAnim;e&&(this.morphAnim=null,e.resolve())}getProjection(){return this.projection}setProjection(e,t={}){let n=++this.projectionToken;this.unfold!==1&&!qa(e,this.discUnfold)&&(this.unfold=1,this.applyMorph(1));let r=(t.animate??!1)&&this.animationsAllowed()&&this.mode===`flat`&&this.unfold===1,i=t.standardParallel??this.projection.standardParallel,a=t.center??this.projection.center,o=t.extent??this.projection.extent,s=()=>new Za(e,this.centralMeridianSetting,i,a,o),c=()=>Ja(e,i,a,o)===this.projection.shapeKey,l=r&&(!Ga(e)||!this.projection.unfolds);if(!r||l)return l&&(this.finishMorphAnimation(),this.morph!==1&&this.applyMorph(1)),c()||(this.replaceProjection(s(),!0),l&&this.fadeIn()),Promise.resolve();if(c()&&this.morph===1)return Promise.resolve();let u=Math.max(0,(t.durationMs??Fo)/2),d=this.projection.unproject(this.flat.x,this.flat.y);return d&&this.morph===1&&(this.sphere.lon=d.lon,this.sphere.lat=this.clampLat(d.lat)),this.morphTo(0,u*this.morph).then(()=>{if(n===this.projectionToken&&(c()||this.replaceProjection(s(),!0,d),this.mode===`flat`&&this.unfold===1))return this.morphTo(1,u)})}morphTo(e,t){return this.finishMorphAnimation(),t<=0||this.morph===e?(this.applyMorph(e),Promise.resolve()):new Promise(n=>{this.morphAnim={from:this.morph,to:e,start:-1,duration:t,resolve:n},this.requestRender()})}getCentralMeridian(){return this.projection.centralLon}setCentralMeridian(e){let t=a(e);this.centralMeridianSetting=t,this.projection.unfolds&&t!==this.projection.centralLon&&this.replaceProjection(new Za(this.projection.id,t,this.projection.standardParallel,this.projection.center,this.projection.extent))}replaceProjection(e,t=!1,n){let r=t?n??this.projection.unproject(this.flat.x,this.flat.y):null;if(this.projection=e,r){let[t,n]=e.project(r.lon,r.lat);this.flat.x=t,this.flat.y=n}this.uniforms.uCentralLon.value=e.centralLon*H,this.surface.updateProjection(e);for(let{layer:e}of this.layers.values())e.onProjectionChange?.();this.clampFlatView(),this.updateCamera(),this.emit(`projectionchange`,{projection:e.id,centralMeridian:e.centralLon}),this.viewChanged=!0,this.requestRender()}getView(){if(this.viewMode()===`globe`)return{...this.sphere};let e=this.projection.unproject(this.flat.x,this.flat.y);return{lon:e?e.lon:this.projection.centralLon,lat:e?e.lat:0,zoom:this.flat.zoom}}flyTo(e,t={}){this.interruptMotion();let n={lon:a(e.lon),lat:this.clampLat(e.lat),zoom:J(e.zoom??this.sphere.zoom,this.globeZoomRange[0],this.globeZoomRange[1])},r=J(e.zoom??this.flat.zoom,this.flatZoomRange[0],this.flatZoomRange[1]),[i,o]=this.projection.project(e.lon,J(e.lat,-90,90)),[s,c]=this.clampFlat(i,o,r),l={x:s,y:c,zoom:r},u=(t.animate??!0)&&this.animationsAllowed(),d=t.durationMs??900;return!u||d<=0?(Object.assign(this.sphere,n),Object.assign(this.flat,l),this.afterViewChange(),Promise.resolve()):new Promise(e=>{this.viewAnim={start:-1,duration:d,sFrom:{...this.sphere},sTo:n,fFrom:{...this.flat},fTo:l,resolve:e},this.requestRender()})}setView(e){this.flyTo(e,{animate:!1})}resetView(e={}){this.interruptMotion();let t=(e.animate??!0)&&this.animationsAllowed(),n={...this.home,lat:this.clampLat(this.home.lat)},r={x:0,y:0,zoom:this.flatZoomRange[0]};return t?new Promise(t=>{this.viewAnim={start:-1,duration:e.durationMs??600,sFrom:{...this.sphere},sTo:n,fFrom:{...this.flat},fTo:r,pFrom:{...this.screenPan},pTo:{x:0,y:0},resolve:t},this.requestRender()}):(Object.assign(this.sphere,n),Object.assign(this.flat,r),this.screenPan.x=0,this.screenPan.y=0,this.afterViewChange(),Promise.resolve())}setGlobeZoomRange(e){let[t,n]=e;if(!(t>0)||!(n>=t)||t===this.globeZoomRange[0]&&n===this.globeZoomRange[1])return;this.globeZoomRange=[t,n],this.viewAnim&&(this.viewAnim.sTo.zoom=J(this.viewAnim.sTo.zoom,t,n));let r=J(this.sphere.zoom,t,n);if(r!==this.sphere.zoom){let e=this.sphere.zoom;if(this.sphere.zoom=r,this.screenPan.x!==0||this.screenPan.y!==0){let t=this.globeScreenRadius(r)/this.globeScreenRadius(e);this.screenPan.x*=t,this.screenPan.y*=t,this.clampScreenPan()}this.afterViewChange()}}setFlatZoomRange(e){let[t,n]=e;if(!(t>0)||!(n>=t)||t===this.flatZoomRange[0]&&n===this.flatZoomRange[1])return;this.flatZoomRange=[t,n],this.viewAnim&&(this.viewAnim.fTo.zoom=J(this.viewAnim.fTo.zoom,t,n));let r=J(this.flat.zoom,t,n);r!==this.flat.zoom&&(this.flat.zoom=r,this.clampFlatView(),this.afterViewChange())}getZoomRange(){return this.viewMode()===`flat`?this.flatZoomRange:this.globeZoomRange}zoomBy(e,t,n){if(e>0&&Number.isFinite(e)){if(this.viewMode()===`flat`){let r=this.flat.zoom,i=J(r*e,this.flatZoomRange[0],this.flatZoomRange[1]);if(i===r)return;if(t!==void 0&&n!==void 0){let e=this.canvas.getBoundingClientRect(),a=(t-e.left)/e.width*2-1,o=-((n-e.top)/e.height*2-1),s=this.flatHalfExtent(r),c=this.flatHalfExtent(i),l=o+2*this.flatShiftY()/this.height;this.flat.x+=a*(s.halfW-c.halfW),this.flat.y+=l*(s.halfH-c.halfH)}this.flat.zoom=i,this.clampFlatView()}else{let t=this.sphere.zoom,n=J(t*e,this.globeZoomRange[0],this.globeZoomRange[1]);if(n===t)return;if(this.sphere.zoom=n,this.screenPan.x!==0||this.screenPan.y!==0){let e=this.globeScreenRadius(n)/this.globeScreenRadius(t);this.screenPan.x*=e,this.screenPan.y*=e,this.clampScreenPan()}}this.afterViewChange()}}panScreenBy(e,t){(e!==0||t!==0)&&(this.mode===`flat`?this.panByPixels(e,t):(this.screenPan.x+=e,this.screenPan.y+=t,this.clampScreenPan(),this.afterViewChange()))}getScreenPan(){return{...this.screenPan}}setFrameOffset(e,t){let n=Number.isFinite(e)?e:0,r=Number.isFinite(t)?t:0;(n!==this.frameOffset.x||r!==this.frameOffset.y)&&(this.frameOffset.x=n,this.frameOffset.y=r,this.afterViewChange())}getFrameOffset(){return{...this.frameOffset}}setFlatInsets(e,t){let n=Number.isFinite(e)?Math.max(0,e):0,r=Number.isFinite(t)?Math.max(0,t):0;(n!==this.flatInset.top||r!==this.flatInset.bottom)&&(this.flatInset.top=n,this.flatInset.bottom=r,this.clampFlatView(),this.afterViewChange())}getFlatInsets(){return{...this.flatInset}}flatUsable(){let{top:e,bottom:t}=this.flatInset;return e===0&&t===0?1:Math.max(.5,(this.height-e-t)/Math.max(1,this.height))}flatShiftY(){let{top:e,bottom:t}=this.flatInset;if(e===0&&t===0)return 0;let n=this.flatUsable()*this.height,r=(this.height-n)/Math.max(1e-6,e+t);return(e-t)*r/2}setScreenPan(e,t){this.screenPan.x=Number.isFinite(e)?e:0,this.screenPan.y=Number.isFinite(t)?t:0,this.clampScreenPan(),this.afterViewChange()}setDragMode(e){this.input.setDragMode(e)}getDragMode(){return this.input.getDragMode()}globeScreenRadius(e){let t=Math.tan(jo*H/2),n=Math.max(1.0001,this.sphereDistance(e));return this.height*Ao(e)/(2*Math.sqrt(n*n-1)*t)}clampScreenPan(){let e=this.globeScreenRadius(this.sphere.zoom)*ko,t=Math.max(this.width/2,e),n=Math.max(this.height/2,e);this.screenPan.x=J(this.screenPan.x,-t,t),this.screenPan.y=J(this.screenPan.y,-n,n)}panByPixels(e,t){if(e===0&&t===0)return;let n=Math.tan(jo*H/2);if(this.viewMode()===`flat`){let r=2*this.flatDistance(this.flat.zoom)*n/this.height;this.flat.x-=e*r,this.flat.y+=t*r,this.clampFlatView()}else{let r=2*(this.sphereDistance(this.sphere.zoom)-1)*n/this.height/Ao(this.sphere.zoom),i=this.currentRoll()*H,a=e*Math.cos(i)+t*Math.sin(i),o=-e*Math.sin(i)+t*Math.cos(i),s=Math.max(.2,Math.cos(this.sphere.lat*H));this.turnSphere(-(a*r*Re)/s,o*r*Re)}this.afterViewChange()}panByDegrees(e,t){this.interruptMotion(),this.viewMode()===`flat`?(this.flat.x+=e*H,this.flat.y+=t*H,this.clampFlatView()):this.turnSphere(e,t),this.afterViewChange()}interruptMotion(){this.inertia=null;let e=this.viewAnim;e&&(this.viewAnim=null,e.resolve())}startInertia(e,t){if(!this.inertiaEnabled||!this.animationsAllowed())return;let n=Math.hypot(e,t);if(n<.05)return;let r=Math.min(1,Bo/n);this.inertia={vx:e*r,vy:t*r,start:-1,last:-1},this.requestRender()}setInteractive(e){this.input.setEnabled(e),e||(this.inertia=null)}setTapConfig(e){this.input.setTapConfig(e)}setLatLock(e){let t=e===null?null:J(e,-85,Lo);if(t===this.latLock||(this.latLock=t,t===null))return;let n=this.viewAnim;n?n.sTo.lat=t:this.sphere.lat!==t&&this.flyTo({lon:this.sphere.lon,lat:t,zoom:this.sphere.zoom},{durationMs:600})}getLatLock(){return this.latLock}setRoll(e,t={}){let n=J(e,-45,45);if(n===(this.rollAnim?this.rollAnim.to:this.roll))return;let r=(t.animate??!0)&&this.animationsAllowed(),i=t.durationMs??600;!r||i<=0?(this.rollAnim=null,this.roll=n,this.afterViewChange()):(this.rollAnim={from:this.roll,to:n,start:-1,duration:i},this.requestRender())}getRoll(){return this.roll}currentRoll(){return this.roll*(1-this.morph)}clampLat(e){return this.latLock??J(e,-85,Lo)}afterViewChange(){this.updateCamera(),this.viewChanged=!0,this.requestRender()}setGlobeFill(e){let t=Math.min(.98,Math.max(.3,e));Math.abs(t-this.globeFill)<1e-6||(this.globeFill=t,this.afterViewChange())}sphereDistance(e){let t=So(jo*H,this.camera.aspect,this.globeFill);return Co(Math.min(1,e),t)}flatDistance(e){return wo(jo*H,this.camera.aspect,this.projection.halfWidth,this.projection.halfHeight/this.flatUsable())/e}flatHalfExtent(e){return To(jo*H,this.camera.aspect,this.flatDistance(e))}clampFlat(e,t,n){let r=this.flatHalfExtent(n);return Eo(e,t,this.projection.halfWidth,this.projection.halfHeight,r.halfW,r.halfH*this.flatUsable())}clampFlatView(){let[e,t]=this.clampFlat(this.flat.x,this.flat.y,this.flat.zoom);this.flat.x=e,this.flat.y=t}discBetween(){return this.discUnfold&&this.projection.family===`azimuthal`&&this.morph>0&&this.morph<1}transverseBetween(){return this.projection.wrapsY&&this.morph>0&&this.morph<1}updateCamera(){let e=this.morph,t=1-e,n=-c(this.sphere.lon-this.projection.centralLon)*H,r=this.sphere.lat*H,i=this.discBetween(),a=this.transverseBetween();if(a){let e=qi(-n,r),i=this.globe.quaternion.setFromAxisAngle(No,e.roll*t);i.multiply(this.tmpQuat.setFromAxisAngle(Po,-e.tilt*t)),i.multiply(this.tmpQuat.setFromAxisAngle(Mo,e.turn*t))}else if(i){let e=this.projection.center.lat*H,i=this.globe.quaternion.setFromAxisAngle(Mo,e+(r-e)*t);i.multiply(this.tmpQuat.setFromAxisAngle(Po,n*t)),i.multiply(this.tmpQuat.setFromAxisAngle(Mo,-e))}else this.globe.rotation.set(r*t,n*t,0);this.globe.updateMatrixWorld(!0);let o=this.sphereDistance(this.sphere.zoom),s=this.flatDistance(this.flat.zoom),l=o+(s-o)*e,u=this.camera;u.position.set(this.flat.x*e,this.flat.y*e,l);let d=1+(Ao(this.sphere.zoom)-1)*t;u.zoom=d,u.rotation.set(0,0,this.currentRoll()*H),u.near=Math.max(.01,(l-t-.02)*.5),u.far=l+3.5;let f=(this.screenPan.x+this.frameOffset.x)*t,p=(this.screenPan.y+this.frameOffset.y)*t+this.flatShiftY()*e;f!==0||p!==0?u.setViewOffset(this.width,this.height,-f,-p,this.width,this.height):u.view?.enabled&&u.clearViewOffset(),u.updateProjectionMatrix(),u.updateMatrixWorld(!0),this.discMask.update(this.projection,e);let m=this.uniforms;m.uMorph.value=i?g(e,this.projection.extent):a?pe(e):e,m.uLiftCut.value=Oo(e,this.flat.zoom),m.uLimbShade.value=this.limbShade*t,m.uLight.value=this.lighting*t,this.backdrop&&this.updateBackdrop(l,t,d);let h=Math.tan(jo*H/2),_=this.height*this.pixelRatio,v=_*Ao(this.sphere.zoom)/(2*(o-1)*h),y=_/(2*s*h);m.uDashScale.value=v+(y-v)*e}updateBackdrop(e,t,n){let r=this.uniforms.uResolution.value,i=this.tmpV.set(0,0,0).project(this.camera),a=Math.tan(jo*H/2),o=Math.max(1.0001,e),s=n/(Math.sqrt(o*o-1)*a);this.backdrop.update((i.x+1)/2*r.x,(i.y+1)/2*r.y,s*r.y/2,t*t,this.pixelRatio)}setBackdropStyle(e){this.backdrop?.setStyle(e),this.requestRender()}setBackgroundColor(e){this.scene.background instanceof F?this.scene.background.set(e):this.scene.background=new F(e),this.requestRender()}pick(e,t){let n=this.morph!==0&&this.morph!==1;if(n&&this.morphAnim!==null)return null;let r=this.canvas.getBoundingClientRect();if(r.width===0||r.height===0)return null;this.tmpNdc.set((e-r.left)/r.width*2-1,-((t-r.top)/r.height*2-1)),this.raycaster.setFromCamera(this.tmpNdc,this.camera);let i=this.raycaster.ray,o=this.tmpV;if(n){let e=this.tmpQuat.copy(this.globe.quaternion).invert(),t=o.copy(i.origin).applyQuaternion(e),n=this.tmpN.copy(i.direction).applyQuaternion(e);if(this.discBetween()){let e=Yi([t.x,t.y,t.z],[n.x,n.y,n.z],this.morph,this.projection.maxRadius);return e&&this.projection.unproject(e[0],e[1])}let r=this.transverseBetween()?Ki([t.x,t.y,t.z],[n.x,n.y,n.z],this.morph):Gi([t.x,t.y,t.z],[n.x,n.y,n.z],this.morph,this.projection);return r?{lon:a(r.relLon*Re+this.projection.centralLon),lat:r.lat*Re}:null}if(this.morph===0){if(!i.intersectSphere(this.unitSphere,o))return null;o.applyQuaternion(this.tmpQuat.copy(this.globe.quaternion).invert());let e=Math.atan2(o.x,o.z)*Re,t=Math.asin(J(o.y,-1,1))*Re;return{lon:a(e+this.projection.centralLon),lat:t}}return i.intersectPlane(this.flatPlane,o)?this.projection.unproject(o.x,o.y):null}project(e,t,n=0){let r=this.projection.relativeLon(e)*H,i=t*H;this.projection.forwardRad(r,i,this.tmpFlat);let a=n*(1-this.uniforms.uLiftCut.value),[o,s]=this.tmpFlat,c=this.discBetween();c?Tt(o,s,this.morph,a,this.tmpP,this.tmpNormal):this.transverseBetween()?p(o,s,this.morph,a,this.tmpP,this.tmpNormal):ve(r,i,o,s,this.morph,a,this.tmpP,this.tmpNormal);let l=this.tmpV.set(this.tmpP[0],this.tmpP[1],this.tmpP[2]);l.applyMatrix4(this.globe.matrixWorld);let u=this.tmpN.set(this.tmpNormal[0],this.tmpNormal[1],this.tmpNormal[2]);u.applyQuaternion(this.globe.quaternion);let d=this.camera.position,f=d.x-l.x,m=d.y-l.y,h=d.z-l.z,g=(u.x*f+u.y*m+u.z*h)/Math.hypot(f,m,h),_=g>.05;if(n>.02&&this.morph===0){let e=f*f+m*m+h*h,t=-2*(d.x*f+d.y*m+d.z*h),n=d.x*d.x+d.y*d.y+d.z*d.z-1,r=t*t-4*e*n,i=r>0?(-t-Math.sqrt(r))/(2*e):-1;_=!(i>0&&i<.9999)}l.project(this.camera);let v=(l.x+1)/2*this.width,y=(1-l.y)/2*this.height,b=Math.abs(l.x)<=1&&Math.abs(l.y)<=1,x=!c&&(this.morph<.5||this.transverseBetween())||this.projection.inView(e,t);return{x:v,y,visible:_&&b&&x,facing:g}}handleTap(e,t,n){this.emit(`tap`,{lonLat:this.pick(e,t),clientX:e,clientY:t,pointerType:n})}handleDoubleTap(e,t){let n=this.pick(e,t),r=this.getZoomRange(),i=J((this.viewMode()===`flat`?this.flat.zoom:this.sphere.zoom)*2,r[0],r[1]);n?this.flyTo({lon:n.lon,lat:n.lat,zoom:i},{durationMs:350}):this.zoomBy(2)}handleHover(e,t){this.handlers.get(`hover`)?.size&&this.emit(`hover`,{lonLat:this.pick(e,t),clientX:e,clientY:t})}handleHoverEnd(){this.emit(`hoverend`,void 0)}animationsAllowed(){return!(this.lowPower||this.respectReducedMotion&&this.reducedMotionQuery?.matches)}isLowPower(){return this.lowPower}getMaxTextureSize(){return this.renderer.capabilities.maxTextureSize}setLowPower(e){e!==this.lowPower&&(this.lowPower=e,e&&(this.finishMorphAnimationAtTarget(),this.inertia=null),this.resize())}finishMorphAnimationAtTarget(){let e=this.morphAnim;e&&(this.morphAnim=null,this.applyMorph(e.to),e.resolve())}requestRender(){this.disposed||this.rafId!==0||(this.rafId=requestAnimationFrame(this.frame))}setContinuousRendering(e){this.continuous=e,e&&this.requestRender()}startFrameLog(){this.frameLog=[]}stopFrameLog(){let e=this.frameLog??[];return this.frameLog=null,e}getStats(){let e=this.renderer.info.render;return{framesRendered:this.framesRendered,lastFrameCpuMs:this.lastFrameCpuMs,drawCalls:e.calls,triangles:e.triangles,pixelRatio:this.pixelRatio,gpu:this.gpuName}}getSize(){return{width:this.width,height:this.height}}resize(){let e=this.lowPower?1:this.maxPixelRatio;this.applySize(Math.min(window.devicePixelRatio||1,e))}captureFrame(e,t){if(this.disposed||this.contextLostMessage)return null;let n=this.scene.background,r=this.backdrop?.mesh.visible??!1;try{t!==void 0&&(this.scene.background=new F(t),this.backdrop&&(this.backdrop.mesh.visible=!1)),this.applySize(e);let n=document.createElement(`canvas`);return n.width=this.canvas.width,n.height=this.canvas.height,n.getContext(`2d`)?.drawImage(this.canvas,0,0),n}finally{this.scene.background=n,this.backdrop&&(this.backdrop.mesh.visible=r),this.resize()}}applySize(e){if(this.disposed)return;let t=Math.max(1,Math.floor(this.container.clientWidth)),n=Math.max(1,Math.floor(this.container.clientHeight));this.width=t,this.height=n,this.pixelRatio=e,this.renderer.setPixelRatio(e),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.uniforms.uPixelRatio.value=e,this.renderer.getDrawingBufferSize(this.uniforms.uResolution.value),this.clampFlatView(),this.clampScreenPan(),this.updateCamera(),this.viewChanged=!0,this.renderNow(performance.now())}frame=e=>{this.rafId=0,this.disposed||this.renderNow(e)};renderNow(e){let t=performance.now(),n=!1,i=this.morphAnim;if(i){i.start<0&&(i.start=e);let t=i.duration>0?J((e-i.start)/i.duration,0,1):1,a=i.from+(i.to-i.from)*r(t);t>=1?(this.morphAnim=null,this.setMorphValue(i.to),i.resolve()):(this.setMorphValue(a),n=!0)}let o=this.viewAnim;if(o){o.start<0&&(o.start=e);let t=o.duration>0?J((e-o.start)/o.duration,0,1):1,i=r(t);this.sphere.lon=a(o.sFrom.lon+de(o.sFrom.lon,o.sTo.lon)*i),this.sphere.lat=o.sFrom.lat+(o.sTo.lat-o.sFrom.lat)*i,this.sphere.zoom=o.sFrom.zoom*(o.sTo.zoom/o.sFrom.zoom)**+i,this.flat.x=o.fFrom.x+(o.fTo.x-o.fFrom.x)*i,this.flat.y=o.fFrom.y+(o.fTo.y-o.fFrom.y)*i,this.flat.zoom=o.fFrom.zoom*(o.fTo.zoom/o.fFrom.zoom)**+i,o.pFrom&&o.pTo&&(this.screenPan.x=o.pFrom.x+(o.pTo.x-o.pFrom.x)*i,this.screenPan.y=o.pFrom.y+(o.pTo.y-o.pFrom.y)*i),this.viewChanged=!0,t>=1?(this.viewAnim=null,o.resolve()):n=!0}let s=this.rollAnim;if(s){s.start<0&&(s.start=e);let t=s.duration>0?J((e-s.start)/s.duration,0,1):1;this.roll=s.from+(s.to-s.from)*r(t),this.viewChanged=!0,t>=1?this.rollAnim=null:n=!0}let c=this.inertia;if(c){c.start<0&&(c.start=e,c.last=e);let t=Math.min(64,e-c.last);c.last=e;let r=e-c.start,i=ge(J(1-r/Ro,0,1)),a=Math.exp(-r/zo)*i,o=c.vx*a,s=c.vy*a;r>=Ro||Math.hypot(o,s)<.01?this.inertia=null:(t>0&&this.panByPixels(o*t,s*t),n=!0)}this.updateCamera();let l={time:e,morph:this.morph,mode:this.mode,width:this.width,height:this.height,pixelRatio:this.pixelRatio,animating:this.morphAnim!==null};for(let{layer:e}of this.layers.values())e.visible&&e.onFrame?.(l);this.renderer.render(this.scene,this.camera),this.framesRendered++,this.lastFrameCpuMs=performance.now()-t,this.frameLog&&this.frameLog.push(e),this.viewChanged&&(this.viewChanged=!1,this.emit(`viewchange`,this.getView())),this.emit(`frame`,l),(n||this.continuous)&&this.requestRender()}setMorphValue(e){e!==this.morph&&(this.morph=e,this.emit(`morph`,{t:e}))}onContextLost=e=>{e.preventDefault(),this.contextLostMessage||=ro(this.container,to,no),this.emit(`contextlost`,void 0)};onContextRestored=()=>{this.contextLostMessage?.remove(),this.contextLostMessage=null,this.emit(`contextrestored`,void 0),this.requestRender()};dispose(){if(!this.disposed){this.finishMorphAnimation(),this.interruptMotion();for(let e of[...this.layers.keys()])this.removeLayer(e);this.disposed=!0,this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0,this.resizeObserver.disconnect(),this.input.dispose(),this.canvas.removeEventListener(`webglcontextlost`,this.onContextLost),this.canvas.removeEventListener(`webglcontextrestored`,this.onContextRestored),this.surface.dispose(),this.discMask.dispose(),this.backdrop?.dispose(),this.renderer.dispose(),this.canvas.remove(),this.overlay.remove(),this.contextLostMessage?.remove(),this.container.classList.remove(`de-globe`),this.handlers.clear()}}},Ho=Math.PI/180;function Uo(e,t,n=2){let r=e.length,i=[];for(let t=0;t<r;t++)i.push(e[t]);if(r<=2||!(t>0))return i;let a=new Uint8Array(r);a[0]=1,a[r-1]=1;let o=[0];for(let t=1;t<r;t++)Math.abs(e[t][0]-e[t-1][0])>180&&(a[t-1]=1,a[t]=1,o.push(t-1,t));o.push(r-1);let s=[];for(let e=0;e+1<o.length;e+=2)o[e+1]-o[e]>=2&&s.push(o[e],o[e+1]);for(;s.length>0;){let r=s.pop(),i=s.pop();if(r-i<2)continue;let o=e[i],c=e[r],l=Math.cos((o[1]+c[1])/2*Ho),u=(c[0]-o[0])*l,d=c[1]-o[1],f=u*u+d*d,p=-1,m=-1;for(let t=i+1;t<r;t++){let n=e[t],r=(n[0]-o[0])*l,i=n[1]-o[1],a;if(f===0)a=Math.hypot(r,i);else{let e=Math.max(0,Math.min(1,(r*u+i*d)/f));a=Math.hypot(r-e*u,i-e*d)}a>p&&(p=a,m=t)}if(p<=t){if(f<=n*n)continue;m=i+r>>1}a[m]=1,s.push(i,m,m,r)}return i.filter((e,t)=>a[t]===1)}var Wo=[`ocean`,`continent`,`terrain`,`country`,`river`],Y={basicControls:5,advancedControls:2,segments:4,segmentChars:4,tabLabelChars:6,tabBadgeChars:2,cardLineChars:6,scenes:5,topics:8,lecturePoints:3,lecturePointChars:18,stepQuestionChars:44,stepTitleChars:12,modelNoteSentences:3,openLayers:10,layerLabelChars:5,layerTagChars:2,presets:6},Go=[`ideal`,`jan`,`jul`];function Ko(e){return Array.from(e).length}function qo(e){return e.type===`viewSwitch`?`view`:e.id}function Jo(e){return{view:e.view,season:e.season,advanced:e.advanced,mode:e.mode,step:e.step,controls:e.controls,...e.layers?{layers:e.layers}:{},projection:e.projection,projectionCenter:e.projectionCenter}}function Yo(e){return(e?.layers?.length??0)>0}function Xo(e,t){return e.layers?.find(e=>e.id===t)}function Zo(e,t){return(e.layers??[]).filter(e=>!e.when||e.when(t))}function Qo(e,t){let n=t??[];for(let t=n.length-1;t>=0;t--){let r=Xo(e,n[t]);if(r)return r}return null}function $o(e,t,n){let r=e.layers??[],i=new Set(r.map(e=>e.id)),a=[];for(let e of t)i.has(e)&&(a=[...a.filter(t=>t!==e),e]);let o=e=>r.find(t=>t.id===e),s=a[a.length-1];a=s!==void 0&&o(s).exclusive?[s]:a.filter(e=>!o(e).exclusive);let c=[];for(let e=a.length-1;e>=0;e--){let t=a[e];c.some(e=>o(e).excludes?.includes(t)===!0||o(t).excludes?.includes(e)===!0)||c.unshift(t)}a=c;let l=[];for(let e of a){for(let t of o(e).requires??[])i.has(t)&&!l.includes(t)&&!a.includes(t)&&l.push(t);l.includes(e)||l.push(e)}a=l;let u=n;for(let e=a.length-1;e>=0;e--){let t=o(a[e]).seasons;if(t&&t.length!==0){u!==null&&t.includes(u)||(u=t[0]);break}}return a=a.filter(e=>{let t=o(e).seasons;return!t||u===null||t.includes(u)}),a=a.filter(e=>(o(e).requires??[]).every(e=>a.includes(e))),{layers:a,season:u}}function es(e,t,n){return t.filter(t=>t!==n&&!(Xo(e,t)?.requires??[]).includes(n))}function ts(e,t,n){return Zo(e,n).filter(e=>t.includes(e.id)).length}function ns(e,t,n){let r=t.layers??[];if(r.includes(n))return!0;let i=is(e,t,n,!0).layers??r;return ts(e,i,{...Jo(t),layers:i})<=Y.openLayers}function rs(e,t,n){let r=[...t];for(;ts(e,r,n)>Y.openLayers;){let t=new Set(Zo(e,n).map(e=>e.id));r=es(e,r,r.find(e=>t.has(e)))}return r}function is(e,t,n,r){if(!Xo(e,n))return{};let i=t.layers??[],a;a=r?[...i.filter(e=>e!==n),n]:es(e,i,n);let o=$o(e,a,t.season),s={layers:o.layers};return o.season!==t.season&&(s.season=o.season),s}function as(e,t,n){let r=$o(e,n.layers,n.season??t.season),i={layers:r.layers};return r.season!==t.season&&(i.season=r.season),i}function os(e){let t=[],n=new Set,r;for(let i of e)if(i){i.footnote&&(r=i.footnote);for(let e of i.groups){let r=t.find(t=>t.title===e.title);r||(r={title:e.title,rows:[]},t.push(r));for(let t of e.rows)n.has(t.key)||(n.add(t.key),r.rows.push(t))}}let i=t.filter(e=>e.rows.length>0);return r?{groups:i,footnote:r}:{groups:i}}function ss(e,t){return e?.offGlobe?.(t)===!0}function cs(e,t,n,r){return!e?.zoomHandler||!n||!ss(e,t)?!1:e.zoomHandler(n,r)===!0}function ls(e,t){return(t??[]).some(t=>Xo(e,t)?.animated===!0)}function us(e,t){return(e.views??[]).filter(e=>t||(e.tier??`basic`)===`basic`)}function ds(e,t){return(e.views??[]).find(e=>e.id===t)??null}function fs(e,t,n){return(ds(e,t)?.steps??e.guide??[]).filter(e=>n||(e.tier??`basic`)===`basic`)}function ps(e,t){return!ds(e,t)?.steps&&(e.guide?.length??0)>0}function ms(e,t){let n=(e.controls??[]).filter(e=>e.hidden||e.type!==`viewSwitch`&&e.views&&(t.view===null||!e.views.includes(t.view))?!1:t.advanced||(e.tier??`basic`)===`basic`);return[...n.filter(e=>(e.tier??`basic`)===`basic`),...n.filter(e=>e.tier===`advanced`)]}function hs(e,t,n){return t.type===`viewSwitch`?us(e,n.advanced).map(e=>({value:e.id,label:e.label,...e.short?{short:e.short}:{}})):t.type===`segmented`||t.type===`select`?t.options.filter(e=>!e.when||e.when(n)):[]}function gs(e,t){return!e.enabled||e.enabled(t)}function _s(e){switch(e.type){case`segmented`:case`select`:case`toggle`:case`playPause`:case`slider`:return e.default;default:return}}function vs(e,t,n,r){switch(t.type){case`toggle`:case`playPause`:return typeof n==`boolean`?n:t.default;case`slider`:{if(typeof n!=`number`||!Number.isFinite(n))return t.default;let e=Math.min(t.max,Math.max(t.min,n)),r=t.min+Math.round((e-t.min)/t.step)*t.step;return Number(Math.min(t.max,r).toFixed(6))}case`segmented`:case`select`:{let i=hs(e,t,r);return typeof n==`string`&&i.some(e=>e.value===n)?n:i.some(e=>e.value===t.default)?t.default:i[0]?.value??t.default}default:return}}function ys(e,t,n){let r=ds(e,t),i=fs(e,t,n).length;return Math.min(i,Math.max(0,r?.initialStep??0))}function bs(e,t,n=!1){return ys(e,t,n)}function xs(e){let t=us(e,!1),n=t.find(t=>t.id===e.defaultView)?.id??t[0]?.id??null;return Ss(e,{view:n,season:null,controls:{},layers:Yo(e)?[...e.defaultLayers??[]]:null,advanced:!1,step:ys(e,n,!1),stepAsking:!1})}function Ss(e,t,n=`explore`){let r=Yo(e),i=r?t.layers??null:null,a=t.step,o=t.season;if(r&&i===null){let n=typeof t.view==`string`&&e.legacyLayers?e.legacyLayers({view:t.view,step:Number.isInteger(t.step)?t.step:0,advanced:t.advanced===!0,season:t.season??null,controls:t.controls??{}}):null;n?(i=n.layers,a=n.step,o=t.season??n.season??null):i=[...e.defaultLayers??[]]}let s=!r&&t.advanced===!0,c=us(e,s),l=null;c.length>0&&(l=c.find(e=>e.id===t.view)?.id??c.find(t=>t.id===e.defaultView)?.id??c[0].id);let u=fs(e,l,s).length,d=Number.isInteger(a)?a:0;d=Math.min(u,Math.max(0,d));let f=t.stepAsking===!0&&n===`lecture`&&d<u,p=null,m={},h=()=>({view:l,season:p,advanced:s,mode:n,step:d,controls:m,...i?{layers:i}:{}});for(let n of e.controls??[]){if(n.type===`viewSwitch`||n.type===`button`)continue;let r=s||(n.tier??`basic`)===`basic`,i=n.id===`season`?o:(t.controls??{})[n.id],a=r?vs(e,n,i,h()):vs(e,n,_s(n),h());a!==void 0&&(n.id===`season`?p=Go.includes(a)?a:null:m[n.id]=a)}let g=null;if(r){let t=$o(e,i??[],p);g=t.layers;let n=(e.controls??[]).find(e=>e.type!==`viewSwitch`&&e.id===`season`);t.season!==p&&n&&hs(e,n,h()).some(e=>e.value===t.season)&&(p=t.season),g=rs(e,g,{...h(),layers:g})}return{view:l,season:p,controls:m,layers:g,advanced:s,step:d,stepAsking:f}}function Cs(e,t){return t.type===`viewSwitch`?e.view:t.type===`button`?null:t.id===`season`?e.season:e.controls[t.id]??t.default}function ws(e,t,n,r){if(n.type===`button`)return{};if(n.type===`viewSwitch`){let n=us(e,t.advanced).find(e=>e.id===r);return!n||n.id===t.view?{}:{view:n.id,step:ys(e,n.id,t.advanced),stepAsking:!1,selection:null}}let i=vs(e,n,r,Jo(t));if(i===void 0)return{};if(n.id===`season`){if(Yo(e)&&t.layers){let n=i,r=$o(e,t.layers.filter(t=>{let r=Xo(e,t)?.seasons;return!r||r.includes(n)}),n).layers;return r.length===t.layers.length?{season:n}:{season:n,layers:r}}return{season:i}}return{controls:{...t.controls,[n.id]:i}}}function Ts(e,t){if(e.lectureTitle)return e.lectureTitle(t);let n=[],r=ds(e,t.view);if(Yo(e)&&t.layers){let r=t.layers.map(t=>Xo(e,t)?.label).filter(Boolean);n.push(r.length>0?r.join(`＋`):`沒有開啟圖層`)}else n.push(r?r.label:e.title);let i=(e.controls??[]).find(e=>e.type===`segmented`&&e.id===`season`);if(i&&i.type===`segmented`&&t.season){let e=i.options.find(e=>e.value===t.season)?.label;e&&n.push(e)}return n.join(`・`)}function Es(e){let t=[],n=n=>{t.push(`主題「${e.id}」：${n}`)};/^[a-z][a-z0-9-]{0,23}$/.test(e.id)||n(`代號只能用小寫英數與連字號，至多 24 個字元`),(!Number.isInteger(e.order)||e.order<1||e.order>Y.topics)&&n(`順序必須是 1 到 ${Y.topics} 的整數`),Ko(e.tabLabel)>Y.tabLabelChars&&n(`分頁名稱「${e.tabLabel}」超過 ${Y.tabLabelChars} 個字`),e.tabBadge!==void 0&&Ko(e.tabBadge)>Y.tabBadgeChars&&n(`分頁小標籤「${e.tabBadge}」超過 ${Y.tabBadgeChars} 個字`);for(let t of e.cardLines)Ko(t)>Y.cardLineChars&&n(`主題選單卡片的一行「${t}」超過 ${Y.cardLineChars} 個字`);let r=e.views??[],i=new Set;for(let e of r){i.has(e.id)&&n(`檢視代號「${e.id}」重複`),i.add(e.id),Ko(e.label)>Y.segmentChars&&n(`檢視名稱「${e.label}」超過 ${Y.segmentChars} 個字`),e.short!==void 0&&Ko(e.short)>Ko(e.label)&&n(`檢視「${e.label}」的短名稱「${e.short}」比原名長`);for(let t of e.steps??[])Ko(t.question)>Y.stepQuestionChars&&n(`分步揭示的提問超過 ${Y.stepQuestionChars} 個字：「${t.question}」`),Ko(t.title)>Y.stepTitleChars&&n(`分步揭示的層名超過 ${Y.stepTitleChars} 個字：「${t.title}」`)}e.defaultView!==void 0&&!i.has(e.defaultView)&&n(`預設檢視「${e.defaultView}」不存在`);let a=r.find(t=>t.id===e.defaultView)??r[0];a&&a.tier===`advanced`&&n(`預設檢視不可以是進階檢視`);let o=e.controls??[],s=new Set,c=0;for(let e of o){let t=qo(e);if(s.has(t)&&n(`控制項代號「${t}」重複`),s.add(t),e.type===`viewSwitch`)c++,r.length===0&&n(`宣告了檢視切換，卻沒有宣告任何檢視`);else{/^[A-Za-z][A-Za-z0-9]{0,23}$/.test(e.id)||n(`控制項代號「${e.id}」只能用英數，至多 24 個字元`),e.id===`view`&&n("`view` 是保留字，檢視切換請用 viewSwitch 型態");for(let t of e.views??[])i.has(t)||n(`控制項「${e.label}」指定了不存在的檢視「${t}」`);if(e.type===`segmented`||e.type===`select`){if(e.options.some(t=>t.value===e.default)||n(`控制項「${e.label}」的預設值「${e.default}」不在選項裡`),e.id===`season`)for(let t of e.options)Go.includes(t.value)||n(`季節的選項「${t.value}」必須是 ideal、jan 或 jul`)}else e.id===`season`&&n(`季節控制項必須是分段或下拉`);if(e.type===`segmented`)for(let t of e.options)Ko(t.label)>Y.segmentChars&&n(`控制項「${e.label}」的分段「${t.label}」超過 ${Y.segmentChars} 個字`),t.short!==void 0&&Ko(t.short)>Ko(t.label)&&n(`控制項「${e.label}」的分段「${t.label}」的短名稱比原名長`);e.type===`slider`&&!(e.max>e.min&&e.step>0)&&n(`滑桿「${e.label}」的範圍或間隔不正確`),e.hidden&&(e.type===`button`&&n(`按鈕「${e.label}」不可以是隱藏控制項（隱藏控制項只用來存狀態）`),e.tier===`advanced`&&n(`隱藏控制項「${e.label}」不可以是進階層（進階關閉時會回到預設值）`))}}for(let e of o)e.type===`viewSwitch`&&e.hidden&&n(`檢視切換不可以是隱藏控制項`);c>1&&n(`檢視切換最多一個`);let l=r.length>0?r.map(e=>e.id):[null];for(let t of l){let r=t===null?``:`檢視「${ds(e,t)?.label??t}」`;for(let i of[!1,!0]){let a={view:t,season:null,advanced:i,mode:`explore`,step:0,controls:{}},o=ms(e,a),s=o.filter(e=>(e.tier??`basic`)===`basic`).length,c=o.filter(e=>e.tier===`advanced`).length;!i&&s>Y.basicControls&&n(`${r}有 ${s} 個基本控制項，上限 ${Y.basicControls}`),i&&c>Y.advancedControls&&n(`${r}有 ${c} 個進階控制項，上限 ${Y.advancedControls}`);for(let t of o){if(t.type!==`segmented`&&t.type!==`viewSwitch`)continue;let o=hs(e,t,a).length,s=Y.segments;o>s&&n(`${r}的分段控制「${t.label}」${i?`（進階開啟）`:``}有 ${o} 段，上限 ${s}`)}}}let u=e.layers??[],d=new Set;for(let e of u)/^[a-z][a-z0-9]{0,15}$/.test(e.id)||n(`圖層代號「${e.id}」只能用小寫英數，至多 16 個字元`),d.has(e.id)&&n(`圖層代號「${e.id}」重複`),d.add(e.id),Ko(e.label)>Y.layerLabelChars&&n(`圖層名稱「${e.label}」超過 ${Y.layerLabelChars} 個字`),e.tag!==void 0&&Ko(e.tag)>Y.layerTagChars&&n(`圖層「${e.label}」的標籤「${e.tag}」超過 ${Y.layerTagChars} 個字`),e.group.trim()===``&&n(`圖層「${e.label}」沒有分組`),/^#[0-9a-f]{6}$/i.test(e.color)||n(`圖層「${e.label}」的代表色不是 #rrggbb`);let f=(e,t)=>{d.has(e)||n(`${t}指定了不存在的圖層「${e}」`)};for(let e of u){for(let t of e.requires??[])f(t,`圖層「${e.label}」的 requires `);for(let t of e.excludes??[])f(t,`圖層「${e.label}」的 excludes `);for(let t of e.crowds??[])f(t,`圖層「${e.label}」的 crowds `);for(let t of e.seasons??[])Go.includes(t)||n(`圖層「${e.label}」的季節「${t}」必須是 ideal、jan 或 jul`)}let p=(e,t)=>{(e?.length??0)>Y.openLayers&&n(`${t}同時開 ${e.length} 個圖層，上限 ${Y.openLayers}`)};p(e.defaultLayers,`預設圖層`);for(let t of e.presets??[])p(t.layers,`常用組合「${t.label}」`);for(let t of e.guide??[])p(t.layers,`逐步引導「${t.title}」`);for(let t of e.defaultLayers??[])f(t,`預設圖層`);let m=e.presets??[];m.length>Y.presets&&n(`有 ${m.length} 個常用組合，上限 ${Y.presets}`);for(let e of m)for(let t of e.layers)f(t,`常用組合「${e.label}」`);for(let t of e.guide??[]){for(let e of t.layers??[])f(e,`逐步引導「${t.title}」`);Ko(t.question)>Y.stepQuestionChars&&n(`逐步引導的提問超過 ${Y.stepQuestionChars} 個字：「${t.question}」`),Ko(t.title)>Y.stepTitleChars&&n(`逐步引導的步驟名稱超過 ${Y.stepTitleChars} 個字：「${t.title}」`)}(e.guide?.length??0)>0&&u.length===0&&n(`宣告了逐步引導，卻沒有宣告圖層`);let h=e.scenes??[];h.length>Y.scenes&&n(`有 ${h.length} 個場景，上限 ${Y.scenes}（另有框架自動加的「回到初始畫面」）`);for(let e of h){e.patch.view!==void 0&&e.patch.view!==null&&!i.has(e.patch.view)&&n(`場景「${e.label}」指定了不存在的檢視「${e.patch.view}」`);for(let t of e.patch.layers??[])f(t,`場景「${e.label}」`)}return t}var Ds=[`explore`,`lecture`],Os=[`globe`,`flat`],ks=[`default`,`fine`],As=[`atlas`,`satellite`],js=[`pacific`,`atlantic`],Ms=[`mercator`,`robinson`,`cylindricalEqualArea`,`equalEarth`,`equirectangular`],Ns=[`azimuthalEquidistant`],Ps=Object.freeze({lon:0,lat:90}),Fs=[Ps,Ea],Is=[180,150],Ls=[0,30,45],Rs=[`all`,`noNames`,`noNamesNoColors`],zs=[`tasks`,`info`],Bs={maxLat:85,minZoom:.8,maxZoom:80},Vs=/^[A-Za-z0-9][A-Za-z0-9:._-]{0,63}$/,Hs=[`open`,`closed`];function Us(e,t){return typeof t==`boolean`?t?`open`:`closed`:Hs.includes(e)?e:null}function Ws(e=`explore`){return{topic:null,view:null,season:null,controls:{},layers:null,advanced:!1,step:0,stepAsking:!1,mode:e,globe:`globe`,basemap:`atlas`,mapCenter:`pacific`,projection:null,standardParallel:30,projectionCenter:Ps,projectionExtent:180,distanceRings:!0,labels:`all`,graticule:!0,graticuleDensity:`default`,placeLabels:[],camera:null,highContrast:!1,reduceMotion:!1,railPin:null,panelPin:null,sidebarTab:`tasks`,infoPage:0,selection:null,task:null}}var Gs={view:null,season:null,controls:{},layers:null,advanced:!1,step:0,stepAsking:!1};function Ks(e,t,n){return t.includes(e)?e:n}function qs(e){let t=((e+180)%360+360)%360-180;return t===-180?180:t}var Js=Object.freeze({lon:0,lat:-90});function Ys(e){let t=Math.round(e*100)/100;return t===0?0:t}function Xs(e){if(typeof e!=`object`||!e)return Ps;let{lon:t,lat:n}=e;if(typeof t!=`number`||typeof n!=`number`||!Number.isFinite(t)||!Number.isFinite(n)||Math.abs(n)>90)return Ps;let r=(e,t)=>Fs.find(n=>Math.abs(n.lat-e)<1e-6&&Math.abs(qs(n.lon-t))<1e-6),i=r(n,qs(t));if(i)return i;let a=Ys(n);if(a>89)return Ps;if(a<-89)return Js;let o=Ys(qs(t));return o<=-180&&(o=180),r(a,o)??Object.freeze({lon:o,lat:a})}function Zs(e){if(typeof e!=`object`||!e)return null;let{lon:t,lat:n,zoom:r}=e;return typeof t!=`number`||typeof n!=`number`||typeof r!=`number`||!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r)?null:{lon:qs(t),lat:Math.min(Bs.maxLat,Math.max(-Bs.maxLat,n)),zoom:Math.min(Ba()?tt:Bs.maxZoom,Math.max(Bs.minZoom,r))}}function Qs(e){if(!Array.isArray(e))return[];let t={cont:`continent`,terr:`terrain`},n=new Set;for(let r of e){if(typeof r!=`string`)continue;let e=t[r]??r;Wo.includes(e)&&n.add(e)}return Wo.filter(e=>n.has(e))}function $s(e){return typeof e==`string`&&Vs.test(e)?e:null}function ec(e,t){let n=Ks(e.mode,Ds,`explore`),r=typeof e.topic==`string`?t.get(e.topic):void 0,i=r&&r.status===`available`?r:void 0,a=i?Ss(i,{view:typeof e.view==`string`?e.view:null,season:e.season??null,controls:typeof e.controls==`object`&&e.controls!==null?e.controls:{},layers:Array.isArray(e.layers)?e.layers.filter(e=>typeof e==`string`):null,advanced:e.advanced===!0,step:e.step,stepAsking:e.stepAsking===!0},n):Gs,o=Number.isInteger(e.infoPage)&&e.infoPage>=0?Math.min(e.infoPage,99):0;return{topic:i?i.id:null,...a,mode:n,globe:Ks(e.globe,Os,`globe`),basemap:Ks(e.basemap,As,`atlas`),mapCenter:Ks(e.mapCenter,js,`pacific`),projection:Ms.includes(e.projection)||Ns.includes(e.projection)||e.projection===`transverseMercator`&&Ba()?e.projection:null,standardParallel:Ks(e.standardParallel,Ls,30),projectionCenter:Xs(e.projectionCenter),projectionExtent:Ks(e.projectionExtent,Is,180),distanceRings:e.distanceRings!==!1,labels:Ks(e.labels,Rs,`all`),graticule:e.graticule!==!1,graticuleDensity:Ks(e.graticuleDensity,ks,`default`),placeLabels:Qs(e.placeLabels),camera:Zs(e.camera),highContrast:e.highContrast===!0,reduceMotion:e.reduceMotion===!0,railPin:Us(e.railPin),panelPin:Us(e.panelPin,e.sidebarOpen),sidebarTab:Ks(e.sidebarTab,zs,`tasks`),infoPage:o,selection:$s(e.selection),task:$s(e.task)}}function tc(e,t,n,r){let i=t===null?void 0:n.get(t),a=i&&i.status===`available`?r??xs(i):Gs;return ec({...e,...a,topic:t,infoPage:0,selection:null,task:null},n)}function nc(e,t){return Object.keys(e).filter(n=>{let r=e[n],i=t[n];return r===i?!1:typeof r==`object`&&typeof i==`object`&&r!==null&&i!==null?JSON.stringify(r)!==JSON.stringify(i):!0})}var rc=2e3,ic=`x.`,ac={all:`0`,noNames:`1`,noNamesNoColors:`2`},oc={equalEarth:`e`,robinson:`r`,cylindricalEqualArea:`c`,equirectangular:`q`,mercator:`m`,azimuthalEquidistant:`a`,transverseMercator:`t`};function sc(e){return`${uc(e.lat,4)},${uc(e.lon,4)}`}function cc(e){let t=/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/.exec(e);if(!t)return null;let n=Number(t[1]),r=Number(t[2]);return!Number.isFinite(n)||!Number.isFinite(r)||Math.abs(n)>90||Math.abs(r)>180?null:{lat:n,lon:r}}function lc(e,t){return e.lat===t.lat&&e.lon===t.lon}function uc(e,t){return String(Number(e.toFixed(t)))}function dc(e){return typeof e==`boolean`?e?`1`:`0`:String(e)}function fc(e,t){switch(e.type){case`toggle`:case`playPause`:return t===`1`||t!==`0`&&void 0;case`slider`:{let e=Number(t);return t.trim()!==``&&Number.isFinite(e)?e:void 0}case`segmented`:case`select`:return t;default:return}}function pc(e,t){let n=new URLSearchParams,r=e.topic===null?void 0:t.get(e.topic);if(r&&r.status===`available`&&Yo(r)){n.set(`t`,r.id);let t=xs(r);e.view!==null&&e.view!==t.view&&n.set(`v`,e.view);let i=e.layers??[];i.join(`,`)!==(t.layers??[]).join(`,`)&&n.set(`ly`,i.join(`,`)),e.season!==null&&e.season!==t.season&&n.set(`s`,e.season),e.step>0&&n.set(`st`,String(e.step)),e.stepAsking&&n.set(`q`,`1`);for(let i of r.controls??[]){let r=qo(i);if(r===`view`||r===`season`||i.type===`button`)continue;let a=e.controls[r];a!==void 0&&a!==t.controls[r]&&n.set(ic+r,dc(a))}}else if(r&&r.status===`available`){n.set(`t`,r.id);let t=xs(r);e.view!==null&&e.view!==t.view&&n.set(`v`,e.view),e.advanced&&n.set(`a`,`1`);let i=Ss(r,{view:e.view,season:null,controls:{},layers:null,advanced:e.advanced,step:bs(r,e.view,e.advanced),stepAsking:!1},e.mode);e.season!==null&&e.season!==i.season&&n.set(`s`,e.season),e.step!==i.step&&n.set(`st`,String(e.step)),e.stepAsking&&n.set(`q`,`1`);for(let t of r.controls??[]){let r=qo(t);if(r===`view`||r===`season`||t.type===`button`)continue;let a=e.controls[r];a!==void 0&&a!==i.controls[r]&&n.set(ic+r,dc(a))}}if(e.mode===`lecture`&&n.set(`m`,`l`),e.globe===`flat`?n.set(`g`,`f`):r?.status===`available`&&r.engine?.flatOnEnter&&n.set(`g`,`g`),e.mapCenter===`atlantic`&&n.set(`mc`,`a`),e.projection&&n.set(`pj`,oc[e.projection]),e.standardParallel!==30&&n.set(`ps`,String(e.standardParallel)),lc(e.projectionCenter,Ps)||n.set(`pc`,sc(e.projectionCenter)),e.projectionExtent!==180&&n.set(`pr`,String(e.projectionExtent)),e.distanceRings||n.set(`dr`,`0`),e.labels!==`all`&&n.set(`l`,ac[e.labels]),e.graticule||n.set(`gr`,`0`),e.graticuleDensity===`fine`&&n.set(`gd`,`f`),e.placeLabels.length>0&&n.set(`pn`,e.placeLabels.join(`,`)),e.camera){let t=e.camera,r=t.zoom>Bs.maxZoom?4:1;n.set(`c`,`${uc(t.lon,r)},${uc(t.lat,r)},${uc(t.zoom,2)}`)}return e.highContrast&&n.set(`hc`,`1`),e.railPin!==null&&n.set(`rl`,e.railPin===`open`?`1`:`0`),e.panelPin!==null&&n.set(`sb`,e.panelPin===`open`?`1`:`0`),e.sidebarTab===`info`&&n.set(`tab`,`i`),e.infoPage>0&&n.set(`p`,String(e.infoPage)),e.selection&&n.set(`o`,e.selection),e.task&&n.set(`k`,e.task),n.toString().replace(/%2C/g,`,`).replace(/%3A/g,`:`)}function mc(e){if(!e)return null;let t=e.split(`,`);if(t.length!==3||t.some(e=>e.trim()===``))return null;let[n,r,i]=t.map(Number);return Zs({lon:n,lat:r,zoom:i})}function hc(e){return e.split(`,`).map(e=>e.trim()).filter(e=>/^[a-z][a-z0-9]{0,15}$/.test(e)).slice(0,40)}function gc(e){if(e!==null&&/^\d{1,3}$/.test(e))return Number(e)}function _c(e,t,n){let r=e.startsWith(`#`)?e.slice(1):e;if(r===``||r.length>rc)return ec(n,t);let i;try{i=new URLSearchParams(r)}catch{return ec(n,t)}let a={...n},o=i.get(`m`);(o===`l`||o===`e`)&&(a.mode=o===`l`?`lecture`:`explore`,a.railPin=null,a.panelPin=null);let s=i.get(`g`);(s===`f`||s===`g`)&&(a.globe=s===`f`?`flat`:`globe`),i.has(`b`)&&(a.basemap=`atlas`);let c=i.get(`mc`);(c===`a`||c===`p`)&&(a.mapCenter=c===`a`?`atlantic`:`pacific`);let l=i.get(`pj`);if(l!==null){let e=Object.keys(oc).find(e=>oc[e]===l);e&&(e!==`transverseMercator`||Ba())&&(a.projection=e)}let u=i.get(`ps`);if(u!==null){let e=Ls.find(e=>String(e)===u);e!==void 0&&(a.standardParallel=e)}let d=i.get(`pc`);if(d!==null){let e=cc(d);a.projectionCenter=e?Xs(e):Ps}let f=i.get(`pr`);f!==null&&(a.projectionExtent=Is.find(e=>String(e)===f)??180);let p=i.get(`dr`);(p===`0`||p===`1`)&&(a.distanceRings=p===`1`);let m=i.get(`l`);m===`0`?a.labels=`all`:m===`1`?a.labels=`noNames`:m===`2`&&(a.labels=`noNamesNoColors`);let h=i.get(`gr`);(h===`0`||h===`1`)&&(a.graticule=h===`1`);let g=i.get(`gd`);(g===`f`||g===`d`)&&(a.graticuleDensity=g===`f`?`fine`:`default`);let _=i.get(`pn`);_!==null&&(a.placeLabels=Qs(_.split(`,`).map(e=>e.trim()).slice(0,8)));let v=mc(i.get(`c`));v&&(a.camera=v);let y=i.get(`hc`);(y===`1`||y===`0`)&&(a.highContrast=y===`1`);let b=i.get(`sb`);(b===`1`||b===`0`)&&(a.panelPin=b===`1`?`open`:`closed`);let x=i.get(`rl`);(x===`1`||x===`0`)&&(a.railPin=x===`1`?`open`:`closed`);let S=i.get(`tab`);(S===`i`||S===`t`)&&(a.sidebarTab=S===`i`?`info`:`tasks`),a.infoPage=gc(i.get(`p`))??0,a.selection=$s(i.get(`o`)),a.task=$s(i.get(`k`));let C=i.get(`t`),w=C===null?void 0:t.get(C);if(!w||w.status!==`available`)return a.topic=null,ec(a,t);a.topic=w.id,w.engine?.flatOnEnter&&!i.has(`g`)&&!i.has(`pj`)&&!i.has(`c`)&&(a.globe=`flat`),a.advanced=i.get(`a`)===`1`,a.view=i.get(`v`),a.season=i.get(`s`)??null;let T={};for(let e of w.controls??[]){let t=qo(e);if(t===`view`||t===`season`)continue;let n=i.get(ic+t);if(n===null)continue;let r=fc(e,n);r!==void 0&&(T[t]=r)}if(a.controls=T,a.step=0,a.stepAsking=!1,Yo(w)){let e=i.get(`ly`)??(m!==null&&!/^[0-2]$/.test(m)?m:null);if(a.layers=e===null?null:hc(e),a.layers===null){let e={...T};for(let[t,n]of i){let r=t.startsWith(ic)?t.slice(2):``;/^[A-Za-z][A-Za-z0-9]{0,23}$/.test(r)&&!(r in e)&&(e[r]=n)}a.controls=e}return a.step=gc(i.get(`st`))??0,a.stepAsking=i.get(`q`)===`1`,ec(a,t)}let E=ec(a,t),D=gc(i.get(`st`));return ec({...E,step:D??bs(w,E.view,E.advanced),stepAsking:i.get(`q`)===`1`},t)}function vc(e,t){return{...e,mode:`explore`,stepAsking:!1,highContrast:!1,reduceMotion:!1,railPin:null,panelPin:null,sidebarTab:t?`tasks`:e.sidebarTab,infoPage:0,task:$s(t)}}var yc=class{topics;state;listeners=new Set;memory=new Map;globeBeforeFlat=null;constructor(e,t){this.topics=e,this.state=ec(t,e)}getState(){return this.state}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}watch(e,t){return this.subscribe(n=>{e.some(e=>n.changed.has(e))&&t(n)})}replace(e,t=`url`){let n=ec(e,this.topics);this.flatOnEnter(n.topic)?this.flatOnEnter(this.state.topic)||(this.globeBeforeFlat=this.state.globe):this.globeBeforeFlat=null,this.commit(n,t)}update(e,t=`ui`){let n=this.state;e.topic!==void 0&&e.topic!==n.topic&&(n=this.switchTopic(n,e.topic));let r={...n,...e,topic:n.topic},i=r.topic===null?void 0:this.topics.get(r.topic),a=Yo(i);if(a&&typeof e.view==`string`&&e.layers===void 0?(r.layers=null,e.step===void 0&&(r.step=0),r.stepAsking=!1):e.view!==void 0&&e.view!==n.view&&e.step===void 0&&i&&(r.step=bs(i,e.view,r.advanced),r.stepAsking=!1),i&&a&&ps(i,r.view)&&e.step!==void 0&&e.step!==n.step&&e.step>0&&e.layers===void 0&&r.layers!==null){let t=fs(i,r.view,r.advanced)[e.step-1];t?.layers&&(r.layers=[...t.layers]);let n=i.guideStepPatch?.(e.step,r);if(n){let e={...n};delete e.topic,delete e.step,delete e.stepAsking,delete e.layers,delete e.mode,Object.assign(r,e)}}this.commit(ec(r,this.topics),t)}setLayer(e,t){let n=this.currentTopic();if(!n||!Yo(n)||t&&!ns(n,this.state,e))return;let r=is(n,this.state,e,t);Object.keys(r).length>0&&this.update(r)}applyPreset(e){let t=this.currentTopic();t&&Yo(t)&&this.update(as(t,this.state,e))}clearLayers(){this.state.layers&&this.state.layers.length>0&&this.update({layers:[]})}startGuide(e={}){let t=this.currentTopic();t&&ps(t,this.state.view)&&(this.state.step>0||(this.state.mode===`lecture`?this.update({...e,stepAsking:!0}):this.update({...e,step:1,stepAsking:!1})))}endGuide(){(this.state.step>0||this.state.stepAsking)&&this.update({step:0,stepAsking:!1})}setTopic(e,t=`ui`){if(e!==this.state.topic){if(e!==null){let t=this.topics.get(e);if(!t||t.status!==`available`)return}this.commit(this.switchTopic(this.state,e),t)}}switchTopic(e,t){e.topic!==null&&this.memory.set(e.topic,{view:e.view,season:e.season,controls:e.controls,layers:e.layers,advanced:e.advanced,step:e.step,stepAsking:e.stepAsking});let n=t===null?void 0:this.memory.get(t),r=tc(e,t,this.topics,n),i=r.globe;return this.flatOnEnter(e.topic)&&this.globeBeforeFlat!==null&&(i=this.globeBeforeFlat,this.globeBeforeFlat=null),this.flatOnEnter(t)&&(this.globeBeforeFlat=i,i=`flat`),i===r.globe?r:{...r,globe:i}}flatOnEnter(e){return e!==null&&this.topics.get(e)?.engine?.flatOnEnter===!0}snapshotView(){return{state:this.state,memory:new Map(this.memory),globeBeforeFlat:this.globeBeforeFlat}}restoreView(e){this.memory.clear();for(let[t,n]of e.memory)this.memory.set(t,n);this.globeBeforeFlat=e.globeBeforeFlat;let{mode:t,highContrast:n,reduceMotion:r,basemap:i,railPin:a,panelPin:o,sidebarTab:s}=this.state;this.commit(ec({...e.state,mode:t,highContrast:n,reduceMotion:r,basemap:i,railPin:a,panelPin:o,sidebarTab:s},this.topics),`ui`)}setControl(e,t){let n=this.currentTopic();if(!n)return;let r=ws(n,this.state,e,t);Object.keys(r).length>0&&this.update(r)}setMode(e){e!==this.state.mode&&this.update({mode:e,railPin:null,panelPin:null,stepAsking:!1})}setAdvanced(e){this.update({advanced:e})}nextStep(){let e=this.currentTopic();if(!e)return;let t=this.state,n=fs(e,t.view,t.advanced).length;t.stepAsking?this.update({step:Math.min(n,t.step+1),stepAsking:!1}):t.step<n&&(t.mode===`lecture`?this.update({stepAsking:!0}):this.update({step:t.step+1}))}previousStep(){let e=this.state;e.stepAsking?this.update({stepAsking:!1}):e.step>0&&this.update({step:e.step-1})}currentTopic(){return this.state.topic===null?void 0:this.topics.get(this.state.topic)}commit(e,t){let n=this.state,r=new Set(nc(n,e));if(r.size===0)return;this.state=e;let i={state:e,previous:n,changed:r,origin:t};for(let e of[...this.listeners])e(i)}},bc=`digital-earth:prefs:v1`;function xc(){try{return typeof localStorage>`u`?null:localStorage}catch{return null}}function Sc(e=xc()){try{let t=e?.getItem(bc);if(!t)return{};let n=JSON.parse(t);if(typeof n!=`object`||!n)return{};let r=n,i={};(r.mode===`lecture`||r.mode===`explore`)&&(i.mode=r.mode),typeof r.highContrast==`boolean`&&(i.highContrast=r.highContrast),typeof r.reduceMotion==`boolean`&&(i.reduceMotion=r.reduceMotion);let a=Qs(r.placeLabels);return a.length>0&&(i.placeLabels=a),i}catch{return{}}}function Cc(e,t=xc()){try{t?.setItem(bc,JSON.stringify(e))}catch{}}var wc=class{sources=new Map;softSources=new Set;priorities=new Map;changeCount=0;set(e,t,n=!1){n?this.softSources.add(e):this.softSources.delete(e);let r=this.sources.get(e);r&&Tc(r,t)||(this.sources.set(e,t),this.changeCount++)}clear(e){this.sources.delete(e)&&this.changeCount++}all(){let e=[];for(let t of this.sources.values())e.push(...t);return e}hard(){let e=[];for(let[t,n]of this.sources)this.softSources.has(t)||e.push(...n);return e}soft(){let e=[];for(let[t,n]of this.sources)this.softSources.has(t)&&e.push(...n);return e}setPriority(e,t){t.length===0?this.priorities.delete(e):this.priorities.set(e,t)}priority(){let e=[];for(let t of this.priorities.values())e.push(...t);return e}keys(){return[...this.sources.keys()]}get version(){return this.changeCount}};function Tc(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++){let r=e[n],i=t[n];if(Math.abs(r.l-i.l)>.5||Math.abs(r.t-i.t)>.5||Math.abs(r.r-i.r)>.5||Math.abs(r.b-i.b)>.5)return!1}return!0}var Ec=new WeakMap;function Dc(e){let t=Ec.get(e);return t||(t=new wc,Ec.set(e,t)),t}var Oc=5e3,kc=180/Math.PI;function Ac(e){return e/Ne*kc}function jc(e,t=Oc,n=3){let r=[];for(let i=t;;i+=t){let t=Ac(i);if(t>e-n)break;r.push({km:i,angleDeg:t})}return r}function Mc(e){return`${String(Math.round(e)).replace(/\B(?=(\d{3})+(?!\d))/g,`,`)} 公里`}function Nc(e,t,n=2){let r=[];if(Math.abs(e.lat)>90-1e-9){let i=e.lat>0?90-t:-90+t;for(let e=-180;e<180-1e-9;e+=n)r.push([e,i]);return r.push([180,i]),r}for(let i=0;i<360-1e-9;i+=n){let[n,a]=St(e.lon,e.lat,i,t);r.push([n,a])}return r.push(r[0]),r}function Pc(e,t,n=45,r=2){if(Math.abs(e.lat)>90-1e-9)return[];let i=[];for(let a=0;a<360-1e-9;a+=n){let n=[[e.lon,e.lat]],o=t=>{let[r,i]=St(e.lon,e.lat,a,t);n.push([r,i])};for(let e=r;e<t-1e-9;e+=r)o(e);o(t),i.push({bearing:a,points:n})}return i}var Fc=`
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
`,Ic={half:.42,notch:.72,forward:.18},Lc=e=>e.toFixed(6),Rc=(1-Ic.notch)/Ic.half,zc=`
  float arrowCutAlpha(vec3 h) {
    if (h.z <= 0.0) return 1.0;
    float u = h.x / h.z - ${Lc(Ic.forward)};
    float v = abs(h.y) / h.z;
    float side = (-${Lc(Ic.half)} * u - v) / ${Lc(Math.hypot(1,Ic.half))};
    float back = (u + ${Lc(Ic.notch)} + ${Lc(Rc)} * v) / ${Lc(Math.hypot(1,Rc))};
    return 1.0 - smoothstep(0.0, 1.0, min(side, back) * h.z);
  }
`,Bc=`
  ${N}
  attribute vec2 aCorner; // x：沿線位置（0 起點、1 終點）；y：左右側（-1、+1）
  attribute vec4 aA;      // 起點：相對經度、緯度（弧度）、平面座標
  attribute vec4 aB;      // 終點
  attribute vec3 aDist;   // 起點與終點的沿線累計角距（弧度）；第三個值是封閉曲線的總長，0 表示不封閉
  #ifdef PART_STYLE
    attribute vec4 aColor;
    attribute vec3 aStyle; // 線寬、實線長、空白長（CSS 像素）
  #endif
  #ifdef ARROW_CUT
    ${Fc}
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
`,Vc=`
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
    ${zc}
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
`,Hc=new F,Uc=[0,-1,1,-1,1,1,0,1],Wc=class{mesh;geometry;material;perPartStyle;count=0;constructor(e,t,n={}){this.perPartStyle=n.perPartStyle??!1;let r={};this.perPartStyle&&(r.PART_STYLE=``),n.flow&&(r.FLOW=``),this.material=new w({uniforms:{uMorph:e.uMorph,uLiftCut:e.uLiftCut,uResolution:e.uResolution,uPixelRatio:e.uPixelRatio,uDashScale:e.uDashScale,uLift:{value:n.lift??.002},uColor:{value:new R(0,0,0,1)},uStyle:{value:new G(1,0,0)},uOpacity:{value:1},uCap:{value:1},uTime:{value:0},uFlowOn:{value:0},uFlowParam:{value:new G(64,16,40)}},defines:r,vertexShader:Bc,fragmentShader:Vc,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.geometry=this.createGeometry(0),this.mesh=new b(this.geometry,this.material),this.mesh.frustumCulled=!1,this.setStyle(t)}createGeometry(e,t=!1){let n=new dt,r=Math.max(1,e),i=new Int8Array(r*8),a=new Uint32Array(r*6);for(let e=0;e<r;e++){i.set(Uc,e*8);let t=e*4;a.set([t,t+1,t+2,t,t+2,t+3],e*6)}return n.setAttribute(`aCorner`,new B(i,2)),n.setAttribute(`aA`,new B(new Float32Array(r*16),4)),n.setAttribute(`aB`,new B(new Float32Array(r*16),4)),n.setAttribute(`aDist`,new B(new Float32Array(r*12),3)),this.perPartStyle&&(n.setAttribute(`aColor`,new B(new Float32Array(r*16),4)),n.setAttribute(`aStyle`,new B(new Float32Array(r*12),3))),t&&(n.setAttribute(`aTip`,new B(new Float32Array(r*16),4)),n.setAttribute(`aFrom`,new B(new Float32Array(r*16),4)),n.setAttribute(`aHead`,new B(new Float32Array(r*4),1))),n.setIndex(new B(a,1)),n.setDrawRange(0,e*6),n.boundingSphere=new Te(new G,10),n}get segmentCount(){return this.count}setStyle(e){let t=this.material.uniforms;e.color!==void 0&&(Hc.set(e.color),t.uColor.value.set(Hc.r,Hc.g,Hc.b,1));let n=t.uStyle.value;e.width!==void 0&&(n.x=e.width),e.dash!==void 0&&(n.y=e.dash?e.dash[0]:0,n.z=e.dash?e.dash[1]:0),e.opacity!==void 0&&(t.uOpacity.value=e.opacity),e.cap!==void 0&&(t.uCap.value=e.cap===`butt`?0:1)}setFlow(e,t,n=64,r=16,i=40){let a=this.material.uniforms;a.uFlowOn.value=+!!e,a.uTime.value=t,a.uFlowParam.value.set(n,r,i)}setOpacity(e){this.material.uniforms.uOpacity.value=e,this.mesh.visible=e>.001}setDepthTest(e){this.material.depthTest!==e&&(this.material.depthTest=e,this.material.needsUpdate=!0)}array(e){return this.geometry.getAttribute(e).array}setParts(e,t,n={}){let r=this.setPartsSteps(e,t,n);for(;!r.next().done;);}*setPartsSteps(e,t,n={}){let{distances:r,styles:i,loops:a}=n,o=0;for(let t=0;t<e.length;t++)o+=Math.max(0,e[t].length/2-1);this.geometry.dispose();let s=!1;if(this.perPartStyle&&i)for(let t=0;t<e.length;t++)s||=!!(i[t]?.headEnd??i[t]?.headStart);if(s!==`ARROW_CUT`in this.material.defines&&(s?this.material.defines.ARROW_CUT=``:delete this.material.defines.ARROW_CUT,this.material.needsUpdate=!0),this.geometry=this.createGeometry(o,s),this.mesh.geometry=this.geometry,this.count=o,o===0)return;let c=this.array(`aA`),l=this.array(`aB`),u=this.array(`aDist`),d=this.perPartStyle?this.array(`aColor`):null,f=this.perPartStyle?this.array(`aStyle`):null,p=s?{tip:this.array(`aTip`),from:this.array(`aFrom`),size:this.array(`aHead`)}:null,m=0;for(let n=0;n<e.length;n++){let o=e[n],s=r?r[n]:void 0,h=i?i[n]:void 0;h&&Hc.set(h.color);let g=a?a[n]??0:0,_=0;for(let e=0;e+3<o.length;e+=2){let n=o[e]*H,r=o[e+1]*H,i=o[e+2]*H,a=o[e+3]*H,v,y;if(s)v=s[e/2],y=s[e/2+1];else{let e=Math.sin((a-r)/2),t=Math.sin((i-n)/2),o=e*e+Math.cos(r)*Math.cos(a)*t*t;v=_,_+=2*Math.asin(Math.min(1,Math.sqrt(o))),y=_}if(p&&h){let{headEnd:n,headStart:r}=h,i=e<(o.length-2)/2,a=n&&r?i?r:n:n??r;a&&this.writeHead(p,m,a,t)}for(let e=0;e<4;e++){let t=(m*4+e)*4,o=(m*4+e)*3;c[t]=n,c[t+1]=r,l[t]=i,l[t+1]=a,u[o]=v,u[o+1]=y,u[o+2]=g,d&&f&&(d[t]=h?Hc.r:0,d[t+1]=h?Hc.g:0,d[t+2]=h?Hc.b:0,d[t+3]=h?h.opacity??1:1,f[o]=h?h.width:1,f[o+1]=h?.dash?h.dash[0]:0,f[o+2]=h?.dash?h.dash[1]:0)}m++,m%2048==0&&(yield)}}yield*this.reprojectSteps(t)}writeHead(e,t,n,r){let i=t*16;e.tip[i]=n.tipLon*H,e.tip[i+1]=n.tipLat*H,e.from[i]=n.fromLon*H,e.from[i+1]=n.fromLat*H,r.forwardRad(e.tip[i],e.tip[i+1],e.tip,i+2),r.forwardRad(e.from[i],e.from[i+1],e.from,i+2);for(let t=1;t<4;t++)e.tip.copyWithin(i+t*4,i,i+4),e.from.copyWithin(i+t*4,i,i+4);e.size.fill(n.size,t*4,t*4+4)}reproject(e){let t=this.reprojectSteps(e);for(;!t.next().done;);}*reprojectSteps(e){if(this.count===0)return;let t=this.geometry.getAttribute(`aA`),n=this.geometry.getAttribute(`aB`),r=t.array,i=n.array,a=bo(e),o=e.wrapsY,s=e.center.lat*H,c=Math.sin(s),l=Math.cos(s),u=Math.cos(e.extent*H)-1e-5,d=(e,t)=>c*Math.sin(t)+l*Math.cos(t)*Math.cos(e)<u,f=new Float32Array(2),p=NaN,m=NaN;for(let t=0;t<this.count;t++){let n=t*16;Object.is(r[n],p)&&Object.is(r[n+1],m)?(r[n+2]=f[0],r[n+3]=f[1]):e.forwardRad(r[n],r[n+1],r,n+2),e.forwardRad(i[n],i[n+1],f,0),p=i[n],m=i[n+1],i[n+2]=f[0],i[n+3]=f[1],a&&d(r[n],r[n+1])&&d(i[n],i[n+1])&&(i[n+2]=r[n+2],i[n+3]=r[n+3]),o&&Math.abs(r[n+3]-i[n+3])>Math.PI&&(r[n+1]===0?r[n+3]=x(r[n+3],i[n+3]):i[n+3]=x(i[n+3],r[n+3]));for(let e=1;e<4;e++)r[n+e*4+2]=r[n+2],r[n+e*4+3]=r[n+3],i[n+e*4+2]=i[n+2],i[n+e*4+3]=i[n+3];(t+1)%2048==0&&t+1<this.count&&(yield)}t.needsUpdate=!0,n.needsUpdate=!0}maxFlatSegmentLength(){let e=this.array(`aA`),t=this.array(`aB`),n=0;for(let r=0;r<this.count;r++){let i=r*16,a=Math.hypot(e[i+2]-t[i+2],e[i+3]-t[i+3]);a>n&&(n=a)}return n}dispose(){this.geometry.dispose(),this.material.dispose()}},Gc=23.5,Kc=66.5;function qc(e){let{lat:t}=e.center;return t>=90-1e-9?90-e.extent:t<=-90+1e-9?-90+e.extent:t>=0?-90:90}function Jc(e){let{center:t}=e;if(Math.abs(t.lat)>90-1e-9)return[e.centralLon,qc(e)];let[n,r]=St(t.lon,t.lat,180,e.extent);return[n,r]}function Yc(e,t=1){let n=[];for(let[r,i]of Nc(e.center,e.extent,t)){let t=r-e.centralLon;t>180&&(t-=360),t<-180&&(t+=360),n.push(t,i)}return n}function Xc(e){let t=[],n=e.clipCaps[0].radius;for(let e of[90,-90]){let r=[];for(let t=0;t<=360;t++){let[i,a]=St(e,0,t,n);r.push(i<0&&e>0?i+360:i>0&&e<0?i-360:i),r.push(t%180==90?0:a)}t.push(r);for(let r of[0,-1e-6]){let i=[];for(let t=90+n;t<=180;t+=1)i.push(Math.sign(e)*t,r);t.push(i)}}return t}var Zc={color:`#6f8aa6`,width:1,opacity:.8,cap:`butt`},Qc={color:`#52606d`,width:1.5},$c=[`equator`,`tropics`,`polarCircles`,`primeMeridian`,`antimeridian`],el=class{parts=[];distances=[];loops=[];addOpen(e){this.parts.push(e),this.distances.push([]),this.loops.push(0)}addLoop(e,t,n){this.parts.push(e),this.distances.push(t),this.loops.push(n)}applyTo(e,t){if(!this.loops.some(e=>e>0)){e.setParts(this.parts,t);return}let n=this.parts.map((e,t)=>{let n=this.distances[t];if(n.length>0)return n;let r=[];for(let t=0;t<e.length;t+=2)r.push((e[t+1]-e[1])*H);return r});e.setParts(this.parts,t,{distances:n,loops:this.loops})}};function tl(e){return[e.main,e.edge,e.caseMain,e.caseEdge].filter(e=>e!==null)}var nl=class extends ot{lonInterval;latInterval;style;special;outlineStyle;casing;specialCasing;sampleStep;regular=null;outline=null;specialSets=new Map;specialVisible=new Map;constructor(e=`graticule`,t={}){super(e),this.lonInterval=t.lonInterval??15,this.latInterval=t.latInterval??15,this.style=t.style??Zc,this.special=t.special??{},this.outlineStyle=t.outline??Qc,this.casing=t.casing??!1,this.specialCasing=t.specialCasing??!1,this.sampleStep=t.sampleStep??2}setInterval(e,t=e){this.lonInterval=e,this.latInterval=t,this.rebuild()}getLabelLines(){let e=[];for(let t=-180;t<179.999999;t+=this.lonInterval)e.push(t);let t=[0];for(let e=this.latInterval;e<89.999999;e+=this.latInterval)t.push(e,-e);let n=[...t],r=(e,t)=>{if(this.isSpecialShown(e))for(let e of[t,-t])n.some(t=>Math.abs(t-e)<1e-6)||n.push(e)};return r(`tropics`,Gc),r(`polarCircles`,Kc),{lons:e,lats:n,parallels:t}}setOpacityScale(e,t=e){this.regularScale=e,this.specialScale=t,this.applyOpacityScale()}regularScale=1;specialScale=1;applyOpacityScale(){let e=this.style.opacity??1,t=(e,t,n)=>{e.main.setStyle({opacity:t*n}),e.edge?.setStyle({opacity:t*n}),e.caseMain?.setStyle({opacity:e.caseOpacity*n}),e.caseEdge?.setStyle({opacity:e.caseOpacity*n})};this.regular&&t(this.regular,e,this.regularScale);for(let[e,n]of this.specialSets){let r=this.special[e];t(n,r?r.opacity??1:1,this.specialScale)}this.ctx?.requestRender()}setSpecialVisible(e,t){this.specialVisible.set(e,t),this.rebuild()}onAttach(e){let t=(t,n,r)=>{let i=new Wc(e.uniforms,t,{lift:n});return i.mesh.renderOrder=r,e.group.add(i.mesh),i},n=(e,n,r,i,a)=>{let o=n?{color:n.color,width:n.width,opacity:n.opacity??1,cap:`butt`}:null;return{main:t(e,r,i+1),edge:a?t(e,r,i+1):null,caseMain:o?t(o,r,i):null,caseEdge:o&&a?t(o,r,i):null,caseOpacity:o?.opacity??1}};this.regular=n(this.style,this.casing,.0012,0,!0);for(let e of $c){let t=this.special[e];if(!t)continue;let r=e===`primeMeridian`||e===`antimeridian`;this.specialSets.set(e,n(t,this.specialCasing,.0016,2,r))}this.outlineStyle&&(this.outline=t(this.outlineStyle,.002,4)),this.rebuild(),this.applyOpacityScale(),this.applyMorph(e.morph)}onDetach(){let e=e=>{if(e)for(let t of tl(e))t.dispose()};e(this.regular);for(let t of this.specialSets.values())e(t);this.outline?.dispose(),this.regular=null,this.outline=null,this.specialSets.clear()}onProjectionChange(){this.rebuild()}onFrame(e){this.applyMorph(e.morph)}applyMorph(e){let t=e>0;this.regular?.edge&&(this.regular.edge.mesh.visible=t),this.regular?.caseEdge&&(this.regular.caseEdge.mesh.visible=t);for(let[e,n]of this.specialSets){let r=this.specialVisible.get(e)??!0;n.main.mesh.visible=r,n.caseMain&&(n.caseMain.mesh.visible=r),n.edge&&(n.edge.mesh.visible=r&&t),n.caseEdge&&(n.caseEdge.mesh.visible=r&&t)}if(this.outline){let t=this.ctx?.projection;this.outline.setDepthTest(e>0&&e<1||t?.family!==`azimuthal`&&!t?.wrapsY);let n=Math.min(1,Math.max(0,(e-.6)/.4));this.outline.setOpacity(n*(this.outlineStyle?this.outlineStyle.opacity??1:1))}}isSpecialShown(e){return!!this.special[e]&&(this.specialVisible.get(e)??!0)}meridianLine(e){let t=[];for(let n=-90;n<90;n+=this.sampleStep)t.push(e,n);return t.push(e,90),t}meridian(e,t,n,r){let i=le(e,t);n.addOpen(this.meridianLine(i[0])),i.length>1&&r.addOpen(this.meridianLine(i[1]))}parallelLine(e){let t=[];for(let n=-180;n<180;n+=this.sampleStep)t.push(n,e);return t.push(180,e),t}parallel(e,t,n){let r=this.parallelLine(e),i=Math.cos(e*H),a=[];for(let e=0;e<r.length;e+=2)a.push((r[e]+t)*H*i);n.addLoop(r,a,2*Math.PI*i)}rebuild(){let e=this.ctx;if(!e||!this.regular)return;let t=e.projection,n=t.centralLon,r=1e-6,i=new el,a=new el;for(let e=-180;e<179.999999;e+=this.lonInterval)Math.abs(e)<r&&this.isSpecialShown(`primeMeridian`)||Math.abs(e+180)<r&&this.isSpecialShown(`antimeridian`)||this.meridian(e,n,i,a);let o=e=>{let t=Math.abs(e);return!!(t<r&&this.isSpecialShown(`equator`)||Math.abs(t-23.5)<r&&this.isSpecialShown(`tropics`)||Math.abs(t-66.5)<r&&this.isSpecialShown(`polarCircles`))};for(let e=0;e<89.999999;e+=this.latInterval)o(e)||this.parallel(e,n,i),e>0&&!o(-e)&&this.parallel(-e,n,i);let s=(e,n,r)=>{n.applyTo(e.main,t),e.caseMain&&n.applyTo(e.caseMain,t),e.edge&&r.applyTo(e.edge,t),e.caseEdge&&r.applyTo(e.caseEdge,t)};s(this.regular,i,a);let c=(e,t)=>{let n=this.specialSets.get(e);if(!n)return;let r=new el,i=new el;t(r,i),s(n,r,i)};if(c(`equator`,e=>this.parallel(0,n,e)),c(`tropics`,e=>{this.parallel(Gc,n,e),this.parallel(-23.5,n,e)}),c(`polarCircles`,e=>{this.parallel(Kc,n,e),this.parallel(-66.5,n,e)}),c(`primeMeridian`,(e,t)=>this.meridian(0,n,e,t)),c(`antimeridian`,(e,t)=>this.meridian(180,n,e,t)),this.outline){let e=t.family===`azimuthal`;this.outline.setParts(e?[Math.abs(t.center.lat)>90-1e-9?this.parallelLine(qc(t)):Yc(t)]:t.wrapsY?Xc(t):[this.meridianLine(-180),this.meridianLine(180),this.parallelLine(90),this.parallelLine(-90)],t)}this.applyMorph(e.morph),e.requestRender()}},rl={globe:{1:0,2:2,3:4},flat:{1:0,2:2,3:4}},il={ocean:1,country1:2,continent:3,terrain1:4,country2:5,ocean2:6,terrain2:7,sea:8,note:8.5,country3:9,admin1:9.6,admin1hk:9.8,river1:4.5,river2:8.2};function al(e){if(e.rank!==void 0)return e.rank;switch(e.style){case`ocean`:return il.ocean;case`ocean2`:return il.ocean2;case`sea`:return il.sea;case`continent`:return il.continent;case`terrain`:return e.tier===1?il.terrain1:il.terrain2;case`country1`:return il.country1;case`country2`:return il.country2;case`country3`:return il.country3;case`note`:return il.note;case`admin1`:return il.admin1;case`admin1hk`:return il.admin1hk;case`river`:return e.tier===1?il.river1:il.river2}}var ol={width:.9,height:1.4};function sl(e,t,n){return 2*e>=t*ol.width&&2*e>=n*ol.height}var cl=[`ocean`,`ocean2`,`continent`,`river`];function ll(e,t,n){return!(t<rl[n][e.tier]-1e-6||e.category===`continent`&&t>3.2)}var ul=Math.cos(76*Math.PI/180),dl=ul+.03,fl=ul+.012;function pl(e,t){return e>=(t?fl:dl)}function ml(e){return e?-3:0}function hl(e,t){return t<0||e-t>=600}function gl(e,t,n=0){return e.l<t.r+n&&t.l<e.r+n&&e.t<t.b+n&&t.t<e.b+n}function _l(e,t,n,r,i=0){return{l:e-n/2-i,t:t-r/2-i,r:e+n/2+i,b:t+r/2+i}}var vl=class{size;cells=new Map;constructor(e){this.size=e}range(e,t){let n=this.size;return[Math.floor((e.l-t)/n),Math.floor((e.t-t)/n),Math.floor((e.r+t)/n),Math.floor((e.b+t)/n)]}add(e){let[t,n,r,i]=this.range(e,0);for(let a=t;a<=r;a++)for(let t=n;t<=i;t++){let n=a*100003+t,r=this.cells.get(n);r?r.push(e):this.cells.set(n,[e])}}hits(e,t){let[n,r,i,a]=this.range(e,t);for(let o=n;o<=i;o++)for(let n=r;n<=a;n++){let r=this.cells.get(o*100003+n);if(r){for(let n of r)if(gl(e,n,t))return!0}}return!1}};function yl(e,t){let n=t.gap??3,r=t.obstacleGap??2,i=t.edge??4,a=t.hysteresis??.5,{width:o,height:s}=t,c=new vl(64);for(let e of t.obstacles??[])c.add(e);let l=new vl(64);for(let e of t.softObstacles??[])l.add(e);let u=new vl(64),d=e.map((e,t)=>({item:e,i:t,rank:e.rank-((e.previous??-1)>=0?a:0)})).sort((e,t)=>e.rank-t.rank||(e.item.order??0)-(t.item.order??0)||e.i-t.i),f=new Map,p=[],m=e=>e.l>=i&&e.t>=i&&e.r<=o-i&&e.b<=s-i;for(let{item:e}of d){if(f.has(e.key))continue;let t=e.candidates,i=e.previous??-1,a=[];i>=0&&i<t.length&&a.push(i);for(let e=0;e<t.length;e++)e!==i&&a.push(e);let o=null,s=!1;for(let i of a){let a=t[i];if(m(a)&&(s=!0,!c.hits(a,r)&&(e.overSoft||!l.hits(a,r))&&!u.hits(a,n)&&!(e.guards?.[i]??[]).some(t=>c.hits(t,0)||!e.overSoft&&l.hits(t,0)||u.hits(t,0)))){o={index:i,box:a};break}}if(o){f.set(e.key,o),u.add(o.box);for(let t of e.guards?.[o.index]??[])u.add(t)}else s&&p.push(e.key)}return{placed:f,crowded:p}}function bl(e,t=null){return e.style===`country1`||e.style===`country2`||e.style===`country3`||!!e.overGraticule||!!t?.overGraticule?.(e)}var xl=[`feature`,`quiet`];function Sl(e,t,n,r=!1,i=null){let a=0,o=i??e.at[0]??null,s=o?e.at.findIndex(e=>e[0]===o[0]&&e[1]===o[1]):0;s<0&&(s=0);let c=e.along?.[s]??e.along?.[0];if(c){let e=t(c[0][0],c[0][1]),n=t(c[1][0],c[1][1]),r=o?t(o[0],o[1]):null,i=[e,...r?[r]:[],n].filter(e=>e.visible);if(i.length>=2){let e=i[0],t=i[i.length-1],n=t.x-e.x,r=t.y-e.y;Math.hypot(n,r)>1e-6&&(a=Math.atan2(r,n)*180/Math.PI)}}a>90&&(a-=180),a<=-90&&(a+=180);let l=Math.abs(a)>(r?44:50),u,d,f,p,m;if(l){u=(a>0?a:a+180)-90,d=n.vw,f=n.vh;let e=u*Math.PI/180;p=Math.cos(e),m=Math.sin(e)}else{u=a,d=n.w,f=n.h;let e=u*Math.PI/180;p=Math.sin(e),m=-Math.cos(e)}let h=u*Math.PI/180,g=Math.abs(Math.cos(h)),_=Math.abs(Math.sin(h)),v=d*g+f*_,y=d*_+f*g,b=(l?d:f)/2+3;return{rot:u,vertical:l,w:d,h:f,W:v,H:y,ox:p*b,oy:m*b}}function Cl(e,t,n){let r=t>=0?e.leader?.[t]:void 0;return r?[r[0]*n,r[1]*n]:[0,0]}var wl=100,Tl=120,El=150,Dl=Math.cos(64*Math.PI/180),Ol=280,kl=1,Al=2,jl=e=>((e+180)%360+360)%360-180,Ml=class extends ot{options;entries;root=null;labels=new Map;categories=new Set;look=null;dimmed=!1;morph=0;animating=!1;width=0;height=0;pending=!1;lastLayoutAt=-1/0;layoutCounter=0;lastSignature=``;settleTimer=0;graceTimer=0;configVersion=0;avoidCache=null;times=[];stats={layouts:0,lastMs:0,avgMs:0,maxMs:0,p95Ms:0,units:0,candidates:0,placed:0,crowded:0};totalMs=0;measureTotalMs=0;lastMeasureMs=0;positionCount=0;positionTotalMs=0;positionMaxMs=0;constructor(e,t){super(e),this.options=t,this.entries=t.entries.filter(e=>e.show!==!1&&e.at.length>0)}setCategories(e){let t=new Set(e);t.size===this.categories.size&&[...t].every(e=>this.categories.has(e))||(this.categories=t,this.configVersion++,this.root&&(this.root.hidden=t.size===0),t.size===0&&this.hideAll(!0),this.ctx?.requestRender())}getCategories(){return[...this.categories]}setLook(e){let t=this.look;this.look=e;let n=Pl(t)!==Pl(e)||(t?.alwaysShow??[]).join()!==(e?.alwaysShow??[]).join()||!!t?.rankOf!=!!e?.rankOf||this.entries.some(n=>t?.tierOf?.(n)!==e?.tierOf?.(n))||e?.rankOf!==void 0&&this.entries.some(n=>t?.rankOf?.(n)!==e.rankOf?.(n))||this.entries.some(n=>(t?.multiAnchor?.(n)??!1)!==(e?.multiAnchor?.(n)??!1));for(let e of this.labels.values())this.applyLook(e)&&(e.sizeKey=``,n=!0);n&&(this.configVersion++,this.ctx?.requestRender())}applyLook(e){let t=Il(e.entry,this.look),n=t.join(`,`);if(n===e.look)return!1;let r=e.look?e.look.split(`,`):[];for(let n of[`feature`,`quiet`,`dim`])e.el.classList.toggle(`de-pn--${n}`,t.includes(n));return e.look=n,xl.some(e=>r.includes(e)!==t.includes(e))}setDimmed(e){e!==this.dimmed&&(this.dimmed=e,this.root?.classList.toggle(`is-dimmed`,e))}remeasure(){for(let e of this.labels.values())e.sizeKey=``;this.configVersion++,this.ctx?.requestRender()}getStats(){return{...this.stats,measureMs:this.lastMeasureMs,measureTotalMs:this.measureTotalMs,positionAvgMs:this.positionCount?this.positionTotalMs/this.positionCount:0,positionMaxMs:this.positionMaxMs,positions:this.positionCount}}resetStats(){this.times.length=0,this.totalMs=0,this.stats={...this.stats,layouts:0,lastMs:0,avgMs:0,maxMs:0,p95Ms:0},this.positionCount=0,this.positionTotalMs=0,this.positionMaxMs=0}getPlaced(){let e=[];for(let t of this.labels.values()){if(!t.on||!t.anchor||!this.ctx)continue;let n=this.ctx.project(t.anchor[0],t.anchor[1]),r=this.geometry(t,n);e.push({key:t.key,id:t.entry.id,name:t.entry.name,category:t.entry.category,box:{l:r.x-r.W/2,t:r.y-r.H/2,r:r.x+r.W/2,b:r.y+r.H/2}})}return e}get layoutCount(){return this.layoutCounter}layoutNow(){this.layout(),this.position(performance.now())}onAttach(e){this.root=document.createElement(`div`),this.root.className=`de-pn-layer`,this.root.dataset.layer=this.id,this.root.hidden=this.categories.size===0,this.root.classList.toggle(`is-dimmed`,this.dimmed),e.overlay.appendChild(this.root),document.fonts?.addEventListener?.(`loadingdone`,this.onFonts)}onDetach(){window.clearTimeout(this.settleTimer),window.clearTimeout(this.graceTimer),document.fonts?.removeEventListener?.(`loadingdone`,this.onFonts),this.ctx&&Dc(this.ctx.overlay).setPriority(this.id,[]),this.root?.remove(),this.root=null,this.labels.clear()}onVisibilityChange(e){this.root&&(this.root.style.display=e?``:`none`),!e&&this.ctx&&Dc(this.ctx.overlay).setPriority(this.id,[])}onFonts=()=>{this.remeasure()};onFrame(e){this.morph=e.morph,this.animating=e.animating!==!1,this.width=e.width,this.height=e.height,this.pending||(this.pending=!0,queueMicrotask(()=>queueMicrotask(()=>{this.pending=!1,this.tick()})))}tick(){if(!this.ctx||!this.root||!this.visible||this.categories.size===0)return;let e=performance.now();this.between()&&this.animating?(this.hideAll(!1),this.lastSignature=``):(this.signature()!==this.lastSignature&&(window.clearTimeout(this.settleTimer),e-this.lastLayoutAt>=wl?this.layout():this.settleTimer=window.setTimeout(()=>{this.signature()!==this.lastSignature&&this.ctx&&(this.layout(),this.position(performance.now()),this.ctx.requestRender())},Tl)),this.position(e))}between(){return this.morph>.02&&this.morph<.98}signature(){let e=this.options.view(),t=this.options.signature?.()??``,n=Dc(this.ctx.overlay).version;return`${e.lon.toFixed(4)},${e.lat.toFixed(4)},${e.zoom.toFixed(4)}|${t}|${this.between()?this.morph.toFixed(2):this.morph>=.5?`f`:`g`}|${this.width}x${this.height}|${n}|${this.configVersion}|${this.ctx.projection.centralLon}|${this.ctx.projection.shapeKey}`}position(e){let t=this.ctx;if(!t)return;let n=performance.now();this.positionInner(t,e);let r=performance.now()-n;this.positionCount++,this.positionTotalMs+=r,this.positionMaxMs=Math.max(this.positionMaxMs,r)}positionInner(e,t){let n=this.morph<.5||this.between();for(let r of this.labels.values()){if(!r.anchor)continue;if(!r.on&&t>r.fadeUntil){r.anchor=null;continue}let i=e.project(r.anchor[0],r.anchor[1]);if(r.entry.along){let t=Sl(r.entry,(t,n)=>e.project(t,n),r,r.vertical,r.anchor);t.vertical!==r.vertical&&(r.vertical=t.vertical,r.el.classList.toggle(`de-pn--v`,t.vertical)),r.el.style.transform=`translate(${(i.x+t.ox-t.w/2).toFixed(1)}px, ${(i.y+t.oy-t.h/2).toFixed(1)}px) rotate(${t.rot.toFixed(1)}deg)`}else{let[e,t]=Cl(r.entry,r.lead,r.h);r.el.style.transform=`translate(${(i.x+e-r.w/2).toFixed(1)}px, ${(i.y+t-r.h/2).toFixed(1)}px)`}if(!r.on)continue;let a=1;if(n){let e=i.visible?i.facing??1:-1;a=Math.max(0,Math.min(1,(e-ul)/(Dl-ul)))}(Math.abs(a-r.opacity)>.02||a===0!=(r.opacity===0))&&(r.opacity=a,r.el.style.opacity=a.toFixed(2))}}geometry(e,t){if(e.entry.along&&this.ctx){let n=this.ctx,r=Sl(e.entry,(e,t)=>n.project(e,t),e,e.vertical,e.anchor);return{x:t.x+r.ox,y:t.y+r.oy,W:r.W,H:r.H}}let[n,r]=Cl(e.entry,e.lead,e.h);return{x:t.x+n,y:t.y+r,W:e.w,H:e.h}}hideAll(e){let t=performance.now();this.ctx&&Dc(this.ctx.overlay).setPriority(this.id,[]);for(let n of this.labels.values())n.on&&this.turnOff(n,t),e&&(n.anchor=null),n.index=-1,n.hiddenAt=-1}turnOff(e,t){e.on=!1,e.index=-1,e.opacity=0,e.failSince=-1,e.fadeUntil=t+El+30,e.el.classList.remove(`is-on`),e.el.style.opacity=`0`}units(e,t){return Ll(this.entries,{categories:this.categories,flat:e,zoom:t,seam:this.ctx.projection.unfolds?this.ctx.projection.centralLon+180:null,look:this.look})}label(e,t){let n=this.labels.get(e);if(!n){let r=document.createElement(`div`),i=t.breakAfter??0,a=i>0&&i<t.name.length&&!t.vertical;r.className=`de-pn de-pn--${t.style} de-pn--${t.category}${t.vertical?` de-pn--v`:``}${a?` de-pn--2l`:``}`;let o=document.createElement(`span`);if(a?o.append(t.name.slice(0,i),document.createElement(`br`),t.name.slice(i)):o.textContent=t.name,r.appendChild(o),t.sub){t.subBreak&&(r.classList.add(`de-pn--2l`),o.append(document.createElement(`br`)));let e=document.createElement(`span`);e.className=`de-pn__sub`,e.textContent=t.sub,o.append(e)}let s=null;t.leader&&t.leader.length>0&&(s=document.createElement(`i`),s.className=`de-pn__leader`,r.appendChild(s)),r.dataset.pn=t.id,r.dataset.pnKey=e,r.setAttribute(`aria-hidden`,`true`),this.root.appendChild(r),n={key:e,entry:t,el:r,w:0,h:0,sizeKey:``,anchor:null,index:-1,on:!1,fadeUntil:0,opacity:0,failSince:-1,hiddenAt:-1,lead:-1,leaderEl:s,look:``,vw:0,vh:0,vertical:!1},this.applyLook(n),this.labels.set(e,n)}return n.entry=t,n}sizeKey(){let e=document.documentElement.dataset;return`${e.mode??``}|${e.contrast??``}|${this.width}x${this.height}`}avoidBoxes(e){let t=this.sizeKey(),n=this.avoidCache;if(n&&n.key===t&&e-n.at<1e3)return n.boxes;let r=this.ctx.overlay.getBoundingClientRect(),i=[];for(let e of this.options.avoid?.()??[])e.right-e.left<=0||e.bottom-e.top<=0||i.push({l:e.left-r.left-2,t:e.top-r.top-2,r:e.right-r.left+2,b:e.bottom-r.top+2});return this.avoidCache={key:t,at:e,boxes:i},i}unregisteredLabels(){let e=this.ctx.overlay,t=e.querySelectorAll(`.de-label`);if(t.length===0)return[];let n=[],r=null;for(let i of t){if(i.closest(`[data-obstacles]`)||i.style.visibility===`hidden`||i.style.display===`none`)continue;let t=i.getBoundingClientRect();t.width!==0&&t.height!==0&&(r??=e.getBoundingClientRect(),n.push({l:t.left-r.left,t:t.top-r.top,r:t.right-r.left,b:t.bottom-r.top}))}return n}layout(){let e=this.ctx;if(!e||!this.root||this.categories.size===0)return;let t=performance.now();this.lastSignature=this.signature(),this.lastLayoutAt=t;let n=this.between(),r=n||this.morph>=.5,i=this.options.view(),a=this.units(r,i.zoom),o=performance.now(),s=this.sizeKey(),c=[];for(let e of a){let t=this.label(e.key,e.entry);t.sizeKey!==s&&c.push(t)}for(let e of c)e.entry.along&&e.el.classList.remove(`de-pn--v`),e.w=e.el.offsetWidth,e.h=e.el.offsetHeight,e.entry.along&&(e.el.classList.add(`de-pn--v`),e.vw=e.el.offsetWidth,e.vh=e.el.offsetHeight,e.el.classList.toggle(`de-pn--v`,e.vertical)),e.sizeKey=s;let l=c.length>0?performance.now()-o:0;this.lastMeasureMs=l,this.measureTotalMs+=l;let u=Dc(e.overlay),d=[...u.hard(),...this.avoidBoxes(t),...this.unregisteredLabels()],f=u.soft(),p=this.look,m=e=>bl(e,p),h=this.width,g=this.height,_=r&&!n&&e.projection.family===`azimuthal`,v=n?ql(e):r&&!_?Jl(e):null,y=_?Wl(e):r?null:Ul(e,i),b=[],x=new Map,S=0;for(let t of a){let a=this.labels.get(t.key);if(a.w===0||a.h===0||t.entry.fitKm!==void 0&&!Nl(t.entry,r,i.zoom)&&!Fl(t.entry,a.w,a.h,(t,n)=>e.project(t,n)))continue;S+=t.cands.length;let o=(t,n)=>e.project(t,n),{pts:s,boxes:c}=Rl(t,a.w,a.h,o,{flat:r&&!n,width:h,height:g,edges:v,disk:y,shown:a.on,pose:t.entry.along?e=>Sl(t.entry,o,a,a.vertical&&a.anchor!==null&&a.anchor[0]===e[0]&&a.anchor[1]===e[1],e):null});if(c.length===0)continue;let l=-1;a.on&&a.anchor&&(l=s.findIndex(e=>e.at[0]===a.anchor[0]&&e.at[1]===a.anchor[1]&&e.lead===a.lead));let u=t.entry.leaderClear?s.map(e=>{if(!(e.lead<0))return Vl(o(e.at[0],e.at[1]),Cl(t.entry,e.lead,a.h),a.w,a.h)}):void 0;b.push({key:t.key,rank:t.rank,order:t.order,candidates:c,previous:l,...u?{guards:u}:{},...m(t.entry)?{overSoft:!0}:{}}),x.set(t.key,s)}let C=yl(b,{width:h,height:g,obstacles:d,softObstacles:f,gap:Al});{let e=[];for(let t of a){if(!m(t.entry))continue;let n=C.placed.get(t.key);n&&e.push(n.box)}u.setPriority(this.id,e)}let w=performance.now(),T=new Set(a.map(e=>e.key)),E=new Set(C.crowded),D=[],O=1/0;for(let t of this.labels.values()){if(!t.on||C.placed.has(t.key))continue;let n=T.has(t.key)&&t.anchor!==null;if(n){let i=e.project(t.anchor[0],t.anchor[1]);if(n=i.visible&&(r||(i.facing??1)>ul),n&&(t.failSince<0&&(t.failSince=w),n=w-t.failSince<Ol,n)){let e=this.geometry(t,i);D.push({l:e.x-e.W/2,t:e.y-e.H/2,r:e.x+e.W/2,b:e.y+e.H/2}),O=Math.min(O,t.failSince+Ol)}}n||(this.turnOff(t,w),E.has(t.key)&&(t.hiddenAt=w))}let k=1/0;for(let e of this.labels.values()){let t=C.placed.get(e.key);if(!t||!e.on&&D.some(e=>gl(e,t.box)))continue;if(!e.on&&!hl(w,e.hiddenAt)){k=Math.min(k,e.hiddenAt+600);continue}e.hiddenAt=-1;let n=x.get(e.key)[t.index];e.anchor=n.at,e.index=t.index,e.leaderEl&&(n.lead!==e.lead||e.leaderEl.dataset.size!==e.sizeKey)&&(Hl(e.leaderEl,Cl(e.entry,n.lead,e.h),e.w,e.h),e.leaderEl.dataset.size=e.sizeKey),e.lead=n.lead,e.failSince=-1,e.on||(e.on=!0,e.opacity=1,e.el.classList.add(`is-on`),e.el.style.opacity=`1`)}this.layoutCounter++,window.clearTimeout(this.graceTimer),O=Math.min(O,k),O<1/0&&(this.graceTimer=window.setTimeout(()=>{this.lastSignature=``,this.ctx?.requestRender()},Math.max(10,O-w+5)));let A=performance.now()-t-l;this.totalMs+=A,this.times.push(A),this.times.length>200&&this.times.shift();let j=[...this.times].sort((e,t)=>e-t);this.stats={layouts:this.stats.layouts+1,lastMs:A,avgMs:this.totalMs/(this.stats.layouts+1),maxMs:Math.max(this.stats.maxMs,A),p95Ms:j[Math.min(j.length-1,Math.floor(j.length*.95))],units:a.length,candidates:S,placed:C.placed.size,crowded:C.crowded.length}}};function Nl(e,t,n){let r=e.fitFreeZoom?.[+!!t];return r!==void 0&&n>=r-1e-6}function Pl(e){return(e?.extra??[]).map(e=>e.id).join(`,`)}function Fl(e,t,n,r){let i=e.fitKm,a=e.at[0];if(i===void 0||!a)return!0;let o=r(a[0],a[1]);if(!o.visible)return!1;let s=i/111.195,c=s/Math.max(.05,Math.cos(a[1]*Math.PI/180)),l=r(a[0],Math.min(89.9,a[1]+s)),u=r(a[0]+c,a[1]);return!l.visible||!u.visible?!1:sl(Math.sqrt(Math.hypot(l.x-o.x,l.y-o.y)*Math.hypot(u.x-o.x,u.y-o.y)),t,n)}function Il(e,t){let n=t?.classOf?.(e);return!n||n.length===0?[]:[`feature`,`quiet`,`dim`].filter(e=>n.includes(e))}function Ll(e,t){let{categories:n,flat:r,zoom:i,seam:a,look:o}=t,s=r?`flat`:`globe`,c=new Set(o?.alwaysShow??[]),l=[];return e.forEach((e,t)=>{let u=c.has(e.id);if(!n.has(e.category)&&!u)return;let d=o?.tierOf?.(e)??e.tier;if(!ll(d===e.tier?e:{...e,tier:d},i,s)&&(!u||i<rl[s][d]-1e-6))return;let f=o?.rankOf?.(e)??al(e),p=e.area===void 0?t:-e.area,m=cl.includes(e.style)||o?.multiAnchor?.(e)===!0,h=o?.anchorsAt?.(e,i,r)??e.at;if(h.length===0)return;let g=m?[...h]:[h[0]];if(r&&e.split&&a!==null){let t=zl(e.split,a,g);if(t.length===2){t.forEach((t,n)=>l.push({key:`${e.id}#${n+1}`,entry:e,rank:f,order:p,cands:t}));return}t.length===1&&(g=t[0])}l.push({key:e.id,entry:e,rank:f,order:p,cands:g})}),(o?.extra??[]).forEach((t,n)=>{if(t.show===!1||t.at.length===0||t.maxZoom!==void 0&&i>=t.maxZoom-1e-6||i<rl[s][t.tier]-1e-6)return;let r=o?.rankOf?.(t)??al(t),a=t.fitKm===void 0?e.length+n:-t.fitKm;l.push({key:t.id,entry:t,rank:r,order:a,cands:[t.at[0]]})}),l}function Rl(e,t,n,r,i){let{flat:a,width:o,height:s}=i,c=i.shown===!0,l=ml(c),u=[],d=[],f=e.entry.leader&&e.entry.leader.length>0?e.entry.leader.map((e,t)=>t):[-1];for(let p of e.cands){let m=r(p[0],p[1]);if(m.visible&&(a||pl(m.facing??1,c)))for(let r of f){let a=i.pose?i.pose(p):null,[c,f]=a?[a.ox,a.oy]:Cl(e.entry,r,n),h=a?a.W:t,g=a?a.H:n,_=m.x+c,v=m.y+f;if(_<-h||_>o+h||v<-g||v>s+g)continue;let y={l:_-h/2-kl,t:v-g/2-kl,r:_+h/2+kl,b:v+g/2+kl};if(i.edges){let e=l===0?y:Gl(y,-l);if(!i.edges.contains(e))continue}i.disk&&!Kl(i.disk,y,2+l)||r>=0&&(m.x<0||m.x>o||m.y<0||m.y>s)||(u.push(y),d.push({at:p,lead:r}))}}return{pts:d,boxes:u}}function zl(e,t,n){let r=e[0],i=e[1];for(;i<=r;)i+=360;let a=t;for(;a<=r;)a+=360;for(;a>r+360;)a-=360;let o=e=>{let t=e;for(;t<r;)t+=360;for(;t>=r+360;)t-=360;return t},s=n[0]?.[1]??0;if(a>=i){let e=n.filter(e=>Math.abs(jl(e[0]-t))>=12);return[e.length>0?e:[...n]]}let c=[[r,a],[a,i]],l=[];for(let[e,t]of c){if(t-e<25)continue;let r=n.filter(n=>{let r=o(n[0]);return r>=e&&r<=t&&(e!==a||r-a>=12)&&(t!==a||a-r>=12)});l.push(r.length>0?r:[[jl((e+t)/2),s]])}return l}function Bl(e,t,n){let r=-e[0],i=-e[1],a=Math.hypot(r,i);if(a<1)return null;let o=Math.min(r===0?1/0:t/2/Math.abs(r),i===0?1/0:n/2/Math.abs(i)),s=Math.min(1,o)*a+2,c=a-s;if(c<4)return null;let l=r/a,u=i/a;return{x:t/2+l*s,y:n/2+u*s,length:c,angle:Math.atan2(u,l)*180/Math.PI}}function Vl(e,t,n,r){let i=Bl(t,n,r);if(!i)return[];let a=e.x+t[0]-n/2+i.x,o=e.y+t[1]-r/2+i.y,s=i.angle*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=[],d=Math.max(1,Math.ceil(i.length/4));for(let e=0;e<=d;e++){let t=i.length*e/d,n=a+c*t,r=o+l*t;u.push({l:n-2,t:r-2,r:n+2,b:r+2})}return u}function Hl(e,t,n,r){let i=Bl(t,n,r);i?(e.style.display=``,e.style.left=`${i.x.toFixed(1)}px`,e.style.top=`${i.y.toFixed(1)}px`,e.style.width=`${i.length.toFixed(1)}px`,e.style.transform=`rotate(${i.angle.toFixed(1)}deg)`):e.style.display=`none`}function Ul(e,t){let n=e.project(t.lon,t.lat);if(!Number.isFinite(n.x)||!Number.isFinite(n.y))return null;let r=Math.PI/180,i=t.lat*r,a=e=>{let n=Math.asin(Math.sin(i)*Math.cos(e));return[(t.lon*r+Math.atan2(Math.sin(e)*Math.cos(i),Math.cos(e)-Math.sin(i)*Math.sin(n)))/r,n/r]},o=0,s=Math.PI/2;for(let t=0;t<22;t++){let t=(o+s)/2,[n,r]=a(t);(e.project(n,r).facing??1)>0?o=t:s=t}let[c,l]=a(o),u=e.project(c,l),d=Math.hypot(u.x-n.x,u.y-n.y);return d>1?{cx:n.x,cy:n.y,r:d}:null}function Wl(e){let t=e.projection,n=e.project(t.center.lon,t.center.lat),[r,i]=Jc(t),a=e.project(r,i),o=Math.hypot(a.x-n.x,a.y-n.y);return Number.isFinite(o)&&o>1?{cx:n.x,cy:n.y,r:o}:null}function Gl(e,t){return{l:e.l+t,t:e.t+t,r:e.r-t,b:e.b-t}}function Kl(e,t,n=2){let r=(e.r-n)*(e.r-n);for(let[n,i]of[[t.l,t.t],[t.r,t.t],[t.l,t.b],[t.r,t.b]])if((n-e.cx)*(n-e.cx)+(i-e.cy)*(i-e.cy)>r)return!1;return!0}function ql(e){let t=e.overlay.getBoundingClientRect(),n=(n,r)=>e.pick(t.left+n,t.top+r)!==null;return{contains:e=>n(e.l,e.t)&&n(e.r,e.t)&&n(e.l,e.b)&&n(e.r,e.b)}}function Jl(e){if(e.projection.wrapsY){let t=e.projection,n=e.project(t.centralLon,0),r=e.project(t.centralLon,90),i=Math.hypot(r.x-n.x,r.y-n.y)/(Math.PI/2),a=i*t.halfWidth,o=i*t.halfHeight;return{contains:e=>e.l>=n.x-a&&e.r<=n.x+a&&e.t>=n.y-o&&e.b<=n.y+o}}let t=e.projection.centralLon,n=[];for(let r=90;r>=-90;--r){let i=e.project(t-179.999,r),a=e.project(t+179.999,r);n.push({y:i.y,l:i.x,r:a.x})}let r=n[0].y,i=n[n.length-1].y,a=e=>{let t=0;for(;t<n.length-2&&n[t+1].y<e;)t++;let r=n[t],i=n[t+1];return{l:Math.max(r.l,i.l),r:Math.min(r.r,i.r)}};return{contains(e){if(e.t<r||e.b>i)return!1;let t=a(e.t),n=a(e.b);return e.l>=Math.max(t.l,n.l)&&e.r<=Math.min(t.r,n.r)}}}function Yl(e,t,n,r,i,a,o,s){let c=a.x-e,l=a.y-t,u=Math.hypot(c,l),d=u>1e-6?c/u:0,f=u>1e-6?l/u:0,p=Math.min(o,u);for(let a=0;a<=p+1e-9;a+=2){let o=e+d*a,c=t+f*a;if(s({l:o-n/2-i,t:c-r/2-i,r:o+n/2+i,b:c+r/2+i}))return{x:o,y:c};if(u<=1e-6)break}return null}function Xl(e,t,n){return`translate(${(e-n.w/2).toFixed(1)}px, ${(t-n.h/2).toFixed(1)}px)`}function Zl(e,t){return e.length===t.length&&e.every((e,n)=>Object.is(e,t[n]))}var Ql=class extends ot{specs=[];entries=[];root=null;lift=.005;padding;maxVisible=1/0;filter=null;fit;avoidCache=null;registerObstacles;throttle;revision=0;laid=null;framePos=[];owed=!1;settleTimer=null;layoutCount=0;constructor(e=`annotations`,t={}){super(e),this.padding=t.padding??3,this.maxVisible=t.maxVisible??1/0,this.fit={view:t.view,avoid:t.avoid,maxShift:t.maxShift,exclusiveGroups:t.exclusiveGroups,deferred:t.deferred,blocked:t.blocked},this.registerObstacles=t.registerObstacles??!0,this.throttle=t.throttle??null}avoidBoxes(e){let t=this.ctx;if(!this.fit.avoid||!t)return[];let n=this.avoidCache;if(n&&e-n.at<300&&e>=n.at)return n.boxes;let r=t.overlay.getBoundingClientRect(),i=[];for(let e of this.fit.avoid())e.right-e.left<=0||e.bottom-e.top<=0||i.push({l:e.left-r.left,t:e.top-r.top,r:e.right-r.left,b:e.bottom-r.top});return this.avoidCache={at:e,boxes:i},i}setDensity(e,t=this.padding){this.maxVisible=e,this.padding=t,this.revision++,this.ctx?.requestRender()}setItems(e){this.specs=[...e].sort((e,t)=>(e.priority??5)-(t.priority??5)),this.build(),this.ctx?.requestRender()}setFilter(e){this.filter=e,this.revision++,this.ctx?.requestRender()}remeasure(){this.revision++;for(let e of this.entries)e.w=0,e.h=0;this.ctx?.requestRender()}getVisibleIds(){return this.entries.filter(e=>e.shown).map(e=>e.spec.id)}onAttach(e){this.root=document.createElement(`div`),this.root.className=`de-label-layer`,this.root.dataset.layer=this.id,this.root.dataset.obstacles=`registered`,e.overlay.appendChild(this.root),this.build()}onDetach(){this.settleTimer!==null&&clearTimeout(this.settleTimer),this.settleTimer=null,this.laid=null,this.ctx&&Dc(this.ctx.overlay).clear(this.id),this.root?.remove(),this.root=null,this.entries=[]}onVisibilityChange(e){this.root&&(this.root.style.display=e?``:`none`),this.laid=null,!e&&this.ctx&&Dc(this.ctx.overlay).clear(this.id)}build(){let e=this.root;if(!e)return;this.revision++;let t=new Map;for(let e of this.entries)t.set(e.spec.id,e);let n=e=>JSON.stringify([e.text,e.sub??``,e.className??``,e.data??{}]);this.entries=this.specs.map(e=>{let r=t.get(e.id);if(r&&n(r.spec)===n(e))return t.delete(e.id),{...r,spec:e};let i=document.createElement(`div`);i.className=e.className?`de-label ${e.className}`:`de-label`,i.dataset.annotation=e.id;for(let[t,n]of Object.entries(e.data??{}))i.dataset[t]=n;let a=document.createElement(`span`);if(a.textContent=e.text,i.appendChild(a),e.sub){let t=document.createElement(`small`);t.textContent=e.sub,i.appendChild(t)}return i.style.visibility=`hidden`,{spec:e,el:i,w:0,h:0,shown:!1,dx:0,dy:0}});for(let e of t.values())e.el.remove();e.replaceChildren(...this.entries.map(e=>e.el))}onFrame(e){let t=this.ctx;t&&this.visible&&(this.throttle?this.throttledFrame(t,this.throttle):this.layout(t))}throttledFrame(e,t){let n=performance.now(),r=[];for(let t of this.entries){let n=e.project(t.spec.lon,t.spec.lat,t.spec.lift??this.lift);r.push(n.x,n.y,+!!n.visible)}let i=this.avoidBoxes(n).map(e=>`${e.l},${e.t},${e.r},${e.b}`),a=[this.revision,e.morph,e.overlay.clientWidth,e.overlay.clientHeight,t.key?.()??``,...i].join(`|`),o=Zl(r,this.framePos);this.framePos=r;let s=this.laid,c=s!==null&&s.key===a;if(c&&!this.owed&&Zl(r,s.pos))return;if(c&&!o&&n>=s.at&&n-s.at<t.intervalMs){this.follow(e,r),this.owed=!0,this.settleTimer??=setTimeout(()=>{this.settleTimer=null,this.owed&&this.ctx?.requestRender()},Math.ceil(t.intervalMs-(n-s.at)));return}let l=this.owed&&o,u=l?this.look():``;this.layout(e),this.laid={at:n,key:a,pos:r},this.owed=!1,this.settleTimer!==null&&clearTimeout(this.settleTimer),this.settleTimer=null,l&&this.look()!==u&&t.onSettled?.()}look(){return this.entries.map(e=>e.shown?`${e.spec.id}:${e.el.style.transform}`:``).join(`|`)}follow(e,t){let n=[],r=this.padding;this.entries.forEach((e,i)=>{if(!e.shown)return;if(t[i*3+2]===0){e.el.style.visibility=`hidden`,e.shown=!1;return}let a=t[i*3]+e.dx,o=t[i*3+1]+e.dy;e.el.style.transform=Xl(a,o,e),n.push({l:a-e.w/2-r,t:o-e.h/2-r,r:a+e.w/2+r,b:o+e.h/2+r})}),this.registerObstacles&&Dc(e.overlay).set(this.id,n)}layout(e){this.layoutCount++;let t=[],n=this.padding,r=0,i=e.overlay.clientWidth,a=e.overlay.clientHeight;for(let e of this.entries)e.w===0&&(e.w=e.el.offsetWidth,e.h=e.el.offsetHeight);let o=e.morph>=.5,s=this.fit.view&&!o&&e.morph<.02?Ul(e,this.fit.view()):null,c=this.fit.view!==void 0&&e.morph>=.02&&e.morph<.98,l=this.avoidBoxes(performance.now()),u=new Set,d=this.fit.deferred,f=d?[...this.entries.filter(e=>!d(e.spec)),...this.entries.filter(e=>d(e.spec))]:this.entries,p=this.fit.exclusiveGroups===!0;for(let o of f){let d=e.project(o.spec.lon,o.spec.lat,o.spec.lift??this.lift),f=d.visible&&(this.filter===null||this.filter(o.spec));f&&!o.spec.always&&!o.spec.uncapped&&r>=this.maxVisible&&(f=!1),f&&(o.spec.fallback||p)&&o.spec.group&&u.has(o.spec.group)&&(f=!1);let[m,h]=o.spec.offset??[0,0],g=d.x+m,_=d.y+h;f&&!o.spec.always&&c&&(f=!1);let v=this.fit.blocked,y={x:g,y:_},b=!1;if(f&&!o.spec.always&&(s||l.length>0)){let e=e=>(!s||Kl(s,e))&&!l.some(t=>e.l<t.r&&e.r>t.l&&e.t<t.b&&e.b>t.t)&&!(v&&v(o.spec,e,y));b=!0;let t=s?{x:s.cx,y:s.cy}:{x:g,y:_},n=s?this.fit.maxShift?.(o.w,o.h)??o.w/2+o.h:0,r=Yl(g,_,o.w,o.h,0,t,n,e);r?(g=r.x,_=r.y):f=!1}let x={l:g-o.w/2-n,t:_-o.h/2-n,r:g+o.w/2+n,b:_+o.h/2+n};if(f&&!o.spec.always&&(x.l<0||x.t<0||x.r>i||x.b>a)&&(f=!1),f&&!o.spec.always&&!b&&v?.(o.spec,{l:g-o.w/2,t:_-o.h/2,r:g+o.w/2,b:_+o.h/2},y)&&(f=!1),f&&!o.spec.always){for(let e of t)if(x.l<e.r&&x.r>e.l&&x.t<e.b&&x.b>e.t){f=!1;break}}f&&(t.push(x),!o.spec.always&&!o.spec.uncapped&&r++,o.spec.group&&u.add(o.spec.group),o.dx=g-d.x,o.dy=_-d.y,o.el.style.transform=Xl(g,_,o)),f!==o.shown&&(o.el.style.visibility=f?`visible`:`hidden`,o.shown=f)}this.registerObstacles&&Dc(e.overlay).set(this.id,t)}};function $l(e,t,n=1){return{color:t.color,haloColor:t.haloColor??`#ffffff`,haloOpacity:t.haloOpacity??.92,width:e,haloExtra:2.2,tooth:{halfBase:(1.55*e+.6)*n,height:(2.6*e+.8)*n,spacingPx:(7.5*e+6)*n}}}var eu=.15;function tu(e,t,n=eu){let r=Math.floor(Math.log2(Math.max(e,1e-6)));if(t===null)return r;let i=2**t/(1+n),a=2**(t+1)*(1+n);return e>=i&&e<a?t:r}function nu(e,t){return t/2**(e+.5)}function ru(e,t,n){let r=[];return n>0&&e.forEach((e,i)=>{let a=t[i],o=e.length/2;for(let e=0;e+1<o;e++){let t=a[e],o=a[e+1],s=o-t;if(!(s>1e-12))continue;let c=Math.ceil((t-n/2)/n-1e-9);for(;;c++){let a=n/2+c*n;if(!(a<t-1e-12)){if(a>=o)break;r.push({part:i,seg:e,t:(a-t)/s})}}}}),r}function iu(e,t,n=0){let r=[[-e,0],[e,0],[0,t]];if(n<=0)return r;let i=Math.hypot(e,t),a=e*t/(e+i),o=(a+n)/a;return r.map(([e,t])=>[e*o,a+(t-a)*o])}var au=`
  ${N}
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
`,ou=`
  uniform vec4 uColor;
  void main() {
    gl_FragColor = uColor;
    #include <colorspace_fragment>
  }
`,su=class{mesh;geometry;material;count=0;constructor(e,t,n,r){let i=new F(n);this.material=new w({uniforms:{uMorph:e.uMorph,uLiftCut:e.uLiftCut,uResolution:e.uResolution,uPixelRatio:e.uPixelRatio,uLift:{value:t},uColor:{value:new R(i.r,i.g,i.b,r)}},vertexShader:au,fragmentShader:ou,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.geometry=new dt,this.mesh=new b(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1}set(e,t,n){this.geometry.dispose();let r=new dt,i=e.length*3,a=new Float32Array(Math.max(1,i)*4),o=new Float32Array(Math.max(1,i)*4),s=new Float32Array(Math.max(1,i)),c=new Float32Array(Math.max(1,i)*2);e.forEach((e,r)=>{let i=e.a[0]*H,l=e.a[1]*H,u=e.b[0]*H,d=e.b[1]*H;for(let f=0;f<3;f++){let p=(r*3+f)*4;a[p]=i,a[p+1]=l,n.forwardRad(i,l,a,p+2),o[p]=u,o[p+1]=d,n.forwardRad(u,d,o,p+2),s[r*3+f]=e.t,c[(r*3+f)*2]=t[f][0],c[(r*3+f)*2+1]=t[f][1]*e.sign}}),r.setAttribute(`aA`,new B(a,4)),r.setAttribute(`aB`,new B(o,4)),r.setAttribute(`aT`,new B(s,1)),r.setAttribute(`aCorner`,new B(c,2)),r.setDrawRange(0,i),r.boundingSphere=new Te(new G,10),this.geometry=r,this.mesh.geometry=r,this.count=e.length,this.mesh.visible=i>0}dispose(){this.geometry.dispose(),this.material.dispose()}},cu=class extends ot{specs=[];style;lift;haloLine=null;line=null;haloTeeth=null;teeth=null;cut=[];cutFor=null;level=null;bases=[];stats={toothBuildMs:0,toothBuilds:0,lineBuildMs:0};constructor(e,t,n={}){super(e),this.style=t,this.lift=n.lift??.004}setTooth(e){this.style={...this.style,tooth:{...e}},this.ctx&&(this.buildTeeth(),this.ctx.requestRender())}setLines(e){this.specs=e.filter(e=>e.points.length>=2),this.cutFor=null,this.rebuild()}get toothCount(){return this.teeth?.count??0}get toothLevel(){return this.level}toothPoints(){let e=this.ctx?.projection.centralLon??0;return this.bases.map(([t,n])=>[((t+e+180)%360+360)%360-180,n])}maxFlatSegmentLength(){return this.line?.maxFlatSegmentLength()??0}onAttach(e){let t=this.style;this.haloLine=new Wc(e.uniforms,{color:t.haloColor,width:t.width+t.haloExtra,opacity:t.haloOpacity,cap:`round`},{lift:this.lift}),this.line=new Wc(e.uniforms,{color:t.color,width:t.width,cap:`round`},{lift:this.lift}),this.haloTeeth=new su(e.uniforms,this.lift,t.haloColor,t.haloOpacity),this.teeth=new su(e.uniforms,this.lift,t.color,1),this.haloLine.mesh.renderOrder=0,this.haloTeeth.mesh.renderOrder=1,this.line.mesh.renderOrder=2,this.teeth.mesh.renderOrder=3,e.group.add(this.haloLine.mesh,this.haloTeeth.mesh,this.line.mesh,this.teeth.mesh),this.cutFor=null,this.level=null,this.rebuild()}onDetach(){this.haloLine?.dispose(),this.line?.dispose(),this.haloTeeth?.dispose(),this.teeth?.dispose(),this.haloLine=this.line=null,this.haloTeeth=this.teeth=null,this.cut=[],this.cutFor=null}onProjectionChange(){this.rebuild()}onFrame(e){let t=this.ctx;if(!t||!this.teeth)return;let n=tu(this.pxPerRad(t),this.level);n!==this.level&&(this.level=n,this.buildTeeth(),t.requestRender())}pxPerRad(e){let t=e.uniforms;return t.uDashScale.value/Math.max(t.uPixelRatio.value,1e-6)}rebuild(){let e=this.ctx;if(!e||!this.line||!this.haloLine)return;let t=e.projection,n=performance.now();if(this.cutFor!==t){if(this.cutFor&&this.cutFor.centralLon===t.centralLon)this.line.reproject(t),this.haloLine.reproject(t);else{this.cut=this.specs.map(e=>{let n=ft(e.points,.5,`lonlat`),{parts:r,distances:i}=yt(n,t.centralLon,qe(n));return{parts:r,distances:i,side:e.side}});let e=this.cut.flatMap(e=>e.parts),n=this.cut.flatMap(e=>e.distances);this.line.setParts(e,t,{distances:n}),this.haloLine.setParts(e,t,{distances:n})}this.cutFor=t}this.stats.lineBuildMs=performance.now()-n,this.level=tu(this.pxPerRad(e),this.level),this.buildTeeth(),e.requestRender()}buildTeeth(){let e=this.ctx;if(!e||!this.teeth||!this.haloTeeth||this.level===null)return;let t=performance.now(),n=this.style,r=nu(this.level,n.tooth.spacingPx),i=[];for(let e of this.cut){if(!e.side)continue;let t=e.side===`L`?1:-1;for(let n of ru(e.parts,e.distances,r)){let r=e.parts[n.part],a=n.seg*2;i.push({a:[r[a],r[a+1]],b:[r[a+2],r[a+3]],t:n.t,sign:t})}}this.bases=i.map(e=>[e.a[0]+(e.b[0]-e.a[0])*e.t,e.a[1]+(e.b[1]-e.a[1])*e.t]);let a=e.projection;this.teeth.set(i,iu(n.tooth.halfBase,n.tooth.height),a),this.haloTeeth.set(i,iu(n.tooth.halfBase,n.tooth.height,n.haloExtra/2),a),this.stats.toothBuildMs=performance.now()-t,this.stats.toothBuilds++}},lu=Math.PI/180;function uu(e,t){let n=Math.cos((e[1]+t[1])/2*lu);return Math.hypot((t[0]-e[0])*n,t[1]-e[1])}function du(e,t=1){let n=e.length;if(n<2)return e.map(e=>[e[0],e[1]]);let r=[],i=t=>e[Math.max(0,Math.min(n-1,t))];for(let e=0;e<n-1;e++){let a=i(e-1),o=i(e),s=i(e+1),c=i(e+2),l=Math.max(1,Math.ceil(uu(o,s)/t));for(let e=0;e<l;e++){let t=e/l;if(n===2){r.push([o[0]+(s[0]-o[0])*t,o[1]+(s[1]-o[1])*t]);continue}let i=t*t,u=i*t,d=(e,n,r,a)=>.5*(2*n+(r-e)*t+(2*e-5*n+4*r-a)*i+(3*n-e-3*r+a)*u);r.push([d(a[0],o[0],s[0],c[0]),d(a[1],o[1],s[1],c[1])])}}let a=e[n-1];return r.push([a[0],a[1]]),r}function fu(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+uu(e[n-1],e[n]));return t}function pu(e,t,n){let r=t[t.length-1]??0;if(n<=0||e.length<2)return e[0];if(n>=r)return e[e.length-1];let i=0,a=t.length-1;for(;a-i>1;){let e=i+a>>1;t[e]<=n?i=e:a=e}let o=e[i],s=e[a],c=t[a]-t[i],l=c>0?(n-t[i])/c:0;return[o[0]+(s[0]-o[0])*l,o[1]+(s[1]-o[1])*l]}function mu(e,t,n){let r=t*lu,i=e[1]+Math.cos(r)*n,a=Math.max(.05,Math.cos((e[1]+i)/2*lu));return[e[0]+Math.sin(r)*n/a,i]}function hu(e,t){let n=fu(e),r=n[n.length-1]??0,i=t.width/2,a=t.headLength??t.width*1.7,o=Math.min(a,r*(t.maxHeadFraction??.55)),s=(t.headWidth??t.width*2.1)/2;t.shrinkHead&&o<a&&a>0&&(s=Math.max(Math.min(s,i*1.6),o/a*s));let c=t.taper??1,l=Math.max(r-o,1e-6),u=[];for(let e of[...t.midHeads??[]].sort((e,t)=>e-t)){if(!(e-o>=o*1.5&&e<=l-o*1.5))continue;let t=u[u.length-1];t!==void 0&&e-o<t+o||u.push(e)}let d=e=>u.some(t=>e>t-o+1e-9&&e<t-1e-9),f=[];for(let t=0;t<e.length;t++){let r=n[t];r<l-1e-9&&!d(r)&&f.push({p:e[t],s:r})}for(let t of u)f.push({p:pu(e,n,t-o),s:t-o}),f.push({p:pu(e,n,t),s:t});f.sort((e,t)=>e.s-t.s);let p=pu(e,n,l);f.push({p,s:l});let m=e[e.length-1],h=e=>{let t=f[Math.max(0,e-1)].p,n=e+1<f.length?f[e+1].p:m,r=f[e].p[1],i=Math.max(.05,Math.cos(r*lu)),a=(n[0]-t[0])*i,o=n[1]-t[1],s=Math.hypot(a,o)||1;return[-o/s,a/s,i]},g=(e,t,n)=>[e[0]+t[0]*n/t[2],e[1]+t[1]*n],_=[],v=[],y=[],b=[],x=[],S=[],C=[],w=[],T=1e3,E=e=>i*(c+(1-c)*(e/l));f.forEach((e,t)=>{let n=h(t),r=E(e.s),a=g(e.p,n,r),o=g(e.p,n,-r);if(_.push(a,o),v.push(e.s,e.s),y.push(r,-r),b.push([0,2*r,T,i],[2*r,0,T,i]),S.push(!1,!1),C.push(a),w.push(o),t>0&&!d((f[t-1].s+e.s)/2)){let e=t*2;x.push(e-2,e-1,e,e-1,e+1,e)}});let D=(e,t,n,r)=>{let i=Math.max(.05,Math.cos(r*lu)),a=e[0]*i,o=t[0]*i,s=n[0]*i,c=Math.hypot(s-o,n[1]-t[1])||1e-9;return Math.abs((s-o)*(t[1]-e[1])-(o-a)*(n[1]-t[1]))/c},O=(e,t,n,r,a)=>{let o=g(e,t,s),c=g(e,t,-s),l=e[1],u=D(o,c,n,l),d=D(c,o,n,l),f=D(n,o,c,l),p=(e,t)=>({p:[(e.p[0]+t.p[0])/2,(e.p[1]+t.p[1])/2],s:(e.s+t.s)/2,a:(e.a+t.a)/2,b:[(e.b[0]+t.b[0])/2,(e.b[1]+t.b[1])/2,(e.b[2]+t.b[2])/2]}),m=(e,t,n,r)=>{if(r===0){let r=_.length;for(let r of[e,t,n])_.push(r.p),v.push(r.s),y.push(r.a),b.push([r.b[1]*d,r.b[0]*u,r.b[2]*f,i]),S.push(!0);x.push(r,r+1,r+2);return}let a=p(e,t),o=p(t,n),s=p(n,e);m(e,a,s,r-1),m(a,t,o,r-1),m(s,o,n,r-1),m(a,o,s,r-1)};return m({p:o,s:r,a:s,b:[1,0,0]},{p:c,s:r,a:-s,b:[0,1,0]},{p:[n[0],n[1]],s:a,a:0,b:[0,0,1]},3),{hl:o,hr:c}};for(let e of u){let t=f.findIndex(t=>Math.abs(t.s-(e-o))<1e-9),n=f.findIndex(t=>Math.abs(t.s-e)<1e-9);if(t<0||n<0)continue;let r=f[t].p,a=f[n].p,{hl:c,hr:l}=O(r,h(t),a,e-o,e),u=E(e);if(s<=u)continue;let d=1-u/s,p=e-o+d*o,m=h(n);for(let t of[1,-1]){let n=t>0?c:l,r=[n[0]+d*(a[0]-n[0]),n[1]+d*(a[1]-n[1])],o=g(a,m,t*u),s=_.length;_.push(r,o,[a[0],a[1]]),v.push(p,e,e),y.push(t*u,t*u,0),b.push([0,0,T,i],[0,D(o,r,a,a[1]),T,i],[u,0,T,i]),S.push(!0,!0,!0),x.push(s,s+1,s+2)}}let{hl:k,hr:A}=O(p,h(f.length-1),m,l,r);return{vertices:_,along:v,across:y,edge:b,indices:x,head:S,midHeads:u,outline:[...C,k,[m[0],m[1]],A,...w.reverse(),C[0]],length:r}}function gu(e){let t=(e.insetDeg??2.4)*lu,n=e.bottom??.014,r=Math.max(n+.01,e.top),i=Math.max(n+.01,e.topDown??e.top),a=Math.sign(e.downLat-e.upLat)||1,o=e.upLat*lu+t*a,s=e.downLat*lu-t*a,c=Math.min(.42*(Math.min(r,i)-n),.3*Math.abs(s-o)),l=[[s,n],[o,n],[o,r],[s,i]],u=e.step??.006,d=[],f=[];for(let e=0;e<4;e++){let t=l[(e+3)%4],n=l[e],r=l[(e+1)%4],i=(e,t)=>{let n=t[0]-e[0],r=t[1]-e[1],i=Math.hypot(n,r)||1;return[n/i,r/i]},a=i(n,t),o=i(n,r),s=[n[0]+a[0]*c,n[1]+a[1]*c],p=[n[0]+o[0]*c,n[1]+o[1]*c];for(let e=0;e<10;e++){let t=e/10,r=1-t;d.push([r*r*s[0]+2*r*t*n[0]+t*t*p[0],r*r*s[1]+2*r*t*n[1]+t*t*p[1]])}f.push(d.length);let m=[r[0]-o[0]*c,r[1]-o[1]*c],h=Math.hypot(m[0]-p[0],m[1]-p[1]),g=Math.max(1,Math.ceil(h/u));for(let e=0;e<g;e++){let t=e/g;d.push([p[0]+(m[0]-p[0])*t,p[1]+(m[1]-p[1])*t])}}d.push([d[0][0],d[0][1]]);let p=[0];for(let e=1;e<d.length;e++)p.push(p[e-1]+Math.hypot(d[e][0]-d[e-1][0],d[e][1]-d[e-1][1]));let m=d.map((e,t)=>{let n=d[Math.max(0,t-1)],r=d[Math.min(d.length-1,t+1)],i=r[0]-n[0],a=r[1]-n[1];return a/(Math.hypot(i,a)||1)}),h=(p[f[0]]+p[f[1]-10])/2,g=(p[f[1]]+p[f[2]-10])/2,_=(p[f[2]]+p[f[3]-10])/2,v=(p[f[3]]+p[p.length-1])/2;return{points:d.map(([e,t])=>[e/lu,t]),along:p,vertical:m,legMid:{surface:h,rising:g,aloft:_,sinking:v},center:[(o+s)/2/lu,(n+(r+i)/2)/2],length:p[p.length-1]}}function _u(e,t){let n=e.points.map(([e,t])=>[e*lu,t]),r=n.length,i=0;for(let e=0;e+1<r;e++)i+=n[e][0]*n[e+1][1]-n[e+1][0]*n[e][1];let a=i>0,o=t/2,s=[],c=[],l=[];for(let e=0;e<r;e++){let t=n[e===0?r-2:e-1],i=n[e===r-1?1:e+1],u=i[0]-t[0],d=i[1]-t[1],f=Math.hypot(u,d)||1,p=(a?d:-d)/f,m=(a?-u:u)/f,h=n[e];s.push([(h[0]-p*o)/lu,h[1]-m*o]),c.push([(h[0]+p*o)/lu,h[1]+m*o]),l.push(m)}return{inner:s,outer:c,outwardUp:l}}function vu(e,t,n){if(!(t>0)||!(e>0))return[];let r=Math.max(0,Math.floor((e-t/2)/t)),i=[];for(let t=1;t<=r;t++)i.push(e*t/(r+1)+n/2);return i}var yu=`
  ${N}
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
`,bu=`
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
`,xu=`
  uniform float uTime;   // 秒；流動的條紋用
  uniform float uFlow;   // 1 表示播放流動
  uniform float uPulse;  // 0 到 1：尾端閃亮的強度
  uniform float uEdgeWidth; // 細邊（CSS 像素）
  varying vec2 vStripe;
  varying vec2 vDash;
  ${bu}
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
`,Su=`
  uniform vec3 uShadowColor;
  uniform float uShadowAlpha;
  uniform float uSoft;  // 柔邊寬度（CSS 像素）
  varying vec2 vDash;
  ${bu}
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
`,Cu=class extends ot{specs=[];geometry=null;material=null;shadowMaterial=null;mesh=null;shadowMesh=null;lift;edgeWidth;shadow;shadowScale=1;widthScale=1;flowing=!1;hasFlash=!1;startTime=-1;flashStart=-1;constructor(e=`block-arrows`,t={}){super(e),this.lift=t.lift??.003,this.edgeWidth=t.edgeWidth??.9,this.shadow=t.shadow??.24}setArrows(e){this.specs=[...e],this.rebuild()}getArrows(){return this.specs}setFlowing(e){e!==this.flowing&&(this.flowing=e,this.material&&(this.material.uniforms.uFlow.value=+!!e),this.ctx?.requestRender())}setEdgeWidth(e){this.edgeWidth=e,this.material&&(this.material.uniforms.uEdgeWidth.value=e),this.ctx?.requestRender()}setShadowScale(e){this.shadowScale=e,this.applyShadow(),this.ctx?.requestRender()}setWidthScale(e){let t=Number.isFinite(e)&&e>0?e:1;Math.abs(t-this.widthScale)<1e-6||(this.widthScale=t,this.rebuild())}getWidthScale(){return this.widthScale}triangleCount(){return this.geometry?(this.geometry.getIndex()?.count??0)/3:0}applyShadow(){let e=this.ctx;if(!e||!this.shadowMaterial)return;let t=e.uniforms.uPixelRatio.value,n=this.shadowMaterial.uniforms;n.uOffset.value.set(1.2*t*this.shadowScale,-3.2*t*this.shadowScale),n.uSoft.value=5*this.shadowScale}onAttach(e){this.material=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uResolution:e.uniforms.uResolution,uPixelRatio:e.uniforms.uPixelRatio,uLift:{value:this.lift},uOffset:{value:new W(0,0)},uTime:{value:0},uFlow:{value:+!!this.flowing},uPulse:{value:0},uEdgeWidth:{value:this.edgeWidth}},vertexShader:yu,fragmentShader:xu,transparent:!0,depthWrite:!0,depthTest:!0,side:2}),this.shadowMaterial=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uResolution:e.uniforms.uResolution,uPixelRatio:e.uniforms.uPixelRatio,uLift:{value:this.lift*.8},uOffset:{value:new W(0,0)},uShadowColor:{value:new F(`#1f2a36`)},uShadowAlpha:{value:this.shadow},uSoft:{value:4}},vertexShader:yu,fragmentShader:Su,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.rebuild()}onDetach(){this.geometry?.dispose(),this.material?.dispose(),this.shadowMaterial?.dispose(),this.geometry=null,this.material=null,this.shadowMaterial=null,this.mesh=null,this.shadowMesh=null}onProjectionChange(){this.rebuild()}onFrame(e){if(!this.material||!this.ctx||(this.applyShadow(),!this.flowing&&!this.hasFlash))return;this.startTime<0&&(this.startTime=e.time);let t=(e.time-this.startTime)/1e3;this.material.uniforms.uTime.value=t,this.hasFlash&&this.flashStart<0&&(this.flashStart=e.time);let n=0;if(this.hasFlash){let t=((e.time-this.flashStart)/1200%1+1)%1;n=this.flowing?t<.58?1:.15:1}this.material.uniforms.uPulse.value=n,(this.flowing||this.hasFlash)&&this.hasGeometry()&&this.ctx.requestRender()}hasGeometry(){return this.triangleCount()>0}rebuild(){let e=this.ctx;if(!e||!this.material||!this.shadowMaterial)return;let t=e.projection,n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=new F,d=new F,f=new F,p=this.hasFlash;this.hasFlash=!1;for(let e of this.specs){if(e.points.length<2)continue;let p=e.points.length>2?du(e.points,1):du(e.points,2),m=this.widthScale,h=(e.headLength??e.width*1.7)*m,g;if(e.midHeadSpacing){let t=fu(p);g=vu(t[t.length-1]??0,e.midHeadSpacing,h)}let _=hu(p,{...e,width:e.width*m,headWidth:(e.headWidth??e.width*2.1)*m,headLength:h,midHeads:g}),v=e.opacity??.62;u.set(e.color),d.set(e.southColor??e.color),f.set(e.edgeColor??e.color),e.flashTail&&(this.hasFlash=!0);let y=Math.max(_.length,1e-6),b=e.stripe===`dash`?1:e.stripe===`dot`?2:0,x=e.width*m*(b===1?1.5:.7),S=e.width*m*1.9,C=_.vertices[0][0],w=t.relativeLon(C),T=1/0,E=-1/0,D=_.vertices.map(e=>{let t=w+(e[0]-C);return t<T&&(T=t),t>E&&(E=t),t}),O=[0];E>180&&O.push(-360),T<-180&&O.push(360);for(let t of O){let p=n.length/2;_.vertices.forEach((l,p)=>{n.push((D[p]+t)*H,l[1]*H);let m=e.southColor&&l[1]<0?d:u;r.push(m.r,m.g,m.b,v),i.push(f.r,f.g,f.b,e.edgeScale??1),a.push(_.along[p],_.across[p],+!!e.flashTail,e.gradient===!1?1:_.along[p]/y),o.push(..._.edge[p]),s.push(_.head[p]?0:b,x),c.push(e.dashed&&!_.head[p]?1:0,S)});for(let e of _.indices)l.push(p+e)}}this.geometry?.dispose();let m=new dt,h=new Float32Array(n),g=new Float32Array(h.length);for(let e=0;e<h.length;e+=2)t.forwardRad(h[e],h[e+1],g,e);m.setAttribute(`position`,new B(new Float32Array(h.length/2*3),3)),m.setAttribute(`lonlat`,new B(h,2)),m.setAttribute(`flatPos`,new B(g,2)),m.setAttribute(`aColor`,new B(new Float32Array(r),4)),m.setAttribute(`aEdgeColor`,new B(new Float32Array(i),4)),m.setAttribute(`aFlow`,new B(new Float32Array(a),4)),m.setAttribute(`aEdge`,new B(new Float32Array(o),4)),m.setAttribute(`aStripe`,new B(new Float32Array(s),2)),m.setAttribute(`aDash`,new B(new Float32Array(c),2)),m.setIndex(l),m.boundingSphere=new Te(new G,10),this.geometry=m,this.mesh&&this.shadowMesh?(this.mesh.geometry=m,this.shadowMesh.geometry=m):(this.mesh=new b(m,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,this.shadowMesh=new b(m,this.shadowMaterial),this.shadowMesh.frustumCulled=!1,this.shadowMesh.renderOrder=1,e.group.add(this.mesh,this.shadowMesh)),this.mesh.visible=l.length>0,this.shadowMesh.visible=l.length>0&&this.shadow>0,this.applyShadow(),this.hasFlash||(this.material.uniforms.uPulse.value=0),this.hasFlash&&!p&&(this.flashStart=-1),e.requestRender()}},wu=`
  ${N}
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
`,Tu=`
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
`,Eu=`
  ${N}
  attribute vec2 lonlat;
  attribute vec2 flatPos;
  uniform float uPixelRatio;
  uniform float uRing;
  uniform float uLift;
  varying float vHalf;
  void main() {
    vHalf = uRing + 4.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(morphPos(lonlat, flatPos, uLift), 1.0);
    gl_PointSize = 2.0 * vHalf * uPixelRatio;
  }
`,Du=`
  uniform float uRing;
  varying float vHalf;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0 * vHalf;
    float off = abs(d - uRing);
    float dark = 1.0 - smoothstep(2.25 - 0.6, 2.25 + 0.6, off);
    float white = 1.0 - smoothstep(1.1 - 0.6, 1.1 + 0.6, off);
    if (dark < 0.004) discard;
    vec3 c = mix(vec3(0.0), vec3(1.0), white);
    gl_FragColor = vec4(c, max(dark * 0.85, white));
    #include <colorspace_fragment>
  }
`,Ou=class extends ot{dots=[];opacity;lift;scale=1;geometry=null;material=null;object=null;ringGeometry=null;ringMaterial=null;ringObject=null;selected=null;constructor(e,t={}){super(e),this.opacity=t.opacity??1,this.lift=t.lift??.004}setDots(e){this.dots=[...e],this.selected!==null&&this.selected>=this.dots.length&&(this.selected=null),this.ctx&&(this.build(),this.buildRing(),this.ctx.requestRender())}get count(){return this.dots.length}setScale(e){e!==this.scale&&(this.scale=e,this.material&&(this.material.uniforms.uScale.value=e),this.updateRingSize(),this.ctx?.requestRender())}getScale(){return this.scale}setSelected(e){let t=e!==null&&e>=0&&e<this.dots.length?e:null;t!==this.selected&&(this.selected=t,this.buildRing(),this.ctx?.requestRender())}onAttach(e){this.material=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uPixelRatio:e.uniforms.uPixelRatio,uScale:{value:this.scale},uOpacity:{value:this.opacity},uLift:{value:this.lift}},vertexShader:wu,fragmentShader:Tu,transparent:!0,depthWrite:!1,depthTest:!0}),this.ringMaterial=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uPixelRatio:e.uniforms.uPixelRatio,uRing:{value:8},uLift:{value:this.lift}},vertexShader:Eu,fragmentShader:Du,transparent:!0,depthWrite:!1,depthTest:!0}),this.build(),this.buildRing()}onDetach(){this.geometry?.dispose(),this.material?.dispose(),this.ringGeometry?.dispose(),this.ringMaterial?.dispose(),this.geometry=null,this.material=null,this.object=null,this.ringGeometry=null,this.ringMaterial=null,this.ringObject=null}onProjectionChange(){this.updateFlat(this.geometry,this.dots);let e=this.selected===null?null:this.dots[this.selected];this.updateFlat(this.ringGeometry,e?[e]:[])}makeGeometry(e){let t=e.length,n=new dt;return n.setAttribute(`position`,new B(new Float32Array(t*3),3)),n.setAttribute(`lonlat`,new B(new Float32Array(t*2),2)),n.setAttribute(`flatPos`,new B(new Float32Array(t*2),2)),n.boundingSphere=new Te(new G,10),n}build(){let e=this.ctx;if(!e||!this.material)return;this.object&&e.group.remove(this.object),this.geometry?.dispose();let t=this.dots.length,n=this.makeGeometry(this.dots),r=new Float32Array(t*3),i=new Float32Array(t*4),a=new Float32Array(t),o=new Map,s=e=>{let t=o.get(e);return t||(t=new F(e),o.set(e,t)),t};this.dots.forEach((e,t)=>{let n=s(e.fill);r[t*3]=n.r,r[t*3+1]=n.g,r[t*3+2]=n.b;let o=s(e.edge);i[t*4]=o.r,i[t*4+1]=o.g,i[t*4+2]=o.b,i[t*4+3]=e.edgeOpacity??1,a[t]=e.radius}),n.setAttribute(`aFill`,new B(r,3)),n.setAttribute(`aEdge`,new B(i,4)),n.setAttribute(`aRadius`,new B(a,1)),this.geometry=n,this.object=new rt(n,this.material),this.object.frustumCulled=!1,e.group.add(this.object),this.updateFlat(n,this.dots)}buildRing(){let e=this.ctx;if(!e||!this.ringMaterial)return;this.ringObject&&e.group.remove(this.ringObject),this.ringGeometry?.dispose(),this.ringGeometry=null,this.ringObject=null;let t=this.selected===null?null:this.dots[this.selected];if(!t)return;let n=this.makeGeometry([t]);this.ringGeometry=n,this.ringObject=new rt(n,this.ringMaterial),this.ringObject.frustumCulled=!1,this.ringObject.renderOrder=1,e.group.add(this.ringObject),this.updateFlat(n,[t]),this.updateRingSize()}updateRingSize(){let e=this.selected===null?null:this.dots[this.selected];this.ringMaterial&&e&&(this.ringMaterial.uniforms.uRing.value=e.radius*this.scale+5)}updateFlat(e,t){let n=this.ctx;if(!n||!e)return;let r=n.projection,i=e.getAttribute(`lonlat`),a=e.getAttribute(`flatPos`),o=i.array,s=a.array;t.forEach((e,t)=>{o[t*2]=r.relativeLon(e.lon)*H,o[t*2+1]=e.lat*H,r.forwardRad(o[t*2],o[t*2+1],s,t*2)}),i.needsUpdate=!0,a.needsUpdate=!0,n.requestRender()}},ku=5.5;function Au(e){return e>0?(ku/e)**.7:1}var ju=`
  ${N}
  ${Fc}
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
`,Mu=`
  varying vec4 vColor;
  void main() {
    gl_FragColor = vColor;
    #include <colorspace_fragment>
  }
`,Nu=class extends ot{specs=[];built=[];casing=null;core=null;headMaterial=null;headUnder=null;headTop=null;lift;fadeTo;casingColor;casingWidth;dotSpacing;dotSpeed;flowing=!1;clock=0;lastTime=-1;ribbons;ribbonScale=1;constructor(e=`flow-lines`,t={}){super(e),this.ribbons=new Cu(`${e}:ribbons`,{lift:t.lift??.0042,edgeWidth:1,shadow:.2}),this.lift=t.lift??.0042,this.casingColor=t.casingColor??`#ffffff`,this.casingWidth=t.casingWidth??1.5,this.dotSpacing=t.dotSpacing??64,this.dotSpeed=t.dotSpeed??40,this.fadeTo=t.fadeTo??`#eef3f6`}setLines(e){this.specs=[...e],this.rebuild()}getRibbons(){return this.ribbons.getArrows()}getLines(){return this.specs}setCasingWidth(e){this.casingWidth=e,this.rebuild()}setFlowing(e){e!==this.flowing&&(this.flowing=e,this.lastTime=-1,this.ribbons.setFlowing(e),this.applyFlow(),this.ctx?.requestRender())}applyFlow(){this.core?.setFlow(this.flowing,this.clock,this.dotSpacing,18,this.dotSpeed)}hitTest(e,t,n=18){let r=this.ctx;if(!r||!this.visible)return null;let i=r.overlay.getBoundingClientRect(),a=e-i.left,o=t-i.top,s=null,c=n;for(let e of this.built){let t=e.spec.ribbon?e.spec.ribbon.widthPx/2:0,n=null;for(let i=0;i<e.path.length;i+=2){let l=e.path[i],u=r.project(l[0],l[1],this.lift);if(n&&n.visible&&u.visible){let r=Lu(a,o,n.x,n.y,u.x,u.y)-t;r<c&&(c=r,s=e.spec.id)}n=u}}return s}maxFlatSegmentLength(){return this.core?.maxFlatSegmentLength()??0}onAttach(e){let t={lift:this.lift,perPartStyle:!0};this.casing=new Wc(e.uniforms,{color:`#fff`,width:3,cap:`round`},t),this.core=new Wc(e.uniforms,{color:`#000`,width:3,cap:`round`},{...t,flow:!0}),this.casing.mesh.renderOrder=0,this.core.mesh.renderOrder=2,this.applyFlow(),this.headMaterial=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uResolution:e.uniforms.uResolution,uPixelRatio:e.uniforms.uPixelRatio,uLift:{value:this.lift}},vertexShader:ju,fragmentShader:Mu,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),e.group.add(this.casing.mesh,this.core.mesh),this.ribbons.attach(e),this.rebuild()}onDetach(){this.ribbons.detach(),this.casing?.dispose(),this.core?.dispose(),this.headUnder?.geometry.dispose(),this.headTop?.geometry.dispose(),this.headMaterial?.dispose(),this.casing=null,this.core=null,this.headMaterial=null,this.headUnder=null,this.headTop=null}onProjectionChange(){this.ribbons.onProjectionChange(),this.rebuild()}onFrame(e){let t=this.ctx;if(!t)return;let n=Au(t.uniforms.uDashScale.value*H/Math.max(e.pixelRatio,1e-6)),r=Math.exp(Math.round(Math.log(n)*40)/40);Number.isFinite(r)&&Math.abs(r-this.ribbonScale)>1e-6&&(this.ribbonScale=r,this.ribbons.setWidthScale(r)),this.ribbons.onFrame(e),this.flowing&&(this.lastTime>=0&&(this.clock+=Math.min(.1,(e.time-this.lastTime)/1e3)),this.lastTime=e.time,this.applyFlow(),this.coreParts>0&&t.requestRender())}coreParts=0;rebuild(){let e=this.ctx;if(!e||!this.casing||!this.core||!this.headMaterial)return;let t=e.projection,n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=[];this.built=[];for(let e of this.specs){if(e.points.length<2)continue;let u=du(e.points,.5),d=fu(u),f=d[d.length-1]??0;if(f<=0)continue;if(this.built.push({spec:e,path:u,lengths:d}),e.ribbon){l.push(Fu(e,e.ribbon));continue}let p=e.opacity??1,m=p<1?Iu(e.color,this.fadeTo,1-p):e.color,h=yt(u,t.centralLon,d.map(e=>e*H)),g={color:m,width:e.width,opacity:1,dash:e.dash},_={color:this.casingColor,width:e.width+this.casingWidth*2,opacity:.92,dash:null};h.parts.forEach((t,s)=>{n.push(t),r.push(h.distances[s]),i.push(g),a.push(_),o.push(e.dots===!1?0:f*H)});let v=e.arrowSize??e.width*3.2;for(let t of e.arrows??[1]){let e=Math.max(0,Math.min(1,t))*f,n=pu(u,d,e),r=pu(u,d,Math.max(0,e-Math.max(.3,f*.02)));c.push({tip:n,from:r,color:this.casingColor,opacity:.92,size:v,grow:this.casingWidth}),s.push({tip:n,from:r,color:m,opacity:1,size:v,grow:0})}}this.coreParts=n.length,this.ribbons.setArrows(l),this.casing.setParts(n,t,{distances:r,styles:a}),this.core.setParts(n,t,{distances:r,styles:i,loops:o}),this.headUnder=this.setHeads(this.headUnder,c,t,e,1),this.headTop=this.setHeads(this.headTop,s,t,e,3),this.lastTime=-1,e.requestRender()}setHeads(e,t,n,r,i){e?.geometry.dispose();let a=new u;a.setAttribute(`position`,new B(new Float32Array([0,0,0,-1,.44,0,-.7,0,0,-1,-.44,0]),3)),a.setIndex([0,1,2,0,2,3]);let o=Math.max(1,t.length),s=new Float32Array(o*4),c=new Float32Array(o*4),l=new Float32Array(o*4),d=new Float32Array(o*2),f=new F;t.forEach((e,t)=>{let r=t*4,i=n.relativeLon(e.tip[0]),a=i+(e.from[0]-e.tip[0]);s[r]=i*H,s[r+1]=e.tip[1]*H,c[r]=a*H,c[r+1]=e.from[1]*H,n.forwardRad(s[r],s[r+1],s,r+2),n.forwardRad(c[r],c[r+1],c,r+2),f.set(e.color),l[r]=f.r,l[r+1]=f.g,l[r+2]=f.b,l[r+3]=e.opacity,d[t*2]=e.size,d[t*2+1]=e.grow}),a.setAttribute(`iTip`,new fe(s,4)),a.setAttribute(`iFrom`,new fe(c,4)),a.setAttribute(`iColor`,new fe(l,4)),a.setAttribute(`iSize`,new fe(d,2)),a.instanceCount=t.length,a.boundingSphere=new Te(new G,10);let p=e;return p?p.geometry=a:(p=new b(a,this.headMaterial),p.frustumCulled=!1,p.renderOrder=i,r.group.add(p)),p.visible=t.length>0,p}},Pu={width:2.6,length:2.4,maxFraction:.4,midSpacing:40};function Fu(e,t){let n=t.widthPx/ku;return{id:e.id,points:e.points,width:n,headWidth:n*Pu.width,headLength:n*Pu.length,maxHeadFraction:Pu.maxFraction,shrinkHead:!0,midHeadSpacing:Pu.midSpacing,taper:t.taper??1,color:e.color,edgeColor:t.edge??e.color,opacity:(e.opacity??1)*.92,gradient:!1,stripe:t.stripe}}function Iu(e,t,n){let r=new F(e),i=new F(t);return`#${r.lerp(i,Math.max(0,Math.min(1,n))).getHexString()}`}function Lu(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c)):0;return Math.hypot(e-n-o*l,t-r-s*l)}var Ru={high:{fill:`#8a96a3`,fillOpacity:.2,edge:`#4a5560`,texture:`#4a5560`,textureOpacity:.3},low:{fill:`#8a96a3`,fillOpacity:.12,edge:`#4a5560`,texture:`#1f2933`,textureOpacity:.5}},zu=8,Bu=`
  ${yo}
  #define MAX_BELTS ${zu}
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
`,Vu=class extends ot{belts=[];current=new Map;material=null;mesh=null;halfWidth;style;fadeMs;scale=1;lastTime=-1;constructor(e=`pressure-belts`,t={}){super(e),this.halfWidth=t.halfWidthDeg??7,this.style=t.style??Ru,this.fadeMs=t.fadeMs??300}setBelts(e){this.belts=e.slice(0,zu);for(let e of[...this.current.keys()])this.belts.some(t=>t.id===e)||this.current.delete(e);if(this.fadeMs<=0)for(let e of this.belts)this.current.set(e.id,+!!e.shown);this.lastTime=-1,this.upload(),this.ctx?.requestRender()}getBelts(){return this.belts}setFadeMs(e){this.fadeMs=e}setScale(e){this.scale=e,this.material&&(this.material.uniforms.uScale.value=e),this.ctx?.requestRender()}setStyle(e){this.style=e,this.applyStyle(),this.ctx?.requestRender()}applyStyle(){let e=this.material?.uniforms;if(!e)return;let t=new F,n=(n,r,i)=>{t.set(r),e[n].value.set(t.r,t.g,t.b,i)};n(`uHighFill`,this.style.high.fill,this.style.high.fillOpacity),n(`uHighTex`,this.style.high.texture,this.style.high.textureOpacity),n(`uLowFill`,this.style.low.fill,this.style.low.fillOpacity),n(`uLowTex`,this.style.low.texture,this.style.low.textureOpacity),e.uHighEdge.value.set(this.style.high.edge),e.uLowEdge.value.set(this.style.low.edge)}onAttach(e){this.material=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uCentralLon:e.uniforms.uCentralLon,uLimbShade:e.uniforms.uLimbShade,uLight:e.uniforms.uLight,uPixelRatio:e.uniforms.uPixelRatio,uBelts:{value:Array.from({length:zu},()=>new R(0,0,0,0))},uBeltEdges:{value:Array.from({length:zu},()=>new R(0,0,0,0))},uHighFill:{value:new R},uHighTex:{value:new R},uHighEdge:{value:new F},uLowFill:{value:new R},uLowTex:{value:new R},uLowEdge:{value:new F},uScale:{value:this.scale},uOpacity:{value:1}},vertexShader:vo,fragmentShader:Bu,transparent:!0,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),this.applyStyle(),this.mesh=new b(e.surfaceGeometry,this.material),this.mesh.frustumCulled=!1,e.group.add(this.mesh),this.upload()}onDetach(){this.material?.dispose(),this.material=null,this.mesh=null}onFrame(e){if(!this.ctx)return;let t=this.lastTime<0?0:Math.min(100,e.time-this.lastTime);this.lastTime=e.time;let n=!1;for(let e of this.belts){let r=+!!e.shown,i=this.current.get(e.id)??0;if(i===r)continue;let a=this.fadeMs>0?t/this.fadeMs:1,o=r>i?Math.min(r,i+a):Math.max(r,i-a);this.current.set(e.id,o),o!==r&&(n=!0)}this.upload(),n?this.ctx.requestRender():this.lastTime=-1}upload(){if(!this.material||!this.mesh)return;let e=this.material.uniforms.uBelts.value,t=this.material.uniforms.uBeltEdges.value,n=!1;for(let r=0;r<zu;r++){let i=this.belts[r],a=i?this.current.get(i.id)??0:0,o=i?.core!==void 0&&i.visible!==void 0;e[r].set(i?i.lat*H:0,(i&&i.kind===`high`?1:0)+(o?2:0),a,(i?.halfWidth??this.halfWidth)*H),o?t[r].set(i.visible[0]*H,i.core[0]*H,i.core[1]*H,i.visible[1]*H):t[r].set(0,0,0,0),i&&(a>0||i.shown)&&(n=!0)}this.mesh.visible=n}},Hu={imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`};function Uu(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`,{willReadFrequently:!0})}var Wu={async fetchBlob(e){let t=await fetch(e);if(!t.ok)throw Error(`HTTP ${t.status}`);return t.blob()},decode:e=>createImageBitmap(e,Hu),async probeFlip(){let e=Uu(1,2),t=Uu(1,2);if(!e||!t)return!1;e.fillStyle=`#ff0000`,e.fillRect(0,0,1,1),e.fillStyle=`#0000ff`,e.fillRect(0,1,1,1);let n=await new Promise(t=>e.canvas.toBlob(t,`image/png`));if(!n)return!1;let r=await createImageBitmap(n,Hu);t.drawImage(r,0,0),r.close();let i=t.getImageData(0,0,1,2).data;return i[2]>200&&i[0]<50&&i[4]>200&&i[6]<50},looksPainted(e){if(e.width===0||e.height===0)return!1;let t=[.01,.35,.65,.99],n=Uu(t.length,t.length);if(!n)return!1;t.forEach((r,i)=>t.forEach((t,a)=>{let o=Math.floor(r*(e.width-1)),s=Math.floor(t*(e.height-1));n.drawImage(e,o,s,1,1,i,a,1,1)}));let r=n.getImageData(0,0,t.length,t.length).data;for(let e=3;e<r.length;e+=4)if(r[e]!==255)return!1;return!0}},Gu=null;function Ku(e){return e===Wu&&(typeof createImageBitmap!=`function`||typeof fetch!=`function`)?Promise.resolve(!1):(Gu??=e.probeFlip().catch(()=>!1),Gu)}async function qu(e,t=Wu){try{if(!await Ku(t))return null;let n=await t.decode(await t.fetchBlob(e));return t.looksPainted(n)?n:(n.close(),null)}catch{return null}}var Ju=.62,Yu={wash:.7,desat:.5,flatten:.75};function Xu(e){let t=1-Math.min(1,Math.max(0,e));return{wash:Yu.wash*t,desat:Yu.desat*t,shadeKeep:1-Yu.flatten*t}}function Zu(e){let t=new Se(e);t.flipY=!1,t.needsUpdate=!0;let n=()=>e.close();return t.onUpdate=n,t.addEventListener(`dispose`,n),t}function Qu(e){return e.image?.width===0}var $u=8,ed=class extends ot{sources=new Map;currentId=null;previousId=null;fade=null;mix=1;strength=1;strengthTween=null;washColor=`#ffffff`;strengthListeners=new Set;pendingRelease=new Set;shade=null;constructor(e=`basemap`){super(e)}addSource(e,t,n={}){this.sources.get(e)?.texture?.dispose(),this.sources.set(e,{source:t,relief:n.relief??!1,texture:null,loading:null}),this.currentId===e&&this.show(e,{fadeMs:0})}getSourceIds(){return[...this.sources.keys()]}hasSource(e){return this.sources.has(e)}getCurrent(){return this.currentId}isLoaded(e){return this.sources.get(e)?.texture!=null}async preload(e){let t=this.sources.get(e);if(!t)throw Error(`沒有登記這張底圖：${e}`);await this.ensureTexture(t)}release(e){let t=this.sources.get(e);t&&e!==this.currentId&&(this.fade&&e===this.previousId?this.pendingRelease.add(e):(t.texture?.dispose(),t.texture=null))}setHillshade(e){this.shade?.entry.texture?.dispose(),this.shade=e?{source:e,entry:{source:e,relief:!1,texture:null,loading:null}}:null,this.applyWash()}async show(e,t={}){let n=this.sources.get(e);if(!n)throw Error(`沒有登記這張底圖：${e}`);if(await this.ensureTexture(n),this.sources.get(e)!==n)return;if(e===this.currentId&&!this.fade){this.apply();return}let r=t.fadeMs??300;this.previousId=this.currentId,this.currentId=e,this.pendingRelease.delete(e),r>0&&this.previousId&&this.previousId!==e&&this.ctx&&this.visible?(this.fade={start:-1,duration:r},this.mix=0):(this.fade=null,this.mix=1,this.previousId=null,this.flushRelease()),this.apply(),this.applyWash()}getStrength(){return this.strength}setStrength(e,t={}){let n=Math.min(1,Math.max(0,Number.isFinite(e)?e:1)),r=t.fadeMs??250;r>0&&this.ctx&&this.visible&&Math.abs(n-this.strength)>.001?(this.strengthTween={from:this.strength,to:n,start:-1,duration:r},this.ctx.requestRender()):(this.strengthTween=null,this.setStrengthNow(n))}setWashColor(e){this.washColor=e,this.applyWash()}onStrength(e){return this.strengthListeners.add(e),()=>this.strengthListeners.delete(e)}setStrengthNow(e){this.strength=e,this.applyWash();for(let t of this.strengthListeners)t(e)}isRelief(e){return e!==null&&(this.sources.get(e)?.relief??!1)}applyWash(){let e=this.ctx?.surface;if(!e)return;e.setWash(this.washColor,(1-this.strength)*Ju);let t=Xu(this.strength),n=this.isRelief(this.currentId)||this.isRelief(this.previousId),r=null;if(this.shade&&n&&t.shadeKeep<.999){let e=this.shade.entry;e.texture?r=e.texture:e.loading||this.ensureTexture(e,``).then(()=>{this.shade?.entry===e&&this.applyWash()},e=>console.error(e))}e.setRelief({shade:r,shadeKeep:t.shadeKeep,desat:t.desat,wash:t.wash})}ensureTexture(e,t=me){if(e.texture)return Promise.resolve(e.texture);if(e.loading)return e.loading;let n=e.source;if(typeof n==`string`)return e.loading=qu(n).then(e=>e?Zu(e):this.loadImageTexture(n)).then(n=>(this.configure(n,t),e.texture=n,e.loading=null,n),t=>{throw e.loading=null,Error(`底圖影像載入失敗：${n}`,{cause:t})}),e.loading;let r=typeof n==`function`?n():n,i=r instanceof HTMLCanvasElement?new at(r):new Se(r);return i.needsUpdate=!0,this.configure(i,t),e.texture=i,Promise.resolve(i)}async loadImageTexture(e){let t=await new Ee().loadAsync(e),n=t.image;return n&&typeof n.decode==`function`&&await n.decode().catch(()=>void 0),t}restoreTextures(){let e=[...this.sources.values(),...this.shade?[this.shade.entry]:[]].filter(e=>e.texture&&Qu(e.texture));if(e.length!==0){for(let t of e)t.texture?.dispose(),t.texture=null;this.apply(),this.applyWash();for(let t of[this.currentId,this.previousId]){let n=t===null?void 0:this.sources.get(t);n&&e.includes(n)&&this.ensureTexture(n).then(()=>{this.apply(),this.ctx?.requestRender()},e=>console.error(e))}}}configure(e,t){e.colorSpace=t,e.wrapS=E,e.wrapT=Ue,e.minFilter=n,e.magFilter=U,e.generateMipmaps=!0,e.anisotropy=Math.min($u,this.ctx?.surface.maxAnisotropy??1)}flushRelease(){for(let e of this.pendingRelease){let t=this.sources.get(e);t&&e!==this.currentId&&(t.texture?.dispose(),t.texture=null)}this.pendingRelease.clear()}onAttach(){this.apply(),this.applyWash()}onDetach(){this.ctx?.surface.setTextures(null,null,0),this.ctx?.surface.setRelief({shade:null,shadeKeep:1,desat:0,wash:0});for(let e of this.sources.values())e.texture?.dispose(),e.texture=null;this.shade&&(this.shade.entry.texture?.dispose(),this.shade.entry.texture=null),this.fade=null}onVisibilityChange(){this.apply()}apply(){let e=this.ctx;if(!e)return;if(!this.visible){e.surface.setTextures(null,null,0);return}let t=this.currentId?this.sources.get(this.currentId)?.texture??null:null,n=this.previousId?this.sources.get(this.previousId)?.texture??null:null,r=Math.min($u,e.surface.maxAnisotropy);t&&t.anisotropy<r&&!Qu(t)&&(t.anisotropy=r,t.needsUpdate=!0);let i=this.isRelief(this.currentId);this.fade?e.surface.setTextures(n,t,this.mix,{a:this.isRelief(this.previousId),b:i}):e.surface.setTextures(t,t,0,{a:i,b:i})}onFrame(e){let t=this.strengthTween;if(t){t.start<0&&(t.start=e.time);let n=Math.min(1,(e.time-t.start)/t.duration),r=n*n*(3-2*n);n>=1&&(this.strengthTween=null),this.setStrengthNow(t.from+(t.to-t.from)*r),this.strengthTween&&this.ctx?.requestRender()}let n=this.fade;if(!n)return;n.start<0&&(n.start=e.time);let r=Math.min(1,(e.time-n.start)/n.duration);this.mix=r,r>=1&&(this.fade=null,this.previousId=null,this.flushRelease()),this.apply(),this.fade&&this.ctx?.requestRender()}},td=`
  ${yo}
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
      float hw = uEdgeWidth * 0.5;
      e = 1.0 - smoothstep(hw - 0.5, hw + 0.5, edgeDist);
    }
    // 選填：透明的分類上也畫交界線
    if (uEdgeOver > 0.5) a = max(a, e * uEdgeColor.a);
    vec3 rgb = c.rgb / max(c.a, 1e-4);
    // 選填：地形陰影疊在色塊上（交界線、斜線不加陰影）
    if (uShadeK > 0.0) rgb = applyShade(rgb, uv);
    if (uEdgeOver > 0.5 && c.a < 1e-3) rgb = uEdgeColor.rgb;
    if (uEdgeWidth > 0.0) rgb = mix(rgb, uEdgeColor.rgb, e * uEdgeColor.a);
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
`;function nd([e,t,n,r]){return[(e+180)/360,(90-r)/180,(n-e)/360,(r-t)/180]}var rd=class extends ot{raster;palette;opacity;softOpacity=null;mesh=null;material=null;classTexture=null;paletteTexture=null;landMask=null;maskTexture=null;edge=null;smooth=!1;outsideAlpha=0;hatch=null;sweep=null;sweepKeyTexture=null;sweepKeySig=``;shadeTexture=null;shadeStrength=0;constructor(e,t={}){super(e),this.raster=t.raster??null,this.palette=t.palette??[],this.opacity=t.opacity??.7}setRaster(e){if(e.data.length!==e.width*e.height)throw Error(`分類影像的資料長度與寬高不符`);this.raster=e,this.uploadRaster(),this.ctx?.requestRender()}setPalette(e){this.palette=e,this.uploadPalette(),this.ctx?.requestRender()}setOpacity(e,t={}){this.opacity=e,this.softOpacity=t.soft??null,this.material&&(this.material.uniforms.uOpacity.value=e,this.material.uniforms.uSoftOpacity.value=this.softOpacity??e),this.ctx?.requestRender()}setLandMask(e,t={}){if(e&&e.data.length!==e.width*e.height)throw Error(`陸地遮罩的資料長度與寬高不符`);this.outsideAlpha=Math.min(1,Math.max(0,t.outsideAlpha??0)),this.material&&(this.material.uniforms.uOutsideAlpha.value=this.outsideAlpha),this.landMask=e,this.uploadMask(),this.ctx?.requestRender()}setEdgeLine(e){this.edge=e,this.applyEdge(),this.ctx?.requestRender()}setSmoothing(e){e!==this.smooth&&(this.smooth=e,this.material&&(this.material.uniforms.uSmooth.value=+!!e),this.ctx?.requestRender())}setHatch(e){this.hatch=e,this.applyHatch(),this.ctx?.requestRender()}setSweep(e){this.sweep=e,this.applySweep(),this.ctx?.requestRender()}setShade(e,t){this.shadeTexture=e,this.shadeStrength=Math.min(1,Math.max(0,Number.isFinite(t)?t:0)),this.material&&(this.material.uniforms.uShadeTex.value=e,this.material.uniforms.uShadeK.value=e?this.shadeStrength:0),this.ctx?.requestRender()}classAt(e,t){let n=this.raster;if(!n)return null;let r=(c(e)+180)/360,i=(90-t)/180;if(n.bounds){let[e,t,a,o]=nd(n.bounds);if(r=(r-e)/a,i=(i-t)/o,r<0||r>=1||i<0||i>=1)return null}let a=Math.min(n.width-1,Math.max(0,Math.floor(r*n.width))),o=Math.min(n.height-1,Math.max(0,Math.floor(i*n.height)));return n.data[o*n.width+a]??null}onAttach(e){this.material=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uCentralLon:e.uniforms.uCentralLon,uLimbShade:e.uniforms.uLimbShade,uClass:{value:null},uPalette:{value:null},uSize:{value:new W(1,1)},uRegion:{value:new R(0,0,1,1)},uRegionOn:{value:0},uOpacity:{value:this.opacity},uSoftOpacity:{value:this.softOpacity??this.opacity},uMask:{value:null},uHasMask:{value:0},uEdgeColor:{value:new R(0,0,0,0)},uEdgeWidth:{value:0},uSmooth:{value:+!!this.smooth},uOutsideAlpha:{value:this.outsideAlpha},uEdgeOver:{value:0},uEdgeLit:{value:0},uPixelRatio:e.uniforms.uPixelRatio,uHatchFrom:{value:0},uHatchColor:{value:new R(0,0,0,0)},uHatchCasing:{value:new R(1,1,1,0)},uHatchGeom:{value:new G(1.4,7,1)},uHatchLand:{value:1},uSweepOn:{value:0},uSweep:{value:1},uSweepGeom:{value:new W(7.5,60)},uSweepKey:{value:null},uShadeTex:{value:this.shadeTexture},uShadeK:{value:this.shadeTexture?this.shadeStrength:0},uEdgeSolid:{value:0}},vertexShader:vo,fragmentShader:td,transparent:!0,blending:1,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),this.mesh=new b(e.surfaceGeometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.group.add(this.mesh),this.uploadPalette(),this.uploadRaster(),this.uploadMask(),this.applyEdge(),this.applyHatch(),this.applySweep()}onDetach(){this.material?.dispose(),this.classTexture?.dispose(),this.paletteTexture?.dispose(),this.maskTexture?.dispose(),this.sweepKeyTexture?.dispose(),this.sweepKeyTexture=null,this.sweepKeySig=``,this.material=null,this.mesh=null,this.classTexture=null,this.paletteTexture=null,this.maskTexture=null}uploadMask(){if(!this.material)return;this.maskTexture?.dispose(),this.maskTexture=null;let e=this.landMask;if(!e){this.material.uniforms.uMask.value=null,this.material.uniforms.uHasMask.value=0;return}let t=new V(e.data,e.width,e.height,d,ut);t.minFilter=U,t.magFilter=U,t.wrapS=E,t.wrapT=Ue,t.generateMipmaps=!1,t.unpackAlignment=1,t.needsUpdate=!0,this.maskTexture=t,this.material.uniforms.uMask.value=t,this.material.uniforms.uHasMask.value=1}applyEdge(){if(!this.material)return;let e=this.edge,t=this.material.uniforms.uEdgeColor.value;if(!e||!(e.widthPx>0)){t.set(0,0,0,0),this.material.uniforms.uEdgeWidth.value=0,this.material.uniforms.uEdgeOver.value=0,this.material.uniforms.uEdgeLit.value=0,this.material.uniforms.uEdgeSolid.value=0;return}this.material.uniforms.uEdgeSolid.value=+!!e.solid,this.material.uniforms.uEdgeOver.value=+!!e.overTransparent,this.material.uniforms.uEdgeLit.value=+!!e.litOnly;let n=new F(e.color);t.set(n.r,n.g,n.b,Math.min(1,Math.max(0,e.alpha??1))),this.material.uniforms.uEdgeWidth.value=e.widthPx}applyHatch(){if(!this.material)return;let e=this.material.uniforms,t=this.hatch;if(!t||!(t.fromClass>=1)){e.uHatchFrom.value=0;return}e.uHatchFrom.value=Math.min(255,Math.round(t.fromClass));let n=new F(t.color);e.uHatchColor.value.set(n.r,n.g,n.b,Math.min(1,Math.max(0,t.alpha??1)));let r=new F(t.casing??`#ffffff`);e.uHatchCasing.value.set(r.r,r.g,r.b,t.casing?Math.min(1,Math.max(0,t.casingAlpha??.55)):0),e.uHatchGeom.value.set(t.widthPx??1.4,Math.max(2,t.spacingPx??7),t.casing?t.casingPx??1:0),e.uHatchLand.value=t.landOnly===!1?0:1}applySweep(){if(!this.material)return;let e=this.material.uniforms,t=this.sweep;if(!t){e.uSweepOn.value=0;return}e.uSweepOn.value=1,e.uSweep.value=Math.min(1,Math.max(0,t.progress)),e.uSweepGeom.value.set(t.halfWidthDeg??7.5,Math.max(1,t.spanDeg??60));let n=t.classLon.join(`,`);if(n===this.sweepKeySig&&this.sweepKeyTexture)return;this.sweepKeyTexture?.dispose();let r=new V(id(t.classLon),256,1,z,ut);r.minFilter=i,r.magFilter=i,r.generateMipmaps=!1,r.needsUpdate=!0,this.sweepKeyTexture=r,this.sweepKeySig=n,e.uSweepKey.value=r}uploadRaster(){let e=this.raster;if(!this.material||!this.mesh)return;if(this.classTexture?.dispose(),this.classTexture=null,!e){this.mesh.visible=!1;return}let t=new V(e.data,e.width,e.height,d,ut);t.minFilter=i,t.magFilter=i,t.wrapS=Ue,t.wrapT=Ue,t.generateMipmaps=!1,t.unpackAlignment=1,t.needsUpdate=!0,this.classTexture=t,this.material.uniforms.uClass.value=t,this.material.uniforms.uSize.value.set(e.width,e.height),this.material.uniforms.uRegionOn.value=+!!e.bounds,e.bounds&&this.material.uniforms.uRegion.value.set(...nd(e.bounds)),this.mesh.visible=!0}uploadPalette(){if(!this.material)return;let e=new Uint8Array(1024),t=new F;this.palette.forEach((n,r)=>{if(r>255)return;let i=typeof n==`string`?n:n.color,a=typeof n==`string`?1:n.alpha;t.set(i);let o=t.getHex(me);e[r*4]=o>>16&255,e[r*4+1]=o>>8&255,e[r*4+2]=o&255,e[r*4+3]=Math.round(Math.min(1,Math.max(0,a))*255)}),this.paletteTexture?.dispose();let n=new V(e,256,1,z,ut);n.colorSpace=me,n.minFilter=i,n.magFilter=i,n.generateMipmaps=!1,n.needsUpdate=!0,this.paletteTexture=n,this.material.uniforms.uPalette.value=n}};function id(e){let t=new Uint8Array(1024);return e.forEach((e,n)=>{if(n>255||e===null||!Number.isFinite(e))return;let r=((e+180)%360+360)%360/360,i=Math.round(r*65535);t[n*4]=i>>8,t[n*4+1]=i&255,t[n*4+2]=255,t[n*4+3]=255}),t}var ad=`
  ${yo}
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
`;function od(e,t){let n=e*Math.PI/180,r=t*Math.PI/180;return[Math.cos(r)*Math.cos(n),Math.cos(r)*Math.sin(n),Math.sin(r)]}var sd=class extends ot{material=null;mesh=null;sun=[1,0,0];color;maxAlpha;soft;constructor(e,t={}){super(e),this.color=t.color??`#14213d`,this.maxAlpha=t.maxAlpha??.55,this.soft=Math.sin((t.twilightDeg??6)*Math.PI/180)}setSun(e,t){this.sun=od(e,t),this.material&&this.material.uniforms.uSun.value.set(...this.sun),this.ctx?.requestRender()}onAttach(e){this.material=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uCentralLon:e.uniforms.uCentralLon,uLimbShade:e.uniforms.uLimbShade,uSun:{value:new G(...this.sun)},uNight:{value:new F(this.color)},uMaxAlpha:{value:this.maxAlpha},uSoft:{value:this.soft}},vertexShader:vo,fragmentShader:ad,transparent:!0,blending:1,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-3}),this.mesh=new b(e.surfaceGeometry,this.material),this.mesh.frustumCulled=!1,e.group.add(this.mesh)}onDetach(){this.material?.dispose(),this.material=null,this.mesh=null}getSunDirection(){return this.sun}};function cd(e){let t=Math.abs(e);return t<1e-6||Math.abs(t-23.5)<1e-6||Math.abs(t-66.5)<1e-6}function ld(e){let t=Math.round(Math.abs(e)*10)/10;return t===0?`0°`:`${t}°${e>0?`N`:`S`}`}function ud(e){let t=((e+180)%360+360)%360-180;t=Math.round(t*10)/10;let n=Math.abs(t);return n===0?`0°`:n===180?`180°`:`${n}°${t>0?`E`:`W`}`}var dd=4,fd=3,pd=class{view=``;last=``;repeats=0;recent=new Map;next(e,t){let n=t.map(e=>[e.l,e.t,e.r,e.b].map(Math.round).join(`,`)).join(`|`);return e===this.view?n!==this.last&&(this.repeats=this.recent.has(n)?this.repeats+1:0):(this.view=e,this.recent.clear(),this.repeats=0),this.last=n,this.recent.set(n,t),this.recent.size>dd&&this.recent.delete(this.recent.keys().next().value),this.repeats>=fd?[...this.recent.values()].flat():t}},md=(e,t)=>e.l<t.r&&e.r>t.l&&e.t<t.b&&e.b>t.t;function hd(e,t,n,r){let i=Math.PI/180;return Math.sin(t*i)*Math.sin(r*i)+Math.cos(t*i)*Math.cos(r*i)*Math.cos((e-n)*i)}var gd=class extends ot{options;root=null;items=[];linesKey=``;sizeKey=``;pending=!1;morph=0;animating=!1;width=0;height=0;laid=null;spots=new Map;settler=new pd;live={view:{lon:0,lat:0,zoom:1},circle:null};settleTimer=null;layoutCount=0;constructor(e,t){super(e),this.options=t}getVisibleTexts(){return this.items.filter(e=>e.shown).map(e=>e.text)}onAttach(e){this.root=document.createElement(`div`),this.root.className=`de-gratlabel-layer`,this.root.dataset.layer=this.id,e.overlay.appendChild(this.root)}onDetach(){this.ctx&&Dc(this.ctx.overlay).clear(this.id),this.root?.remove(),this.root=null,this.items=[],this.linesKey=``,this.forget()}onVisibilityChange(e){this.root&&(this.root.style.display=e?``:`none`),this.forget(),!e&&this.ctx&&Dc(this.ctx.overlay).clear(this.id)}onFrame(e){this.morph=e.morph,this.animating=e.animating!==!1,this.width=e.width,this.height=e.height,this.pending||(this.pending=!0,queueMicrotask(()=>{this.pending=!1,this.tick()}))}forget(){this.laid=null,this.spots.clear(),this.settleTimer!==null&&clearTimeout(this.settleTimer),this.settleTimer=null}tick(){let e=this.ctx;if(!e||!this.root||!this.visible)return;let t=performance.now(),n=this.layoutKey(e),r=this.laid;r&&r.key===n&&t>=r.at&&t-r.at<100?(this.follow(e),this.settleTimer??=setTimeout(()=>{this.settleTimer=null,this.ctx?.requestRender()},Math.ceil(100-(t-r.at)))):(this.forget(),this.layoutCount++,this.place(),this.laid={at:t,key:n})}layoutKey(e){let t=this.options.source(),n=t?.visible?t.getLabelLines():null,r=document.documentElement.dataset,i=e.projection;return[this.morph,this.animating,this.width,this.height,r.mode??``,r.contrast??``,i.shapeKey,i.centralLon,n?`${n.lons.join(`,`)};${n.lats.join(`,`)};${n.parallels.join(`,`)}`:`off`,...Dc(e.overlay).priority().map(e=>`${e.l},${e.t},${e.r},${e.b}`)].join(`|`)}refreshLive(e){this.live.view=this.options.view();let t=this.morph>.02&&e.projection.family===`azimuthal`;this.live.circle=t?vd(e):null}follow(e){if(this.spots.size===0)return;this.refreshLive(e);let t=new Map;for(let[e,n]of this.spots){let r=n();r&&_d(e,r[0],r[1],this.width,this.height)&&t.set(e,{x:r[0],y:r[1]})}this.write(e,t)}hideAll(){for(let e of this.items)e.shown&&=(e.el.style.visibility=`hidden`,!1);this.ctx&&Dc(this.ctx.overlay).clear(this.id)}sync(e,t){let n=`${t?`f`:`g`}|${e.lons.join(`,`)}|${e.lats.join(`,`)}`;if(n===this.linesKey||!this.root)return;this.linesKey=n;let r=[],i=(e,t,n,i,a)=>{let o=document.createElement(`div`);o.className=`de-gratlabel de-gratlabel--${e}${this.options.className?` ${this.options.className}`:``}`,o.textContent=i,o.dataset.gratlabel=i,o.style.visibility=`hidden`,r.push({key:`${e}:${t}:${n??``}`,text:i,kind:e,value:t,side:n,rank:a,el:o,w:0,h:0,shown:!1,at:``})};for(let n of e.lats){let e=n===0?0:Sd(n)?3:1;t?(i(`lat`,n,`left`,ld(n),e),i(`lat`,n,`right`,ld(n),e)):i(`lat`,n,null,ld(n),e)}for(let t of e.lons)i(`lon`,t,null,ud(t),t===0?0:2);r.sort((e,t)=>e.rank-t.rank),this.root.replaceChildren(...r.map(e=>e.el)),this.items=r,this.sizeKey=``}place(){let e=this.ctx;if(!e||!this.root||!this.visible)return;let t=this.options.source();if(!t||!t.visible){this.hideAll();return}let n=this.morph,r=n>.02&&n<.98;if(r&&(this.animating||e.projection.family===`azimuthal`||e.projection.wrapsY)){this.hideAll();return}let i=r||n>=.5,a=i&&e.projection.family===`azimuthal`;this.sync(t.getLabelLines(),i&&!a);let o=e.overlay,s=o.clientWidth,c=o.clientHeight;if(s===0||c===0)return;let l=o.getBoundingClientRect(),u=[];for(let e of o.querySelectorAll(`.de-label`)){if(e.style.visibility===`hidden`||e.style.display===`none`)continue;let t=e.getBoundingClientRect();t.width!==0&&t.height!==0&&u.push({l:t.left-l.left,t:t.top-l.top,r:t.right-l.left,b:t.bottom-l.top})}let d=this.options.view();u.push(...this.settler.next(`${d.lon}|${d.lat}|${d.zoom}|${n}|${s}x${c}|${e.projection.shapeKey}|${e.projection.centralLon}`,Dc(o).priority()));for(let e of this.options.avoid?.()??[])e.right-e.left<=0||e.bottom-e.top<=0||u.push({l:e.left-l.left-2,t:e.top-l.top-2,r:e.right-l.left+2,b:e.bottom-l.top+2});let f=`${document.documentElement.dataset.mode??``}|${document.documentElement.dataset.contrast??``}|${this.linesKey}`;if(f!==this.sizeKey){this.sizeKey=f;for(let e of this.items)e.w=e.el.offsetWidth,e.h=e.el.offsetHeight}this.refreshLive(e);let p=this.live,m=p.view,h=t.getLabelLines(),g=Math.max(2,Math.round((this.items[0]?.h??14)*.18)),_=[],v=new Map,y=i?null:o.getBoundingClientRect(),b=p.circle,x=(e,t)=>{if(!b)return!0;let n=(b.r-t)*(b.r-t);for(let[t,r]of[[e.l,e.t],[e.r,e.t],[e.l,e.b],[e.r,e.b]])if((t-b.cx)*(t-b.cx)+(r-b.cy)*(r-b.cy)>n)return!1;return!0},S=(t,n,r)=>{let i={l:n-4,t:r-1,r:n+t.w+4,b:r+t.h+1};if(!_d(t,n,r,s,c)||!x({l:n,t:i.t,r:n+t.w,b:i.b},4))return null;for(let e of u)if(md(i,e))return null;for(let e of _)if(md(i,e))return null;if(y){for(let[r,a]of[[n-1,i.t],[n+t.w+1,i.t],[n-1,i.b],[n+t.w+1,i.b]])if(!e.pick(y.left+r,y.top+a))return null}return i},C=(e,t,n)=>{_.push(t),v.set(e,{x:t.l+4,y:t.t+1}),this.spots.set(e,n)},w=(e,t,n)=>{let r=_.length,i=[];for(let n of e)for(let[e,[r,a]]of t(n).entries()){let o=S(n,r,a);if(o){i.push([n,o,()=>t(n)[e]]),_.push(o);break}}if(_.length=r,!n)for(let[e,t,n]of i)C(e,t,n);return i.length},T=this.items.filter(e=>e.kind===`lat`),E=this.items.filter(e=>e.kind===`lon`);if(!i){let t=()=>Math.max(.2,p.view.zoom),n=(e,n)=>hd(e,n,p.view.lon,p.view.lat)>=(t()>1.5?.5:.26),r=r=>i=>{let a=Math.asin(Math.min(.95,r/t()))*180/Math.PI,o=p.view.lon-a;if(!n(o,i.value))return[];let s=e.project(o,i.value);return s.visible?[[s.x+g,s.y-i.h-1]]:[]},i=r(.55),a=w(T,i,!0);for(let e of[.75,.3]){if(a>=T.length)break;let t=r(e),n=w(T,t,!0);n>a&&(i=t,a=n)}w(T,i,!1);let o=[...h.lats].sort((e,t)=>Math.abs(e-m.lat)-Math.abs(t-m.lat)),s=t=>r=>{if(!n(r.value,t))return[];let i=e.project(r.value,t);return i.visible?[[i.x+g,i.y+1],[i.x-g-r.w,i.y+1]]:[]},c=null,l=0;for(let e of o.slice(0,3)){let t=w(E,s(e),!0);t>l+(c===null?0:1)&&(c=e,l=t)}c!==null&&w(E,s(c),!1)}else if(b&&Math.abs(e.projection.center.lat)<90-1e-9){let t=e.projection,n=t.centralLon,r=(e,n)=>De(t.center.lon,t.center.lat,e,n)<=90;for(let e of o.querySelectorAll(`.de-label[data-point-id]`)){if(e.style.visibility===`hidden`||e.style.display===`none`)continue;let t=e.getBoundingClientRect();t.width!==0&&t.height!==0&&u.push({l:t.left-l.left-20,t:t.top-l.top,r:t.left-l.left,b:t.bottom-l.top})}w(T.filter(e=>cd(e.value)),t=>{if(!r(n,t.value))return[];let i=e.project(n,t.value),a=i.y>=(p.circle??b).cy?i.y-t.h-1:i.y+1;return[[i.x+g,a],[i.x-g-t.w,a]]},!1),w(E.filter(e=>yd(e.value,30)),t=>{if(!r(t.value,0))return[];let n=e.project(t.value,0);return[[n.x+g,n.y+1],[n.x-g-t.w,n.y+1],[n.x+g,n.y-t.h-1],[n.x-g-t.w,n.y-t.h-1]]},!1)}else if(b){let t=e.projection,n=t.centralLon,r=qc(t);w(T,r=>{if(!t.inView(n,r.value))return[];let i=e.project(n,r.value),a=i.y>=(p.circle??b).cy?i.y-r.h-1:i.y+1;return[[i.x+g,a],[i.x-g-r.w,a]]},!1);let i=Math.max(1,...E.map(e=>e.w)),a=bd(b.r,i,h.lons);w(E.filter(e=>yd(e.value,a)),t=>{let n=xd(p.circle??b,e.project(t.value,r),t.w,t.h,g);if(!n)return[];let i=-n.uy,a=n.ux,o=t.w/2+g+2;return[[n.x,n.y],[n.x+i*o,n.y+a*o],[n.x-i*o,n.y-a*o]]},!1)}else if(e.projection.wrapsY){let t=e.projection,n=t.centralLon;w(T.filter(e=>e.side===`left`||e.value!==0),t=>{let r=e.project(t.side===`left`?n:n+180,t.value);return[[r.x+g,r.y-t.h-1],[r.x-g-t.w,r.y-t.h-1]]},!1);let r=this.items[0]?.h??14,i=h.parallels.map(t=>({lat:t,y:e.project(n,t).y})).filter(e=>e.y>=0&&e.y+r+8<=c).sort((e,t)=>+(t.lat===0)-(e.lat===0)||t.y-e.y)[0];i&&w(E.filter(e=>Math.abs(t.relativeLon(e.value))<=75),t=>{let n=e.project(t.value,i.lat);return[[n.x+g,n.y+1],[n.x-g-t.w,n.y+1]]},!1)}else{let t=e.projection.centralLon;w(T,n=>{let i=e.project(n.side===`left`?t-179.999:t+179.999,n.value);return i.y<0||i.y>c||r&&!i.visible?[]:[[n.side===`left`?Math.max(i.x,0)+g+2:Math.min(i.x,s)-g-2-n.w,i.y-n.h-1]]},!1);let n=this.items[0]?.h??14,i=h.parallels.map(n=>({lat:n,y:e.project(t,n).y})).filter(e=>e.y>=0&&e.y+n+8<=c).sort((e,t)=>t.y-e.y),a=t=>n=>{let i=e.project(n.value,t);return i.x<0||i.x>s||r&&!i.visible?[]:[[i.x+g,i.y+1],[i.x-g-n.w,i.y+1]]};for(let e of i.slice(0,3))if(w(E,a(e.lat),!0)>=Math.min(4,E.length)){w(E,a(e.lat),!1);break}}this.write(e,v)}write(e,t){Dc(e.overlay).set(this.id,[...t.entries()].map(([e,t])=>({l:t.x,t:t.y,r:t.x+e.w,b:t.y+e.h})),!0);for(let e of this.items){let n=t.get(e);if(n){let t=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`;t!==e.at&&(e.el.style.transform=t),e.at=t}let r=n!==void 0;r!==e.shown&&(e.el.style.visibility=r?`visible`:`hidden`,e.shown=r)}}};function _d(e,t,n,r,i){return!(t<2||n-1<2||t+e.w>r-2||n+e.h+1>i-2)}function vd(e){let t=e.projection,n=e.project(t.center.lon,t.center.lat),[r,i]=Jc(t),a=e.project(r,i),o=Math.hypot(a.x-n.x,a.y-n.y);return!Number.isFinite(o)||o<10?null:{cx:n.x,cy:n.y,r:o}}function yd(e,t){let n=e/t;return Math.abs(n-Math.round(n))<1e-6}function bd(e,t,n){let r=e=>n.some(t=>Math.abs(t-e)<1e-6),i=n.length>1?Math.abs(n[1]-n[0]):30;for(let n of[30,60,90])if(!(n<i-1e-6||!r(0)||!r(n))&&e*n*(Math.PI/180)>=t+24)return n;return 90}function xd(e,t,n,r,i){let a=t.x-e.cx,o=t.y-e.cy,s=Math.hypot(a,o);if(s<1e-6)return null;let c=a/s,l=o/s,u=e.r-i-4,d=(Math.abs(c)*n+Math.abs(l)*r)/2+i;for(let t=0;t<40;t++){let t=e.cx+c*(e.r-d),i=e.cy+l*(e.r-d),a=!0;for(let[o,s]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let c=t+o*n/2-e.cx,l=i+s*r/2-e.cy;if(c*c+l*l>u*u){a=!1;break}}if(a)return{x:t-n/2,y:i-r/2,ux:c,uy:l};d+=1}return null}function Sd(e){let t=Math.abs(e);return Math.abs(t-23.5)<1e-6||Math.abs(t-66.5)<1e-6}var Cd=`
  ${N}
  ${Fc}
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
    vec2 s = s1 + dir * (position.x + ${Ic.forward.toFixed(6)}) * size + nrm * position.y * size;
    gl_Position = arrowHeadClip(s, halfRes, c1, tipV.xyz, nV, uLift);
  }
`,wd=`
  varying vec4 vColor;
  void main() {
    gl_FragColor = vColor;
    #include <colorspace_fragment>
  }
`,Td=class{mesh;geometry;material;count=0;constructor(e,t){this.material=new w({uniforms:{uMorph:e.uMorph,uLiftCut:e.uLiftCut,uResolution:e.uResolution,uPixelRatio:e.uPixelRatio,uLift:{value:t}},vertexShader:Cd,fragmentShader:wd,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.geometry=this.createGeometry(0),this.mesh=new b(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}createGeometry(e){let t=new u,{half:n,notch:r}=Ic;t.setAttribute(`position`,new B(new Float32Array([0,0,0,-1,n,0,-r,0,0,-1,-n,0]),3)),t.setIndex([0,1,2,0,2,3]);let i=Math.max(1,e);return t.setAttribute(`iTip`,new fe(new Float32Array(i*4),4)),t.setAttribute(`iFrom`,new fe(new Float32Array(i*4),4)),t.setAttribute(`iColor`,new fe(new Float32Array(i*4),4)),t.setAttribute(`iSize`,new fe(new Float32Array(i),1)),t.instanceCount=e,t.boundingSphere=new Te(new G,10),t}setArrows(e,t){if(this.geometry.dispose(),this.geometry=this.createGeometry(e.length),this.mesh.geometry=this.geometry,this.count=e.length,this.mesh.visible=this.count>0,this.count===0)return;let n=this.geometry.getAttribute(`iTip`).array,r=this.geometry.getAttribute(`iFrom`).array,i=this.geometry.getAttribute(`iColor`).array,a=this.geometry.getAttribute(`iSize`).array,o=new F;e.forEach((e,s)=>{let c=s*4;n[c]=e.tipLon*H,n[c+1]=e.tipLat*H,r[c]=e.fromLon*H,r[c+1]=e.fromLat*H,t.forwardRad(n[c],n[c+1],n,c+2),t.forwardRad(r[c],r[c+1],r,c+2),o.set(e.color),i[c]=o.r,i[c+1]=o.g,i[c+2]=o.b,i[c+3]=e.opacity,a[s]=e.size})}dispose(){this.geometry.dispose(),this.material.dispose()}},Ed=class extends ot{paths=new Map;lines=null;arrows=null;lift;cap;opacity=1;constructor(e=`paths`,t=[],n={}){super(e),this.lift=n.lift??.004,this.cap=n.cap??`butt`;for(let e of t)this.paths.set(e.id,e)}setPath(e){this.paths.set(e.id,e),this.rebuild()}setPaths(e){this.paths.clear();for(let t of e)this.paths.set(t.id,t);this.rebuild()}removePath(e){this.paths.delete(e)&&this.rebuild()}clear(){this.paths.clear(),this.rebuild()}setOpacity(e){e!==this.opacity&&(this.opacity=e,this.lines?.setStyle({opacity:e}),this.ctx?.requestRender())}getPathIds(){return[...this.paths.keys()]}maxFlatSegmentLength(){return this.lines?.maxFlatSegmentLength()??0}onAttach(e){this.lines=new Wc(e.uniforms,{color:`#000`,width:3,cap:this.cap,opacity:this.opacity},{lift:this.lift,perPartStyle:!0}),this.arrows=new Td(e.uniforms,this.lift),e.group.add(this.lines.mesh,this.arrows.mesh),this.rebuild()}onDetach(){this.lines?.dispose(),this.arrows?.dispose(),this.lines=null,this.arrows=null}onProjectionChange(){this.rebuild()}rebuild(){let e=this.ctx;if(!e||!this.lines||!this.arrows)return;let t=e.projection,n=[],r=[],i=[],a=[];for(let e of this.paths.values()){if(e.points.length<2)continue;let o=ft(e.points,e.maxStepDeg??1,e.interpolation),s=yt(o,t.centralLon,qe(o));if(s.parts.length===0)continue;let c=e.width??3,l={color:e.color??`#b3261e`,width:c,opacity:e.opacity??1,dash:e.dash??null},u=e.arrow??`none`,d=e.arrowSize??Math.max(12,c*4),f={color:l.color,opacity:l.opacity??1,size:d},p=s.parts.length-1,m=null,h=null;if(u===`end`||u===`both`){let e=s.parts[p],t=e.length;m={tipLon:e[t-2],tipLat:e[t-1],fromLon:e[t-4],fromLat:e[t-3],...f},a.push(m)}if(u===`start`||u===`both`){let e=s.parts[0];h={tipLon:e[0],tipLat:e[1],fromLon:e[2],fromLat:e[3],...f},a.push(h)}let g=f.opacity<1;s.parts.forEach((e,t)=>{n.push(e),r.push(s.distances[t]),i.push(g&&(t===p&&m||t===0&&h)?{...l,headEnd:t===p?m:null,headStart:t===0?h:null}:l)})}this.lines.setParts(n,t,{distances:r,styles:i}),this.arrows.setArrows(a,t),e.requestRender()}};function Dd(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=1024,o.height=512;let s=o.getContext(`2d`);if(!s)return;let c=O().scale(o.width/(2*Math.PI)).translate([o.width/2,o.width/4]).precision(.3),l=re(c,s);s.beginPath(),l(t),s.strokeStyle=n,s.lineJoin=`round`;let u=o.width/360;for(let e=6;e>=1;e--)s.globalAlpha=.2,s.lineWidth=i*2*u*e/6,s.stroke();if(e.save(),a){let n=re(O().scale(r/(2*Math.PI)).translate([r/2,r/4]).precision(.1),e);e.beginPath(),n(t),e.clip()}e.imageSmoothingEnabled=!0,e.imageSmoothingQuality=`high`,e.drawImage(o,0,0,r,r/2),e.restore()}function Od(e,t,n=4096,r=null){let i=document.createElement(`canvas`);i.width=n,i.height=n/2;let a=i.getContext(`2d`);if(!a)throw Error(`無法建立 2D 畫布`);if(a.fillStyle=t.ocean,a.fillRect(0,0,i.width,i.height),e&&t.coastalWater&&Dd(a,e,t.coastalWater,n,2.2,!1),e){let i=O().scale(n/(2*Math.PI)).translate([n/2,n/4]).precision(.1),o=re(i,a);a.beginPath(),o(e),a.fillStyle=t.land,a.fill(),t.landShade&&Dd(a,e,t.landShade,n,1.6,!0),t.landEdge&&(a.beginPath(),o(e),a.strokeStyle=t.landEdge,a.lineWidth=Math.max(1,n/2048),a.stroke()),r&&(a.beginPath(),o(r),a.fillStyle=t.lake??t.ocean,a.fill(`evenodd`))}return i}function kd(e){return Math.max(0,Math.min(60,e+50))}function Ad(e,t,n){let r=n*H,i=1+t*Math.cos(r),a=t*Math.sin(r);return{lat:e+Math.atan2(a,i)/H,lift:Math.hypot(i,a)-1}}var jd={body:`#b4c8de`,rise:`#c3b8f0`,sink:`#f3d39a`,edge:`#6d87a6`,mark:`#3f5d80`,fillOpacity:.72,edgeOpacity:.9,guide:`#4a5564`},Md=`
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
`,Nd=`
  ${N}
  ${Md}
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
`,Pd=`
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
`,Fd=`
  ${N}
  ${Md}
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
`,Id=`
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
`,Ld=[0,-1,1,-1,1,1,0,1],Rd=1,zd=.006,Bd=.12;function Vd(e){let t=Math.min(e.top,e.topDown??e.top);return Math.max(.012,Math.min(.064,.36*(t-zd)))}function Hd(e){let t=e.thickness??Vd(e),n=e.topDown??e.top,r=gu({upLat:e.upLon,downLat:e.downLon,top:e.top-t/2,topDown:n-t/2,bottom:zd+t/2,insetDeg:Rd+t/2/H,step:.004});return{loop:r,band:_u(r,t),thickness:t}}function Ud(e){let t=e.length,n=e.map(([e,t])=>[e*H,t]),r=n.map((e,r)=>{let i=n[r===0?t-2:r-1],a=n[r],o=n[r===t-1?1:r+1],s=Math.atan2(a[1]-i[1],a[0]-i[0]),c=Math.atan2(o[1]-a[1],o[0]-a[0]),l=Math.abs(c-s);return l>Math.PI&&(l=2*Math.PI-l),l});return r.map((e,n)=>{for(let e=-3;e<=3;e++){let i=((n+e)%(t-1)+(t-1))%(t-1);if(r[i]>2*H)return 0}return 1})}var Wd=class extends ot{specs=[];zonal=[];guides=[];style;fadeMs;shownTarget=!1;shown=0;flowing=!1;scale=1;clock=0;lastTime=-1;bandGeometry=null;guideGeometry=null;bandMaterial=null;guideMaterial=null;meshes=[];shownUniform={value:0};timeUniform={value:0};flowUniform={value:0};constructor(e=`vertical-loops`,t={}){super(e),this.style=t.style??jd,this.fadeMs=t.fadeMs??400}setLoops(e){this.specs=[...e],this.rebuild()}getLoops(){return this.specs}setZonalLoops(e){this.zonal=[...e],this.rebuild()}getZonalLoops(){return this.zonal}setGuides(e){this.guides=[...e],this.rebuild()}getGuides(){return this.guides}setShown(e){e!==this.shownTarget&&(this.shownTarget=e,this.fadeMs<=0&&(this.shown=+!!e),this.lastTime=-1,this.ctx?.requestRender())}getShown(){return this.shown}setFadeMs(e){this.fadeMs=e}setFlowing(e){e!==this.flowing&&(this.flowing=e,this.lastTime=-1,this.flowUniform.value=+!!e,this.ctx?.requestRender())}isAnimating(){return this.flowing&&this.shown>0}setScale(e){this.scale=e,this.applyStyle(),this.ctx?.requestRender()}setStyle(e){this.style=e,this.applyStyle(),this.ctx?.requestRender()}applyStyle(){let e=this.style,t=this.bandMaterial;t&&(t.uniforms.uBody.value.set(e.body),t.uniforms.uRise.value.set(e.rise),t.uniforms.uSink.value.set(e.sink),t.uniforms.uEdgeColor.value.set(e.edge),t.uniforms.uMark.value.set(e.mark),t.uniforms.uFill.value=e.fillOpacity,t.uniforms.uEdge.value=e.edgeOpacity);let n=this.guideMaterial;n&&(n.uniforms.uColor.value.set(e.guide),n.uniforms.uWidth.value=1.6*this.scale)}onAttach(e){let t=e.uniforms,n={transparent:!0,depthWrite:!1,depthTest:!0,side:2};this.bandMaterial=new w({...n,uniforms:{uMorph:t.uMorph,uLiftCut:t.uLiftCut,uShown:this.shownUniform,uTime:this.timeUniform,uFlow:this.flowUniform,uSpeed:{value:.045},uBody:{value:new F},uRise:{value:new F},uSink:{value:new F},uEdgeColor:{value:new F},uMark:{value:new F},uFill:{value:.7},uEdge:{value:.9},uOpacity:{value:1},uMarkPx:{value:1.3}},vertexShader:Nd,fragmentShader:Pd}),this.guideMaterial=new w({...n,uniforms:{uMorph:t.uMorph,uLiftCut:t.uLiftCut,uResolution:t.uResolution,uPixelRatio:t.uPixelRatio,uShown:this.shownUniform,uWidth:{value:1.6},uColor:{value:new F},uOpacity:{value:.85},uDash:{value:.022}},vertexShader:Fd,fragmentShader:Id}),this.applyStyle(),this.rebuild()}onDetach(){this.bandGeometry?.dispose(),this.guideGeometry?.dispose(),this.bandMaterial?.dispose(),this.guideMaterial?.dispose(),this.bandGeometry=this.guideGeometry=null,this.bandMaterial=this.guideMaterial=null,this.meshes=[]}onProjectionChange(){this.rebuild()}onFrame(e){let t=this.ctx;if(!t)return;let n=this.lastTime<0?0:Math.min(100,e.time-this.lastTime);this.lastTime=e.time;let r=+!!this.shownTarget,i=!1;if(this.shown!==r){let e=this.fadeMs>0?n/this.fadeMs:1;this.shown=r>this.shown?Math.min(r,this.shown+e):Math.max(r,this.shown-e),i=this.shown!==r}this.shownUniform.value=this.shown,this.bandMaterial&&(this.bandMaterial.uniforms.uMarkPx.value=1.5*this.scale*e.pixelRatio);let a=this.specs.length>0||this.zonal.length>0||this.guides.length>0;for(let e of this.meshes)e.visible=this.shown>0&&a;this.flowing&&this.shown>0&&e.morph<.3&&(this.clock+=n/1e3,this.timeUniform.value=this.clock,i=!0),i?t.requestRender():this.lastTime=-1}rebuild(){let e=this.ctx;if(!e||!this.bandMaterial||!this.guideMaterial)return;let t=e.projection,n=(e,n)=>{let r=[0,0];return t.forwardRad(e,n,r,0),[r[0],r[1]]},r=e=>e.limb===void 0?[0,t.relativeLon(e.lon??0)*H]:[1,e.limb],i=[],a=[],o=[],s=[],c=[],l=[],u=[];for(let e of this.specs){let t=e.thickness??Vd(e),d=e.topDown??e.top,f=gu({upLat:e.upLat,downLat:e.downLat,top:e.top-t/2,topDown:d-t/2,bottom:zd+t/2,insetDeg:Rd+t/2/H,step:.004}),p=_u(f,t),m=r(e),h=f.center[0]*H,g=Math.max(3,Math.round(f.length/Bd)),_=f.length/g,v=i.length/2,y=Ud(f.points);for(let e=0;e<f.points.length;e++){for(let[r,u]of[[p.inner[e],-1],[p.outer[e],1]]){let d=r[0]*H;i.push(m[0],m[1]),m[0]>.5?a.push(0,0):a.push(...n(m[1],d)),o.push(d,r[1],h),s.push(u,f.along[e],f.vertical[e],p.outwardUp[e]),c.push(_,t/2,y[e]),l.push(1)}if(e>0){let t=v+(e-1)*2;u.push(t,t+1,t+3,t,t+3,t+2)}}}for(let e of this.zonal){let{loop:r,band:d,thickness:f}=Hd(e),p=e.lat*H,m=Math.max(3,Math.round(r.length/Bd)),h=r.length/m,g=i.length/2,_=Ud(r.points),v=Math.max(0,Math.min(1,e.strength??1));for(let e=0;e<r.points.length;e++){for(let[u,m]of[[d.inner[e],-1],[d.outer[e],1]]){let g=t.relativeLon(u[0])*H;i.push(2,g),a.push(...n(g,p)),o.push(p,u[1],p),s.push(m,r.along[e],r.vertical[e],d.outwardUp[e]),c.push(h,f/2,_[e]),l.push(v)}if(e>0){let t=g+(e-1)*2;u.push(t,t+1,t+3,t,t+3,t+2)}}}this.bandGeometry?.dispose();let d=new dt,f=i.length/2;d.setAttribute(`position`,new B(new Float32Array(f*3),3)),d.setAttribute(`aMer`,new B(new Float32Array(i),2)),d.setAttribute(`aFlat`,new B(new Float32Array(a),2)),d.setAttribute(`aLLH`,new B(new Float32Array(o),3)),d.setAttribute(`aBand`,new B(new Float32Array(s),4)),d.setAttribute(`aCell`,new B(new Float32Array(c),3)),d.setAttribute(`aStrength`,new B(new Float32Array(l),1)),d.setIndex(u),d.boundingSphere=new Te(new G,10),this.bandGeometry=d;let p=[],m=[],h=[],g=[],_=[],v=0;for(let e of this.guides){let t=r(e),n=0;for(let r=0;r+1<e.points.length;r++){let[i,a]=e.points[r],[o,s]=e.points[r+1],c=i*H,l=o*H,u=Math.hypot(l-c,s-a);for(let e=0;e<4;e++)p.push(Ld[e*2],Ld[e*2+1]),m.push(t[0],t[1]),h.push(c,a,n),g.push(l,s,n+u);let d=v*4;_.push(d,d+1,d+2,d,d+2,d+3),n+=u,v++}}this.guideGeometry?.dispose();let y=new dt;y.setAttribute(`position`,new B(new Float32Array(v*4*3),3)),y.setAttribute(`aCorner`,new B(new Float32Array(p),2)),y.setAttribute(`aMer`,new B(new Float32Array(m),2)),y.setAttribute(`aA`,new B(new Float32Array(h),3)),y.setAttribute(`aB`,new B(new Float32Array(g),3)),y.setIndex(_),y.boundingSphere=new Te(new G,10),this.guideGeometry=y;for(let t of this.meshes)e.group.remove(t);let x=this.specs.length>0||this.zonal.length>0||this.guides.length>0,S=(t,n,r)=>{let i=new b(t,n);return i.frustumCulled=!1,i.renderOrder=r,i.visible=this.shown>0&&x,e.group.add(i),i};this.meshes=[S(d,this.bandMaterial,0),S(y,this.guideMaterial,1)],e.requestRender()}},Gd=6,Kd=8,qd=class extends ot{lines;style;lift;pixelTolerance;levels;active=-1;warmUpPending=!1;projectionStale=!1;job=null;constructor(e,t=[],n={}){super(e),this.lines=t,this.style=n.style??{color:`#3d4a5c`,width:1.5},this.lift=n.lift??.002,this.pixelTolerance=n.pixelTolerance??.6;let r=[...n.detailLevels??[.2,.1,.04]].filter(e=>e>0).sort((e,t)=>t-e);r.push(0),this.levels=r.map(e=>({tolerance:e,lines:null,batch:null,builtFor:null}))}setData(e){this.lines=e;for(let e of this.levels)e.lines=null,e.builtFor=null;this.update()}setStyle(e){this.style={...this.style,...e};for(let t of this.levels)t.batch?.setStyle(e);this.ctx?.requestRender()}setPixelTolerance(e){this.pixelTolerance=e,this.update()}get sourceSegmentCount(){let e=0;for(let t=0;t<this.lines.length;t++)e+=Math.max(0,this.lines[t].length-1);return e}get segmentCount(){return this.levels[this.active]?.batch?.segmentCount??0}get activeTolerance(){return this.levels[this.active]?.tolerance??0}maxFlatSegmentLength(){return this.levels[this.active]?.batch?.maxFlatSegmentLength()??0}onAttach(){this.update()}onDetach(){this.job=null;for(let e of this.levels)e.batch?.dispose(),e.batch=null,e.builtFor=null;this.active=-1}onProjectionChange(){this.visible?this.update():this.projectionStale=!0}onVisibilityChange(e){e&&this.projectionStale&&this.update()}onFrame(e){let t=this.pickLevel();t===this.active?this.job&&this.job.urgent&&(this.job.urgent=!1,this.scheduleWarmUp()):this.isReady(t)||!this.isReady(this.active)?this.update():(this.job&&this.job.index===t||this.startJob(t),this.job.urgent=!0),this.job?.urgent&&(this.runJob(Gd),this.job&&this.ctx?.requestRender())}isReady(e){let t=this.levels[e];return!!t&&!!t.batch&&t.builtFor===this.ctx?.projection}startJob(e){this.job={index:e,steps:this.prepareSteps(e),urgent:!1}}runJob(e){let t=this.job;if(!t||!this.ctx)return;let n=performance.now()+e;do if(t.steps.next().done){this.job=null,this.pickLevel()===t.index&&this.active!==t.index?this.update():this.scheduleWarmUp();return}while(performance.now()<n)}pickLevel(){let e=this.ctx;if(!e)return this.levels.length-1;let t=e.uniforms,n=t.uDashScale.value*H/Math.max(t.uPixelRatio.value,1e-6),r=this.pixelTolerance/Math.max(n,1e-6);for(let e=0;e<this.levels.length;e++)if(this.levels[e].tolerance<=r)return e;return this.levels.length-1}prepare(e){this.job?.index===e&&(this.job=null);let t=this.prepareSteps(e);for(;!t.next().done;);}*prepareSteps(e){let t=this.ctx,n=this.levels[e];if(!t||!n)return;let r=t.projection;if(!n.lines){if(n.tolerance>0){let e=this.lines,t=[],r=0;for(let i=0;i<e.length;i++)if(t.push(Uo(e[i],n.tolerance)),r+=e[i].length,r>=2048&&(r=0,yield,e!==this.lines))return;n.lines=t}else n.lines=this.lines}n.batch||(n.batch=new Wc(t.uniforms,this.style,{lift:this.lift}),n.batch.mesh.visible=!1,t.group.add(n.batch.mesh));let i=n.batch;if(n.builtFor!==r){if(n.builtFor&&n.builtFor.centralLon===r.centralLon)yield*i.reprojectSteps(r);else{n.builtFor=null;let e=n.lines,t=[],a=0;for(let n=0;n<e.length;n++){for(let i of yt(e[n],r.centralLon).parts)t.push(r.wrapsY?we(i):i);a+=e[n].length,a>=2048&&(a=0,yield)}yield*i.setPartsSteps(t,r)}n.builtFor=r}}update(){let e=this.ctx;if(!e)return;this.job=null,this.projectionStale=!1;let t=this.pickLevel();this.prepare(t),this.active=t,this.levels.forEach((e,n)=>{e.batch&&(e.batch.mesh.visible=n===t)}),e.requestRender(),this.scheduleWarmUp()}scheduleWarmUp(){if(this.warmUpPending||!this.ctx)return;if(!this.job){let e=this.levels.length-1,t=this.levels.findIndex((t,n)=>n!==this.active&&(n!==e||this.active>=e-1)&&!this.isReady(n));if(t<0)return;this.startJob(t)}this.warmUpPending=!0;let e=e=>{if(this.warmUpPending=!1,!this.ctx)return;if(!this.job){this.scheduleWarmUp();return}let t=e&&!e.didTimeout?Math.max(e.timeRemaining()-1,2):Kd;this.runJob(t),this.job&&this.scheduleWarmUp()};typeof requestIdleCallback==`function`?requestIdleCallback(e,{timeout:1e3}):setTimeout(e,200)}};function Jd(e){return e}function Yd(e){if(e==null)return Jd;var t,n,r=e.scale[0],i=e.scale[1],a=e.translate[0],o=e.translate[1];return function(e,s){s||(t=n=0);var c=2,l=e.length,u=Array(l);for(u[0]=(t+=e[0])*r+a,u[1]=(n+=e[1])*i+o;c<l;)u[c]=e[c],++c;return u}}function Xd(e,t){for(var n,r=e.length,i=r-t;i<--r;)n=e[i],e[i++]=e[r],e[r]=n}function Zd(e,t){return typeof t==`string`&&(t=e.objects[t]),t.type===`GeometryCollection`?{type:`FeatureCollection`,features:t.geometries.map(function(t){return Qd(e,t)})}:Qd(e,t)}function Qd(e,t){var n=t.id,r=t.bbox,i=t.properties==null?{}:t.properties,a=$d(e,t);return n==null&&r==null?{type:`Feature`,properties:i,geometry:a}:r==null?{type:`Feature`,id:n,properties:i,geometry:a}:{type:`Feature`,id:n,bbox:r,properties:i,geometry:a}}function $d(e,t){var n=Yd(e.transform),r=e.arcs;function i(e,t){t.length&&t.pop();for(var i=r[e<0?~e:e],a=0,o=i.length;a<o;++a)t.push(n(i[a],a));e<0&&Xd(t,o)}function a(e){return n(e)}function o(e){for(var t=[],n=0,r=e.length;n<r;++n)i(e[n],t);return t.length<2&&t.push(t[0]),t}function s(e){for(var t=o(e);t.length<4;)t.push(t[0]);return t}function c(e){return e.map(s)}function l(e){var t=e.type,n;switch(t){case`GeometryCollection`:return{type:t,geometries:e.geometries.map(l)};case`Point`:n=a(e.coordinates);break;case`MultiPoint`:n=e.coordinates.map(a);break;case`LineString`:n=o(e.arcs);break;case`MultiLineString`:n=e.arcs.map(o);break;case`Polygon`:n=c(e.arcs);break;case`MultiPolygon`:n=e.arcs.map(c);break;default:return null}return{type:t,coordinates:n}}return l(t)}function ef(e,t){var n={},r={},i={},a=[],o=-1;t.forEach(function(n,r){var i=e.arcs[n<0?~n:n],a;i.length<3&&!i[1][0]&&!i[1][1]&&(a=t[++o],t[o]=n,t[r]=a)}),t.forEach(function(e){var t=s(e),n=t[0],a=t[1],o,c;if(o=i[n]){if(delete i[o.end],o.push(e),o.end=a,c=r[a]){delete r[c.start];var l=c===o?o:o.concat(c);r[l.start=o.start]=i[l.end=c.end]=l}else r[o.start]=i[o.end]=o}else if(o=r[a]){if(delete r[o.start],o.unshift(e),o.start=n,c=i[n]){delete i[c.end];var u=c===o?o:c.concat(o);r[u.start=c.start]=i[u.end=o.end]=u}else r[o.start]=i[o.end]=o}else o=[e],r[o.start=n]=i[o.end=a]=o});function s(t){var n=e.arcs[t<0?~t:t],r=n[0],i;return e.transform?(i=[0,0],n.forEach(function(e){i[0]+=e[0],i[1]+=e[1]})):i=n[n.length-1],t<0?[i,r]:[r,i]}function c(e,t){for(var r in e){var i=e[r];delete t[i.start],delete i.start,delete i.end,i.forEach(function(e){n[e<0?~e:e]=1}),a.push(i)}}return c(i,r),c(r,i),t.forEach(function(e){n[e<0?~e:e]||a.push([e])}),a}function tf(e){return $d(e,nf.apply(this,arguments))}function nf(e,t,n){var r,i,a;if(arguments.length>1)r=rf(e,t,n);else for(i=0,r=Array(a=e.arcs.length);i<a;++i)r[i]=i;return{type:`MultiLineString`,arcs:ef(e,r)}}function rf(e,t,n){var r=[],i=[],a;function o(e){var t=e<0?~e:e;(i[t]||(i[t]=[])).push({i:e,g:a})}function s(e){e.forEach(o)}function c(e){e.forEach(s)}function l(e){e.forEach(c)}function u(e){switch(a=e,e.type){case`GeometryCollection`:e.geometries.forEach(u);break;case`LineString`:s(e.arcs);break;case`MultiLineString`:case`Polygon`:c(e.arcs);break;case`MultiPolygon`:l(e.arcs)}}return u(t),i.forEach(n==null?function(e){r.push(e[0].i)}:function(e){n(e[0].g,e[e.length-1].g)&&r.push(e[0].i)}),r}var af={from:`643`,to:`804`,probe:[34.1,45]},of=[[[-13.172314,27.656898],[-8.818288,27.656898]]];function sf(e,t){let n=e.transform,r=[];for(let i of t){let t=e.arcs[i<0?~i:i],a=0,o=0,s=t.map(e=>n?(a+=e[0],o+=e[1],[a*n.scale[0]+n.translate[0],o*n.scale[1]+n.translate[1]]):[e[0],e[1]]);i<0&&s.reverse(),r.push(...s)}return r}function cf(e,[t,n]){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function lf(e){let t=e.objects.countries;if(!t)return e;let n=t.geometries,r=n.findIndex(e=>String(e.id)===af.from),i=n.findIndex(e=>String(e.id)===af.to),a=n[r],o=n[i];if(!a||!o||a.type!==`MultiPolygon`)return e;let s=a.arcs,c=s.findIndex(t=>cf(sf(e,t[0]),af.probe));if(c<0)return e;let l=o.type===`MultiPolygon`?[...o.arcs]:[o.arcs],u=[...n];return u[r]={...a,arcs:s.filter((e,t)=>t!==c)},u[i]={...o,type:`MultiPolygon`,arcs:[...l,s[c]]},{...e,objects:{...e.objects,countries:{...t,geometries:u}}}}function uf(e,t=1e-6,n=89.9){let r=[],i=e=>Math.abs(Math.abs(e[0])-180)<t,a=e=>Math.abs(e[1])>n;for(let t=0;t<e.length;t++){let n=e[t],o=[];for(let e=0;e<n.length;e++){let t=n[e];if(e>0){let s=n[e-1];(i(t)&&i(s)||a(t)&&a(s))&&(o.length>=2&&r.push(o),o=[])}o.push(t)}o.length>=2&&r.push(o)}return r}function df(e){let t=lf(e),n=t.objects,r=n.land,i=n.countries;if(!r)throw Error(`world-atlas 資料缺少 land 物件`);let a=uf(tf(t,r).coordinates),o=[];if(i){o=uf(tf(t,i,(e,t)=>e!==t).coordinates);for(let e of of)o.push([...e])}let s=Zd(t,r),c=s.type===`FeatureCollection`?{type:`GeometryCollection`,geometries:(s.features??[]).map(e=>e.geometry)}:s.geometry;return{coastlines:a,borders:o,land:c}}function ff(e){let t=lf(e),n=t.objects.countries;return n?Zd(t,n).features.filter(e=>e.geometry&&e.properties?.name).map(e=>({name:e.properties.name,geometry:e.geometry})):[]}async function pf(e){let t=await fetch(e);if(!t.ok)throw Error(`地圖資料載入失敗（HTTP ${t.status}）：${e}`);return df(await t.json())}var mf={warm:`#ee8a3c`,cool:`#3f7fc8`,opacity:.5,stripe:`#1d4f8a`,stripeOpacity:.35},hf=6,gf=`
  ${yo}
  #define MAX_PATCHES ${hf}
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
`,_f=class extends ot{live=[];material=null;mesh=null;style;shownTarget=!1;shown=0;fadeMs=300;morphMs=700;t=1;lastTime=-1;scale=1;land=null;constructor(e=`sea-patches`,t={}){super(e),this.style=t.style??mf}setPatches(e,t={}){let n=e.slice(0,hf).map(e=>{let t=this.live.find(t=>t.spec.id===e.id),n=t?{...t.now}:{...e,strength:0};return{spec:{...e},now:{...n},from:n}});if(this.live=n,this.t=t.instant||this.morphMs<=0?1:0,this.t>=1)for(let e of this.live)e.now={...e.spec};this.lastTime=-1,this.upload(),this.ctx?.requestRender()}getPatches(){return this.live.map(e=>({...e.now}))}setShown(e){e!==this.shownTarget&&(this.shownTarget=e,this.fadeMs<=0&&(this.shown=+!!e),this.lastTime=-1,this.ctx?.requestRender())}getShown(){return this.shown}setFadeMs(e,t=e*2.3){this.fadeMs=e,this.morphMs=t}setScale(e){this.scale=e,this.material&&(this.material.uniforms.uScale.value=e),this.ctx?.requestRender()}setStyle(e){this.style=e,this.applyStyle(),this.ctx?.requestRender()}setLandMask(e){this.land?.dispose();let t=new at(e);t.wrapS=E,t.minFilter=U,t.magFilter=U,t.generateMipmaps=!1,this.land=t,this.material&&(this.material.uniforms.uLand.value=t,this.material.uniforms.uHasLand.value=1),this.ctx?.requestRender()}hasLandMask(){return this.land!==null}applyStyle(){let e=this.material?.uniforms;e&&(e.uWarm.value.set(this.style.warm),e.uCool.value.set(this.style.cool),e.uStripe.value.set(this.style.stripe),e.uStripeOpacity.value=this.style.stripeOpacity)}onAttach(e){this.material=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uCentralLon:e.uniforms.uCentralLon,uLimbShade:e.uniforms.uLimbShade,uLight:e.uniforms.uLight,uPixelRatio:e.uniforms.uPixelRatio,uGeo:{value:Array.from({length:hf},()=>new R)},uKind:{value:Array.from({length:hf},()=>new W)},uWarm:{value:new F},uCool:{value:new F},uStripe:{value:new F},uStripeOpacity:{value:.3},uOpacity:{value:0},uScale:{value:this.scale},uLand:{value:this.land},uHasLand:{value:+!!this.land}},vertexShader:vo,fragmentShader:gf,transparent:!0,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),this.applyStyle(),this.mesh=new b(e.surfaceGeometry,this.material),this.mesh.frustumCulled=!1,e.group.add(this.mesh),this.upload()}onDetach(){this.material?.dispose(),this.land?.dispose(),this.land=null,this.material=null,this.mesh=null}onFrame(e){if(!this.ctx)return;let t=this.lastTime<0?0:Math.min(100,e.time-this.lastTime);this.lastTime=e.time;let n=!1,r=+!!this.shownTarget;if(this.shown!==r){let e=this.fadeMs>0?t/this.fadeMs:1;this.shown=r>this.shown?Math.min(1,this.shown+e):Math.max(0,this.shown-e),n=this.shown!==r}if(this.t<1){this.t=Math.min(1,this.t+(this.morphMs>0?t/this.morphMs:1));let e=this.t*this.t*(3-2*this.t);for(let t of this.live){let n=(t,n)=>t+(n-t)*e;t.now={...t.spec,lon:n(t.from.lon,t.spec.lon),lat:n(t.from.lat,t.spec.lat),rx:n(t.from.rx,t.spec.rx),ry:n(t.from.ry,t.spec.ry),strength:n(t.from.strength,t.spec.strength)}}this.t<1&&(n=!0)}this.upload(),n?this.ctx.requestRender():this.lastTime=-1}upload(){if(!this.material||!this.mesh)return;let e=this.material.uniforms.uGeo.value,t=this.material.uniforms.uKind.value;for(let n=0;n<hf;n++){let r=this.live[n]?.now;e[n].set(r?r.lon*H:0,r?r.lat*H:0,r?Math.max(.01,r.rx*H):1,r?Math.max(.01,r.ry*H):1),t[n].x=+(r?.kind===`warm`),t[n].y=r?r.strength:0}this.material.uniforms.uOpacity.value=this.style.opacity*this.shown,this.mesh.visible=this.shown>0&&this.live.some(e=>e.now.strength>0)}},vf=(e,t)=>((t-e+180)%360+360)%360-180;function yf(e){let t=[];for(let n of e)if(t.length===0)t.push([n[0],n[1]]);else{let e=t[t.length-1];t.push([e[0]+vf(e[0],n[0]),n[1]])}if(t.length>1){let e=t[0],n=t[t.length-1];Math.abs(vf(e[0],n[0]))<1e-12&&Math.abs(e[1]-n[1])<1e-12&&t.pop()}return t}function bf(e,t=1.5){if(e.length===0)return{pts:[],tris:[]};let n=yf(e[0]);if(n.length<3)return{pts:[],tris:[]};let r=n[0][0],i=e.slice(1).map(e=>{let t=yf(e);if(t.length===0)return t;let n=360*Math.round((r-t[0][0])/360);return t.map(([e,t])=>[e+n,t])}).filter(e=>e.length>=3),a=n.map(([e,t])=>new W(e,t)),o=i.map(e=>e.map(([e,t])=>new W(e,t))),s=nt.triangulateShape(a,o),c=[...n,...i.flat()],l=[],u=[],d=Math.max(.001,t),f=(e,t)=>Math.max(Math.abs(e[0]-t[0]),Math.abs(e[1]-t[1]));for(let[e,t,n]of s){let r=c[e],i=c[t],a=c[n],o=Math.min(64,Math.max(1,Math.ceil(Math.max(f(r,i),f(i,a),f(a,r))/d))),s=[];for(let e=0;e<=o;e++){s.push([]);for(let t=0;t<=o-e;t++)s[e].push(l.length),l.push([r[0]+(i[0]-r[0])*e/o+(a[0]-r[0])*t/o,r[1]+(i[1]-r[1])*e/o+(a[1]-r[1])*t/o])}for(let e=0;e<o;e++)for(let t=0;t<o-e;t++)u.push(s[e][t],s[e+1][t],s[e][t+1]),e+t<o-1&&u.push(s[e+1][t],s[e+1][t+1],s[e][t+1])}return{pts:l,tris:u}}function xf(e){let t=1/0,n=-1/0;for(let r of e)r<t&&(t=r),r>n&&(n=r);let r=[0];return n>180&&r.push(-360),t<-180&&r.push(360),r}function Sf(e,t,n){let r=[0,0],i=null;return n.map((n,a)=>{e.forwardRad(t[a]*H,n[1]*H,r);let o=i===null?r[1]:x(r[1],i);return i??=o,o})}function Cf(e){let t=[0];return e.some(e=>e>Math.PI)&&t.push(-2*Math.PI),e.some(e=>e<-Math.PI)&&t.push(2*Math.PI),t}var wf=`
  ${N}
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
`,Tf=`
  varying vec4 vColor;
  varying float vRel;
  void main() {
    // 超出平面圖左右邊界的部分交給另一份（經度差 360 度）去畫
    if (abs(vRel) > 3.14159265) discard;
    gl_FragColor = vColor;
    #include <colorspace_fragment>
  }
`,Ef=class extends ot{specs=[];meshes=new Map;geometry=null;material=null;mesh=null;lift;maxStepDeg;constructor(e=`polygon-fill`,t={}){super(e),this.lift=t.lift??.0015,this.maxStepDeg=t.maxStepDeg??1.5}setPolygons(e){this.specs=[...e];let t=new Set(e.map(e=>e.id));for(let e of[...this.meshes.keys()])t.has(e)||this.meshes.delete(e);this.rebuild()}getPolygonIds(){return this.specs.map(e=>e.id)}triangleCount(){return this.geometry?(this.geometry.getIndex()?.count??0)/3:0}onAttach(e){this.material=new w({uniforms:{uMorph:e.uniforms.uMorph,uLiftCut:e.uniforms.uLiftCut,uLift:{value:this.lift}},vertexShader:wf,fragmentShader:Tf,transparent:!0,depthWrite:!1,depthTest:!0,side:2}),this.rebuild()}onDetach(){this.geometry?.dispose(),this.material?.dispose(),this.geometry=null,this.material=null,this.mesh=null}onProjectionChange(){this.rebuild()}rebuild(){let e=this.ctx;if(!e||!this.material)return;let t=e.projection,n=[],r=[],i=[],a=[],o=new F;for(let e of this.specs){let s=this.meshes.get(e.id);if(s||(s=e.mesh??bf(e.rings,this.maxStepDeg),this.meshes.set(e.id,s)),s.tris.length===0)continue;o.set(e.color);let c=s.pts[0][0],l=t.relativeLon(c),u=s.pts.map(e=>l+(e[0]-c)),d=t.wrapsY?Sf(t,u,s.pts):null,f=xf(u).flatMap(e=>(d?Cf(d):[0]).map(t=>({shift:e,dy:t})));for(let{shift:t,dy:c}of f){let l=n.length/2;s.pts.forEach((i,s)=>{n.push((u[s]+t)*H,i[1]*H),r.push(o.r,o.g,o.b,e.opacity),d&&a.push(d[s]+c)});for(let e of s.tris)i.push(l+e)}}this.geometry?.dispose();let s=new dt,c=new Float32Array(n),l=new Float32Array(c.length);for(let e=0;e<c.length;e+=2)t.forwardRad(c[e],c[e+1],l,e);a.forEach((e,t)=>l[2*t+1]=e),s.setAttribute(`position`,new B(new Float32Array(c.length/2*3),3)),s.setAttribute(`lonlat`,new B(c,2)),s.setAttribute(`flatPos`,new B(l,2)),s.setAttribute(`aColor`,new B(new Float32Array(r),4)),s.setIndex(i),s.boundingSphere=new Te(new G,10),this.geometry=s,this.mesh?this.mesh.geometry=s:(this.mesh=new b(s,this.material),this.mesh.frustumCulled=!1,e.group.add(this.mesh)),this.mesh.visible=i.length>0,e.requestRender()}},Df=10,Of=[0,60,-60,100,-100,140,-140];function kf(e,t,n,r,i){let a=0,o=1,s=n-e,c=r-t,l=(e,t)=>{if(Math.abs(e)<1e-12)return t>=0;let n=t/e;if(e<0){if(n>o)return!1;n>a&&(a=n)}else{if(n<a)return!1;n<o&&(o=n)}return!0};return l(-s,e-i.l)&&l(s,i.r-e)&&l(-c,t-i.t)&&l(c,i.b-t)&&a<=o}var Af=[-112.5,-67.5,-157.5,-22.5,157.5,22.5,112.5,67.5],jf=6,Mf=[-104,-76,-124,-56,-144,-36,-164,-16,164,16,144,36,124,56,104,76],Nf=`.de-gratlabel`,Pf=`.de-label[data-point-id]`,Ff=20,If=(e,t)=>e.l<t.r&&e.r>t.l&&e.t<t.b&&e.b>t.t,Lf=class extends ot{options;ringBatch=null;caseBatch=null;azBatch=null;azLabels=[];root=null;marker=null;centerLabel=null;centerSize={w:0,h:0};rings=[];ringsOn=!0;centerText=``;active=!1;avoidCache=null;readBatch=null;readCaseBatch=null;readEnd=null;readBox=null;readLines=[];readSize={w:0,h:0};reading=null;last={active:!1,rings:[],azimuths:[],center:null,centerLabel:!1,reading:null};constructor(e=`distance-rings`,t){super(e),this.options=t}setRingsVisible(e){this.ringsOn!==e&&(this.ringsOn=e,this.ctx?.requestRender())}setCenterLabel(e){this.centerText!==e&&(this.centerText=e,this.centerLabel&&(this.centerLabel.textContent=e,this.centerSize={w:0,h:0}),this.ctx?.requestRender())}setReading(e){this.reading=e,this.readSize={w:0,h:0},this.readLines.length===2&&(this.readLines[0].textContent=e?e.lines[0]:``,this.readLines[1].textContent=e?e.lines[1]:``),this.rebuildReading(),this.ctx?.requestRender()}getReading(){return this.reading}remeasure(){this.readSize={w:0,h:0};for(let e of[...this.rings,...this.azLabels])e.w=0,e.h=0;this.centerSize={w:0,h:0},this.ctx?.requestRender()}getState(){return this.last}onAttach(e){let{style:t,casing:n}=this.options;if(n&&(this.caseBatch=new Wc(e.uniforms,n,{lift:.0017}),this.caseBatch.mesh.renderOrder=0,e.group.add(this.caseBatch.mesh)),this.options.azimuthStyle&&(this.azBatch=new Wc(e.uniforms,this.options.azimuthStyle,{lift:.00175}),this.azBatch.mesh.renderOrder=0,e.group.add(this.azBatch.mesh)),this.ringBatch=new Wc(e.uniforms,t,{lift:.0018}),this.ringBatch.mesh.renderOrder=1,e.group.add(this.ringBatch.mesh),this.options.readingStyle&&(this.options.readingCasing&&(this.readCaseBatch=new Wc(e.uniforms,this.options.readingCasing,{lift:.0019}),this.readCaseBatch.mesh.renderOrder=2,e.group.add(this.readCaseBatch.mesh)),this.readBatch=new Wc(e.uniforms,this.options.readingStyle,{lift:.002}),this.readBatch.mesh.renderOrder=3,e.group.add(this.readBatch.mesh)),this.root=document.createElement(`div`),this.root.className=`de-label-layer`,this.root.dataset.layer=this.id,this.root.dataset.obstacles=`registered`,this.marker=document.createElement(`div`),this.marker.className=`aecenter`,this.marker.dataset.role=`ae-center-mark`,this.marker.setAttribute(`aria-hidden`,`true`),this.centerLabel=document.createElement(`div`),this.centerLabel.className=`de-label maplabel aecenter__label`,this.centerLabel.dataset.role=`ae-center-label`,this.centerLabel.textContent=this.centerText,this.root.append(this.marker,this.centerLabel),this.options.readingStyle){this.readEnd=document.createElement(`div`),this.readEnd.className=`aereading__end`,this.readEnd.dataset.role=`ae-reading-end`,this.readEnd.setAttribute(`aria-hidden`,`true`),this.readEnd.style.display=`none`,this.readBox=document.createElement(`div`),this.readBox.className=`aereading`,this.readBox.dataset.role=`ae-reading`,this.readBox.setAttribute(`role`,`status`),this.readBox.style.display=`none`;let e=document.createElement(`div`);e.className=`aereading__text`,this.readLines=[0,1].map(e=>{let t=document.createElement(`span`);return t.className=`aereading__line`,t.dataset.role=e===0?`ae-reading-distance`:`ae-reading-direction`,t.textContent=this.reading?this.reading.lines[e]:``,t}),e.append(...this.readLines),this.readBox.append(e);let t=this.options.readingClear;if(t){let e=document.createElement(`button`);e.type=`button`,e.className=`btn aereading__clear`,e.dataset.role=`ae-reading-clear`,e.textContent=t.label,e.addEventListener(`click`,()=>t.onClear()),this.readBox.append(e)}this.root.append(this.readEnd,this.readBox)}e.overlay.appendChild(this.root),this.rebuild()}onDetach(){this.ctx&&Dc(this.ctx.overlay).clear(this.id),this.ringBatch?.dispose(),this.caseBatch?.dispose(),this.readBatch?.dispose(),this.readCaseBatch?.dispose(),this.readBatch=null,this.readCaseBatch=null,this.readEnd=null,this.readBox=null,this.readLines=[],this.azBatch?.dispose(),this.azBatch=null,this.azLabels=[],this.ringBatch=null,this.caseBatch=null,this.root?.remove(),this.root=null,this.marker=null,this.centerLabel=null,this.rings=[]}onVisibilityChange(e){this.root&&(this.root.style.display=e&&this.active?``:`none`),!e&&this.ctx&&Dc(this.ctx.overlay).clear(this.id)}onProjectionChange(){this.rebuild()}rebuild(){let e=this.ctx;if(!e||!this.ringBatch||!this.root)return;let t=e.projection,n=t.family===`azimuthal`,r=n?jc(t.extent):[],i=Math.abs(t.center.lat)>90-1e-9,a=r.map(e=>{if(i){let n=t.center.lat>0?90-e.angleDeg:-90+e.angleDeg,r=[];for(let e=-180;e<180;e+=2)r.push(e,n);return r.push(180,n),r}return Nc(t.center,e.angleDeg).flatMap(([e,n])=>{let r=e-t.centralLon;return r>180&&(r-=360),r<-180&&(r+=360),[r,n]})});this.ringBatch.setParts(a,t),this.caseBatch?.setParts(a,t);let o=e=>e.flatMap(([e,n])=>{let r=e-t.centralLon;return r>180&&(r-=360),r<-180&&(r+=360),[r,n]}),s=n&&this.azBatch?Pc(t.center,t.extent):[];this.azBatch?.setParts(s.map(e=>o(e.points)),t);for(let e of this.azLabels)e.el.remove();let c=this.options.azimuthName;this.azLabels=c?s.map(e=>{let t=document.createElement(`div`);t.className=`de-label maplabel azlabel`,t.dataset.bearing=String(e.bearing),t.textContent=c(e.bearing),t.style.visibility=`hidden`;let n=e.points[e.points.length-1];return{bearing:e.bearing,el:t,w:0,h:0,shown:!1,end:[n[0],n[1]]}}):[],this.root.append(...this.azLabels.map(e=>e.el));let l=new Map(this.rings.map(e=>[e.km,e]));this.rings=r.map(e=>{let t=l.get(e.km);if(t)return l.delete(e.km),{...t,angleDeg:e.angleDeg};let n=document.createElement(`div`);return n.className=`de-label maplabel ringlabel`,n.dataset.ringKm=String(e.km),n.textContent=Mc(e.km),n.style.visibility=`hidden`,{km:e.km,angleDeg:e.angleDeg,el:n,w:0,h:0,shown:!1}});for(let e of l.values())e.el.remove();this.root.append(...this.rings.map(e=>e.el)),this.rebuildReading(),e.requestRender()}rebuildReading(){let e=this.ctx;if(!e||!this.readBatch)return;let t=e.projection,n=t.family===`azimuthal`?this.reading:null,r=n?[n.path.flatMap(([e,n])=>{let r=e-t.centralLon;return r>180&&(r-=360),r<-180&&(r+=360),[r,n]})]:[];this.readBatch.setParts(r,t),this.readCaseBatch?.setParts(r,t)}avoidBoxes(e,t){let n=this.avoidCache;if(n&&e-n.at<300&&e>=n.at)return n.boxes;let r=[];for(let e of this.options.avoid?.()??[])e.right-e.left<=0||e.bottom-e.top<=0||r.push({l:e.left-t.left,t:e.top-t.top,r:e.right-t.left,b:e.bottom-t.top});return this.avoidCache={at:e,boxes:r},r}blockedBoxes(e){let t=e.getBoundingClientRect(),n=[],r=(e,r)=>{if(e.style.visibility===`hidden`||e.style.display===`none`||e.closest(`[style*="display: none"]`))return;let i=e.getBoundingClientRect();i.width!==0&&i.height!==0&&n.push({l:i.left-t.left-r,t:i.top-t.top,r:i.right-t.left,b:i.bottom-t.top})};for(let t of e.querySelectorAll(Pf))r(t,Ff);for(let t of e.querySelectorAll(Nf))r(t,0);return n.push(...this.avoidBoxes(performance.now(),t)),n}hideAll(){this.root&&(this.root.style.display=`none`),this.readEnd&&(this.readEnd.style.display=`none`),this.readBox&&(this.readBox.style.display=`none`);for(let e of[...this.rings,...this.azLabels])e.shown&&=(e.el.style.visibility=`hidden`,!1)}onFrame(e){let t=this.ctx;if(!t||!this.ringBatch||!this.root||!this.marker||!this.centerLabel)return;let n=t.projection,r=n.family===`azimuthal`&&e.morph>=.98,i=r&&this.ringsOn,a=this.ringsOn&&n.family===`azimuthal`&&e.morph>.02;this.ringBatch.mesh.visible=a,this.caseBatch&&(this.caseBatch.mesh.visible=a),this.azBatch&&(this.azBatch.mesh.visible=a);let o=r&&this.reading!==null;this.readBatch&&(this.readBatch.mesh.visible=o),this.readCaseBatch&&(this.readCaseBatch.mesh.visible=o),r!==this.active&&(this.active=r,this.root.style.display=r?``:`none`);let s=Dc(t.overlay);if(!r){this.hideAll(),s.clear(this.id),this.last={active:!1,rings:[],azimuths:[],center:null,centerLabel:!1,reading:null};return}let c=t.overlay.clientWidth,l=t.overlay.clientHeight,u=t.project(n.center.lon,n.center.lat);for(let e of[...this.rings,...this.azLabels])e.w===0&&i&&(e.el.style.visibility=`hidden`,e.shown=!1,e.w=e.el.offsetWidth,e.h=e.el.offsetHeight);this.centerSize.w===0&&this.centerText&&(this.centerSize={w:this.centerLabel.offsetWidth,h:this.centerLabel.offsetHeight}),o&&this.readBox&&this.readSize.w===0&&(this.readBox.style.display=``,this.readBox.style.visibility=`hidden`,this.readSize={w:this.readBox.offsetWidth,h:this.readBox.offsetHeight});let d=this.blockedBoxes(t.overlay),f=[],p=e=>e.l>=2&&e.t>=2&&e.r<=c-2&&e.b<=l-2,m=e=>p(e)&&!d.some(t=>If(e,t))&&!f.some(t=>If(e,t)),h={l:u.x-6,t:u.y-6,r:u.x+6,b:u.y+6};this.marker.style.transform=`translate(${(u.x-6).toFixed(1)}px, ${(u.y-6).toFixed(1)}px)`,f.push(h);let g=!1;if(this.centerText){let{w:e,h:t}=this.centerSize,n=[[u.x+6+8,u.y-t/2],[u.x-6-8-e,u.y-t/2],[u.x-e/2,u.y+6+4],[u.x-e/2,u.y-6-4-t]];for(let[r,i]of n){let n={l:r-2,t:i-2,r:r+e+2,b:i+t+2};if(m(n)){f.push(n),this.centerLabel.style.transform=`translate(${r.toFixed(1)}px, ${i.toFixed(1)}px)`,g=!0;break}}}this.centerLabel.style.visibility=g?`visible`:`hidden`;let _=null;if(o&&this.reading&&this.readBox&&this.readEnd){let e=this.reading,n=t.project(e.target.lon,e.target.lat),r=Df/2;this.readEnd.style.display=``,this.readEnd.style.transform=`translate(${(n.x-r).toFixed(1)}px, ${(n.y-r).toFixed(1)}px)`;let i={l:n.x-r,t:n.y-r,r:n.x+r,b:n.y+r},{w:a,h:o}=this.readSize,s=Math.hypot(n.x-u.x,n.y-u.y)>1e-6?Math.atan2(n.y-u.y,n.x-u.x):-Math.PI/2,d=this.avoidBoxes(performance.now(),t.overlay.getBoundingClientRect()),h=Of.map(e=>{let t=s+e*Math.PI/180,r=Math.cos(t),i=Math.sin(t),c=15+a/2*Math.abs(r)+o/2*Math.abs(i),l=n.x+r*c,u=n.y+i*c;return{l:l-a/2,t:u-o/2,r:l+a/2,b:u+o/2}}),g=e=>!kf(u.x,u.y,n.x,n.y,e),v=e=>!d.some(t=>If(e,t)),y=h.find(e=>m(e)&&g(e))??h.find(e=>p(e)&&g(e)&&v(e))??null;if(!y){let e=h[0],t=Math.max(4,Math.min(c-a-4,e.l)),n=Math.max(4,Math.min(l-o-4,e.t));y={l:t,t:n,r:t+a,b:n+o}}this.readBox.style.display=``,this.readBox.style.visibility=`visible`,this.readBox.style.transform=`translate(${y.l.toFixed(1)}px, ${y.t.toFixed(1)}px)`,f.push(i,y),_={end:{x:n.x,y:n.y},box:y,lines:[...e.lines]}}else this.readEnd&&(this.readEnd.style.display=`none`),this.readBox&&(this.readBox.style.display=`none`);let v=[];if(i&&this.azLabels.length>0)for(let e of this.azLabels){let n=t.project(e.end[0],e.end[1]),r=Math.hypot(n.x-u.x,n.y-u.y),i=r>0?(n.x-u.x)/r:0,a=r>0?(n.y-u.y)/r:0,o=Math.hypot(e.w/2,e.h/2),s=null;for(let t=0;t<4&&!s;t++){let n=r-jf-o-t*(e.h+2);if(n<=0)break;let c=u.x+i*n,l=u.y+a*n,d={l:c-e.w/2-2,t:l-e.h/2-2,r:c+e.w/2+2,b:l+e.h/2+2};m(d)&&(s=d)}let c=s!==null;s&&(f.push(s),e.el.style.transform=`translate(${(s.l+2).toFixed(1)}px, ${(s.t+2).toFixed(1)}px)`),c!==e.shown&&(e.el.style.visibility=c?`visible`:`hidden`,e.shown=c),v.push({bearing:e.bearing,text:e.el.textContent??``,shown:c,box:s})}else for(let e of this.azLabels)e.shown&&=(e.el.style.visibility=`hidden`,!1);let y=[];if(i&&this.rings.length>0){let e=this.rings.map(e=>{let r=Nc(n.center,e.angleDeg,90)[0],i=t.project(r[0],r[1]);return Math.hypot(i.x-u.x,i.y-u.y)}),r=e[0]*n.extent/this.rings[0].angleDeg,i=e=>[[e.l+2,e.t+2],[e.r-2,e.t+2],[e.l+2,e.b-2],[e.r-2,e.b-2]].every(([e,t])=>Math.hypot(e-u.x,t-u.y)<=r),a=(t,n)=>{let r=this.rings[t],i=n*Math.PI/180,a=u.x+e[t]*Math.cos(i),o=u.y+e[t]*Math.sin(i);return{l:a-r.w/2-2,t:o-r.h/2-2,r:a+r.w/2+2,b:o+r.h/2+2}},o=this.rings.map(()=>null),s=!1,c=this.azLabels.length>0?Af:Mf;for(let e of c){let t=this.rings.map((t,n)=>a(n,e));if(t.every((e,n)=>m(e)&&i(e)&&!t.slice(0,n).some(t=>If(e,t)))){t.forEach((t,n)=>o[n]=e),s=!0;break}}if(s)this.rings.forEach((e,t)=>f.push(a(t,o[t])));else for(let e=0;e<this.rings.length;e++)for(let t of c){let n=a(e,t);if(m(n)&&i(n)){o[e]=t,f.push(n);break}}this.rings.forEach((e,t)=>{let n=o[t],r=n!=null;if(r){let r=a(t,n);e.el.style.transform=`translate(${(r.l+2).toFixed(1)}px, ${(r.t+2).toFixed(1)}px)`}r!==e.shown&&(e.el.style.visibility=r?`visible`:`hidden`,e.shown=r),y.push({km:e.km,angleDeg:e.angleDeg,text:e.el.textContent??``,shown:r,screenAngle:r?n:null})})}else for(let e of this.rings)e.shown&&=(e.el.style.visibility=`hidden`,!1);s.set(this.id,f),this.last={active:!0,rings:y,azimuths:v,center:{x:u.x,y:u.y},centerLabel:g,reading:_}}},Rf=new URL(`countries-50m-BphFPm15.json`,import.meta.url).href;function zf(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`climline`)===`preview`}var Bf=[-30,-20,-10,0,10,18,20,25,30],Vf={jan:0,jul:null},Hf={id:`qinhuai`,text:`秦嶺—淮河`,lon:111,lat:34.05,offset:[0,15]},Uf=2.5,Wf=[{id:1,label:`−30 以下`,color:`#2d1e75`},{id:2,label:`−30～−20`,color:`#4c55b5`},{id:3,label:`−20～−10`,color:`#7c8fdc`},{id:4,label:`−10～0`,color:`#b9b6ec`},{id:5,label:`0～10`,color:`#f7f1d0`},{id:6,label:`10～18`,color:`#fde08d`},{id:7,label:`18～20`,color:`#fdbd5f`},{id:8,label:`20～25`,color:`#f68d45`},{id:9,label:`25～30`,color:`#dc4b2d`},{id:10,label:`30 以上`,color:`#a3132a`}];function Gf(e){if(!Number.isFinite(e))return 0;let t=1;for(let n of Bf)e>=n&&t++;return t}var Kf={normal:`#f5f0e3`,contrast:`#56534b`};function qf(e,t){let n=[{color:`#000000`,alpha:0}];for(let r of Wf)n.push(e?t?Kf.contrast:Kf.normal:r.color);return n.push({color:`#000000`,alpha:0}),n}var Jf={jan:`一月`,jul:`七月`},Yf=e=>Jf[e],Xf=e=>e===`jul`?`jul`:`jan`,Zf=`平均氣溫圖例`,Qf=e=>e===`jan`?`等溫線：0°C（粗線）、18°C`:`等溫線：10°C、20°C`,$f=`放大後才畫線`,ep=e=>`1991–2020 年${Yf(e)}的平均`,tp=`實際氣溫，沒有換算到海平面：高山、高原比較冷`,np=`南極洲、南美洲西岸一小段：沒有資料，不上色`;function rp(){return[...Wf].reverse()}function ip(e){let t=(e,t)=>{let n=document.createElement(`p`);return n.className=e,n.textContent=t,n},n=(e,t,n=`p`)=>{let r=document.createElement(n);r.className=e;for(let e of t.match(/[^，：、]+[，：、]?/g)??[t]){let t=document.createElement(`span`);t.className=`nobr`,t.textContent=e,r.appendChild(t)}return r},r=t(`clim-plegend__unit`,`單位：°C（${Yf(e)}平均）`),i=document.createElement(`ul`);i.className=`clim-plegend__list`;for(let e of rp()){let t=document.createElement(`li`);t.className=`clim-plegend__row`,t.dataset.temp=String(e.id);let n=document.createElement(`span`);n.className=`clim-legend__sw`,n.style.background=e.color,n.setAttribute(`aria-hidden`,`true`);let r=document.createElement(`span`);r.textContent=e.label,t.append(n,r),i.appendChild(t)}let a=document.createElement(`p`);a.className=`clim-plegend__iso`;let o=document.createElement(`span`);o.className=e===`jan`?`clim-plegend__line is-bold`:`clim-plegend__line`,o.setAttribute(`aria-hidden`,`true`);let s=n(`clim-plegend__isotext`,Qf(e),`span`);return a.append(o,s),[r,i,a,t(`clim-plegend__note`,$f),t(`clim-plegend__note`,ep(e)),n(`clim-plegend__note`,tp),n(`clim-plegend__note`,np)]}function ap(e,t){let n=e;if(!n||n.version!==1||!Array.isArray(n.levels))throw Error(`等溫線檔格式不符`);if(n.month!==(t===`jan`?1:7))throw Error(`等溫線檔月份不符`);return{version:1,levels:n.levels.map(e=>{if(typeof e.c!=`number`||!Array.isArray(e.lines)||!Array.isArray(e.labels))throw Error(`等溫線檔格式不符`);return{mm:e.c,lines:e.lines,labels:e.labels}})}}function op(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`kermadec`)===`preview`}function sp(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`sat`)===`preview`}function cp(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`coast`)===`preview`}function lp(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`island`)===`preview`}function up(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`nav`)===`preview`||dp(e)}function dp(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`navintl`)===`preview`}function fp(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`step3`)===`preview`}function pp(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`ssta`)===`preview`}var mp=[{k:`conv`,sk:`conv`,at:[[-73,-20],[-77,-8],[-72,-33],[-74.5,-42]],title:`南美洲西岸：秘魯—智利海溝與安地斯山脈`,plates:`納茲卡板塊（隱沒到下方）→ 南美板塊（在上）`,land:`秘魯—智利海溝、安地斯山脈、阿空加瓜山`,text:`海洋的納茲卡板塊向東擠到南美板塊下方（隱沒），形成又深又長的海溝；上方的南美板塊被擠壓抬升，形成安地斯山脈。沿線火山多、地震多。`},{k:`conv`,sk:`conv`,at:[[-75,-48]],title:`南美洲南端西岸`,plates:`南極板塊（隱沒到下方）→ 南美板塊（在上）`,land:`安地斯山脈南段`,text:`這一段是南極板塊擠到南美板塊下方。`},{k:`conv`,sk:`conv`,at:[[-93,14],[-86,11]],title:`中美洲西岸：中美洲海溝`,plates:`科克斯板塊（隱沒到下方）→ 北美板塊、加勒比板塊（在上）`,land:`中美洲海溝、中美洲的火山`,text:`科克斯板塊向東北擠到北美板塊與加勒比板塊下方，形成海溝；中美洲因此火山多、地震多。`},{k:`conv`,sk:`conv`,at:[[-61,15],[-60,11.5]],title:`加勒比海東緣：小安地列斯群島`,plates:`大西洋的海底（隱沒到下方）→ 加勒比板塊（在上）`,land:`小安地列斯群島（屬西印度群島，一串火山島）`,text:`大西洋的海底向西擠到加勒比板塊下方，上方形成一串弧形排列的火山島。`},{k:`conv`,sk:`conv`,at:[[-172,51.5],[-155,56],[178,51]],title:`阿留申群島與阿留申海溝`,plates:`太平洋板塊（隱沒到下方）→ 北美板塊（在上）`,land:`阿留申海溝、阿留申群島（火山島）`,text:`太平洋板塊向西北擠到北美板塊下方，形成海溝與一串弧形的火山島。`},{k:`conv`,sk:`conv`,at:[[-132,54],[-126,46]],title:`北美洲西北岸`,plates:`胡安德富卡板塊（隱沒到下方）→ 北美板塊（在上）`,land:`美國西北部與加拿大溫哥華島的太平洋海岸`,text:`美國西北部到加拿大溫哥華島外海，是胡安德富卡板塊擠到北美板塊下方（隱沒）。再往北到海達群島外海，兩個板塊則是水平錯開（黑色的線）。`},{k:`conv`,sk:`conv`,at:[[143.5,39],[148,44],[155,49],[162,54],[172,52.5]],title:`日本東側到堪察加：日本海溝、千島海溝`,plates:`太平洋板塊（隱沒到下方）→ 日本東北部、千島群島、堪察加（北美板塊的範圍，也有人稱鄂霍次克微板塊）`,land:`日本海溝、千島海溝、千島群島、日本列島的火山`,text:`太平洋板塊向西北擠到日本東北部與千島群島下方（隱沒），形成很深的海溝；日本因此地震多、火山多。`},{k:`conv`,sk:`conv`,at:[[142.5,15],[142,24],[140.5,31]],title:`馬里亞納海溝與馬里亞納群島`,plates:`太平洋板塊（隱沒到下方）→ 菲律賓海板塊（在上）`,land:`馬里亞納海溝（世界最深的海溝，深度超過一萬公尺）、伊豆—小笠原群島`,text:`太平洋板塊向西擠到菲律賓海板塊下方，形成世界最深的海溝。上方是一串火山島。`},{k:`conv`,at:[[127.5,27.5],[131,30]],sk:`tw`,title:`臺灣東北方：琉球海溝與琉球群島`,plates:`菲律賓海板塊（隱沒到下方）→ 歐亞板塊（在上）`,land:`琉球海溝、琉球群島`,text:`菲律賓海板塊向北擠到歐亞板塊下方，形成海溝；琉球群島是上方的島弧。`},{k:`conv`,at:[[121.6,23],[121,20.5]],sk:`tw`,title:`臺灣：歐亞板塊與菲律賓海板塊的交界`,plates:`歐亞板塊 ／ 菲律賓海板塊`,land:`臺灣的山脈、花東縱谷`,text:`臺灣就在歐亞板塊與菲律賓海板塊的交界。兩個板塊互相擠壓，把臺灣的山脈抬高，也讓臺灣地震很多。`},{k:`conv`,sk:`conv`,at:[[126.5,9],[125,5]],title:`菲律賓群島東側：菲律賓海溝`,plates:`菲律賓海板塊（隱沒到下方）→ 菲律賓群島（在上）`,land:`菲律賓海溝、菲律賓的火山`,text:`菲律賓海板塊向西擠到菲律賓群島下方，形成海溝。菲律賓和臺灣一樣，容易發生地震。`},{k:`conv`,sk:`conv`,at:[[100,-6],[112,-10],[94,4],[122,-10]],title:`印尼：蘇門答臘、爪哇南方的海溝`,plates:`印澳板塊（隱沒到下方）→ 歐亞板塊（在上）`,land:`爪哇海溝（巽他海溝）、南洋群島的火山`,text:`印澳板塊向北擠到歐亞板塊下方，形成海溝；蘇門答臘、爪哇一帶火山很多，也常有大地震。`},{k:`conv`,at:[[96.5,18],[97,23]],title:`緬甸西側`,plates:`印澳板塊 → 歐亞板塊（在上）`,land:`緬甸西部、孟加拉灣東側`,text:`印澳板塊和歐亞板塊在這裡互相擠壓。`},{k:`conv`,sk:`conv`,at:[[136,7.5],[133.5,2.5]],title:`帛琉、雅浦海溝一帶`,plates:`太平洋板塊（隱沒到下方）→ 菲律賓海板塊（在上）`,land:`雅浦海溝、帛琉海溝`,text:`太平洋板塊擠到菲律賓海板塊下方。`},{k:`conv`,at:[[131,.2]],title:`哈馬赫拉到新幾內亞鳥頭半島北方`,plates:`菲律賓海板塊 ／ 歐亞板塊`,land:`哈馬赫拉島北方的海域`,text:`菲律賓海板塊和歐亞板塊在這裡互相擠壓。這一帶還夾著幾個小板塊，情形很複雜。`},{k:`off`,at:[[170,-43.3]],title:`紐西蘭南島：阿爾卑斯斷層`,plates:`太平洋板塊 ↔ 印澳板塊`,land:`南阿爾卑斯山脈`,text:`這裡兩個板塊主要是水平錯開，同時也互相擠壓，把南島抬升成南阿爾卑斯山脈。`},{k:`conv`,at:[[85,28],[76,33],[94,28.5],[70,30]],sk:`coll`,title:`喜馬拉雅山脈與青藏高原`,plates:`印澳板塊 → 歐亞板塊（兩塊大陸相撞）`,land:`喜馬拉雅山脈、青藏高原`,text:`印澳板塊向北推擠歐亞板塊，兩塊大陸相撞，地層被擠高，形成世界最高的喜馬拉雅山脈，北邊的青藏高原也被抬高。`},{k:`conv`,at:[[55,27.5],[48,32],[60,26]],sk:`coll`,title:`伊朗高原西南緣`,plates:`阿拉伯板塊 → 歐亞板塊（西北段兩塊大陸相撞，東南段隱沒）`,land:`札格洛斯山脈、伊朗與巴基斯坦南岸外海的莫克蘭海溝`,text:`阿拉伯板塊向東北推擠歐亞板塊：在伊朗西南側，兩塊大陸相撞，擠出札格洛斯山脈；再往東南到伊朗、巴基斯坦南岸外海，阿拉伯板塊的海底則擠到歐亞板塊下方（隱沒）。這一帶地震很多。`},{k:`conv`,at:[[5,36.5],[15,38],[24,35.5],[33,36]],sk:`coll`,title:`地中海一帶`,plates:`非洲板塊 → 歐亞板塊`,land:`阿爾卑斯山脈、亞特拉斯山脈、義大利的維蘇威火山`,text:`非洲板塊向北擠壓歐亞板塊，形成阿爾卑斯山脈、亞特拉斯山脈等高山；義大利、希臘一帶多火山、多地震。`},{k:`conv`,sk:`conv`,at:[[142,-3],[150,-6],[136,-.6]],title:`新幾內亞北方`,plates:`太平洋板塊（隱沒到下方）→ 印澳板塊（在上）`,land:`新幾內亞北岸外海`,text:`太平洋板塊在這裡擠到印澳板塊下方（隱沒），三角形朝南。`},{k:`conv`,sk:`conv`,at:[[160,-9],[168,-16],[-175,-22],[-177,-30]],title:`索羅門群島到東加一帶`,plates:`西段（索羅門、萬那杜）：印澳板塊（隱沒到下方）→ 太平洋板塊（在上）；東段（東加、克馬德克）：太平洋板塊（隱沒到下方）→ 印澳板塊（在上）`,land:`萬那杜海溝、東加海溝、克馬德克海溝、一串火山島`,text:`這一帶兩段的方向相反：索羅門群島、萬那杜是印澳板塊擠到太平洋板塊下方；東加、克馬德克則是太平洋板塊向西擠到印澳板塊下方。看三角形朝哪一邊就分得出來。`},{k:`conv`,sk:`conv`,at:[[176,-39],[164,-50],[160,-56]],title:`紐西蘭`,plates:`北島東方外海：太平洋板塊（隱沒到下方）→ 印澳板塊（在上）；南端西南外海：印澳板塊（隱沒到下方）→ 太平洋板塊（在上）`,land:`紐西蘭（北島多火山）`,text:`紐西蘭位在太平洋板塊與印澳板塊的交界，兩端方向相反：北島東方外海是太平洋板塊向西擠到北島下方，南島西南端外海則是印澳板塊擠到太平洋板塊下方。北島多火山，也常有地震。`},{k:`conv`,sk:`conv`,at:[[-27,-57],[-26,-60]],title:`南桑威奇群島（蘇格夏板塊東緣）`,plates:`南美板塊的海底（隱沒到下方）→ 蘇格夏板塊（又譯斯科細亞板塊，在上）`,land:`南桑威奇海溝、火山島`,text:`大西洋南部的海底向西擠到蘇格夏板塊下方。`},{k:`div`,sk:`div`,at:[[-29,45],[-20,64],[-12,72]],title:`大西洋中洋脊（北段）`,plates:`北美板塊 ↔ 歐亞板塊`,land:`大西洋中洋脊、冰島`,text:`兩個板塊在這裡互相分開。地底的岩漿往上湧出，冷卻後變成新的海底，堆成大西洋中間一條長長的海底山脈。冰島就是中洋脊露出海面的地方。`},{k:`div`,sk:`div`,at:[[-45,22],[-38,32]],title:`大西洋中洋脊`,plates:`北美板塊 ↔ 非洲板塊`,land:`大西洋中洋脊`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底，大西洋慢慢變寬。`},{k:`div`,sk:`div`,at:[[-14,-20],[-13,-40],[-20,-2]],title:`大西洋中洋脊（南段）`,plates:`南美板塊 ↔ 非洲板塊`,land:`大西洋中洋脊`,text:`南美洲和非洲原本連在一起；這裡一直在張裂，岩漿湧出形成新的海底，大西洋才慢慢變寬。`},{k:`div`,at:[[36,1],[34,-8],[40,9]],sk:`rift`,title:`東非大裂谷`,plates:`非洲板塊內部（還沒有完全裂成兩塊）`,land:`東非大裂谷、東非高原、谷地裡的湖泊`,text:`非洲大陸東部正被拉開，地面陷落成長長的谷地，就是東非大裂谷；旁邊有火山和高原。`},{k:`div`,at:[[38.5,20],[46,12.5],[55,14]],sk:`rift`,title:`紅海與亞丁灣`,plates:`非洲板塊 ↔ 阿拉伯板塊`,land:`紅海、亞丁灣`,text:`阿拉伯板塊和非洲板塊互相分開，中間陷落、海水進來，形成狹長的紅海。`},{k:`div`,sk:`div`,at:[[-112,-20],[-112,-31.8],[-106,-4]],title:`東太平洋的中洋脊`,plates:`太平洋板塊 ↔ 納茲卡板塊`,land:`東太平洋的海底山脈（中洋脊）`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底。`},{k:`div`,sk:`div`,at:[[-104,10]],title:`東太平洋的中洋脊（北段）`,plates:`太平洋板塊 ↔ 科克斯板塊`,land:`東太平洋的海底山脈（中洋脊）`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底。`},{k:`div`,sk:`div`,at:[[-92,1.5]],title:`科克斯板塊與納茲卡板塊之間`,plates:`科克斯板塊 ↔ 納茲卡板塊`,land:`加拉巴哥群島附近的海底`,text:`兩個板塊在這裡互相分開。`},{k:`div`,sk:`div`,at:[[-95,-38],[-80,-44]],title:`納茲卡板塊南緣`,plates:`納茲卡板塊 ↔ 南極板塊`,land:`—`,text:`兩個板塊在這裡互相分開。`},{k:`div`,sk:`div`,at:[[-140,-58],[-170,-63],[-118,-52]],title:`太平洋南部的中洋脊`,plates:`太平洋板塊 ↔ 南極板塊`,land:`—`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底。`},{k:`div`,sk:`div`,at:[[66,-6],[60,6],[68,-20]],title:`印度洋中間的中洋脊`,plates:`非洲板塊 ↔ 印澳板塊`,land:`印度洋的海底山脈（中洋脊）`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底。`},{k:`div`,sk:`div`,at:[[40,-40],[55,-30],[22,-50]],title:`印度洋西南的中洋脊`,plates:`非洲板塊 ↔ 南極板塊`,land:`—`,text:`兩個板塊在這裡互相分開。`},{k:`div`,sk:`div`,at:[[100,-46],[125,-50],[82,-38],[145,-58]],title:`印度洋東南的中洋脊`,plates:`印澳板塊 ↔ 南極板塊`,land:`—`,text:`兩個板塊在這裡互相分開。`},{k:`div`,sk:`div`,at:[[0,-54],[-15,-57]],title:`大西洋南端`,plates:`南美板塊、非洲板塊、南極板塊交會的一帶`,land:`—`,text:`幾個板塊在這裡互相分開。`},{k:`div`,at:[[-110,25],[-108,22]],title:`加利福尼亞灣`,plates:`太平洋板塊 ↔ 北美板塊`,land:`加利福尼亞灣、下加利福尼亞半島`,text:`太平洋板塊和北美板塊在這裡一邊分開、一邊水平錯開，所以張裂（分離）的藍色短線和錯動（轉形）的黑線一段一段交替。`},{k:`conv`,sk:`conv`,at:[[-102,17],[-97,16]],title:`墨西哥西南岸：中美洲海溝北段`,plates:`科克斯板塊（隱沒到下方）→ 北美板塊（在上）`,land:`中美洲海溝、墨西哥南部的山地與火山`,text:`科克斯板塊向東北擠到北美板塊下方（隱沒），在墨西哥南岸外海形成很深的海溝；墨西哥南部因此有高山、火山，也常有地震。`},{k:`off`,at:[[-18,37],[-10,36.5],[-26,38.5]],title:`亞速群島到直布羅陀`,plates:`非洲板塊 ↔ 歐亞板塊`,land:`亞速群島、直布羅陀海峽以西的大西洋海底`,text:`這條交界從大西洋中洋脊上的亞速群島，往東延伸到直布羅陀海峽西方的外海。`},{k:`off`,at:[[-80,18.5],[-70,20],[-88,15.5]],title:`加勒比板塊北緣`,plates:`北美板塊 ↔ 加勒比板塊`,land:`大安地列斯群島北側的海底`,text:``},{k:`off`,at:[[-50,-53.5],[-60,-54.5]],title:`蘇格夏板塊北緣`,plates:`南美板塊 ↔ 蘇格夏板塊（又譯斯科細亞板塊）`,land:`火地島以東的海底`,text:``},{k:`off`,at:[[-121,36],[-117,33]],title:`聖安德里斯斷層（美國加州）`,plates:`太平洋板塊 ↔ 北美板塊`,land:`聖安德里斯斷層`,text:`加州因此常有地震。`},{k:`off`,at:[[35.5,32]],title:`死海一帶`,plates:`非洲板塊 ↔ 阿拉伯板塊`,land:`死海`,text:``},{k:`conv`,at:[[142.6,51.5],[140.5,45.5],[138.3,38.5]],title:`庫頁島到日本中部`,plates:`歐亞板塊 ／ 北美板塊`,land:`庫頁島、日本海東緣、日本本州中部`,text:`歐亞板塊和北美板塊在這裡互相擠壓。`},{k:`off`,at:[[-53,15]],title:`小安地列斯以東到大西洋中洋脊`,plates:`北美板塊 ↔ 南美板塊`,land:`小安地列斯群島東方的大西洋海底`,text:`北美板塊和南美板塊的交界在這一帶不明顯，是一條很寬的地帶。`},{k:`off`,at:[[-65,10.5],[-69.5,12]],title:`加勒比板塊南緣（委內瑞拉北岸）`,plates:`加勒比板塊 ↔ 南美板塊`,land:`委內瑞拉北部沿岸`,text:`加勒比板塊和南美板塊沿著委內瑞拉北部的海岸水平錯開。`},{k:`off`,at:[[-50,-60],[-40,-60],[-60,-59.3],[-27,-60.6]],title:`蘇格夏板塊南緣`,plates:`蘇格夏板塊（又譯斯科細亞板塊） ↔ 南極板塊`,land:`南奧克尼群島北側的海底`,text:`蘇格夏板塊和南極板塊在這裡水平錯開。`},{k:`conv`,sk:`conv`,at:[[-79.3,3.5]],title:`哥倫比亞西岸外海`,plates:`納茲卡板塊（隱沒到下方）→ 南美板塊（在上）`,land:`哥倫比亞、厄瓜多西岸外海的海溝`,text:`納茲卡板塊在哥倫比亞外海向東隱沒到南美板塊下面，1906 年這裡發生過規模 8.8 的大地震。`},{k:`conv`,at:[[-80.3,7.2]],title:`巴拿馬南方外海`,plates:`納茲卡板塊 → 加勒比板塊（在上）`,land:`巴拿馬南方外海`,text:`納茲卡板塊和加勒比板塊在這裡互相擠壓。`},{k:`conv`,at:[[-74,11.5],[-77.3,8.3]],title:`加勒比板塊南緣（哥倫比亞北方）`,plates:`加勒比板塊 → 南美板塊（在上）`,land:`哥倫比亞北方的加勒比海`,text:`加勒比板塊和南美板塊在這裡互相擠壓。`},{k:`conv`,at:[[121.8,19.5]],title:`臺灣南端到呂宋島東側`,plates:`歐亞板塊 ／ 菲律賓海板塊`,land:`巴士海峽、呂宋島東側外海`,text:`這一段從臺灣南端往南，經過巴士海峽到呂宋島東側外海，也是歐亞板塊和菲律賓海板塊的交界。`},{k:`conv`,sk:`conv`,at:[[134.5,32.6],[137.8,34]],title:`日本西南方外海`,plates:`菲律賓海板塊（隱沒到下方）→ 歐亞板塊（在上）`,land:`日本本州、四國、九⁠州南方外海`,text:`菲律賓海板塊在這裡擠到歐亞板塊下方（隱沒）。`},{k:`off`,at:[[-133,53.5],[-137.5,58.3]],title:`北美洲西北岸：海達群島外海`,plates:`太平洋板塊 ↔ 北美板塊`,land:`海達群島西側外海、阿拉斯加東南部沿岸`,text:``}];({...Object.fromEntries(mp.filter(e=>e.sk===`conv`||e.sk===`div`).map(e=>[e.title,e.sk]))});var hp={disabled:{},noTeethOk:{14:`哈馬赫拉到新幾內亞鳥頭半島北方`,18:`地中海一帶`,44:`庫頁島到日本中部`,49:`巴拿馬南方外海`,51:`臺灣南端到呂宋島東側`},segs:{0:30,33:30,48:29,184:31,353:32,528:32,355:32,42:29,218:29,85:24,86:25,88:25,90:25,254:35,256:35,482:34,290:33,292:33,536:26,50:49,414:17,443:16,448:19,563:0,567:48,569:50,16:-1,18:-1,279:-1,284:-1,286:-1,288:-1,461:-1,549:-1,560:-1},boxes:{0:[[-90,-60,-46,5]],1:[[-80,-70,-52.2,-45.75]],2:[[-100,-82.62,5,20]],3:[[-66,-55,9,21]],4:[[-180,-145.55,45,65],[160,180,45,65]],5:[[-131.5,-123,39,52]],6:[[141.6,164.2,34.25,44],[144,164.2,44,60]],7:[[139.4,150,9,34.2]],8:[[120,133,22,31]],9:[[118,122,21.91,26]],10:[[120,130,0,16.2]],11:[[90,121,-15,12]],13:[[133.3,140,5.95,12]],14:[[127.5,132.21,-.5,3.62]],16:[[66.66,100,15,42]],17:[[35,65.1,20,42]],15:[[165,176,-47,-41.5]],19:[[132.15,143.3,-3.2,.5]],20:[[155,180,-40,-5],[-180,-170,-40,-5]],21:[[160,180,-50,-34]],39:[[-30,-8,34,41]],40:[[-95,-60,14,22]],41:[[-75,-25,-56.5,-50]],42:[[-124.45,-114,31.5,40.6]],43:[[30,40,26,36.3]],44:[[137,145,35.05,55]],45:[[-60,-44.5,13,18.5]],46:[[-71.5,-58.5,9.3,13.8]],47:[[-70,-19,-62,-57.25]],48:[[-80,-76,-5,7.2]],49:[[-82.62,-78.02,6.5,7.6]],50:[[-78.05,-70.9,7.07,14]],51:[[120.5,124,16.21,21.89]],52:[[132.5,138.72,30,35.1]],53:[[-141,-130.5,51.4,61]]}},gp=[{n:`歐亞板塊`,at:[88,52],pr:1,big:1},{n:`歐亞板塊`,at:[112,30],pr:3,big:1},{n:`歐亞板塊`,at:[26,52],pr:4,big:1},{n:`太平洋板塊`,at:[-150,8],pr:1,big:1},{n:`太平洋板塊`,at:[168,30],pr:2,big:1},{n:`太平洋板塊`,at:[-128,-32],pr:4,big:1},{n:`北美板塊`,at:[-100,50],pr:1,big:1},{n:`北美板塊`,at:[-55,33],pr:4,big:1},{n:`南美板塊`,at:[-52,-9],pr:1,big:1},{n:`南美板塊`,at:[-32,-30],pr:4,big:1},{n:`非洲板塊`,at:[18,4],pr:1,big:1},{n:`非洲板塊`,at:[2,-32],pr:4,big:1},{n:`印澳板塊`,at:[88,-22],pr:1,big:1},{n:`印澳板塊`,at:[134,-25],pr:2,big:1},{n:`印澳板塊`,at:[78,12],pr:3,big:1},{n:`南極板塊`,at:[60,-74],pr:1,big:1},{n:`南極板塊`,at:[-120,-70],pr:2,big:1},{n:`南極板塊`,at:[140,-75],pr:3,big:1},{n:`菲律賓海板塊`,at:[135,19],pr:1},{n:`納茲卡板塊`,at:[-94,-20],pr:1},{n:`科克斯板塊`,at:[-94.5,7],pr:1},{n:`加勒比板塊`,at:[-72,16.5],pr:1},{n:`阿拉伯板塊`,at:[49.5,20.5],pr:1},{n:`蘇格夏板塊`,at:[-51.5,-57],pr:1}],_p=[{n:`北美板塊`,at:[-99,50],pr:5,big:1},{n:`北美板塊`,at:[-97,50],pr:6,big:1},{n:`北美板塊`,at:[-96,50],pr:7,big:1},{n:`北美板塊`,at:[-93,50],pr:8,big:1},{n:`北美板塊`,at:[-90,49],pr:9,big:1},{n:`北美板塊`,at:[-82,56],pr:10,big:1},{n:`南美板塊`,at:[-51,-9],pr:5,big:1},{n:`南美板塊`,at:[-50,-8],pr:6,big:1},{n:`南美板塊`,at:[-45,-9],pr:7,big:1},{n:`南美板塊`,at:[-45,-20],pr:8,big:1},{n:`非洲板塊`,at:[18,5],pr:5,big:1},{n:`非洲板塊`,at:[18,6],pr:6,big:1},{n:`非洲板塊`,at:[16,6],pr:7,big:1},{n:`非洲板塊`,at:[15,5],pr:8,big:1},{n:`非洲板塊`,at:[15,7],pr:9,big:1},{n:`非洲板塊`,at:[14,7],pr:10,big:1},{n:`非洲板塊`,at:[14,11],pr:11,big:1},{n:`非洲板塊`,at:[13,11],pr:12,big:1},{n:`非洲板塊`,at:[3,9],pr:13,big:1},{n:`非洲板塊`,at:[4,21],pr:14,big:1},{n:`印澳板塊`,at:[89,-22],pr:5,big:1},{n:`印澳板塊`,at:[90,-21],pr:6,big:1},{n:`印澳板塊`,at:[90,-20],pr:7,big:1},{n:`印澳板塊`,at:[93,-21],pr:8,big:1},{n:`印澳板塊`,at:[94,-20],pr:9,big:1},{n:`印澳板塊`,at:[95,-19],pr:10,big:1}],vp={蘇格夏板塊:{full:`蘇格夏板塊（又譯斯科細亞板塊）`}},yp=[{below:1.5,maxPr:1},{below:2.5,maxPr:2}];function bp(e){let t=yp.find(t=>e<t.below);return gp.filter(e=>!t||e.pr<=t.maxPr)}var xp=[...new Set(gp.map(e=>e.n))];function Sp(e){let t=e;if(!t||!Array.isArray(t.segments)||!Array.isArray(t.arrows))throw Error(`板塊邊界資料格式不對`);let n=t.segments.map(e=>{if(![`conv`,`div`,`trans`].includes(e.t)||!Array.isArray(e.p)||e.p.length<2)throw Error(`板塊邊界第 ${e.id} 段格式不對`);let t=e.side??null;if(t!==`L`&&t!==`R`&&t!==null)throw Error(`板塊邊界第 ${e.id} 段的齒向不對`);return t===e.side?e:{...e,side:t}}),r=Array.isArray(t.arrowInfo)?t.arrowInfo:[];return{version:t.version??1,segments:n,arrows:t.arrows,arrowInfo:r}}function Cp(e){return e.t===`conv`?`conv`:e.t===`trans`?`off`:`div`}var wp=Math.PI/180;function Tp(e,t){let n=Math.cos(t*wp);return[n*Math.cos(e*wp),n*Math.sin(e*wp),Math.sin(t*wp)]}function Ep(e,t,n={}){let r=n.disabled??{},i=n.boxes??{},a=n.noTeethOk,o=new Map;for(let e of[`conv`,`div`,`off`]){let n=[];t.forEach((t,i)=>{if(!(t.k!==e||i in r))for(let[e,r]of t.at)n.push(...Tp(e,r),i)}),o.set(e,Float64Array.from(n))}let s=(e,t,n)=>{let r=i[e];return!r||r.some(([e,r,i,a])=>t>=e&&t<=r&&n>=i&&n<=a)},c=Math.cos(13*wp);return e.map(e=>{let t=o.get(Cp(e)),r=new Int16Array(e.p.length).fill(-1);if(e.name)return r;let i=e.id===void 0?void 0:n.segs?.[e.id];if(i!==void 0)return r.fill(i);let l=a!==void 0&&e.t===`conv`&&`side`in e&&e.side===null;for(let n=0;n<e.p.length;n++){let i=e.p[n][0],o=e.p[n][1],u=i*wp,d=o*wp,f=Math.cos(d),p=f*Math.cos(u),m=f*Math.sin(u),h=Math.sin(d),g=c,_=-1;for(let e=0;e<t.length;e+=4){let n=p*t[e]+m*t[e+1]+h*t[e+2];n>g&&s(t[e+3],i,o)&&(!l||t[e+3]in a)&&(g=n,_=t[e+3])}r[n]=_}return r})}function Dp(e){return Ep(e,mp,hp)}function Op(e,t,n){let[r,i,a]=Tp(t[0],t[1]),o=null;if(e.forEach((e,t)=>{e.t===n&&e.p.forEach(([e,n],s)=>{let[c,l,u]=Tp(e,n),d=1-(c*r+l*i+u*a);(!o||d<o.d)&&(o={index:t,vertex:s,d})})}),!o)return null;let s=o;return{index:s.index,vertex:s.vertex}}function kp(e,t){return`bnd:${e}:${t}`}function Ap(e){return`plate:${xp.indexOf(e)}`}function jp(e){return`schem:${e}`}function Mp(e){if(!e)return null;let t=/^bnd:(\d+):(-1|\d+)$/.exec(e);if(t)return{kind:`bnd`,seg:Number(t[1]),anchor:Number(t[2])};if(t=/^plate:(\d+)$/.exec(e),t){let e=xp[Number(t[1])];return e?{kind:`plate`,name:e}:null}return t=/^schem:([a-z]+)$/.exec(e),t?{kind:`schem`,key:t[1]}:null}var Np=`中央氣象署`,Pp=`日本氣象廳`,Fp={offset:8,name:`臺灣時間`},Ip={offset:9,name:`日本時間`},Lp=e=>({offset:e,name:`當地時間`}),Rp=`內政部消防署天然災害損失統計`,zp=`中央氣象署災害性地震列表（參考內政部消防署）`,Bp=`USGS 事件頁`,Vp=[{id:`meishan1906`,name:`梅山地震`,utc:`1906-03-16T22:42Z`,tz:Fp,timeText:`清晨 6 點多`,lon:120.45,lat:23.55,depth:10,mag:6.9,usgsId:null,local:{agency:Np,mag:6.7,scale:`ML`,depth:6,lon:120.45,lat:23.55,approx:!0},region:`tw`,place:`嘉義梅山一帶`,intensity:`有些地方達 6 級`,casualties:{text:`1,258 人死亡`,basis:zp},priority:3,body:`清晨，嘉義梅山一帶發生強震，造成 1,258 人死亡。當時民房多是【土埆厝】，耐震效果很差，強震時容易倒塌。`,sections:[{title:`成因`,items:[`【梅山斷層】水平錯動，屬於【平移（橫移）斷層】：站在一側看對面，對面向右移動。`]},{title:`重要紀錄`,items:[`日本地震學家【大森房吉】來臺調查，確認這次地震是【斷層】錯動造成的。`,`當時臺灣已經有【地震儀】，留下的紀錄保存到今天。`,`嘉義不少廟宇有這次地震後【重修】的紀錄，例如新港奉天宮。`]}],verified:!0},{id:`hsinchu1935`,name:`新竹—臺中地震`,utc:`1935-04-20T22:02Z`,tz:Fp,lon:120.82,lat:24.35,depth:15,mag:7.1,usgsId:null,local:{agency:Np,mag:6.9,scale:`ML`,depth:5,lon:120.82,lat:24.35,approx:!0},region:`tw`,place:`苗栗、臺中一帶`,intensity:`有些地方達 6 級`,casualties:{text:`3,279 人死亡`,basis:`${zp}；地震百問：3,276`},priority:2,body:`這是臺灣有紀錄以來【死亡最多】的地震，苗栗、臺中一帶共有 3,279 人死亡。鐵路的隧道和橋梁也嚴重毀損。`,sections:[{title:`成因`,items:[`【獅潭斷層】是逆斷層，【屯子腳斷層】是平移（橫移）斷層，兩條一起錯動，同一次地震出現兩種斷層。`]},{title:`重要紀錄`,items:[`縱貫鐵路舊山線有七座隧道、三座橋梁受損。苗栗的【龍騰斷橋】就是當時嚴重受損的橋，後來沒有修復；橋墩之間的磚拱，有一部分是震後為了安全才拆除的。`,`震後臺灣更重視地震觀測，添購【地震儀】，並增設【測候所】。`,`臺中后里的【追悼碑】和舊泰安車站的【復興紀念碑】，記錄了罹難者和重建的過程。`]}],verified:!0},{id:`zhongpu1941`,name:`中埔地震`,utc:`1941-12-16T19:19Z`,tz:Fp,lon:120.475,lat:23.375,depth:15,mag:7.2,usgsId:null,local:{agency:Np,mag:7,scale:`ML`,depth:9,lon:120.475,lat:23.375,approx:!0},region:`tw`,place:`嘉義中埔附近`,intensity:`有些地方達 6 級`,casualties:{text:`約 360 人死亡`,basis:`${zp}、土壤液化資料庫：360；地震百問：358；NOAA：319`},body:`凌晨 3 點多，嘉義中埔附近發生強震，造成約 360 人死亡。草嶺的山坡大規模崩塌，堵住清水溪，形成【堰塞湖】。`,sections:[{title:`成因`,items:[`臺灣西部受【板塊擠壓】，地殼裡的斷層錯動引發地震。調查時沒有在地面找到【斷層錯動】的痕跡，但有很多大型山崩。`]},{title:`重要紀錄`,items:[`堰塞湖長約 7 公里、深約 160 公尺，氣象署稱為【震生湖】。`,`【1942 年】豪雨又引發山崩，堰塞湖的天然壩變得更大。1951 年，草嶺潭在連日豪雨後【潰決】，74 名整修壩體的官兵罹難。`,`1999 年 921 地震時，草嶺【再次山崩】，又形成堰塞湖。`]}],history:{topic:`921 之前災情第三嚴重`,text:`在 921 集集大地震之前，這是臺灣災情【第三嚴重】的地震。`,verified:!0},verified:!0},{id:`longitudinal1951`,name:`花東縱谷地震系列`,utc:`1951-10-21T21:34Z`,tz:Fp,lon:121.725,lat:23.875,depth:25,mag:7.5,usgsId:null,local:{agency:Np,mag:7.1,scale:`ML`,depth:4,lon:121.725,lat:23.875,approx:!0},region:`tw`,place:`花蓮附近`,intensity:`有些地方達 6 級`,casualties:{text:`整個系列共 85 人死亡`,basis:`中央氣象署十大災害地震圖集（10-22 死 68、11-25 死 17）`},priority:4,body:`10 月到 12 月，花東縱谷【接連發生】多次強震，共造成 85 人死亡。地震活動由花蓮往南，移到玉里和臺東。`,sections:[{title:`成因`,items:[`縱谷位在【菲律賓海板塊】和【歐亞板塊】的交界帶，兩板塊互相擠壓，斷層水平錯動，同時有一側往上抬。`]},{title:`重要紀錄`,items:[`這一系列共記錄到 3,037 次地震，其中 735 次是【有感地震】。`,`米崙、玉里、池上【三條斷層】都在這一系列地震中錯動。`]}],verified:!0},{id:`baihe1964`,name:`白河地震`,utc:`1964-01-18T12:04Z`,tz:Fp,lon:120.575,lat:23.15,depth:23.1,mag:6.5,usgsId:null,local:{agency:Np,mag:6.3,scale:`ML`,depth:13,lon:120.575,lat:23.15,approx:!0},region:`tw`,place:`臺南、嘉義一帶`,intensity:`有些地方達 6 級`,casualties:{text:`106 人死亡`,basis:`${zp}、${Rp}：死 106、失蹤 0；中央氣象署土壤液化資料庫：死亡與失蹤共 106；NOAA：107`},priority:4,body:`晚上 8 點多，臺南、嘉義一帶發生強震，造成 106 人死亡。地震後嘉義市鬧區發生【大火】，災情擴大。`,sections:[{title:`成因`,items:[`臺灣位在菲律賓海板塊和歐亞板塊的【交界帶】，兩板塊互相擠壓，西部的地殼也會累積力量、發生地震。`]},{title:`重要紀錄`,items:[`嘉義市由搖晃直接造成的損害不大，但【餘震不斷】、人心慌亂，大家自顧不暇，沒有心思救火。`,`臺南白河的鎮公所、學校和市場有許多【老舊木造房屋】倒塌。`,`部分地區出現【噴砂】，噴出的黑砂堆成像小型泥火山的砂丘。`]}],verified:!0},{id:`hualien1986`,name:`1986 花蓮外海地震`,utc:`1986-11-14T21:20Z`,tz:Fp,lon:121.6,lat:23.9,depth:33.8,mag:7.4,usgsId:`usp0003009`,local:{agency:Np,mag:6.8,scale:`ML`,depth:15,lon:121.833,lat:23.992,approx:!0},region:`tw`,place:`花蓮外海`,intensity:`有些地方達 6 級`,casualties:{text:`十多人死亡、數十人受傷`,basis:`${Rp}：死 13、傷 45；中央氣象署圖集：死 15、傷 62`},body:`震央在【花蓮外海】，受災較重的卻是一百多公里外的【臺北】。地震造成十多人死亡，200 多戶建築受損。`,sections:[{title:`成因`,items:[`菲律賓海板塊和歐亞板塊互相擠壓，可能是【逆斷層】活動。臺北盆地的地底是【鬆軟的沉積層】，會把搖晃放大。`]},{title:`重要紀錄`,items:[`花蓮港的水位上升 1 至 2 公尺，是一次小型【海嘯】。`,`宜蘭蘇澳港的【碼頭下陷】，海底通訊電纜也受損。`]}],verified:!0},{id:`chichi1999`,name:`921 集集大地震`,utc:`1999-09-20T17:47Z`,tz:Fp,lon:121,lat:23.8,depth:33,mag:7.7,usgsId:`usp0009eq0`,local:{agency:Np,mag:7.3,scale:`ML`,depth:8,lon:120.82,lat:23.85},region:`tw`,place:`南投縣集集鎮附近`,intensity:`7 級`,casualties:{text:`2,415 人死亡、29 人失蹤、一萬多人受傷`,basis:`${Rp}、中央氣象署災害性地震列表：死 2,415、失蹤 29、重傷 11,305（消防署分年表的輕傷欄沒有數字）；USGS、NOAA（較早的統計）：死 2,297、傷 8,700`},priority:1,body:`凌晨 1 點 47 分，臺灣中部發生強震，造成 2,415 人死亡、29 人失蹤。震後，臺灣修改【耐震規範】，也制定了【災害防救法】。`,sections:[{title:`成因`,items:[`【車籠埔斷層】錯動，屬於【逆斷層】：板塊擠壓，讓斷層一側的地面抬升。地表裂開約 100 公里長。`]},{title:`重要紀錄`,items:[`1999 年 12 月緊急修改【耐震設計規範】，臺灣幾乎所有地區的耐震要求都提高了。`,`2000 年 7 月公布【災害防救法】，成為臺灣防災救災的主要法律。`,`每年 9 月 21 日訂為【國家防災日】。`,`臺中霧峰光復國中保留震毀的操場和校舍，成為【九二一地震教育園區】。`]}],history:{topic:`二十世紀陸地規模最大、損害最大`,text:`依中央氣象署的資料，這是二十世紀臺灣【陸地上】規模最大、損害最大的地震。`,verified:!0},verified:!0},{id:`hualien2002`,name:`331 花蓮外海地震`,utc:`2002-03-31T06:52Z`,tz:Fp,lon:122.2,lat:24.3,depth:32.8,mag:7.1,usgsId:`usp000b1e2`,local:{agency:Np,mag:6.8,scale:`ML`,depth:13.8,lon:122.19,lat:24.14},region:`tw`,place:`花蓮外海`,intensity:`6 級`,casualties:{text:`5 人死亡`,basis:Rp},body:`震央在花蓮外海，最嚴重的災情卻在【臺北市】，全臺共 5 人死亡。興建中的【臺北 101】頂樓起重機吊臂震落。`,sections:[{title:`成因`,items:[`【菲律賓海板塊】往北隱沒，和歐亞板塊的【交界面】錯動，屬於板塊邊界地震，是【逆斷層】活動。`]},{title:`重要紀錄`,items:[`臺北承德路有一棟大樓【嚴重傾斜】。`,`臺灣東部多處公路因【山崩】中斷。`,`日本與那國島測到約 20 公分的小型【海嘯】。`]}],verified:!0},{id:`hengchun2006`,name:`恆春地震`,utc:`2006-12-26T12:26Z`,tz:Fp,lon:120.5,lat:21.8,depth:10,mag:7.1,usgsId:`usp000f114`,local:{agency:Np,mag:7,scale:`ML`,depth:44.1,lon:120.56,lat:21.69},region:`tw`,place:`恆春外海（第一次地震）`,intensity:`5 級`,casualties:{text:`2 人死亡、42 人受傷`,basis:Rp},priority:4,body:`恆春外海在 8 分鐘內發生【兩次】強震，造成 2 人死亡。【海底電纜】斷裂，東亞許多地方的電話和網路中斷。`,sections:[{title:`成因`,items:[`第一次地震發生在往下隱沒的歐亞板塊【內部】，屬於【正斷層】活動，和臺灣常見的逆斷層不同。`]},{title:`重要紀錄`,items:[`地震引發海底山崩和【濁流】，沿著海底峽谷往下衝，11 條電纜由淺到深依序斷裂。`,`恆春測到 0.61 公尺的【海嘯】。`]}],verified:!0},{id:`jiaxian2010`,name:`甲仙地震`,utc:`2010-03-04T00:18Z`,tz:Fp,lon:120.8,lat:22.9,depth:21,mag:6.3,usgsId:`usp000h8nd`,local:{agency:Np,mag:6.4,scale:`ML`,depth:22.6,lon:120.71,lat:22.97},region:`tw`,place:`高雄甲仙附近`,intensity:`6 級`,casualties:{text:`沒有人死亡，72 人輕傷`,basis:`${Rp}：輕傷 72；USGS、NOAA：傷 96`},body:`上午 8 點多，高雄甲仙發生地震，72 人輕傷，沒有人死亡。`,sections:[{title:`成因`,items:[`臺灣南部受【板塊擠壓】，地底的斷層斜向錯動：一側往上抬，也帶有水平移動。`]},{title:`重要紀錄`,items:[`臺南等地有 7 處出現【土壤液化】，虎頭埤水庫的壩頂出現裂縫。`,`臺鐵鹽水溪橋的【橋墩下沉】，軌道偏離原位，但災情較輕。`,`民房有 207 戶【全倒】。`]}],history:{topic:`高鐵列車出軌`,text:`這次地震造成【高鐵列車出軌】。`,verified:!1},verified:!0},{id:`meinong2016`,name:`0206 美濃地震`,utc:`2016-02-05T19:57Z`,tz:Fp,lon:120.6,lat:22.9,depth:23,mag:6.4,usgsId:`us20004y6h`,local:{agency:Np,mag:6.6,scale:`ML`,depth:14.6,lon:120.54,lat:22.92},region:`tw`,place:`高雄美濃附近`,intensity:`7 級`,casualties:{text:`117 人死亡、504 人受傷`,basis:`${Rp}：死 117、重傷 63、輕傷 441；USGS、NOAA：死 117、傷 525`},priority:3,body:`震央在高雄美濃，受災最重的卻是【臺南】，共 117 人死亡，其中 115 人在倒塌的【維冠金龍大樓】。`,sections:[{title:`成因`,items:[`臺灣南部受【板塊擠壓】，地底的斷層斜向錯動：一側往上抬，也帶有水平移動。`]},{title:`重要紀錄`,items:[`臺南有些房屋因【土壤液化】傾斜下陷，有一棟陷下約半層樓高。`,`地震後一個多月，政府公開【土壤液化潛勢區】資料，讓民眾查詢。`,`政府推動【安家固園】計畫，補助老房子做耐震評估、補強或重建。`,`地震後約 12 秒就算出震央，可為臺北爭取約 49 秒的【預警時間】。`]}],verified:!0},{id:`hualien2018`,name:`0206 花蓮地震`,utc:`2018-02-06T15:50Z`,tz:Fp,lon:121.7,lat:24.1,depth:17,mag:6.4,usgsId:`us1000chhc`,local:{agency:Np,mag:6.2,scale:`ML`,depth:6.3,lon:121.73,lat:24.1},region:`tw`,place:`花蓮近海`,intensity:`7 級`,casualties:{text:`17 人死亡、291 人受傷`,basis:Rp},priority:4,body:`深夜 11 點 50 分，花蓮近海發生淺層地震，市區【4 棟大樓倒塌】，17 人死亡。`,sections:[{title:`成因`,items:[`震源在菲律賓海板塊和歐亞板塊的【交界附近】，斷層以水平錯動為主，也帶有上下移動。`]},{title:`重要紀錄`,items:[`倒塌的大樓都是 1999 年【以前】興建的，部分耐震細節不符合現在的規範。`,`低樓層的柱子和牆太少，形成【軟弱底層】，也是可能的倒塌原因。`,`倒塌的大樓都靠近【米崙斷層】。`,`震後政府呼籲民眾參加【老屋健檢】，加快危險老屋的重建。`]}],verified:!0},{id:`chishang2022`,name:`0918 池上地震`,utc:`2022-09-18T06:44Z`,tz:Fp,lon:121.3,lat:23.1,depth:10,mag:6.9,usgsId:`us7000i90q`,local:{agency:Np,mag:6.8,scale:`ML`,depth:7.8,lon:121.196,lat:23.137},region:`tw`,place:`臺東池上附近`,intensity:`6 強`,casualties:{text:`1 人死亡`,basis:Rp},priority:3,body:`前一天關山先發生地震，隔天池上又出現【更大的】地震，造成 1 人死亡。橋梁、校舍受損，列車出軌。`,sections:[{title:`成因`,items:[`主要錯動的是【中央山脈斷層】，池上和玉里一帶的地面出現大量破裂。這裡是兩個板塊的【交界帶】，斷層以水平錯動為主。`]},{title:`重要紀錄`,items:[`花蓮玉里的【高寮大橋】橋柱被剪斷，橋面翻落。`,`全臺有 594 所【學校】受損，春日國小較為嚴重。`]}],verified:!0},{id:`hualien2024`,name:`0403 花蓮地震`,utc:`2024-04-02T23:58Z`,tz:Fp,lon:121.6,lat:23.8,depth:40,mag:7.4,usgsId:`us7000m9g4`,local:{agency:Np,mag:7.1,scale:`ML`,depth:19.7,lon:121.574,lat:23.876},region:`tw`,place:`花蓮縣壽豐鄉`,intensity:`6 強`,casualties:{text:`18 人死亡、2 人失蹤`,basis:`${Rp}（分年表；同檔總表寫死 20、失蹤 0）；NOAA：死 18；USGS：死至少 17`},priority:1,body:`上午 7 點 58 分，花蓮發生 921 集集大地震後臺灣最大的地震，18 人死亡、2 人失蹤，多數是在山區遇到【落石】。`,sections:[{title:`成因`,items:[`【菲律賓海板塊】和【歐亞板塊】互相擠壓，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`引發約 779 處【山崩】，太魯閣的步道因坍方封閉，部分到 2026 年才重新開放。`,`宜蘭烏石測到 0.82 公尺的【海嘯】。`,`預警系統低估規模，臺北等 7 個縣市沒收到【國家級警報】。之後氣象署調低了發布門檻。`]}],history:{topic:`海嘯警報發布時間`,text:`地震後 13 分鐘（8 時 11 分），氣象署發布【海嘯警報】，提醒沿海民眾防範。`,verified:!0},verified:!0},{id:`chile1960`,name:`1960 智利大地震`,utc:`1960-05-22T19:11Z`,tz:Lp(-4),lon:-73.407,lat:-38.143,depth:25,mag:9.5,usgsId:null,region:`world`,place:`智利南部`,casualties:{text:`超過 1,600 人死亡（含國外的海嘯死者）；其中夏威夷 61 人、日本約 140 人死亡，菲律賓 32 人死亡或失蹤`,basis:`${Bp}：1,655（已含智利以外的海嘯死者；日本死 138，同頁另寫死亡或失蹤 185）；NOAA：2,226（智利約 2,000、日本 139）；日本氣象廳：日本死亡與失蹤共 142`},priority:2,body:`這是人類用儀器測到【規模最大】的地震。海嘯橫越太平洋，連夏威夷和日本都有人罹難。`,sections:[{title:`成因`,items:[`【納茲卡板塊】隱沒到【南美板塊】下方，長約 1,000 公里的交界面一起錯動，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`夏威夷有 61 人、日本約有 140 人死於這場【海嘯】。`,`各國因此合作，在 1965 年建立【太平洋海嘯警報系統】。`,`海嘯也傳到【臺灣】，基隆測到 0.66 公尺的波高。`]}],verified:!0},{id:`alaska1964`,name:`阿拉斯加大地震`,utc:`1964-03-28T03:36Z`,tz:Lp(-10),lon:-147.339,lat:60.908,depth:25,mag:9.2,usgsId:null,region:`world`,place:`美國阿拉斯加州中南部`,casualties:{text:`約 130 人死亡，其中約 120 人死於海嘯`,basis:`${Bp}：131（海嘯 122、地震 9）；USGS 2014 年說明單：129；NOAA：139（地震 15）`},priority:2,body:`這是有儀器紀錄以來【第二大】的地震。約有 130 人死亡，其中約 120 人死於【海嘯】。`,sections:[{title:`成因`,items:[`【太平洋板塊】隱沒到【北美板塊】下方，兩板塊的交界面錯動，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`安克拉治的山坡大規模【滑動】，約 75 棟民宅被毀。`,`美國因此在 1967 年於阿拉斯加設立【海嘯警報中心】。`,`科學家研究這次地震，確認它發生在【隱沒帶】，推動了板塊構造學說的發展。`]}],verified:!0},{id:`tangshan1976`,name:`唐山大地震`,utc:`1976-07-27T19:42Z`,tz:Lp(8),lon:118,lat:39.6,depth:23,mag:7.5,usgsId:`usp0000hjg`,local:{agency:`中國`,mag:7.8},region:`world`,place:`中國河北省唐山市`,casualties:{text:`官方統計 242,769 人死亡`,basis:`USGS 事件頁引中國官方數字`},priority:2,body:`凌晨 3 點多，震央幾乎就在【唐山市】，官方統計 242,769 人死亡。`,sections:[{title:`成因`,items:[`唐山不在板塊交界上，屬於【板塊內部】的地震；斷層水平錯動，是【平移（橫移）斷層】活動。`]},{title:`重要紀錄`,items:[`主震後約 15 小時又發生【強烈餘震】。`,`地面出現【土壤液化】，鐵軌被扭彎。`,`1978 年，中國依這次震災的經驗修改了【建築耐震規範】。`]}],verified:!0},{id:`mexico1985`,name:`墨西哥大地震`,utc:`1985-09-19T13:17Z`,tz:Lp(-6),lon:-102.5,lat:18.2,depth:27.9,mag:8,usgsId:`usp0002jwe`,region:`world`,place:`墨西哥太平洋沿岸`,casualties:{text:`至少 9,500 人死亡`,basis:Bp},priority:3,body:`震央在太平洋岸，三百多公里外的【墨西哥市】卻災情慘重，至少 9,500 人死亡。`,sections:[{title:`成因`,items:[`【科克斯板塊】隱沒到【北美板塊】下方，屬於【逆斷層】活動。墨西哥市有一部分蓋在古代湖泊的【軟泥】上，會把搖晃放大。`]},{title:`重要紀錄`,items:[`墨西哥市有 412 棟建築倒塌，另有 3,124 棟【嚴重受損】。`,`震後，墨西哥市大幅修改【建築規範】。`,`隔年，墨西哥建立【國家民防系統】，統合各地的防災和救災工作。`]}],verified:!0},{id:`kobe1995`,name:`阪神大地震`,utc:`1995-01-16T20:46Z`,tz:Ip,lon:135,lat:34.6,depth:21.9,mag:6.9,usgsId:`usp0006rew`,local:{agency:Pp,mag:7.3,scale:`Mj`,depth:16},region:`world`,place:`日本神戶附近`,intensity:`7（日本的震度分級）`,casualties:{text:`6,434 人死亡（含震後因傷病去世的人）、3 人失蹤`,basis:`日本總務省消防廳確定報，2006-05-19；含災害關聯死（兵庫縣調查：縣內 919）；USGS（早期統計）：5,502`},priority:3,body:`清晨 5 點 46 分，神戶附近的【活動斷層】錯動，6,434 人死亡，大部分是因為【房屋倒塌】。`,sections:[{title:`成因`,items:[`這是發生在陸地淺處的地震，不在板塊交界面上；斷層水平錯動，屬於【平移（橫移）斷層】。`]},{title:`重要紀錄`,items:[`倒塌的多是 1981 年以前興建的【老房子】。`,`震後日本制定【耐震改修促進法】，推動老房子補強。`,`一年內約有 138 萬人次投入救災，1995 年被稱為日本的【志工元年】。`]}],verified:!0},{id:`sumatra2004`,name:`南亞大海嘯`,utc:`2004-12-26T00:58Z`,tz:Lp(7),lon:96,lat:3.3,depth:30,mag:9.1,usgsId:`official20041226005853450_30`,region:`world`,place:`印尼蘇門答臘外海`,casualties:{text:`超過 22 萬人死亡`,basis:`${Bp}：死 283,100 以上、失蹤 14,100；NOAA：227,899；聯合國教科文組織總幹事致詞（2024）：超過 200,000`},priority:1,body:`印尼蘇門答臘外海的地震引發【印度洋大海嘯】，超過 22 萬人死亡，是歷史紀錄中【傷亡最多】的海嘯。`,sections:[{title:`成因`,items:[`【印度板塊】隱沒到緬甸微板塊下方，交界面錯動，屬於【逆斷層】活動；海底突然抬升，推動海水形成海嘯。`]},{title:`重要紀錄`,items:[`受災範圍從【南亞】一直到【東非】。`,`2005 年，聯合國啟動【印度洋海嘯預警系統】。`]}],verified:!0},{id:`kashmir2005`,name:`喀什米爾地震`,utc:`2005-10-08T03:50Z`,tz:Lp(5),lon:73.6,lat:34.5,depth:26,mag:7.6,usgsId:`usp000e12e`,region:`world`,place:`巴基斯坦北部山區`,casualties:{text:`巴基斯坦超過 7 萬人死亡`,basis:`${Bp}：至少 86,000；NOAA：76,213；亞洲開發銀行與世界銀行評估（2005-11-03）：至少 73,000。無家可歸：USGS 約 400 萬；亞洲開發銀行與世界銀行 280 萬`},priority:3,body:`【印度板塊】持續往北擠壓【歐亞板塊】，在巴基斯坦北部山區引發強震，超過 7 萬人死亡。`,sections:[{title:`成因`,items:[`這裡是兩個大陸板塊的【碰撞帶】，岩層受到擠壓，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`山區有些【村莊】整個被毀。`,`山崩和落石堵住道路，災區【對外中斷】好幾天。`,`有數百萬人【無家可歸】。`]}],verified:!0},{id:`wenchuan2008`,name:`汶川大地震`,utc:`2008-05-12T06:28Z`,tz:Lp(8),lon:103.3,lat:31,depth:19,mag:7.9,usgsId:`usp000g650`,region:`world`,place:`中國四川省汶川縣一帶`,casualties:{text:`約 69,000 人死亡、約 18,000 人失蹤`,basis:`${Bp}：死 69,195、失蹤 18,392；中國國務院新聞辦公室（2008-09-25）：死 69,227、失蹤 17,923；NOAA：87,652（約等於死亡加失蹤）`},priority:2,body:`中國四川的【龍門山斷層帶】錯動，約 69,000 人死亡，約 18,000 人失蹤，超過 500 萬人無家可歸。`,sections:[{title:`成因`,items:[`這裡離板塊交界較遠，但受到【印度板塊】往北擠壓的影響，龍門山斷層帶斜向往上錯動。`]},{title:`重要紀錄`,items:[`山崩堵住河流，形成 34 座【堰塞湖】，威脅下游約 70 萬人。`,`地震滿一週年時，中國迎來第一個全國【防災減災日】（5 月 12 日）。`]}],verified:!0},{id:`haiti2010`,name:`海地大地震`,utc:`2010-01-12T21:53Z`,tz:Lp(-5),lon:-72.6,lat:18.4,depth:13,mag:7,usgsId:`usp000h60h`,region:`world`,place:`海地首都太子港附近`,casualties:{text:`官方統計約 31.6 萬人死亡，也有較低的估計`,basis:Bp},priority:2,body:`震源淺，又靠近首都【太子港】，許多不夠堅固的房屋倒塌。海地政府估計約 31.6 萬人死亡。`,sections:[{title:`成因`,items:[`位在加勒比板塊和北美板塊的【交界帶】，兩側的地殼水平錯動，以【平移（橫移）斷層】活動為主。`]},{title:`重要紀錄`,items:[`調查認為，房屋大量損壞主要是因為缺少【耐震設計】。`,`約有 130 萬人被迫【離開家園】。`,`聯合國在當地的大樓也倒塌，102 名【聯合國人員】罹難。`,`死亡人數有【不同估計】，有些遠低於官方數字。`]}],verified:!0},{id:`chile2010`,name:`2010 智利大地震`,utc:`2010-02-27T06:34Z`,tz:Lp(-3),lon:-72.9,lat:-36.1,depth:22.9,mag:8.8,usgsId:`official20100227063411530_30`,region:`world`,place:`智利中南部沿岸`,casualties:{text:`約 520 人死亡、24 人失蹤`,basis:`${Bp}：至少 523、失蹤 24；NOAA：含海嘯共 558`},priority:3,body:`【納茲卡板塊】隱沒到南美板塊下方，引發規模 8.8 的地震和海嘯，約 520 人死亡。`,sections:[{title:`成因`,items:[`兩個板塊的【交界面】錯動，屬於板塊邊界地震，是【逆斷層】活動。`]},{title:`重要紀錄`,items:[`能量比同年的海地地震大得多，死亡人數卻少很多。智利長期重視【耐震設計】，是重要原因。`,`仍有約 37 萬棟【房屋】受損或倒塌。`,`海嘯橫越太平洋，恆春測到 0.72 公尺的【波高】。`]}],verified:!0},{id:`tohoku2011`,name:`311 東日本大地震`,utc:`2011-03-11T05:46Z`,tz:Ip,lon:142.4,lat:38.3,depth:29,mag:9.1,usgsId:`official20110311054624120_30`,local:{agency:Pp,mag:9,scale:`Mw`},region:`world`,place:`日本東北地方外海`,intensity:`7（日本的震度分級）`,casualties:{text:`19,787 人死亡（含震後因傷病去世的人）、2,549 人失蹤`,basis:`日本總務省消防廳第 166 報，2026-03-01；含災害關聯死（復興廳：2025-12-31 為 3,810）；較早的統計：NOAA 死 18,423，USGS 死 15,703、失蹤 4,647`},priority:1,body:`【太平洋板塊】隱沒到日本下方引發巨大地震，海嘯沖上最高約 40 公尺的陸地，19,787 人死亡、2,549 人失蹤。`,sections:[{title:`成因`,items:[`太平洋板塊和【北美板塊】的【交界面】錯動，屬於板塊邊界地震，是【逆斷層】活動。`]},{title:`重要紀錄`,items:[`海嘯後，福島第一【核電廠】發生重大事故。2012 年，日本成立獨立的【原子力規制委員會】。`,`2011 年，日本立法把 11 月 5 日訂為【海嘯防災日】。`,`防災觀念改變：不只靠海堤，也要靠避難和土地規劃的【多重防禦】，以人命優先。`,`東京灣沿岸的千葉、浦安等地出現【土壤液化】。`]}],verified:!0},{id:`nepal2015`,name:`尼泊爾大地震`,utc:`2015-04-25T06:11Z`,tz:Lp(5.75),lon:84.7,lat:28.2,depth:8.22,mag:7.8,usgsId:`us20002926`,region:`world`,place:`尼泊爾中部`,casualties:{text:`尼泊爾約 8,700 人死亡`,basis:`${Bp}：至少 8,669（含 5 月 12 日餘震）；尼泊爾政府災後評估（2015）：超過 8,790；紅十字會：8,896；NOAA：8,957`},priority:3,body:`【印度板塊】被推擠到【歐亞板塊】下方，在喜馬拉雅山南側引發強震，尼泊爾約 8,700 人死亡。`,sections:[{title:`成因`,items:[`兩個板塊的主要【交界面】錯動，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`加德滿都的歷史地標【達拉哈拉塔】倒塌，造成 180 人死亡。`,`珠穆朗瑪峰（聖母峰）的基地營遭到【雪崩】襲擊。`]}],verified:!0},{id:`kumamoto2016`,name:`2016 熊本地震`,utc:`2016-04-15T16:25Z`,tz:Ip,lon:130.8,lat:32.8,depth:10,mag:7,usgsId:`us20005iis`,local:{agency:Pp,mag:7.3,scale:`Mj`},region:`world`,place:`日本九州熊本縣`,intensity:`7（日本的震度分級）`,casualties:{text:`273 人死亡（含震後因傷病去世的人）`,basis:`日本總務省消防廳第 121 報，2019-04-12；直接死 50、災害關聯死 218、同年 6 月豪雨中和地震有關的 5`},priority:3,body:`熊本在 28 小時內【兩次】測到最大震度 7，後來那次更強。連同震後病逝者，共 273 人死亡。`,sections:[{title:`成因`,items:[`九州陸地淺處的斷層水平錯動，屬於【平移（橫移）斷層】，不在板塊交界面上。`]},{title:`重要紀錄`,items:[`因為第二次更強，日本改變提醒方式：大地震後，要注意【同樣強度】的地震，不只提防較小的「餘震」。`,`【熊本城】和阿蘇神社嚴重受損。`,`熊本城天守閣在 2021 年修復，整座城預計到 2052 年度才【全部完成】。`,`2026 年 7 月，熊本【再次】發生最大震度 7 的強震。`]}],verified:!0},{id:`turkey2023`,name:`土耳其與敘利亞大地震`,utc:`2023-02-06T01:17Z`,tz:Lp(3),lon:37,lat:37.2,depth:10,mag:7.8,usgsId:`us6000jllz`,region:`world`,place:`土耳其南部，靠近敘利亞`,casualties:{text:`土耳其約 5 萬人、敘利亞西北部約 8,500 人死亡`,basis:`${Bp}：至少 50,399＋8,476＝58,875（含同日第二次強震）；NOAA：兩國合計 56,697`},priority:2,body:`凌晨發生規模 7.8 的地震，約 9 小時後又出現【第二次強震】（規模 7.5），兩國合計超過 5 萬 6 千人死亡。`,sections:[{title:`成因`,items:[`位在【東安納托利亞斷層帶】一帶，靠近三個板塊的交會處，兩側的地殼水平錯動，屬於【平移（橫移）斷層】。`]},{title:`重要紀錄`,items:[`土耳其有 11 個省受災，區內住了約 1,400 萬人，約占全國人口【六分之一】。`,`土耳其有 32 萬多棟建築嚴重受損或倒塌，150 萬人【無家可歸】。`,`當地很多建築是 2000 年以前興建的【老舊建築】。`,`部分地區出現【土壤液化】和地面下陷。`]}],verified:!0},{id:`noto2024`,name:`能登半島大地震`,utc:`2024-01-01T07:10Z`,tz:Ip,lon:137.3,lat:37.5,depth:10,mag:7.5,usgsId:`us6000m0xl`,local:{agency:Pp,mag:7.6,scale:`Mj`,depth:16},region:`world`,place:`日本石川縣能登半島`,intensity:`7（日本的震度分級）`,casualties:{text:`720 人死亡（含震後因傷病去世的人）、2 人失蹤`,basis:`日本總務省消防廳第 123 報，2026-03-31；其中災害關聯死 492；較早的統計：NOAA 死 549、失蹤 2，USGS 死 240、失蹤 12`},priority:3,body:`元旦下午，日本能登半島發生淺層強震，引發海嘯、【火災】和山崩，連同震後病逝者，共 720 人死亡。`,sections:[{title:`成因`,items:[`日本海側的地殼淺處受到擠壓，屬於【逆斷層】活動，不在板塊交界面上。`]},{title:`重要紀錄`,items:[`輪島市的大火燒毀約 240 棟建築。地震造成【停水】，又因海嘯警報難以取用河水和海水，救火很困難。`,`輪島市西部的地面【抬升】約 4 公尺。`,`輪島市至少有 9 處山崩堵住河流，形成【天然壩】。`]}],verified:!0},{id:`myanmar2025`,name:`緬甸大地震`,utc:`2025-03-28T06:20Z`,tz:Lp(6.5),lon:95.9,lat:22,depth:10,mag:7.7,usgsId:`us7000pn9s`,region:`world`,place:`緬甸中部實皆附近`,casualties:{text:`緬甸約 3,800 人、泰國至少 63 人死亡`,basis:`${Bp}：緬甸至少 3,791、泰國至少 63；NOAA：3,815；聯合國人道事務協調廳（2025-04-25）：3,800`},priority:3,body:`緬甸的【實皆斷層】大規模水平錯動，約 3,800 人死亡。遠在泰國【曼谷】也有傷亡。`,sections:[{title:`成因`,items:[`實皆斷層在【印度板塊】和【歐亞板塊】的交界上，屬於【平移（橫移）斷層】：站在一側看對面，對面向右移動。`]},{title:`重要紀錄`,items:[`衛星影像顯示，【地表破裂】長約 500 公里。`,`約有 2,500 所學校、640 所【醫療院所】受損或毀壞。`,`震央附近的實皆市，約七成的【建築】受損。`]}],verified:!0},{id:`kumamoto2026`,name:`2026 熊本地震`,utc:`2026-07-28T07:27Z`,tz:Ip,lon:130.66,lat:32.618,depth:8,mag:6.8,usgsId:null,local:{agency:Pp,mag:7.1,scale:`Mj`},region:`world`,place:`日本九州熊本縣南部`,intensity:`7（日本的震度分級）`,casualties:{text:`43 人死亡（含震後因傷病去世的人）、390 人受傷（截至 2026 年 11 月，之後仍可能增加）`,basis:`日本總務省消防廳第 67 報，2026-11-18（速報，數字仍可能變動）；其中災害關聯死 6`},priority:3,body:`熊本再次發生強震，【宇城市】和冰川町測到最大震度 7，造成數十人死亡、數百人受傷。`,sections:[{title:`成因`,items:[`九州陸地淺處的斷層水平錯動，屬於【平移（橫移）斷層】，不在板塊交界面上。`]},{title:`重要紀錄`,items:[`一座工廠的【煙囪倒塌】，造成 9 人死亡。`,`熊本和長崎大範圍【停水】。`,`2016 年 4 月，熊本也曾在 28 小時內【兩次】測到最大震度 7。`]}],verified:!0},{id:`kamchatka2025`,name:`堪察加大地震`,utc:`2025-07-29T23:24Z`,tz:Lp(12),lon:160.2,lat:52.5,depth:35,mag:8.8,usgsId:`us6000qw60`,region:`world`,place:`俄羅斯堪察加半島東方外海`,casualties:{text:`堪察加 4 人受傷；日本 1 人死亡、19 人受傷`,basis:`${Bp}：堪察加邊疆區傷 4；日本總務省消防廳第 12 報（2025-11-14）：死 1（三重縣熊野市）、傷 19；NOAA：死 1、傷 13`},priority:3,body:`這是 2011 年之後全球【規模最大】的地震，但傷亡很少。震央在俄羅斯堪察加半島的【外海】。`,sections:[{title:`成因`,items:[`【太平洋板塊】隱沒到【北美板塊】下方，兩板塊的交界面錯動，屬於【逆斷層】活動。`]},{title:`重要紀錄`,items:[`1900 年以來，這次地震的規模【並列第六大】。`,`海嘯傳遍太平洋，【蘭嶼】也測到約 12 公分。`]}],verified:!0}].filter(e=>!e.hidden),Hp={title:`延伸說明`,items:[`【地震儀收到的震動，不一定是地震】。下面兩個例子都不是地震。`,`2023 年 9 月，格陵蘭東部的岩石和冰從山坡崩落，衝進峽灣，激起【海嘯】。海水在峽灣裡來回晃動，世界各地的地震儀都收到訊號，最長持續【9 天】。`,`2026 年 8 月，尼泊爾靠近中國邊界的山區，【山體和冰川一起崩塌】，引發土石流，世界各地的地震儀都收到震動。一開始被當成地震，科學家再分析地震波和衛星影像，才判定當時【沒有發生地震】。`]};function Up(e=!0,t=!1){if(Hp&&(e||t))return e?Hp:{...Hp,title:`${Hp.title}（未親核）`}}var Wp=`#191919`,Gp=[{key:`veryShallow`,name:`極淺地震`,short:`極淺`,min:0,max:30,range:`0–30 公里`,fill:`#fde725`,edge:Wp,edgeOpacity:.85},{key:`shallow`,name:`淺層地震`,short:`淺層`,min:30,max:70,range:`30–70 公里`,fill:`#4ac16d`,edge:Wp,edgeOpacity:.85},{key:`intermediate`,name:`中層地震`,short:`中層`,min:70,max:300,range:`70–300 公里`,fill:`#21918c`,edge:Wp,edgeOpacity:.85},{key:`deep`,name:`深層地震`,short:`深層`,min:300,max:700,range:`300–700 公里`,fill:`#440154`,edge:`#ffffff`,edgeOpacity:.92}];function Kp(e){return e<30?0:e<70?1:e<300?2:3}function qp(e){return e<7?0:e<8?1:2}var Jp=[1.7,2.9,4.6],Yp=.9,Xp=[`6–6.9`,`7–7.9`,`8 以上`];function Zp(e,t){let n=t?e/1.3:e;return Math.min(2.2,1+.42*Math.log2(Math.max(1,n)))}var Qp=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,$p=(()=>{let e=new Int8Array(128).fill(-1);for(let t=0;t<64;t++)e[Qp.charCodeAt(t)]=t;return e})(),em=Date.UTC(1976,0,1),tm=11;function nm(e){let t=e;if(!t||t.version!==1||typeof t.n!=`number`||typeof t.q!=`string`)throw Error(`地震資料格式不對`);if(t.epoch!==`1976-01-01`)throw Error(`地震資料的起算日不對`);let n=t.n,r=t.q;if(r.length!==n*tm)throw Error(`地震資料長度不對`);let i=new Float32Array(n),a=new Float32Array(n),o=new Float32Array(n),s=new Float32Array(n),c=new Int32Array(n),l=new Uint8Array(n),u=new Uint8Array(n),d=(e,t)=>{let n=0;for(let i=0;i<t;i++){let t=$p[r.charCodeAt(e+i)]??-1;if(t<0)throw Error(`地震資料有不認得的字元`);n=n*64+t}return n};for(let e=0;e<n;e++){let t=e*tm;i[e]=(d(t,2)-1800)/10,a[e]=(d(t+2,2)-900)/10;let n=(d(t+4,3)-100)/100,r=(d(t+7,1)+60)/10;o[e]=n,s[e]=r,c[e]=d(t+8,3),l[e]=Kp(n),u[e]=qp(r)}return{n,lon:i,lat:a,depth:o,mag:s,day:c,cls:l,lev:u}}function rm(e,t){let n=e;if(!n||n.version!==1||n.n!==t||!Array.isArray(n.rows)||n.rows.length!==t)throw Error(`地震細節資料格式不對`);return n.rows}function im(e){let t=Array.from({length:e.n},(e,t)=>t);return t.sort((t,n)=>e.cls[t]-e.cls[n]||e.mag[n]-e.mag[t]||t-n),Int32Array.from(t)}function am(e,t){let n=Array(t.length);for(let r=0;r<t.length;r++){let i=t[r],a=Gp[e.cls[i]];n[r]={lon:e.lon[i],lat:e.lat[i],radius:Jp[e.lev[i]],fill:a.fill,edge:a.edge,edgeOpacity:a.edgeOpacity}}return n}function om(e,t,n){let r=-1,i=1/0;for(let a=e.length-1;a>=0;a--){let o=e[a];if(!o.visible)continue;let s=Math.hypot(o.x-t,o.y-n);s<=Math.max(5,o.r+2.5)&&s<i-1.5&&(i=s,r=a)}return r}function sm(e){return`quake:${e}`}function cm(e){let t=e?/^quake:(\d{1,5})$/.exec(e):null;return t?Number(t[1]):null}var lm=`中央氣象署地震測報中心〈地震百問〉51.何謂板塊運動?`,um=`中央氣象署地震測報中心〈地震百問〉52.何謂地震帶?`,dm=`資料：美國地質調查所 ANSS 綜合地震目錄（ComCat），規模 6 以上、1976–2025 年，下載 2026-11-29，公有領域。規模為目錄所列值（大地震多為地震矩規模）。`,fm=`地震：USGS 地震目錄⁠（公有領域）`,pm={title:`地震發生在哪裡？`,chip:`地震分布（規模 6 以上・1976–2025）`,say:[`世界上大多數地震的震央，集中排成一條條長長的帶子，叫做「地震帶」；這些地震多半和相鄰板塊的互相作用有關。`,`在板塊隱沒的地方，地震的震源可以從很淺一直到大約 700 公里深。`],sayBasis:[`依據：${um}、${lm}`,`依據：${lm}`],colors:`點的顏色＝震源深度：黃色極淺（0–30 公里）、綠色淺層（30–70 公里）、藍綠色中層（70–300 公里）、深紫色深層（300–700 公里）。`,size:`點越大，規模越大。`,ask:`看一看：南美洲西岸、日本東方的地震，顏色從海溝往陸地那一側怎麼變？`,click:`點地圖上任何一個地震，這裡會顯示它的資料。`},mm=[`多數震央集中成一條條地震帶`,`多半和相鄰板塊的互相作用有關`,`點的顏色＝震源深度`];function hm(){let e=Up();return{explore:[{title:pm.title,tag:`規模 6 以上`,conclusion:pm.say[0],...e?{extra:e}:{},points:[pm.say[1],`${pm.colors}${pm.size}`,pm.ask,pm.click],note:`全球地震的帶狀分布與板塊交界的關係：中央氣象署〈地震百問〉51、52；震源深度四級：〈地震百問〉14。${dm}`}],lecture:[{title:pm.title,points:mm}]}}function gm(e){let t=new Date(em+e*864e5);return`${t.getUTCFullYear()} 年 ${t.getUTCMonth()+1} 月 ${t.getUTCDate()} 日`}function _m(e){return Number.isInteger(e)?String(e):e.toFixed(1)}function vm(e){return e===10||e===33}function ym(e){return`深度剛好 ${e} 公里：USGS 在資料不足、算不出可靠深度時，會把深度定為固定值（現在用 10 公里，以前用 33 公里），所以這個深度可能不是實際量到的。`}var bm=`依據：USGS〈Why do so many earthquakes occur at a depth of 10km?〉`,xm=`（地點資料載入失敗）`,Sm=`USGS 原文（英文，未翻譯）`;function Cm(e,t,n,r=!1){if(!Number.isInteger(t)||t<0||t>=e.n)return null;let i=Gp[e.cls[t]],a=_m(e.depth[t]),o=e.mag[t].toFixed(1),s=gm(e.day[t]),c=r?xm:(n??`載入中…`)||`（無）`;return{name:`${s}　規模 ${o}`,titleLines:[s,`規模 ${o}`],kicker:`地震`,tagline:`${i.name}（${i.range}）`,fields:[{label:`日期`,value:`${s}（世界標準時間）`},{label:`規模`,value:o},{label:`震源深度`,value:`${a} 公里`},{label:`深度級別`,value:`${i.name}（${i.range}）`},{label:`地點`,value:c}],...vm(e.depth[t])?{body:ym(a)}:{},anchor:{lon:e.lon[t],lat:e.lat[t]},notes:{summary:`資料說明`,lines:[dm,`地點：${Sm}。`,...vm(e.depth[t])?[`固定深度的說明${bm}。`]:[]]}}}var wm={trans:`黑線旁已經有一對箭頭表示錯開的方向，所以不畫金黃色箭頭。`,transNoSense:`這一段兩側如何移動未定，所以暫不畫箭頭。`,convNoTeeth:`這一段沒有畫三角形。看不出哪一個板塊在上面，所以不畫箭頭。`},Tm=(e,t)=>({k:null,code:e,why:t}),Em=e=>({k:e,code:`draw-${e}`,why:``});function Dm(e,t){return e.t===`trans`&&!e.sense?Tm(`trans-nosense`,wm.transNoSense):e.t===`trans`?Tm(`trans`,wm.trans):e.t===`conv`?e.side?Em(`conv`):Tm(`conv-noteeth`,wm.convNoTeeth):Em(`div`)}var Om=3.15;function km(e,t){return t?e/Om:e}function Am(e,t){return km(e,t)>=2.199999999}var jm=1.7,Mm=`#ffd54a`,Nm=`rgba(59,42,0,0.92)`,Pm=3.2;function Fm(e,t,n=18){let r=t[0]-e[0],i=t[1]-e[1],a=Math.hypot(r,i)||1,o=r/a,s=i/a,c=-s,l=o,u=n*.5,d=n*.36,f=n*.14,p=[t[0]-o*u,t[1]-s*u];return[[e[0]+c*f,e[1]+l*f],[p[0]+c*f,p[1]+l*f],[p[0]+c*d,p[1]+l*d],t,[p[0]-c*d,p[1]-l*d],[p[0]-c*f,p[1]-l*f],[e[0]-c*f,e[1]-l*f]]}function Im(e,t,n,r,i=18){let[a,o]=n,s=[-o,a],c=[o,-a],[l,u]=t;if(e===`conv`||e===`div`){let t=r+5;return[c,s].map(n=>{let r=[l+n[0]*t,u+n[1]*t],a=[l+n[0]*(t+i),u+n[1]*(t+i)];return e===`conv`?[a,r]:[r,a]})}let d=r+i*.36*.75+2,f=i*jm;return[[c,1],[s,-1]].map(([e,t])=>{let n=[l+e[0]*d,u+e[1]*d];return[[n[0]-a*t*(f/2),n[1]-o*t*(f/2)],[n[0]+a*t*(f/2),n[1]+o*t*(f/2)]]})}function Lm(e,t,n){let r=n*.36,i=n*.14;return[0,.25,.5,.75,1].map(n=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,n===1?1.5:n===.75?r*.8:i+1.5])}var Rm=32;function zm(e,t,n){let r=n.len??18,i=n.spacing??160,a=n.width,o=n.height,s=new Map,c=e=>{let[t,n,r,i,c]=e;if(Math.max(t,r)<-40||Math.min(t,r)>a+40||Math.max(n,i)<-40||Math.min(n,i)>o+40)return;let l=Math.floor((Math.min(t,r)-c)/Rm),u=Math.floor((Math.max(t,r)+c)/Rm),d=Math.floor((Math.min(n,i)-c)/Rm),f=Math.floor((Math.max(n,i)+c)/Rm);if(!((u-l)*(f-d)>400))for(let t=l;t<=u;t++)for(let n=d;n<=f;n++){let r=t*100003+n,i=s.get(r);i||s.set(r,i=[]),i.push(e)}};for(let e of t.segs)c(e);let l=[],u=(e,t,n)=>{let r=n[2]-n[0],i=n[3]-n[1],a=r*r+i*i||1,o=Math.max(0,Math.min(1,((e-n[0])*r+(t-n[1])*i)/a));return Math.hypot(e-n[0]-r*o,t-n[1]-i*o)-n[4]},d=(e,n,r)=>{if(e<4||n<4||e>a-4||n>o-4)return!1;for(let i of t.boxes)if(e>i.l-r&&e<i.r+r&&n>i.t-r&&n<i.b+r)return!1;let i=s.get(Math.floor(e/Rm)*100003+Math.floor(n/Rm));if(i){for(let t of i)if(u(e,n,t)<r)return!1}for(let t of l)if(Math.hypot(e-t[0],n-t[1])<r+t[2]+2)return!1;return!0},f=[],p=0,m=e=>{let t=e.xy.length/2,n=new Float64Array(t);for(let r=1;r<t;r++)n[r]=n[r-1]+Math.hypot(e.xy[2*r]-e.xy[2*r-2],e.xy[2*r+1]-e.xy[2*r-1]);let r=t>0?n[t-1]:0;return{tot:r,at:i=>{let a=Math.max(0,Math.min(r,i)),o=1;for(;o<t-1&&n[o]<a;)o++;let s=(a-n[o-1])/(n[o]-n[o-1]||1),c=(e,t)=>e[2*(o-1)+t]+(e[2*o+t]-e[2*(o-1)+t])*s,l=e.ll[2*o]-e.ll[2*(o-1)];return l>180?l-=360:l<-180&&(l+=360),{p:[c(e.xy,0),c(e.xy,1)],ll:[e.ll[2*(o-1)]+l*s,c(e.ll,1)]}}}},h=(e,t,n)=>{let i=t.at(n);if(i.p[0]<0||i.p[1]<0||i.p[0]>a||i.p[1]>o)return null;let s=t.at(n-12).p,c=t.at(n+12).p,u=Math.hypot(c[0]-s[0],c[1]-s[1]);if(u<4)return null;let p=[(c[0]-s[0])/u,(c[1]-s[1])/u],m=Im(e.k,i.p,p,e.lineR,r),h=m.flatMap(e=>Lm(e[0],e[1],r));if(!h.every(e=>d(e[0],e[1],e[2])))return!1;for(let e of h)l.push(e);return f.push({k:e.k,group:e.group,at:i.p,ll:i.ll,arrows:m,polys:m.map(e=>Fm(e[0],e[1],r))}),!0};for(let t of e){if(t.xy.length<4)continue;let e=m(t);if(e.tot<r*2.2)continue;let n=Math.floor(e.tot/i),a=[];if(n===0)a.push(e.tot/2);else for(let t=0;t<n;t++)a.push(e.tot/2+(t-(n-1)/2)*i);for(let n of a)h(t,e,n)===!1&&p++}let g=new Set(e.filter(e=>e.k===`dex`).map(e=>e.group));for(let t of g){if(f.some(e=>e.group===t))continue;let n=[];for(let r of e){if(r.group!==t||r.xy.length<4)continue;let e=m(r);for(let t=30;t<=e.tot-30;t+=6){let i=e.at(t-30).p,a=e.at(t+30).p;n.push({r,g:e,d:t,s:Math.hypot(a[0]-i[0],a[1]-i[1])/60})}}n.sort((e,t)=>t.s-e.s);for(let e of n.slice(0,80))if(h(e.r,e.g,e.d)===!0)break}return{pairs:f,blocked:p}}var Bm=`相對運動`,Vm={conv:`兩側板塊互相靠近。金黃色箭頭只表示「靠近」，不是真正的移動方向和速度。`,div:`兩側板塊互相分開。金黃色箭頭只表示「分開」，不是真正的移動方向和速度。`,dex:`兩側板塊沿交界反向水平錯動。`,trans:`兩側板塊水平錯開。錯開的方向看黑線旁的一對箭頭。`,skip:`這一段不畫箭頭。`},Hm=`這一段的錯動屬於「右移」：站在交界一側看，對面的板塊往右移動。`,Um=`這一段的錯動屬於「左移」：站在交界一側看，對面的板塊往左移動。`;function Wm(e){return e.code===`trans`?Vm.trans:e.k?Vm[e.k]:e.why||Vm.skip}function Gm(e){return null}var Km={label:`交界兩側的相對運動（示意）`,short:`相對運動`,hidden:`放大後出現`,shown:`已顯示`};function qm(){let e=(e,t)=>`<polygon points="${Fm(e,t,15).map(([e,t])=>`${e.toFixed(2)},${t.toFixed(2)}`).join(` `)}" fill="${Mm}" stroke="${Nm}" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke"/>`;return e([3,9],[22,9])+e([51,9],[32,9])}var Jm=`著名地震`,Ym=`臺灣著名地震`;function Xm(e,t=!1){return e.verified||t}function Zm(e){return Math.floor((Date.parse(e)-Date.UTC(1976,0,1))/864e5)}function Qm(e,t){if(e.usgsId===null)return-1;let n=Zm(e.utc),r=-1,i=1/0;for(let a=0;a<t.n;a++){if(t.day[a]!==n)continue;let o=Math.abs(t.lon[a]-e.lon),s=Math.abs(t.lat[a]-e.lat),c=Math.abs(t.mag[a]-e.mag);if(o>.15||s>.15||c>.15)continue;let l=o+s+c;l<i&&(i=l,r=a)}return r}function $m(e,t=Vp){let n=new Map;for(let r of t){let t=Qm(r,e);t>=0&&n.set(t,r.id)}return n}var eh=/^[a-z0-9]{1,40}$/,th=e=>`fq:${e}`,nh=e=>`fql:${e}`,rh=`fqg:tw`;function ih(e,t,n){if(!t?.startsWith(e))return null;let r=t.slice(e.length);return eh.test(r)?n.find(e=>e.id===r)??null:null}var ah=(e,t=Vp)=>ih(`fq:`,e,t),oh=(e,t=Vp)=>ih(`fql:`,e,t);function sh(e=Vp){return e.map(e=>({id:nh(e.id),name:e.name,group:Jm}))}var ch=2.2,lh=(e,t)=>t?e/Om:e;function uh(e,t,n,r){let i=r?Om:1,a=n?Math.max(e,20*i):Math.min(Math.max(e,ch*i),6*i);return Math.min(a,t)}function dh(e,t=Vp){let n=e=>({key:th(e.id),ids:[e.id],lon:e.lon,lat:e.lat,label:e.label??e.name,depth:e.depth,priority:e.priority??5,merged:!1,tw:e.region===`tw`}),r=t.filter(e=>e.region===`tw`);if(r.length<2||e>=12)return t.map(n);let i=e=>r.reduce((t,n)=>t+e(n),0)/r.length;return[{key:rh,ids:r.map(e=>e.id),lon:i(e=>e.lon),lat:i(e=>e.lat),label:Ym,depth:i(e=>e.depth),priority:0,merged:!0,tw:!0},...t.filter(e=>e.region!==`tw`).map(n)]}var fh=6.5;function ph(e,t=!1){return(t?9:fh)*(e?1.25:1)}var mh=`#ffffff`,hh=`#141414`,gh=`#ffd400`,_h=e=>`M${-e} 0a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0Z`;function vh(e){return Array.from({length:10},(t,n)=>{let r=-Math.PI/2+n*Math.PI/5,i=n%2==0?e:e*.45;return[i*Math.cos(r),i*Math.sin(r)]})}function yh(e,t){let n=t.selected?[{d:_h(e+5),stroke:hh,strokeWidth:5},{d:_h(e+5),stroke:gh,strokeWidth:2.6}]:[];if((t.style??`star`)===`star`)return[...n,{pts:vh(e),fill:mh,stroke:hh,strokeWidth:2.4}];let r=Gp[Kp(t.depth)];return[...n,...t.hasDot?[]:[{d:_h(e*.42),fill:r.fill,stroke:r.edge,strokeWidth:1.6}],...[e*.68,e].flatMap(e=>[{d:_h(e),stroke:hh,strokeWidth:3},{d:_h(e),stroke:mh,strokeWidth:1.6}])]}function bh(){return yh(7,{depth:10,hasDot:!1,selected:!1})}function xh(e,t){return[...e].reduce((e,n)=>e+(n.charCodeAt(0)<128?.6*t:t)+.5,0)}function Sh(e,t){return e.merged||t>=(e.tw?18:2.2)-1e-9}function Ch(e,t,n){let r=t?18:13.5;return e.filter(e=>e.key!==n.selected&&(e.key===n.hover||Sh(e,n.zoomEq))).flatMap(e=>{let i=ph(t,e.merged),a=xh(e.label,r)/2+i+5,o=i+r*.6+4,s=[[a,0],[-a,0],[0,o],[0,-o]];return e.key===n.hover?[{id:`${e.key}-hover`,lon:e.lon,lat:e.lat,lift:0,text:e.label,className:`plt-famous`,offset:[0,-o],priority:-1,always:!0,group:e.key,data:{famous:e.key}}]:s.map((t,n)=>({id:`${e.key}-${n}`,lon:e.lon,lat:e.lat,lift:0,text:e.label,className:`plt-famous${e.merged?` plt-famous--merged`:``}`,offset:t,priority:e.priority*10+n,group:e.key,data:{famous:e.key}}))})}function wh(e){let t=new Date(Date.parse(e.utc)+e.tz.offset*36e5);return{date:`${t.getUTCFullYear()} 年 ${t.getUTCMonth()+1} 月 ${t.getUTCDate()} 日`,time:e.timeText??`${t.getUTCHours()} 時 ${t.getUTCMinutes()} 分`}}function Th(e,t,n=1){return`${t<0?`南緯`:`北緯`} ${Math.abs(t).toFixed(n)} 度、${e<0?`西經`:`東經`} ${Math.abs(e).toFixed(n)} 度`}function Eh(e,t){return Xm(e,t)?Ph(e):Ah(e)}var Dh=e=>e.usgsId!==null&&vm(e.depth);function Oh(e){return{name:e.name,titleLines:[e.name,wh(e).date],kicker:Jm,marked:!0,anchor:{lon:e.lon,lat:e.lat}}}function kh(e){let{date:t,time:n}=wh(e);return{label:`發生時間`,value:`${t} ${n}（${e.tz.name}）`}}function Ah(e){let t=e.local;if(e.region===`tw`&&t?.mag!==void 0&&t.scale&&t.depth!==void 0){let{tagline:n,mag:r,depth:i}=Mh(e),a=t.lon!==void 0&&t.lat!==void 0?Th(t.lon,t.lat,2):Th(e.lon,e.lat);return{...Oh(e),tagline:n,fields:[kh(e),{label:`規模`,value:r},{label:`震源深度`,value:i},{label:`震央位置`,value:a}]}}let n=e.mag.toFixed(1),r=Dh(e),i=_m(e.depth);return{...Oh(e),tagline:`規模 ${n}（地震矩規模 Mw）`,fields:[kh(e),{label:`規模`,value:`${n}（USGS，Mw）`},{label:`震源深度`,value:`${i} 公里（USGS${r?`，固定值`:``}）`},{label:`震央位置`,value:Th(e.lon,e.lat)}],...r?{extra:{items:[ym(i)]}}:{}}}var jh={ML:`芮氏規模 ML`,Mj:`日本氣象廳規模 Mj`,Mw:`地震矩規模 Mw`};function Mh(e){let t=e.local,n=e.mag.toFixed(1);if(e.region===`tw`&&t?.mag!==void 0&&t.scale&&t.depth!==void 0){let e=t.mag.toFixed(1);return{tagline:`規模 ${e}（${jh[t.scale]}）`,mag:`${e}（${t.agency} ${t.scale}；USGS Mw ${n}）`,depth:`${t.approx?`約 `:``}${_m(t.depth)} 公里`}}let r=t?.mag===void 0?``:`；${[t.agency,t.scale,t.mag.toFixed(1)].filter(Boolean).join(` `)}`,i=t?.depth===void 0?``:`${t.agency} ${_m(t.depth)} 公里`,a=[Dh(e)?`USGS 資料不足時的固定值`:i?`USGS`:``,i].filter(Boolean).join(`；`);return{tagline:`規模 ${n}（${jh.Mw}）`,mag:`${n}（USGS Mw${r}）`,depth:`${_m(e.depth)} 公里${a?`（${a}）`:``}`}}function Nh(e){let t=e.history,n=t?.verified?t.text:t&&!e.verified?t.text?`${t.text}（這句未親核）`:`（歷史定位「${t.topic}」核實中，未親核）`:null,r=e.sections.length-1;return e.sections.map((e,t)=>({title:e.title,items:t===r&&n?[...e.items,n]:e.items}))}function Ph(e){let{tagline:t,mag:n,depth:r}=Mh(e),i=e.local,a=i?.lon!==void 0&&i.lat!==void 0?Th(i.lon,i.lat,2):Th(e.lon,e.lat);return{...Oh(e),...e.verified?{}:{flags:[`未親核`]},tagline:t,fields:[kh(e),{label:`震央位置`,value:`${e.place}（${a}）`},{label:`震源深度`,value:r},{label:`規模`,value:n},...e.intensity?[{label:`最大震度`,value:e.intensity}]:[],{label:`傷亡`,value:e.casualties.text}],body:e.body,extras:Nh(e)}}var Fh=`世界著名地震`;function Ih(e,t){let n=wh(e).date.slice(0,4),r=e.region===`tw`&&e.local?.scale&&e.local.depth!==void 0&&e.local.mag||e.mag;return{id:nh(e.id),selectedId:th(e.id),lead:n,name:e.name.startsWith(`${n} `)?e.name.slice(5):e.name,trail:`規模 ${r.toFixed(1)}`}}function Lh(e=Vp,t){let n=n=>e.filter(e=>e.region===n).sort((e,t)=>Date.parse(e.utc)-Date.parse(t.utc)).map(e=>Ih(e,t));return[{id:`famous-tw`,title:Ym,items:n(`tw`)},{id:`famous-world`,title:Fh,items:n(`world`)}]}var Rh={new:`#5a3212`,old:`#e05fb0`},zh=`#e05fb0`,Bh={new:.42,old:.38},Vh=`rgba(255,255,255,0.95)`,Hh=`rgba(255,196,0,0.55)`,Uh={new:`新褶曲（褶皺）山脈`,old:`古褶曲（褶皺）山脈`},Wh={rocky:{name:`洛磯山脈`,kind:`new`,pref:`RLAB`},andes:{name:`安地斯山脈`,kind:`new`,pref:`RLAB`,at:.55},alps:{name:`阿爾卑斯山脈`,kind:`new`,pref:`ALBR`},atlas:{name:`亞特拉斯山脈`,kind:`new`,pref:`BALR`},caucasus:{name:`高加索山脈`,kind:`new`,pref:`ARBL`},himalaya:{name:`喜馬拉雅山脈`,kind:`new`,pref:`ABRL`},zagros:{name:`札格洛斯山脈`,kind:`new`,pref:`BLRA`,seed:!0},coast:{name:`海岸山脈`,kind:`new`,pref:`LBRA`,seed:!0,cardName:`海岸山脈（北美洲）`,note:`這座山脈在北美洲西岸，和臺灣東部的海岸山脈同名，但不是同一座。`},pyrenees:{name:`庇里牛斯山脈`,kind:`new`,pref:`BALR`,seed:!0},carpathian:{name:`喀爾巴阡山脈`,kind:`new`,pref:`RABL`,seed:!0},hindukush:{name:`興都庫什山脈`,kind:`new`,pref:`ALBR`,seed:!0},appalachian:{name:`阿帕拉契山脈`,kind:`old`,pref:`LRAB`},britain:{name:`本寧山脈`,kind:`old`,pref:`LRAB`},scandinavia:{name:`斯堪地那維亞山脈`,kind:`old`,pref:`LRAB`},ural:{name:`烏拉爾山脈`,kind:`old`,pref:`RLAB`},drakensberg:{name:`龍山山脈`,kind:`old`,pref:`RBAL`,note:`地理課把龍山山脈歸為古褶曲山脈。它現在陡峭的山壁，上層是玄武岩（火山熔岩凝固而成），下層是砂岩，位在南部非洲高原邊緣的大斷崖上。`,basis:`龍山山脈的岩層與大斷崖依聯合國教科文組織世界遺產中心〈Maloti-Drakensberg Park〉。`},"great-dividing":{name:`大分水嶺`,kind:`old`,pref:`LRAB`,tagline:`大分水嶺由澳大利亞東部的高地【抬升】形成，隔開往西、往北流的河川和流向太平洋的河川。`,note:`地理課把大分水嶺歸為古褶曲山脈。澳大利亞東部有些岩層，很久以前就被擠壓、彎曲成褶曲；山脈現在的高度，則是很久以後才抬升形成的。`,more:`大分水嶺抬升的時間是古近紀和新近紀。`,basis:`大分水嶺的成因與抬升時間依澳大利亞地球科學局〈The long history of Australian landforms〉；澳大利亞東部岩層褶曲的年代依新南威爾斯州地質調查所〈Statewide tectonics〉。`}},Gh=Object.keys(Wh),Kh=e=>Array.isArray(e)&&e.length===2&&e.every(e=>typeof e==`number`&&Number.isFinite(e));function qh(e){let t=e;if(!t||t.version!==1||!Array.isArray(t.chains)||!Array.isArray(t.cratons))throw Error(`褶曲資料格式不對`);return{version:1,chains:t.chains.map(e=>{if(typeof e?.id!=`string`||typeof e.name!=`string`||e.kind!==`new`&&e.kind!==`old`||!Array.isArray(e.pts)||!e.pts.every(Kh))throw Error(`褶曲資料的山脈格式不對`);return{id:e.id,name:e.name,kind:e.kind,...typeof e.minz==`number`?{minz:e.minz}:{},pts:e.pts.map(e=>[e[0],e[1]])}}),cratons:t.cratons}}function Jh(e,t=.5){let n=[];return e.forEach((r,i)=>{if(i>0){let[a,o]=e[i-1],[s,c]=r,l=Math.max(1,Math.ceil(Math.max(Math.abs(s-a),Math.abs(c-o))/t));for(let e=1;e<l;e++)n.push([a+(s-a)*e/l,o+(c-o)*e/l])}n.push([r[0],r[1]])}),n}var Yh=e=>`fold:${e}`,Xh=e=>`foldl:${e}`;function Zh(e){let t=/^fold:([a-z-]+)$/.exec(e??``);return t&&Wh[t[1]]?t[1]:null}function Qh(e){let t=/^foldl:([a-z-]+)$/.exec(e??``);return t&&Wh[t[1]]?t[1]:null}function $h(e,t,n=1){let r=t?e/1.3:e,i=Math.log2(Math.max(1,r)),a=Math.min(9,5.4+1.2*i)*n;return{hw:a,h:a*1.5,w:Math.min(2.6,1.7+.3*i)*n,sp:2*a+7.5*n}}var eg=(e,t)=>!(e.minz&&t<e.minz);function tg(e,t,n,r){let i=[];for(let a of e){let e=a.xy.length/2;if(e<2)continue;let o=[0];for(let t=1;t<e;t++)o.push(o[t-1]+Math.hypot(a.xy[2*t]-a.xy[2*t-2],a.xy[2*t+1]-a.xy[2*t-1]));let s=o[e-1],c=s<t.sp*.75?1:Math.round(s/t.sp)+1,l=0;for(let t=0;t<c;t++){let u=c===1?s/2:s*t/(c-1);for(;l<e-2&&o[l+1]<u;)l++;let d=o[l+1]>o[l]?(u-o[l])/(o[l+1]-o[l]):0,f=(e,t,n)=>e[t*l+n]+(e[t*(l+1)+n]-e[t*l+n])*d,p=f(a.xy,2,0),m=f(a.xy,2,1),h=f(a.a,1,0);h>.15&&p>-20&&m>-20&&p<n+20&&m<r+20&&i.push({x:p,y:m,a:h,lon:f(a.ll,2,0),lat:f(a.ll,2,1)})}}return i}function ng(e,t){return{l:e.x-t.hw-2,t:e.y-t.h*.6-2,r:e.x+t.hw+2,b:e.y+t.h*.45+2}}var rg=(e,t)=>!(e.r<t.l||e.l>t.r||e.b<t.t||e.t>t.b);function ig(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s||1,l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-n-o*l,t-r-s*l)}function ag(e,t,n){let r=ng(e,t),i=[[e.x,e.y],[r.l+2,r.t+2],[r.r-2,r.t+2],[r.l+2,r.b-2],[r.r-2,r.b-2],[e.x,r.t+2]];for(let r of n){let n=r[4],a=Math.min(r[0],r[2])-n-t.hw,o=Math.max(r[0],r[2])+n+t.hw;if(!(e.x<a||e.x>o)){for(let[e,t]of i)if(ig(e,t,r[0],r[1],r[2],r[3])<n)return!0}}return!1}function og(e){let t=e=>(Math.round(e*100)/100).toString(),n=-e.h*.6,r=e.h*.4;return{outline:`M${t(-e.hw)} ${t(r)}L0 ${t(n)}L${t(e.hw)} ${t(r)}M0 ${t(n)}L${t(e.hw*.18)} ${t(r)}`,fill:`M0 ${t(n)}L${t(e.hw)} ${t(r)}L${t(e.hw*.18)} ${t(r)}Z`}}function sg(e,t,n,r,i,a,o,s,c){if(e.length===0)return null;let l=Math.min(e.length-1,Math.floor((e.length-1)*a+.5)),u=e.map(e=>e.x),d=e.map(e=>e.y),f=Math.min(...u),p=Math.max(...u),m=Math.min(...d),h=Math.max(...d),g=(f+p)/2,_=(m+h)/2,v=e.map((e,t)=>({i:t,d:Math.abs(t-l)})).sort((e,t)=>e.d-t.d).map(e=>e.i),y=(t,n)=>{let r=0,i=1/0;return e.forEach((e,a)=>{let o=Math.hypot(e.x-t,e.y-n);o<i&&(i=o,r=a)}),r},b={R:v.map(r=>[e[r].x+t.hw+6+n/2,e[r].y,r]).concat([[p+t.hw+6+n/2,_,-1]]),L:v.map(r=>[e[r].x-t.hw-6-n/2,e[r].y,r]).concat([[f-t.hw-6-n/2,_,-1]]),A:[[g,m-t.h*.6-5-r/2,-1],[e[0].x,e[0].y-t.h*.6-5-r/2,0]],B:[[g,h+t.h*.4+5+r/2,-1],[e[e.length-1].x,e[e.length-1].y+t.h*.4+5+r/2,e.length-1]]};for(let e of i)for(let[t,i,a]of b[e]??[]){let e={l:t-n/2,t:i-r/2,r:t+n/2,b:i+r/2};if(!(e.l<2||e.r>s-2||e.t<2||e.b>c-2)&&!o.some(t=>rg(e,t)))return{x:t,y:i,box:e,sym:a>=0?a:y(t,i)}}return null}var cg=e=>e<1.6?12.5:14;function lg(e,t,n){let r=n?cg(t)*1.25:cg(t);return{w:[...e].length*(r+1)+8,h:r*1.25+4}}function ug(e){let t=new Set(Object.values(Wh).map(e=>e.name));return e.filter(e=>e.id.startsWith(`terrain.`)&&t.has(e.name)).map(e=>e.id)}function dg(e){return e.length===0?``:`${e.map(e=>`[data-plt-fold] .de-pn[data-pn="${e}"]`).join(`,
`)} {\n  visibility: hidden !important;\n}\n`}var fg=`新褶曲山脈是年代較近、由板塊互相擠壓把地層推高形成的山脈，例如喜馬拉雅山脈，山勢多半高聳。`,pg=`古褶曲山脈也是板塊互相擠壓形成的，但年代久遠，經過長期侵蝕，山勢多半較低緩。`,mg=pg.replace(`較低緩。`,`較低緩，例如阿帕拉契山脈。`),hg=`地層在造山運動中被擠壓、彎曲成褶曲，隆起形成的山脈叫做褶曲山脈，例如喜馬拉雅山脈、阿爾卑斯山脈。`,gg=fg.replace(`新褶曲山脈`,`【新褶曲山脈】`),_g=pg.replace(`古褶曲山脈`,`【古褶曲山脈】`),vg=hg.replace(`彎曲成褶曲`,`彎曲成【褶曲】`),yg=fg.replace(`新褶曲山脈`,`新褶曲（褶皺）山脈`),bg=`褶曲與陸塊`,xg=[`新褶曲（褶皺）山脈：年代近、多半高聳`,`古褶曲山脈：年代久遠、多半較低緩`];function Sg(){return{explore:[{title:bg,tag:`延伸`,conclusion:yg,points:[mg,hg,Gg]}],lecture:[{title:bg,points:[...xg,Yg]}]}}var Cg=`山脈位置與新、古褶曲的分類依教學圖集；符號依高程資料移到山脈上。`,wg=`位置依課本地形圖增補，再依高程資料移到山脈上。`,Tg=`名稱依國家教育研究院樂詞網外國地名譯名。`,Eg=`名稱依國家教育研究院樂詞網外國地名譯名（譯名寫「阿爾卑斯山」，本站依綿延分布的山寫「山脈」）。`,Dg=`說明句依教育部《重編國語辭典修訂本》「褶曲山脈」詞條與國中地理課本（康軒）課文改寫；新、古褶曲山脈的年代與高低依美國國家公園署〈Collisional Mountain Ranges〉與國家地理學會〈Fold Mountain〉。`,Og={coast:`分類依美國奧勒岡州地質與礦業署《Oregon: A Geologic History》〈Coast Range Sediments〉。`,pyrenees:`分類依 Bosch 等（2016）〈Timing of Eocene–Miocene thrust activity in the Western Axial Zone and Chaînons Béarnais (west-central Pyrenees)〉，《Comptes Rendus Geoscience》348。`,carpathian:`分類依 Oszczypko（2006）〈Late Jurassic–Miocene evolution of the Outer Carpathian fold-and-thrust belt and its foredeep basin〉，《Geological Quarterly》。`,hindukush:`分類依美國地質調查所 2015 年興都庫什地震（規模 7.5）事件頁的構造說明。`,zagros:`分類依國中地理課本（康軒）〈西亞與北非〉與美國地質調查所〈Seismicity of the Earth 1900–2010, Middle East and Vicinity〉。康軒課本沒有標山名；翰林〈西亞北非地形圖〉有標「札格洛斯山」。`};function kg(e,t){let n=Wh[e];if(!n)return null;let r=n.kind===`new`;return{name:n.cardName??n.name,kicker:Uh[n.kind],tagline:n.tagline??(r?gg:_g),...n.note?{body:n.note}:{},marked:!0,...t?{anchor:t}:{},extra:{title:`延伸說明`,items:n.more?[vg,n.more]:[vg]},notes:{summary:`資料說明`,lines:[Dg,n.seed?wg:Cg,...Og[e]?[Og[e]]:[],...n.basis?[n.basis]:[],e===`alps`?Eg:Tg]}}}var Ag={color:`rgb(150, 98, 38)`,opacity:.4},jg={color:`#fff4de`,opacity:.42,width:3},Mg={color:`#5c3a12`,opacity:.92,width:1.3},Ng=1.25,Pg={labrador:{name:`拉布拉多高原`,pref:`RLBA`},brazil:{name:`巴西高原`,pref:`RBLA`},arabia:{name:`阿拉伯高原`,pref:`RLBA`},deccan:{name:`德干高原`,pref:`RLBA`},wplateau:{name:`西部高原`,pref:`RLBA`}},Fg=Object.keys(Pg),Ig=e=>`crat:${e}`,Lg=e=>`cratl:${e}`;function Rg(e){let t=/^crat:([a-z]+)$/.exec(e??``);return t&&Pg[t[1]]?t[1]:null}function zg(e){let t=/^cratl:([a-z]+)$/.exec(e??``);return t&&Pg[t[1]]?t[1]:null}function Bg(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function Vg(e,t,n){for(let r of e)for(let e of r.polys){let[i,...a]=e;if(i&&Bg(t,n,i)&&!a.some(e=>Bg(t,n,e)))return r.id}return null}var Hg=e=>e<1.6?12:13.5;function Ug(e,t,n){let r=Hg(t)*(n?Ng:1);return{w:[...e].length*(r+2)+12,h:r+8}}function Wg(e,t,n,r,i,a,o){let s={R:[e.x+9+t/2,e.y],L:[e.x-9-t/2,e.y],B:[e.x,e.y+9+n/2],A:[e.x,e.y-9-n/2]},c=[[e.x,e.y],...[...r].map(e=>s[e]).filter(Boolean)];for(let[e,r]of c){let s={l:e-t/2,t:r-n/2,r:e+t/2,b:r+n/2};if(!(s.l<2||s.r>a-2||s.t<2||s.b>o-2)&&!i.some(e=>rg(s,e)))return{x:e,y:r,box:s}}return null}var Gg=`古老陸塊的地質古老，其中有些地表平坦，例如德干高原、澳大利亞的西部高原。`,Kg={labrador:`拉布拉多高原一帶是【古老陸塊】，地質古老；東北部有高大崎嶇的山地。`,brazil:`巴西東部與東北部一帶是【古老陸塊】，地質古老。`,arabia:`阿拉伯半島西部一帶是【古老陸塊】，地質古老；西南部有高大崎嶇的山地。`,deccan:`德干高原是【古老陸塊】，地質古老、地表平坦。`,wplateau:`澳大利亞是一塊【古老陸塊】，受長期侵蝕，西部的高原地勢平坦。`},qg=`色塊是古老陸塊的地質範圍，不等於高原的範圍。`,Jg={name:`古老陸塊`,note:`古老陸塊的範圍，不等於高原的範圍`},Yg=`古老陸塊：地質古老，有些地表平坦`,Xg={labrador:`色塊涵蓋整個拉布拉多—魁北克半島，比課本標字一帶大。`,brazil:`色塊偏巴西東部與東北部；課本巴西高原的西半部不在色塊內。`,arabia:`色塊在阿拉伯半島西部，課本標字的半島中部在色塊東緣；半島東部不在色塊內。`,deccan:`色塊在印度半島南部，北到約北緯 21 度；納爾默達河以北不在色塊內。`,wplateau:`色塊在澳大利亞西部，東界約在東經 127 度；課本的西部高原往東延伸到澳大利亞中部，那一帶不在色塊內。`},Zg={labrador:[`Grenville Orogeny`,`Hudson Bay Terrane`,`Riviere-Arnauld Terrane`,`Southeast Churchill Province`,`Trans-Hudson Orogen`,`Ashuanipi Metasedimentary Belt`,`North Caribou Terrane`,`English River-Opinaca Metasedimentary Belt`,`Wawa-Abitibi Terrane`,`Quetico-Opatica Metasedimentary Belt`,`Cumberland Batholith-Torngat and Narsajuaq Arcs`,`Makkovik Orogen`,`Nain Province`,`Sugluk Terrane`,`Eastern Wabigoon Terrane`],brazil:[`Saõ Francisco Craton`,`Borborema Province`,`Parnaiba Block`,`Media Coreau Domain`],arabia:[`Asir Terrane`,`Afif Terrane`,`Ar Rayn Terrane`,`Al Madinah Terrane`,`Midyan Terrane`,`Ad Dawadimi Terrane`,`Ha'il Terrane`,`Jeddah Terrane`,`Hulayfah Terrane`],deccan:[`Eastern Dharwar Craton`,`Western Dharwar Craton`,`Chuddapah Basin`,`Closepet Batholith`],wplateau:[`Western Yilgarn Craton`,`Capricorn Orogen`,`Eastern Yilgarn Craton`,`Pilbara Craton`]},Qg=`古老陸塊範圍：改繪自 Hasterok, D. 等（2022）〈New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file〉（Version 1），Zenodo，https://doi.org/10.5281/zenodo.6586972 ，依 CC BY 4.0 授權（https://creativecommons.org/licenses/by/4.0/）使用。本站已選取部分地質區、合併、裁切到陸地範圍（拉布拉多一塊另以魁北克省、紐芬蘭與拉布拉多省的省界為西界與南界）、沿海岸往內縮約 5 公里並簡化。`,$g=`說明句依國中地理課本（康軒）〈南亞〉〈澳洲〉課文改寫。`,e_={labrador:`東北部山地依加拿大國家公園署〈Torngat Mountains National Park〉。`,arabia:`西南部山地依美國地質調查所 Open-File Report 87-512。`},t_=`名稱依國中地理課本與教學圖集。`;function n_(e){let t=Pg[e];return t?{name:t.name,kicker:`古老陸塊`,tagline:Kg[e],body:qg,marked:!0,extra:{title:`延伸說明`,items:[Xg[e]]},notes:{summary:`資料說明`,lines:[$g,...e_[e]?[e_[e]]:[],Qg,`選用的地質區（資料原名）：${Zg[e].join(`、`)}。`,t_]}}:null}function r_(){let e=`M6 4l12-2 16 3 14 4-5 6-18 1-14-3z`;return`<path d="${e}" fill="${Ag.color}" fill-opacity="${Ag.opacity}" stroke="${jg.color}" stroke-opacity="${jg.opacity}" stroke-width="${jg.width}" stroke-linejoin="round"/><path d="${e}" fill="none" stroke="${Mg.color}" stroke-opacity="${Mg.opacity}" stroke-width="${Mg.width}" stroke-linejoin="round"/>`}var i_=Uh,a_={new:`新褶曲山脈`,old:`古褶曲山脈`};function o_(e){let t=$h(2.4,!1),{outline:n,fill:r}=og(t);return[14,27,40].map(i=>`<g transform="translate(${i} 11)"><path d="${n}" fill="none" stroke="${Vh}" stroke-width="${(t.w+2.8).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"/><path d="${r}" fill="${Rh[e]}" opacity="${Bh[e]}"/><path d="${n}" fill="none" stroke="${Rh[e]}" stroke-width="${t.w.toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"/></g>`).join(``)}var s_=[[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）；安地斯山脈、阿空加瓜山：課本〈中南美洲地形圖〉`],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）`],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）`],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）；西印度群島：課本〈中南美洲地形圖〉`],[`板塊名稱：課本〈北美洲板塊分布圖〉`],[`板塊名稱：課本〈北美洲板塊分布圖〉`],[`齒向參考中央氣象署地震百問 51〈何謂板塊運動？〉世界板塊圖與數位科普網〈漂浮的大地—板塊運動〉七大板塊分布圖（皆朝西北）；補充：USGS 2011-07-10 日本本州外海地震 Tectonic Summary`],[`國家教育研究院樂詞網`],[`中央氣象署地震百問 56`],[`中央氣象署數位科普網〈會移動的陸地—何謂板塊運動？〉（該文說臺東縱谷斷層是兩板塊的交界）`],[],[`板塊名稱：課本〈中國主要地形分布圖〉（康軒）標「歐亞板塊」「印澳板塊」「太平洋板塊」；南洋群島：課本〈世界地形圖〉`],[`USGS〈Seismicity of the Earth 1900–2010, Himalaya and Vicinity〉`],[`齒向參考中央氣象署地震百問 51 世界板塊圖與數位科普網七大板塊分布圖（菲律賓海板塊東緣南段齒朝西）；補充：USGS〈Seismicity of the Earth 1900–2012, Philippine Sea Plate and Vicinity〉`],[`美國地質調查所（2019 年哈馬赫拉一帶規模 7.1 地震的構造摘要）；Bird（2003）`],[`美國地質調查所（澳洲板塊東緣地震圖、2009 年峽灣地震摘要）`],[`板塊名稱：課本〈中國主要地形分布圖〉（康軒）標「歐亞板塊」「印澳板塊」「太平洋板塊」`],[`伊朗高原：課本〈世界地形圖〉`],[`板塊名稱：課本〈歐洲板塊分布圖〉（康軒）；維蘇威火山：課本〈歐洲地形圖〉`],[],[`美國地質調查所（萬那杜、東加、克馬德克地震摘要；新幾內亞一帶地震圖）`],[`美國地質調查所（澳洲板塊東緣地震圖、2009 年峽灣地震摘要）`],[],[`板塊名稱：課本〈北美洲板塊分布圖〉、板塊名稱：課本〈歐洲板塊分布圖〉（康軒）`],[],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）`],[],[],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）`],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）`],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）；加拉巴哥群島：課本〈中南美洲地形圖〉`],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）`],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）`],[],[],[],[],[],[`美國地質調查所〈Seismicity of the Earth 1900–2010, Mexico〉`],[],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）`],[],[`臺大科教中心高瞻計畫〈板塊構造學說〉：錯動型板塊交界以聖安德里斯斷層為例`],[`美國地質調查所〈Seismicity of the Earth 1900–2010, Middle East and Vicinity〉`],[],[],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）；美國地質調查所（加勒比一帶地震圖）`],[],[`美國地質調查所〈Seismotectonics of the Caribbean Region and Vicinity〉`],[],[`板塊名稱：課本〈中南美洲板塊分布圖〉（康軒）`],[`位置依中央氣象署數位科普網〈會移動的陸地—何謂板塊運動？〉`],[],[`美國地質調查所（英屬哥倫比亞外海地震圖）`]],c_={蘇格夏板塊:`國家教育研究院樂詞網（教科書名詞：高中以下地球科學名詞）Scotia Plate＝蘇格夏板塊`},l_={conv:`conv`,div:`div`,trans:`trans`,move:`move`,names:`names`,quake:`quake`,volcano:`volcano`,rel:`rel`,fold:`fold`,rocks:`rocks`},u_=`plates-boundary-types`,d_=[l_.conv,l_.div,l_.trans,l_.names,l_.rel],f_=1264,p_=f_,m_=847,h_=e=>Math.round(e*10)/10,g_={tl:[53.5,338.5],tr:[821.5,544],br:[821.5,801],bl:[52.5,596.5]},__={tl:[821.5,544],tr:[1195.5,216.5],br:[1196,462.5],bl:[821.5,801]},v_=254,y_=794,b_=794,x_=26,S_=56,C_=9,w_=220,T_=47*Math.PI/180,E_=75;function D_(e,t){return(n,r)=>{let i=n/t,a=r/v_,o=e.tl[0]+(e.tr[0]-e.tl[0])*i,s=e.tl[1]+(e.tr[1]-e.tl[1])*i,c=e.bl[0]+(e.br[0]-e.bl[0])*i,l=e.bl[1]+(e.br[1]-e.bl[1])*i;return[o+(c-o)*a,s+(l-s)*a]}}function O_(e){let{LW:t,xt:n,map:r}=e,i=e.R||w_,a=e.dip||T_,o=e.tOver||S_,s=n-(e.lead||E_),c=s+i*Math.sin(a),l=x_+i*(1-Math.cos(a)),u=Math.tan(a),d=e=>e<=s?x_:e<=c?x_+i-Math.sqrt(i*i-(e-s)*(e-s)):l+(e-c)*u,f=e=>{if(e<=s)return 0;if(e<=c){let t=e-s;return t/Math.sqrt(i*i-t*t)}return u},p=[];for(let e=-30;e<=s;e+=20)p.push(e);for(let e=s;e<=c;e+=2)p.push(e);let m=c+(394-l)/u;for(let e=c;e<=m;e+=6)p.push(e);p.push(m);let h=p.map(e=>[e,d(e)]),g=e=>p.map(t=>{let n=f(t),r=Math.hypot(1,n);return[t-n/r*e,d(t)+1/r*e]}),_=g(S_),v=g(C_),y=e.tipW||20,b=d(n),x=t=>{let r=x_;if(t<n+y){let e=(t-n)/y;r=b+(x_-b)*(e*e*(3-2*e))}return e.arc&&(r-=e.arc.h*Math.exp(-(((t-e.arc.x)/e.arc.w)**2))),e.trough&&(r+=e.trough.h*Math.exp(-(((t-e.trough.x)/e.trough.w)**2))),r},S=[];for(let e=n;e<=t+30;e+=2)S.push(e);let C=S.map(e=>[e,x(e)]),w=e=>Math.min(x_+o,d(e)),T=S.map(e=>[e,w(e)]),E=S.map(t=>[t,Math.min(x(t)+C_+(e.arc?e.arc.h*.35*Math.exp(-(((t-e.arc.x)/e.arc.w)**2)):0),w(t))]),D=[];for(let e=-30;e<=t+30;e+=2)D.push(e);let O=e=>e<n?d(e):x(e),k=D.map(e=>[e,O(e)]),A=e=>e.map((e,t)=>{let n=r(e[0],e[1]);return(t?`L`:`M`)+h_(n[0])+` `+h_(n[1])}).join(``),j=(e,t)=>A(e.concat(t.slice().reverse()))+`Z`,ee=e=>A(e);return{slabTop:d,xt:n,xe:c,ye:l,slab:j(h,_),slabCrust:j(h,v),slabEdgeTop:ee(h),slabEdgeBot:ee(_),slabCrustLine:ee(v),over:j(C,T),overCrust:j(C,E),overEdgeTop:ee(C),overEdgeBot:ee(T.filter(e=>e[1]>=x_+o-.01)),water:A([[-30,-2],[t+30,-2]].concat(k.slice().reverse()))+`Z`,waterFloor:ee(k),surf:x,slabMid:(e,t)=>[e,t].map(e=>{let t=c+(e-l)/u,n=u,i=Math.hypot(1,n);return r(t-n/i*S_/2,e+1/i*S_/2)})}}var k_=D_(g_,y_),A_=e=>(e-g_.tl[0])/(g_.tr[0]-g_.tl[0])*y_,j_=A_(500),M_=A_(600),N_=O_({LW:y_,xt:j_,map:k_}),P_=D_(__,b_),F_={rt:.59,ra:.662},I_=b_*F_.rt,L_=b_*F_.ra,R_=O_({LW:b_,xt:I_,map:P_,R:140,lead:70,dip:45*Math.PI/180,tOver:76,tipW:60,arc:{x:L_,h:13,w:22},trough:{x:b_*.95,h:7,w:16}}),z_=(e,t)=>{let n=(e.tr[0]-e.tl[0])/t,r=(e.tr[1]-e.tl[1])/t,i=(e.bl[0]-e.tl[0])/v_,a=(e.bl[1]-e.tl[1])/v_;return`matrix(${h_(n*1e3)/1e3} ${h_(r*1e3)/1e3} ${h_(i*1e3)/1e3} ${h_(a*1e3)/1e3} ${e.tl[0]} ${e.tl[1]})`},B_=e=>`M${e.tl}L${e.tr}L${e.br}L${e.bl}Z`,V_={front:{asth:[`#f5a04f`,`#ef8640`,`#e45a2e`],tan:`#c4b08b`,tanCr:`#a7926b`,grey:`#607581`,greyCr:`#4b5e6b`,water:[`#5592bd`,`#2c5c84`],waterTop:`#a8d2ee`,cone:`#8b8072`,coneLine:`#5e554a`},right:{asth:[`#c97636`,`#b9572a`,`#a2401f`],tan:`#8f8061`,tanCr:`#786a4f`,grey:`#465863`,greyCr:`#394853`,water:[`#2b4e70`,`#1f3b56`],waterTop:`#7fa9c9`,cone:`#6f6656`,coneLine:`#4a4339`}},H_=`#262b30`;function U_(e,t,n,r){let i=[];for(let a=0;a<=14;a++){let o=a/14;i.push(e(t+Math.sin(o*9)*1.2*(1-o),n+(r-n)*o))}return i.map((e,t)=>(t?`L`:`M`)+h_(e[0])+` `+h_(e[1])).join(``)}function W_(e,t,n){let r=[];for(let e=0;e<=20;e++){let n=e/20,i=t-30+25*n,a=x_-23*n**1.6;r.push([i,a])}r.push([t-1.5,5.5],[t+1.5,5.5]);for(let e=20;e>=0;e--){let n=e/20,i=t+30-25*n,a=x_-23*n**1.6;r.push([i,a])}r.push([t+30,30],[t-30,30]);let i=r.map((t,n)=>{let r=e(t[0],t[1]);return(n?`L`:`M`)+h_(r[0])+` `+h_(r[1])}).join(``)+`Z`,a=n(t)-4;return{cone:i,magma:U_(e,t,a,6),blob:e(t,a-5),top:e(t,3)}}function G_(e,t,n,r,i,a){let o=z_(t,n);return`<defs>
      <clipPath id="clip-${e}"><path d="${B_(t)}"/></clipPath>
      <linearGradient id="asth-${e}" gradientUnits="userSpaceOnUse" x1="0" y1="82" x2="0" y2="${v_}" gradientTransform="${o}">
        <stop offset="0" stop-color="${i.asth[0]}"/><stop offset=".55" stop-color="${i.asth[1]}"/><stop offset="1" stop-color="${i.asth[2]}"/></linearGradient>
      <linearGradient id="water-${e}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${n}" y2="0" gradientTransform="${o}">
        <stop offset="0" stop-color="${i.water[0]}"/><stop offset="1" stop-color="${i.water[1]}"/></linearGradient>
      <linearGradient id="wshade-${e}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="40" gradientTransform="${o}">
        <stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
    </defs>
    <g clip-path="url(#clip-${e})">
      <path d="${B_(t)}" fill="url(#asth-${e})"/>
      <path d="${r.slab}" fill="${a.subCol}"/>
      <path d="${r.slabCrust}" fill="${a.subCr}"/>
      <path d="${r.slabCrustLine}" fill="none" stroke="#14181c" stroke-opacity=".35" stroke-width="0.9"/>
      <path d="${r.slabEdgeTop}" fill="none" stroke="${H_}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="${r.slabEdgeBot}" fill="none" stroke="${H_}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="${r.over}" fill="${a.overCol}"/>
      <path d="${r.overCrust}" fill="${a.overCr}"/>
      <path d="${r.overEdgeBot}" fill="none" stroke="${H_}" stroke-width="1.3" stroke-linejoin="round"/>
      ${a.mid||``}
      <path d="${r.water}" fill="url(#water-${e})" opacity=".97"/>
      <path d="${r.water}" fill="url(#wshade-${e})"/>
      <path d="${r.waterFloor}" fill="none" stroke="${H_}" stroke-width="1.3" stroke-linejoin="round"/>
      ${a.top||``}
    </g>`}var K_=W_(k_,M_,N_.slabTop),q_=(e,t)=>`<ellipse cx="${h_(t[0])}" cy="${h_(t[1])}" rx="4.6" ry="6.5" fill="#ff7a22" stroke="#b8321a" stroke-width="1"/>
      <path d="${e}" fill="none" stroke="#b8321a" stroke-width="4.4" stroke-linecap="round"/>
      <path d="${e}" fill="none" stroke="#ff9a2e" stroke-width="2.6" stroke-linecap="round"/>
      <path d="${e}" fill="none" stroke="#ffd27a" stroke-width="0.9" stroke-linecap="round"/>`,J_=G_(`front`,g_,y_,N_,V_.front,{subCol:V_.front.tan,subCr:V_.front.tanCr,overCol:V_.front.grey,overCr:V_.front.greyCr,top:`<path d="${K_.cone}" fill="${V_.front.cone}" stroke="${V_.front.coneLine}" stroke-width="1.1" stroke-linejoin="round"/>${q_(K_.magma,K_.blob)}`}),Y_=R_.surf(L_),X_=U_(P_,L_,R_.slabTop(L_)-4,Y_+2),Z_=P_(L_,R_.slabTop(L_)-9),Q_=G_(`right`,__,b_,R_,V_.right,{subCol:V_.right.grey,subCr:V_.right.greyCr,overCol:V_.right.tan,overCr:V_.right.tanCr,top:q_(X_,Z_)}),$_=`<path d="M${g_.tl}L${g_.tr}L${__.tr}" fill="none" stroke="#a9d3ef" stroke-width="1.6" stroke-opacity=".85" stroke-linejoin="round"/>
    <path d="M${g_.tr}L${g_.br}" stroke="#fff" stroke-opacity=".22" stroke-width="1.2"/>`;function ev(e,t,n,r){let i=e=>g_.tl[1]+(e-g_.tl[0])*(g_.tr[1]-g_.tl[1])/(g_.tr[0]-g_.tl[0]);return`M${e} ${h_(i(e)+n)}L${t} ${h_(i(t)+n)}L${t} ${h_(i(t)+r)}L${e} ${h_(i(e)+r)}Z`}function tv(e){return`<defs>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
      <filter id="soft2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
    </defs>
    <g id="fixTrough" filter="url(#soft)" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M606 401L622 394L640 380L660 368L680 355L700 335L720 319" stroke="#283b5e" stroke-width="7" opacity=".9"/>
      <path d="M720 319L740 304L758 300" stroke="#35537a" stroke-width="7" opacity=".85"/>
    </g>
    <g id="fixTrough2" filter="url(#soft2)" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7">
      <path d="M604 403L622 394L640 380L660 368L680 355L700 336L720 320" stroke="#2a3e60" stroke-width="12"/>
      <path d="M720 320L740 305L758 301" stroke="#38567c" stroke-width="11"/>
    </g>
    <!-- 馬尼拉海溝貼島南端那一小段（約 (522–580, 384–428)）：用左邊 40 像素的淺海蓋掉，讓溝的起點離岸 -->
    <mask id="mManila" maskUnits="userSpaceOnUse" x="490" y="360" width="120" height="100">
      <path d="M540 379L604 385L600 399L566 406L549 432L520 430Z" fill="#fff" filter="url(#soft)"/>
    </mask>
    <image id="fixManila" xlink:href="${e}" x="40" y="0" width="${p_}" height="${m_}" mask="url(#mManila)"/>
    <!-- v12c：右緣原圖火山尖與光暈已在底圖裡修掉（新海溝經過這一帶，不能再用往上 40 像素的仿製蓋） -->
    <mask id="mFrontRes" maskUnits="userSpaceOnUse" x="560" y="440" width="200" height="100">
      <path d="${ev(586,734,3,-28)}" fill="#fff" filter="url(#soft)"/>
    </mask>
    <image xlink:href="${e}" x="0" y="34" width="${p_}" height="${m_}" mask="url(#mFrontRes)"/>`}function nv(e,t){return t?e.replace(/id="([^"]+)"/g,`id="${t}$1"`).replace(/url\(#([^)]+)\)/g,`url(#${t}$1)`):e}function rv(e,t){return nv(`<g id="topfix">${tv(e)}</g><g id="front">${J_}</g><g id="right">${Q_}</g><g id="edges">${$_}</g>`,t).replace(/<!--[\s\S]*?-->/g,``)}var iv=N_.slabMid(150,225),av=R_.slabMid(100,225),ov=P_(735,68).map(h_),sv=[iv[0].map(h_),iv[1].map(h_)],cv=[av[0].map(h_),av[1].map(h_)],lv={conv:{text:`海洋板塊比較重，擠到另一個板塊下方（隱沒），在交界形成很深的海溝；上方的板塊被抬升，出現高山、火山，也常有地震。`,t:`conv`,ex:[{n:`安地斯山脈`,at:[-73,-20]},{n:`日本與馬里亞納海溝`,at:[142.5,18]}]},coll:{text:`兩塊大陸板塊相撞。大陸板塊比較輕，不容易沉入地底深處，兩邊互相推擠，地層被擠得彎曲、隆起，形成又高又大的山脈，例如喜馬拉雅山脈。`,t:`conv`,ex:[{n:`喜馬拉雅山脈`,at:[86,28.5]}]},div:{text:`海底的兩個板塊互相分開，岩漿從中間湧出、冷卻變成新的海底，堆成長長的海底山脈（中洋脊）。`,t:`div`,ex:[{n:`大西洋中洋脊`,at:[-29,40]}]},rift:{text:`大陸被拉開時，中間的地面陷落成長長的谷地（裂谷），谷裡常有湖泊，旁邊有火山，例如東非大裂谷。`,t:`div`,ex:[{n:`東非大裂谷`,at:[36,1]}]},tw:{text:`臺灣位在歐亞板塊與菲律賓海板塊相互碰撞的地方。菲律賓海板塊每年約 7～8 公分，由東南向西北移動，擠壓歐亞板塊；臺灣東部正位在這場造山運動的最前線，地震很頻繁。臺灣南部是歐亞板塊向東隱沒到菲律賓海板塊之下。（依中央氣象署地震測報中心、美國地質調查所）`,t:`conv`,ex:[{n:`臺灣`,at:[121.5,23.5]}]}},uv={conv:`海洋板塊隱沒`,coll:`兩塊大陸相撞`,div:`海底：中洋脊`,rift:`陸地：裂谷`,tw:`臺灣：歐亞板塊與菲律賓海板塊`},dv={conv:{w:2e3,h:1342,labels:[{t:`海洋板塊`,x:265,y:608,s:{x:430,y:870,to:[290,598]}},{t:`大陸板塊`,x:1385,y:640,s:[1470,350]},{t:`海溝`,x:560,y:440,to:[795,560],s:{x:760,y:80,to:[975,390]}},{t:`火山`,x:1e3,y:470,to:[1150,530]},{t:`岩漿`,x:1330,y:950,to:[1150,925]},{t:`軟流圈`,x:420,y:850}],arrows:[{k:`move`,p:[[400,610],[700,646]]},{k:`move`,p:[[835,725],[1075,985]]},{k:`magma`,p:[[1225,860],[1225,660]]}]},coll:{w:2e3,h:1342,labels:[{t:`大陸板塊`,x:270,y:580,s:[330,330]},{t:`大陸板塊`,x:1330,y:870,s:[1590,470]},{t:`褶曲（褶皺）山脈`,x:1660,y:120,to:[1330,190],s:[1130,96]},{t:`地殼增厚（山根）`,x:330,y:880,to:[760,930]},{t:`軟流圈`,x:1300,y:1060}],arrows:[{k:`move`,p:[[110,690],[420,705]]},{k:`move`,p:[[1530,780],[1200,765]]}]},div:{w:2e3,h:1342,labels:[{t:`中洋脊`,x:1e3,y:85,to:[1235,255],s:!0},{t:`海洋板塊`,x:330,y:665,s:[380,600]},{t:`海洋板塊`,x:1180,y:850,s:[1250,830]},{t:`岩漿上升`,x:520,y:880,to:[738,860]},{t:`新生的海洋地殼`,x:1060,y:740,to:[815,690]},{t:`錯動（轉形）邊界`,x:800,y:300,to:[1060,423]},{t:`軟流圈`,x:1150,y:1010}],arrows:[{k:`move`,p:[[620,500],[300,435]]},{k:`move`,p:[[1150,580],[1480,648]]},{k:`magma`,p:[[810,990],[810,770]]}]},rift:{w:2e3,h:1342,labels:[{t:`裂谷`,x:1420,y:165,to:[1265,340],s:{x:1300,y:115,to:[1262,372]}},{t:`湖泊`,x:1230,y:165,to:[1150,300]},{t:`火山`,x:690,y:555,to:[822,600],s:{x:630,y:505,to:[822,600]}},{t:`斷層`,x:390,y:765,to:[601,740]},{t:`斷層`,x:1160,y:805,to:[949,780]},{t:`大陸地殼`,x:330,y:610},{t:`岩漿上升`,x:1060,y:990,to:[870,930]},{t:`軟流圈`,x:330,y:935}],arrows:[{k:`move`,p:[[480,445],[240,413]]},{k:`move`,p:[[1180,540],[1480,595]]},{k:`magma`,p:[[745,840],[745,680]]}]},tw:{w:f_,h:847,lines:[{p:[[552,350],[580,334],[610,318],[640,302],[670,288],[695,276],[712,267]]}],labels:[{t:`板塊交界（花東縱谷）`,x:880,y:112,to:[655,295],s:{x:640,y:56,to:[655,295]}},{t:`歐亞板塊`,x:175,y:428,s:[265,320]},{t:`歐亞板塊`,x:950,y:172},{t:`歐亞板塊`,x:1203,y:548,to:ov},{t:`菲律賓海板塊`,x:860,y:420,s:{x:1028,y:790,to:[880,420]}},{t:`琉球海溝`,x:952,y:354,to:[990,323]},{t:`與那國島`,x:896,y:246,to:[972,286]},{t:`西表島`,x:1062,y:272,to:[1046,316]},{t:`中央山脈`,x:470,y:192,to:[630,257]},{t:`海岸山脈`,x:818,y:350,to:[686,289]},{t:`每年約 7～8 公分`,x:770,y:466},{t:`軟流圈`,x:190,y:540}],arrows:[{k:`move`,p:[[742,438],[655,316]]},{k:`move`,p:sv,s:!1},{k:`move`,p:cv,s:!1}]}},fv=[`conv`,`coll`,`div`,`rift`,`tw`],pv={conv:`conv.jpg`,coll:`coll.jpg`,div:`div.jpg`,rift:`rift.jpg`,tw:`tw-v12c.webp`};function mv(e,t=`./`){return`${t}data/plates/schem/${pv[e]}`}var hv={move:[`#ffd54a`,`#3b2a00`],magma:[`#ff4b26`,`#fff4dc`]},gv=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),X=e=>Math.round(e*10)/10;function _v(e){let t=[...new Set(dv[e].labels.map(e=>e.t))].join(`、`);return`${uv[e]}（標註：${t}）`}function vv(e,t){let n=e.w/2e3,r=(t?112:40)*n,i=r/40,a={move:(t?40:20)*n,magma:(t?34:17)*n},o=(t?7:3)*n,s=e=>[...e].reduce((e,t)=>e+(t.charCodeAt(0)>255?1:.56),0)*r,c=``,l=``,u=``,d=``;for(let r of e.lines??[]){if(t&&r.s===!1)continue;let e=r.p.map((e,t)=>`${t?`L`:`M`}${e[0]} ${e[1]}`).join(``),i=(t?20:9)*n;c+=`<path d="${e}" stroke="rgba(255,255,255,.92)" stroke-width="${X(i+(t?12:6)*n)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${e}" stroke="#d42a2f" stroke-width="${X(i)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}for(let r of e.arrows){if(t&&r.s===!1)continue;let[e,i]=hv[r.k],o=a[r.k],s=(t?10:6)*n,c=r.p,[u,d]=c[c.length-1],[f,p]=c[c.length-2],m=Math.hypot(u-f,d-p),h=(u-f)/m,g=(d-p)/m,_=o*2.4,v=o*1.45,y=u-h*_,b=d-g*_,x=[...c.slice(0,-1),[u-h*_*.8,d-g*_*.8]].map((e,t)=>`${t?`L`:`M`}${X(e[0])} ${X(e[1])}`).join(``),S=`${X(u)},${X(d)} ${X(y-g*v)},${X(b+h*v)} ${X(y+g*v)},${X(b-h*v)}`;l+=`<path d="${x}" stroke="${i}" stroke-width="${o+s*2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${S}" fill="${i}" stroke="${i}" stroke-width="${s*2}" stroke-linejoin="round"/><path d="${x}" stroke="${e}" stroke-width="${o}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${S}" fill="${e}"/>`}for(let n of e.labels){let e=n.x,a=n.y,c=n.to??null;if(t){if(!n.s)continue;if(Array.isArray(n.s))[e,a]=n.s,c=null;else if(typeof n.s==`object`){let t=n.s;e=t.x,a=t.y,c=t.to??null}}let l=s(n.t)/2+12*i,f=r*.68;if(c){let t=c[0]-e,n=c[1]-a,r=Math.min(Math.abs(l/(t||1e-6)),Math.abs(f/(n||1e-6))),s=e+t*Math.min(r,1),d=a+n*Math.min(r,1);u+=`<path d="M${X(s)} ${X(d)}L${c[0]} ${c[1]}" stroke="rgba(0,0,0,.8)" stroke-width="${o+4*i}" stroke-linecap="round"/><path d="M${X(s)} ${X(d)}L${c[0]} ${c[1]}" stroke="#fff" stroke-width="${o}" stroke-linecap="round"/><circle cx="${c[0]}" cy="${c[1]}" r="${X(o*2.2)}" fill="#fff" stroke="rgba(0,0,0,.8)" stroke-width="${X(2*i)}"/>`}d+=`<rect x="${X(e-l)}" y="${X(a-f)}" width="${X(l*2)}" height="${X(f*2)}" rx="${X(r*.22)}" fill="rgba(10,10,10,.74)" stroke="rgba(255,255,255,.38)" stroke-width="${X(1.4*i)}"/><text x="${e}" y="${X(a+r*.36)}" font-size="${r}" font-weight="700" text-anchor="middle" fill="#fff">${gv(n.t)}</text>`}return`${c}${l}${u}${d}`}var yv=`示意圖，非按比例`;function bv(e){let t=e.w/2e3;return`<text class="plates-schem__note" x="${X(e.w-22*t)}" y="${X(e.h-26*t)}" font-size="${X(30*t)}" font-weight="500" text-anchor="end" fill="#fff" fill-opacity=".85" stroke="rgba(0,0,0,.75)" stroke-width="${X(5*t)}" paint-order="stroke" stroke-linejoin="round">${yv}</text>`}function xv(e,t,n){let r=dv[e],i=gv(n??mv(e));return`<svg xmlns:xlink="http://www.w3.org/1999/xlink" class="plates-schem plates-schem--${t}" viewBox="0 0 ${r.w} ${r.h}" role="img" aria-label="${gv(_v(e))}" font-family="Noto Sans TC Variable, Noto Sans TC, Microsoft JhengHei, sans-serif" preserveAspectRatio="xMidYMid meet"><image xlink:href="${i}" x="0" y="0" width="${r.w}" height="${r.h}"/>`+(e===`tw`?rv(i,t===`small`?`tws-`:`twz-`):``)+`${vv(r,t===`small`)}${t===`zoom`?bv(r):``}</svg>`}var Sv=`板塊的交界`,Cv={lead:`地球表面分成好幾塊大板塊，它們很慢很慢地移動。板塊交界的地方，常有地震、火山和高山。`,tips:[`紅線＝【聚合邊界】：兩個板塊互相擠壓。三角形的尖端指向誰，誰就在上面。`,`藍線＝【張裂（分離）邊界】：兩個板塊互相分開。`,`黑線＝【錯動（轉形）邊界】：兩個板塊水平錯開。線旁的一對箭頭＝兩側錯開的方向。`,`放大地圖後，交界兩側會出現金黃色的短箭頭：相向＝靠近、相背＝分開（示意）。`,`點地圖上任何一段邊界，這裡會說明。`]},wv=[`紅線＝聚合：尖端指向誰，誰就在上面`,`藍線＝張裂（分離）：兩個板塊互相分開`,`黑線＝錯動（轉形）：兩個板塊水平錯開`],Tv=`灰色箭頭＝板塊【大致往哪個方向移動】；點一支箭頭，可以看它每年移動幾公分。`;function Ev(e){let t=(e?.layers??[]).includes(l_.move)?[...Cv.tips.slice(0,-1),Tv,Cv.tips.at(-1)]:Cv.tips;return{explore:[{title:Sv,conclusion:Cv.lead,points:t}],lecture:[{title:Sv,points:wv}]}}function Dv(e){return`板塊與地震・${Sv}`}var Ov=`板塊邊界：Hasterok\xA0等\xA02022⁠（CC\xA0BY\xA04.0）、PB2002⁠（Bird\xA02003）、臺灣一帶依中央氣象署`,kv=`資料說明`;function Av(e){return e.replace(/^依據：/,``)}function jv(e){let t=e.filter(e=>e.length>0);return t.length>0?{summary:kv,lines:t}:void 0}var Mv={conv:`聚合邊界—擠壓`,div:`張裂（分離）邊界—分開`,trans:`錯動（轉形）邊界—錯開`},Nv=Mv.trans,Pv={conv:`兩個板塊互相【擠壓】。三角形的【尖端指向誰，誰就在上面】。`,convNoTeeth:`兩個板塊互相【擠壓】。這一段沒有畫三角形，看不出哪一個板塊在上面。`,off:`這一段是兩側板塊【水平錯開】的地方。黑線旁的一對箭頭＝兩側錯開的方向；比較短的段要放大才看得到箭頭。`,offNoSense:`這裡是兩個板塊的【交界】，兩側怎麼移動還沒有定論，所以不畫箭頭。`,div:`兩個板塊【互相分開】。地底的岩漿往上湧出、冷卻，變成新的地殼；在海底形成長長的海底山脈（中洋脊），在陸地上則形成裂谷。`},Fv={title:`延伸說明`,items:[`聚合邊界有兩種情形，圖上都畫成紅線。`,`【隱沒】：一塊板塊沉到另一塊板塊下面，通常是比較重的海洋板塊沉下去。交界常有很深的海溝，旁邊常有火山。`,`【碰撞】：兩塊大陸板塊互相推擠。大陸板塊比較輕，不容易沉入地底深處，地層被擠高，隆起成高山，例如喜馬拉雅山脈。`]},Iv={title:`延伸說明`,items:[`這種兩側板塊水平錯開的邊界，叫做錯動（轉形）邊界；邊界上的斷層叫做轉形斷層。`]},Lv={"PB2002+Hasterok2022":`位置：北緯 20.63 度以南依 PB2002 板塊邊界模型（Bird 2003，ODC-BY 1.0），以北依 Hasterok 等 2022（CC BY 4.0）`};function Rv(e){return`邊界類型：${e===`conv`?`聚合邊界`:e===`trans`?`錯動（轉形）邊界`:`張裂（分離）邊界`}，板塊構造學說依相對運動分的三類邊界之一（課綱 EIa-Vc-2）。`}var zv={馬尼拉海溝:{plates:`歐亞板塊（隱沒到下方）→ 菲律賓海板塊（在上）`,land:`呂宋島西側外海、南海東緣`,lead:`歐亞板塊在南海這一側，沿著馬尼拉海溝隱沒到菲律賓海板塊下方。三角形的尖端指向菲律賓海板塊，所以菲律賓海板塊在上面。`,basis:`中央氣象署〈臺灣地區地震活動特性探討〉`}},Bv={EU:`歐亞板塊`,PA:`太平洋板塊`,NA:`北美板塊`,SA:`南美板塊`,AF:`非洲板塊`,AU:`印澳板塊`,AN:`南極板塊`,PS:`菲律賓海板塊`,NZ:`納茲卡板塊`,CO:`科克斯板塊`,CA:`加勒比板塊`,AR:`阿拉伯板塊`,SC:`蘇格夏板塊`,JF:`胡安德富卡板塊`};function Vv(e){let t=e.overTb?Bv[e.overTb]:void 0,n=e.downTb?Bv[e.downTb]:void 0;return!t||!n?null:e.side?e.sub===`sub`?`${n}（隱沒到下方）→ ${t}（在上）`:`${n} → ${t}（在上）`:`${n} ／ ${t}`}var Hv={16:[`SA`,`AN`],18:[`SA`,`AN`],284:[`AR`,`AU`],286:[`AR`,`AU`],288:[`AR`,`AU`],461:[`AF`,`EU`],549:[`AR`,`EU`]},Uv={};function Wv(e){return e.includes(`→`)?e.replace(/（隱沒到下方）|（在上）/g,``).replace(/\s*→\s*/g,` ／ `):e}var Gv={6:`小安地列斯以東：權威原文說是很寬、不明顯的交界帶，「左移」查不到依據（V5 8b）`,16:`南桑威奇群島以南（南美—南極）：原和蘇格夏南緣一起列；蘇格夏南緣中段 USGS 說左移、西端有來源說右移，來源之間有爭議（V5 8d）`,18:`南桑威奇群島以南（同上）`,420:`蘇格夏南緣（同上，西端）`,422:`蘇格夏南緣（同上）`,557:`蘇格夏南緣（同上）`,558:`蘇格夏南緣（同上）`,559:`蘇格夏南緣（同上）`,571:`蘇格夏南緣（同上，西端）`};function Kv(e,t,n=!1){let r=qv(e,t);if(!n)return r;let i=Dm({t:e.t,side:e.side,...e.sense?{sense:e.sense}:{}},t),a=Gm(i);return{...r,fields:[...r.fields??[],{label:Bm,value:Wm(i)}],...a?{notes:{summary:kv,lines:[...r.notes?.lines??[],a]}}:{}}}function qv(e,t){e.name&&(t=-1);let n=t>=0?mp[t]??null:null,r=e.t===`trans`,i=e.name?zv[e.name]:void 0,a;a=e.t===`conv`?e.side?Pv.conv:Pv.convNoTeeth:e.t===`trans`?e.sense?Pv.off:Pv.offNoSense:n?.text?``:Pv.div,i&&(a=i.lead);let o=e.name?e.name:n?n.title:e.t===`conv`?`聚合邊界`:e.t===`div`?`張裂邊界`:`錯動邊界`,s=n?.text??``,c=e.src?Lv[e.src]:void 0,l=[Rv(e.t),c?`${c}${i?`；隱沒方向：${i.basis}`:``}。`:``],u=n?s_[t]??[]:[],d=e.id!==void 0&&e.id in Gv?null:e.sense===`dex`?Hm:e.sense===`sin`?Um:null,f=[];n?.sk&&f.push({id:`schem-${n.sk}`,label:`看示意圖：${uv[n.sk]}`,patch:{selection:jp(n.sk)}});let p=e.id!==void 0&&e.id in Uv,m=!n&&e.id!==void 0?Hv[e.id]:void 0,h=m?m.map(e=>Bv[e]).join(` ↔ `):e.t===`conv`&&!i&&!n?Vv(p?{...e,side:null}:e):e.t===`div`&&!i&&!n?Vv({...e,side:null}):null,g=e.t===`conv`?{title:Fv.title,items:[...Fv.items]}:r&&!i?{title:Iv.title,items:[...Iv.items,...d?[d]:[]]}:null;return{name:o,marked:!0,...n&&!i&&Yv[n.title]?{alias:Yv[n.title]}:{},kicker:n?.k===`off`?Nv:Mv[e.t],tagline:a||s||o,...a&&s?{body:s}:{},fields:[{label:`兩側板塊`,value:i?i.plates:n?e.t===`conv`&&!e.side?Wv(n.plates):n.plates:h??`—`},{label:`附近地形`,value:i?i.land:n?n.land:`—`}],...g?{extra:g}:{},...f.length>0?{actions:f}:{},notes:jv([...l.map(Av),...u])}}var Jv={北美板塊:`也稱北美洲板塊`,南美板塊:`也稱南美洲板塊`},Yv={"聖安德里斯斷層（美國加州）":`或譯聖安地列斯斷層`};function Xv(e){if(!xp.includes(e))return null;let t=vp[e],n=Jv[e];return{name:t?t.full:e,...n?{alias:n}:{},kicker:`板塊`,tagline:`這一塊叫「${e}」。地圖上的板塊名稱放在板塊大致中央；點邊界可以看兩側板塊怎麼互動。`,...t?{notes:jv([`名稱依據：${c_[e]??``}`])}:{}}}var Zv={conv:`示意圖，非按比例・AI 生成，標註為本站加上`,coll:`示意圖，非按比例・AI 生成，標註為本站加上`,div:`示意圖，非按比例・AI 生成，標註為本站加上`,rift:`示意圖，非按比例・AI 生成，標註為本站加上`,tw:`示意圖，非按比例・上表面為 AI 生成圖經修圖，切面為重繪`};function Qv(e,t){return`ex:${e}:${t}`}var $v=`示意圖，非按比例`;function ey(e){let t=/（依([^（）]+)）$/.exec(e);return t?[e.slice(0,t.index),t[1]]:[e,``]}function ty(e,t){let n=t?.(e),[r,i]=ey(lv[e].text),a=Zv[e].replace(/^示意圖，非按比例・/,``);return{name:uv[e],kicker:`示意圖`,tagline:r,figureSvg:xv(e,`small`,n),zoomFigureSvg:xv(e,`zoom`,n),figureAlt:_v(e),zoomable:!0,actions:lv[e].ex.map((t,n)=>({id:`example-${e}-${n}`,label:`看例子：${t.n}`,patch:{selection:Qv(e,n)}})),source:$v,notes:jv([`圖：${a.replace(`AI 生成，標註為本站加上`,`AI 影像生成，文字與箭頭由本站加上`)}；非按比例。`,...i?[`說明依${i}。`]:[]])}}function ny(e){return`area:${e}`}function ry(e){return`pname:${xp.indexOf(e)}`}function iy(){return[...xp.map(e=>({id:ry(e),name:e,group:`板塊`})),...mp.flatMap((e,t)=>t in(hp.disabled??{})?[]:[{id:ny(t),name:e.title,group:`邊界的例子`}]),...fv.map(e=>({id:jp(e),name:uv[e],group:`示意圖`})),...sh(),...Gh.map(e=>({id:Xh(e),name:Wh[e].cardName??Wh[e].name,group:`褶曲與陸塊`})),...Fg.map(e=>({id:Lg(e),name:Pg[e].name,group:`褶曲與陸塊`}))]}function ay(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`rocks`)===`preview`}function oy(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`mapclub`)===`preview`}function sy(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`cnnet`)===`preview`}var cy=[{id:`A-1`,name:`東京`,en:`Tokyo`,country:`日本`,kind:`capital`,tier:1,lon:139.7495,lat:35.687},{id:`A-2`,name:`首爾`,en:`Seoul`,country:`南韓`,kind:`capital`,tier:1,lon:126.9978,lat:37.5683},{id:`A-3`,name:`北京`,en:`Beijing`,country:`中國`,kind:`capital`,tier:1,lon:116.3863,lat:39.9308},{id:`A-4`,name:`烏蘭巴托`,en:`Ulaanbaatar`,country:`蒙古`,kind:`capital`,tier:1,lon:106.9147,lat:47.9186},{id:`A-5`,name:`曼谷`,en:`Bangkok`,country:`泰國`,kind:`capital`,tier:1,lon:100.5147,lat:13.7519},{id:`A-6`,name:`河內`,en:`Hanoi`,country:`越南`,kind:`capital`,tier:1,lon:105.8481,lat:21.0353},{id:`A-7`,name:`馬尼拉`,en:`Manila`,country:`菲律賓`,kind:`capital`,tier:1,lon:120.9803,lat:14.6061},{id:`A-8`,name:`雅加達`,en:`Jakarta`,country:`印尼`,kind:`capital`,tier:1,lon:106.8275,lat:-6.1725},{id:`A-9`,name:`新加坡`,en:`Singapore`,country:`新加坡`,kind:`capital`,tier:1,lon:103.8539,lat:1.295},{id:`A-10`,name:`吉隆坡`,en:`Kuala Lumpur`,country:`馬來西亞`,kind:`capital`,tier:1,lon:101.698,lat:3.1686},{id:`A-11`,name:`新德里`,en:`New Delhi`,country:`印度`,kind:`capital`,tier:1,lon:77.2,lat:28.6},{id:`A-12`,name:`利雅德`,en:`Riyadh`,country:`沙烏地阿拉伯`,kind:`capital`,tier:1,lon:46.7708,lat:24.6428},{id:`A-13`,name:`阿布達比`,en:`Abu Dhabi`,country:`阿拉伯聯合大公國`,kind:`capital`,tier:1,lon:54.3666,lat:24.4667},{id:`A-14`,name:`安卡拉`,en:`Ankara`,country:`土耳其`,kind:`capital`,tier:1,lon:32.8624,lat:39.9292},{id:`A-15`,name:`倫敦`,en:`London`,country:`英國`,kind:`capital`,tier:1,lon:-.1187,lat:51.5019},{id:`A-16`,name:`巴黎`,en:`Paris`,country:`法國`,kind:`capital`,tier:1,lon:2.3314,lat:48.8686},{id:`A-17`,name:`柏林`,en:`Berlin`,country:`德國`,kind:`capital`,tier:1,lon:13.3996,lat:52.5238},{id:`A-18`,name:`阿姆斯特丹`,en:`Amsterdam`,country:`荷蘭`,kind:`capital`,tier:1,lon:4.9147,lat:52.3519},{id:`A-19`,name:`伯恩`,en:`Bern`,country:`瑞士`,kind:`capital`,tier:1,lon:7.467,lat:46.9167},{id:`A-20`,name:`羅馬`,en:`Rome`,country:`義大利`,kind:`capital`,tier:1,lon:12.4813,lat:41.8979},{id:`A-21`,name:`馬德里`,en:`Madrid`,country:`西班牙`,kind:`capital`,tier:1,lon:-3.6853,lat:40.402},{id:`A-22`,name:`雅典`,en:`Athens`,country:`希臘`,kind:`capital`,tier:1,lon:23.7314,lat:37.9853},{id:`A-23`,name:`奧斯陸`,en:`Oslo`,country:`挪威`,kind:`capital`,tier:1,lon:10.748,lat:59.9186},{id:`A-24`,name:`莫斯科`,en:`Moscow`,country:`俄羅斯`,kind:`capital`,tier:1,lon:37.6136,lat:55.7541},{id:`A-25`,name:`開羅`,en:`Cairo`,country:`埃及`,kind:`capital`,tier:1,lon:31.248,lat:30.0519},{id:`A-26`,name:`拉巴特`,en:`Rabat`,country:`摩洛哥`,kind:`capital`,tier:1,lon:-6.8364,lat:34.0253},{id:`A-27`,name:`奈洛比`,en:`Nairobi`,country:`肯亞`,kind:`capital`,tier:1,lon:36.8147,lat:-1.2814},{id:`A-28`,name:`阿迪斯阿貝巴`,en:`Addis Ababa`,country:`衣索比亞`,kind:`capital`,tier:1,lon:38.6981,lat:9.0353},{id:`A-29`,name:`普利托利亞`,en:`Pretoria`,country:`南非`,kind:`capital`,tier:1,lon:28.2275,lat:-25.705},{id:`A-30`,name:`華盛頓特區`,en:`Washington, D.C.`,country:`美國`,kind:`capital`,tier:1,lon:-77.0114,lat:38.9015},{id:`A-31`,name:`渥太華`,en:`Ottawa`,country:`加拿大`,kind:`capital`,tier:1,lon:-75.702,lat:45.4186},{id:`A-32`,name:`墨西哥市`,en:`Mexico City`,country:`墨西哥`,kind:`capital`,tier:1,lon:-99.1329,lat:19.4444},{id:`A-33`,name:`巴西利亞`,en:`Brasilia`,country:`巴西`,kind:`capital`,tier:1,lon:-47.918,lat:-15.7814},{id:`A-34`,name:`布宜諾斯艾利斯`,en:`Buenos Aires`,country:`阿根廷`,kind:`capital`,tier:1,lon:-58.3995,lat:-34.6006},{id:`A-35`,name:`利馬`,en:`Lima`,country:`秘魯`,kind:`capital`,tier:1,lon:-77.052,lat:-12.0461},{id:`A-36`,name:`聖地牙哥`,en:`Santiago`,country:`智利`,kind:`capital`,tier:1,lon:-70.669,lat:-33.4481},{id:`A-37`,name:`坎培拉`,en:`Canberra`,country:`澳大利亞`,kind:`capital`,tier:1,lon:149.129,lat:-35.283},{id:`A-38`,name:`威靈頓`,en:`Wellington`,country:`紐西蘭`,kind:`capital`,tier:1,lon:174.7833,lat:-41.3},{id:`A-39`,name:`恩吉魯穆德`,en:`Ngerulmud`,country:`帛琉`,kind:`capital`,tier:1,lon:134.6265,lat:7.4874},{id:`A-TPE`,name:`臺北`,en:`Taipei`,country:`臺灣`,kind:`capital`,tier:1,lon:121.5683,lat:25.0358},{id:`B-1`,name:`天津`,en:`Tianjin`,country:`中國`,kind:`major`,tier:3,lon:117.1981,lat:39.132},{id:`B-2`,name:`上海`,en:`Shanghai`,country:`中國`,kind:`major`,tier:3,lon:121.4346,lat:31.2184},{id:`B-3`,name:`重慶`,en:`Chongqing`,country:`中國`,kind:`major`,tier:3,lon:106.593,lat:29.5669},{id:`B-4`,name:`南京`,en:`Nanjing`,country:`中國`,kind:`major`,tier:3,lon:118.778,lat:32.052},{id:`B-5`,name:`深圳`,en:`Shenzhen`,country:`中國`,kind:`major`,tier:3,lon:114.1202,lat:22.5543},{id:`B-6`,name:`廣州`,en:`Guangzhou`,country:`中國`,kind:`major`,tier:3,lon:113.3231,lat:23.1469},{id:`B-7`,name:`香港`,en:`Hong Kong`,country:`中國`,kind:`major`,tier:3,lon:114.1831,lat:22.3069},{id:`B-8`,name:`澳門`,en:`Macau`,country:`中國`,kind:`major`,tier:3,lon:113.545,lat:22.203},{id:`B-9`,name:`武漢`,en:`Wuhan`,country:`中國`,kind:`major`,tier:3,lon:114.2681,lat:30.582},{id:`B-10`,name:`哈爾濱`,en:`Harbin`,country:`中國`,kind:`major`,tier:3,lon:126.648,lat:45.7519},{id:`B-11`,name:`蘭州`,en:`Lanzhou`,country:`中國`,kind:`major`,tier:3,lon:103.7901,lat:36.058},{id:`B-12`,name:`烏魯木齊`,en:`Urumqi`,country:`中國`,kind:`major`,tier:3,lon:87.5731,lat:43.807},{id:`B-13`,name:`拉薩`,en:`Lhasa`,country:`中國`,kind:`major`,tier:3,lon:91.1,lat:29.645},{id:`B-14`,name:`海口`,en:`Haikou`,country:`中國`,kind:`major`,tier:3,lon:110.32,lat:20.05},{id:`B-15`,name:`和闐`,en:`Hotan`,country:`中國`,kind:`major`,tier:3,lon:79.9269,lat:37.0997},{id:`B-16`,name:`黑河`,en:`Heihe`,country:`中國`,kind:`major`,tier:3,lon:127.446,lat:50.25},{id:`B-17`,name:`騰衝`,en:`Tengchong`,country:`中國`,kind:`major`,tier:3,lon:98.4666,lat:25.0333},{id:`B-18`,name:`喀什`,en:`Kashgar`,country:`中國`,kind:`major`,tier:3,lon:75.9699,lat:39.4763},{id:`B-19`,name:`西寧`,en:`Xining`,country:`中國`,kind:`major`,tier:3,lon:101.7681,lat:36.6219},{id:`B-20`,name:`紐約`,en:`New York`,country:`美國`,kind:`major`,tier:3,lon:-73.982,lat:40.7519},{id:`B-21`,name:`西雅圖`,en:`Seattle`,country:`美國`,kind:`major`,tier:3,lon:-122.3419,lat:47.5719},{id:`B-22`,name:`舊金山`,en:`San Francisco`,country:`美國`,kind:`major`,tier:3,lon:-122.4172,lat:37.7692},{id:`B-23`,name:`洛杉磯`,en:`Los Angeles`,country:`美國`,kind:`major`,tier:3,lon:-118.1819,lat:33.9919},{id:`B-24`,name:`邁阿密`,en:`Miami`,country:`美國`,kind:`major`,tier:3,lon:-80.2261,lat:25.7896},{id:`B-25`,name:`檀香山`,en:`Honolulu`,country:`美國`,kind:`major`,tier:3,lon:-157.8599,lat:21.3088},{id:`B-26`,name:`安克拉治`,en:`Anchorage`,country:`美國`,kind:`major`,tier:3,lon:-149.9002,lat:61.22},{id:`B-27`,name:`多倫多`,en:`Toronto`,country:`加拿大`,kind:`major`,tier:3,lon:-79.422,lat:43.7019},{id:`B-28`,name:`溫哥華`,en:`Vancouver`,country:`加拿大`,kind:`major`,tier:3,lon:-123.1236,lat:49.2754},{id:`B-29`,name:`札幌`,en:`Sapporo`,country:`日本`,kind:`major`,tier:3,lon:141.3381,lat:43.0769},{id:`B-30`,name:`函館`,en:`Hakodate`,country:`日本`,kind:`major`,tier:3,lon:140.74,lat:41.795},{id:`B-31`,name:`青森`,en:`Aomori`,country:`日本`,kind:`major`,tier:3,lon:140.71,lat:40.825},{id:`B-32`,name:`仙台`,en:`Sendai`,country:`日本`,kind:`major`,tier:3,lon:141.0198,lat:38.2891},{id:`B-33`,name:`新潟`,en:`Niigata`,country:`日本`,kind:`major`,tier:3,lon:139.04,lat:37.92},{id:`B-34`,name:`長野`,en:`Nagano`,country:`日本`,kind:`major`,tier:3,lon:138.17,lat:36.65},{id:`B-35`,name:`橫濱`,en:`Yokohama`,country:`日本`,kind:`major`,tier:3,lon:139.602,lat:35.4307},{id:`B-36`,name:`名古屋`,en:`Nagoya`,country:`日本`,kind:`major`,tier:3,lon:136.913,lat:35.1569},{id:`B-37`,name:`京都`,en:`Kyoto`,country:`日本`,kind:`major`,tier:3,lon:135.7481,lat:35.0319},{id:`B-38`,name:`大阪`,en:`Osaka`,country:`日本`,kind:`major`,tier:3,lon:135.4582,lat:34.752},{id:`B-39`,name:`神戶`,en:`Kobe`,country:`日本`,kind:`major`,tier:3,lon:135.17,lat:34.68},{id:`B-40`,name:`廣島`,en:`Hiroshima`,country:`日本`,kind:`major`,tier:3,lon:132.441,lat:34.3898},{id:`B-41`,name:`福岡`,en:`Fukuoka`,country:`日本`,kind:`major`,tier:3,lon:130.4081,lat:33.597},{id:`B-42`,name:`長崎`,en:`Nagasaki`,country:`日本`,kind:`major`,tier:3,lon:129.885,lat:32.765},{id:`B-43`,name:`鹿兒島`,en:`Kagoshima`,country:`日本`,kind:`major`,tier:3,lon:130.5611,lat:31.586},{id:`B-44`,name:`仁川`,en:`Incheon`,country:`南韓`,kind:`major`,tier:3,lon:126.6403,lat:37.4781},{id:`B-45`,name:`釜山`,en:`Busan`,country:`南韓`,kind:`major`,tier:3,lon:129.0081,lat:35.097},{id:`B-46`,name:`光州`,en:`Gwangju`,country:`南韓`,kind:`major`,tier:3,lon:126.9085,lat:35.1729},{id:`B-47`,name:`平壤`,en:`Pyongyang`,country:`北韓`,kind:`capital`,tier:2,lon:125.7527,lat:39.0214},{id:`B-48`,name:`開城`,en:`Kaesong`,country:`北韓`,kind:`major`,tier:3,lon:126.5644,lat:37.964},{id:`B-49`,name:`新義州`,en:`Sinuiju`,country:`北韓`,kind:`major`,tier:3,lon:124.4213,lat:40.0859},{id:`B-50`,name:`鹿特丹`,en:`Rotterdam`,country:`荷蘭`,kind:`major`,tier:3,lon:4.478,lat:51.9219},{id:`B-51`,name:`布魯塞爾`,en:`Brussels`,country:`比利時`,kind:`capital`,tier:2,lon:4.3314,lat:50.8353},{id:`B-52`,name:`威尼斯`,en:`Venice`,country:`義大利`,kind:`major`,tier:3,lon:12.335,lat:45.4387},{id:`B-53`,name:`聖彼得堡`,en:`St. Petersburg`,country:`俄羅斯`,kind:`major`,tier:3,lon:30.3141,lat:59.941},{id:`B-54`,name:`孟買`,en:`Mumbai`,country:`印度`,kind:`major`,tier:3,lon:72.855,lat:19.0189},{id:`B-55`,name:`邦加羅爾`,en:`Bangalore`,country:`印度`,kind:`major`,tier:3,lon:77.5581,lat:12.9719},{id:`B-56`,name:`雪梨`,en:`Sydney`,country:`澳大利亞`,kind:`major`,tier:3,lon:151.1832,lat:-33.9181},{id:`B-57`,name:`墨爾本`,en:`Melbourne`,country:`澳大利亞`,kind:`major`,tier:3,lon:144.9731,lat:-37.8181},{id:`B-58`,name:`伯斯`,en:`Perth`,country:`澳大利亞`,kind:`major`,tier:3,lon:115.8381,lat:-31.9531},{id:`B-59`,name:`達爾文`,en:`Darwin`,country:`澳大利亞`,kind:`major`,tier:3,lon:130.85,lat:-12.4254},{id:`B-60`,name:`愛麗斯泉`,en:`Alice Springs`,country:`澳大利亞`,kind:`major`,tier:3,lon:133.88,lat:-23.701},{id:`B-61`,name:`杜拜`,en:`Dubai`,country:`阿拉伯聯合大公國`,kind:`major`,tier:3,lon:55.278,lat:25.2319},{id:`B-62`,name:`伊斯坦堡`,en:`Istanbul`,country:`土耳其`,kind:`major`,tier:3,lon:29.0081,lat:41.1069},{id:`B-63`,name:`約翰尼斯堡`,en:`Johannesburg`,country:`南非`,kind:`major`,tier:3,lon:28.0281,lat:-26.1681},{id:`B-64`,name:`開普敦`,en:`Cape Town`,country:`南非`,kind:`capital`,tier:2,lon:18.433,lat:-33.9181},{id:`B-65`,name:`里約熱內盧`,en:`Rio de Janeiro`,country:`巴西`,kind:`major`,tier:3,lon:-43.227,lat:-22.9231},{id:`B-66`,name:`奧克蘭`,en:`Auckland`,country:`紐西蘭`,kind:`major`,tier:3,lon:174.763,lat:-36.8481},{id:`B-67`,name:`阿得雷德`,en:`Adelaide`,country:`澳大利亞`,kind:`major`,tier:3,lon:138.5981,lat:-34.933},{id:`C-1`,name:`芝加哥`,en:`Chicago`,country:`美國`,kind:`major`,tier:3,lon:-87.752,lat:41.8319},{id:`C-2`,name:`休士頓`,en:`Houston`,country:`美國`,kind:`major`,tier:3,lon:-95.3419,lat:29.8219},{id:`C-3`,name:`波士頓`,en:`Boston`,country:`美國`,kind:`major`,tier:3,lon:-71.072,lat:42.3319},{id:`C-4`,name:`聖保羅`,en:`Sao Paulo`,country:`巴西`,kind:`major`,tier:3,lon:-46.627,lat:-23.5567},{id:`C-5`,name:`胡志明市`,en:`Ho Chi Minh City`,country:`越南`,kind:`major`,tier:3,lon:106.6931,lat:10.782},{id:`C-6`,name:`法蘭克福`,en:`Frankfurt`,country:`德國`,kind:`major`,tier:3,lon:8.675,lat:50.1},{id:`C-7`,name:`巴塞隆納`,en:`Barcelona`,country:`西班牙`,kind:`major`,tier:3,lon:2.1814,lat:41.3852},{id:`C-8`,name:`米蘭`,en:`Milan`,country:`義大利`,kind:`major`,tier:3,lon:9.2031,lat:45.4719},{id:`N-1`,name:`峴港`,en:`Da Nang`,country:`越南`,kind:`major`,tier:3,lon:108.25,lat:16.06},{id:`N-2`,name:`檳城`,en:`George Town`,country:`馬來西亞`,kind:`major`,tier:3,lon:100.3294,lat:5.4136},{id:`N-3`,name:`古晉`,en:`Kuching`,country:`馬來西亞`,kind:`major`,tier:3,lon:110.33,lat:1.53},{id:`N-4`,name:`慕尼黑`,en:`Munich`,country:`德國`,kind:`major`,tier:3,lon:11.573,lat:48.1319},{id:`N-5`,name:`蘇黎世`,en:`Zurich`,country:`瑞士`,kind:`major`,tier:3,lon:8.5481,lat:47.3819},{id:`N-6`,name:`佛羅倫斯`,en:`Florence`,country:`義大利`,kind:`major`,tier:3,lon:11.25,lat:43.78},{id:`N-7`,name:`海參崴`,en:`Vladivostok`,country:`俄羅斯`,kind:`major`,tier:3,lon:131.91,lat:43.13},{id:`N-8`,name:`底特律`,en:`Detroit`,country:`美國`,kind:`major`,tier:3,lon:-83.082,lat:42.3319},{id:`N-9`,name:`奧蘭多`,en:`Orlando`,country:`美國`,kind:`major`,tier:3,lon:-81.382,lat:28.5119},{id:`N-10`,name:`鳳凰城`,en:`Phoenix`,country:`美國`,kind:`major`,tier:3,lon:-112.0719,lat:33.5419},{id:`N-11`,name:`費城`,en:`Philadelphia`,country:`美國`,kind:`major`,tier:3,lon:-75.1719,lat:40.0019},{id:`N-12`,name:`匹茲堡`,en:`Pittsburgh`,country:`美國`,kind:`major`,tier:3,lon:-80.0019,lat:40.4319},{id:`N-13`,name:`蒙特婁`,en:`Montreal`,country:`加拿大`,kind:`major`,tier:3,lon:-73.5852,lat:45.5019},{id:`N-14`,name:`薩爾瓦多`,en:`Salvador`,country:`巴西`,kind:`major`,tier:3,lon:-38.4819,lat:-12.968},{id:`N-15`,name:`基多`,en:`Quito`,country:`厄瓜多`,kind:`capital`,tier:2,lon:-78.502,lat:-.213},{id:`N-16`,name:`基督城`,en:`Christchurch`,country:`紐西蘭`,kind:`major`,tier:3,lon:172.63,lat:-43.535},{id:`N-17`,name:`皇后鎮`,en:`Queenstown`,country:`紐西蘭`,kind:`major`,tier:3,lon:168.7251,lat:-45.0227},{id:`N-18`,name:`加德滿都`,en:`Kathmandu`,country:`尼泊爾`,kind:`capital`,tier:2,lon:85.3147,lat:27.7186},{id:`N-19`,name:`鄭州`,en:`Zhengzhou`,country:`中國`,kind:`major`,tier:3,lon:113.6631,lat:34.7569},{id:`N-20`,name:`西安`,en:`Xian`,country:`中國`,kind:`major`,tier:3,lon:108.8931,lat:34.277},{id:`N-21`,name:`成都`,en:`Chengdu`,country:`中國`,kind:`major`,tier:3,lon:104.0681,lat:30.6719},{id:`N-22`,name:`昆明`,en:`Kunming`,country:`中國`,kind:`major`,tier:3,lon:102.678,lat:25.0719},{id:`N-23`,name:`福州`,en:`Fuzhou`,country:`中國`,kind:`major`,tier:3,lon:119.2981,lat:26.0819},{id:`N-24`,name:`杭州`,en:`Hangzhou`,country:`中國`,kind:`major`,tier:3,lon:120.1681,lat:30.2519},{id:`N-25`,name:`瀋陽`,en:`Shenyang`,country:`中國`,kind:`major`,tier:3,lon:123.448,lat:41.8069},{id:`N-26`,name:`三亞`,en:`Sanya`,country:`中國`,kind:`major`,tier:3,lon:109.504,lat:18.2591},{id:`N-27`,name:`包頭`,en:`Baotou`,country:`中國`,kind:`major`,tier:3,lon:109.8201,lat:40.6542},{id:`N-28`,name:`洛陽`,en:`Luoyang`,country:`中國`,kind:`major`,tier:3,lon:112.4681,lat:34.6819},{id:`N-29`,name:`大連`,en:`Dalian`,country:`中國`,kind:`major`,tier:3,lon:121.6279,lat:38.9248},{id:`N-30`,name:`青島`,en:`Qingdao`,country:`中國`,kind:`major`,tier:3,lon:120.3281,lat:36.0919},{id:`N-31`,name:`張掖`,en:`Zhangye`,country:`中國`,kind:`major`,tier:3,lon:100.45,lat:38.93},{id:`N-32`,name:`酒泉`,en:`Jiuquan`,country:`中國`,kind:`major`,tier:3,lon:98.48,lat:39.77},{id:`N-33`,name:`開封`,en:`Kaifeng`,country:`中國`,kind:`major`,tier:3,lon:114.3481,lat:34.8519},{id:`N-34`,name:`邯鄲`,en:`Handan`,country:`中國`,kind:`major`,tier:3,lon:114.478,lat:36.5819},{id:`N-35`,name:`稚內`,en:`Wakkanai`,country:`日本`,kind:`major`,tier:3,lon:141.6783,lat:45.415},{id:`N-36`,name:`小樽`,en:`Otaru`,country:`日本`,kind:`major`,tier:3,lon:140.9783,lat:43.1887},{id:`N-37`,name:`千歲`,en:`Chitose`,country:`日本`,kind:`major`,tier:3,lon:141.6917,lat:42.775},{id:`N-38`,name:`秋田`,en:`Akita`,country:`日本`,kind:`major`,tier:3,lon:140.09,lat:39.71},{id:`N-39`,name:`福島`,en:`Fukushima`,country:`日本`,kind:`major`,tier:3,lon:140.47,lat:37.74},{id:`N-40`,name:`宇都宮`,en:`Utsunomiya`,country:`日本`,kind:`major`,tier:3,lon:139.87,lat:36.55},{id:`N-41`,name:`千葉`,en:`Chiba`,country:`日本`,kind:`major`,tier:3,lon:140.1033,lat:35.6017},{id:`N-42`,name:`川越`,en:`Kawagoe`,country:`日本`,kind:`major`,tier:3,lon:139.4911,lat:35.9177},{id:`N-43`,name:`富山`,en:`Toyama`,country:`日本`,kind:`major`,tier:3,lon:137.23,lat:36.7},{id:`N-44`,name:`金澤`,en:`Kanazawa`,country:`日本`,kind:`major`,tier:3,lon:136.64,lat:36.56},{id:`N-45`,name:`輕井澤`,en:`Karuizawa`,country:`日本`,kind:`major`,tier:3,lon:138.5467,lat:36.3417},{id:`N-46`,name:`御殿場`,en:`Gotemba`,country:`日本`,kind:`major`,tier:3,lon:138.9267,lat:35.305},{id:`N-47`,name:`靜岡`,en:`Shizuoka`,country:`日本`,kind:`major`,tier:3,lon:138.3854,lat:34.9858},{id:`N-48`,name:`和歌山`,en:`Wakayama`,country:`日本`,kind:`major`,tier:3,lon:135.1677,lat:34.2231},{id:`N-49`,name:`高松`,en:`Takamatsu`,country:`日本`,kind:`major`,tier:3,lon:134.0448,lat:34.3447},{id:`N-50`,name:`岡山`,en:`Okayama`,country:`日本`,kind:`major`,tier:3,lon:133.9171,lat:34.672},{id:`N-51`,name:`熊本`,en:`Kumamoto`,country:`日本`,kind:`major`,tier:3,lon:130.7006,lat:32.8009},{id:`N-52`,name:`那霸`,en:`Naha`,country:`日本`,kind:`major`,tier:3,lon:127.673,lat:26.2072},{id:`K-1`,name:`麥納瑪`,en:`Manama`,country:`巴林`,kind:`capital`,tier:2,lon:50.5831,lat:26.2361},{id:`K-2`,name:`杜哈`,en:`Doha`,country:`卡達`,kind:`capital`,tier:2,lon:51.533,lat:25.2866},{id:`K-3`,name:`巴格達`,en:`Baghdad`,country:`伊拉克`,kind:`capital`,tier:2,lon:44.3919,lat:33.3406},{id:`K-4`,name:`科威特市`,en:`Kuwait`,country:`科威特`,kind:`capital`,tier:2,lon:47.9764,lat:29.3717},{id:`K-5`,name:`德黑蘭`,en:`Tehran`,country:`伊朗`,kind:`capital`,tier:2,lon:51.4224,lat:35.6739},{id:`K-6`,name:`斯德哥爾摩`,en:`Stockholm`,country:`瑞典`,kind:`capital`,tier:2,lon:18.0954,lat:59.3527},{id:`K-7`,name:`赫爾辛基`,en:`Helsinki`,country:`芬蘭`,kind:`capital`,tier:2,lon:24.9322,lat:60.1775},{id:`K-8`,name:`維也納`,en:`Vienna`,country:`奧地利`,kind:`capital`,tier:2,lon:16.3647,lat:48.202},{id:`K-9`,name:`布達佩斯`,en:`Budapest`,country:`匈牙利`,kind:`capital`,tier:2,lon:19.0814,lat:47.502},{id:`K-10`,name:`布拉格`,en:`Prague`,country:`捷克`,kind:`capital`,tier:2,lon:14.464,lat:50.0853},{id:`K-11`,name:`基輔`,en:`Kyiv`,country:`烏克蘭`,kind:`capital`,tier:2,lon:30.5147,lat:50.4353},{id:`K-12`,name:`華沙`,en:`Warsaw`,country:`波蘭`,kind:`capital`,tier:2,lon:20.9981,lat:52.2519},{id:`K-13`,name:`哈瓦那`,en:`Havana`,country:`古巴`,kind:`capital`,tier:2,lon:-82.3661,lat:23.1339},{id:`K-14`,name:`太子港`,en:`Port-au-Prince`,country:`海地`,kind:`capital`,tier:2,lon:-72.338,lat:18.543},{id:`K-15`,name:`德古西加巴`,en:`Tegucigalpa`,country:`宏都拉斯`,kind:`capital`,tier:2,lon:-87.2195,lat:14.104},{id:`K-16`,name:`巴拿馬市`,en:`Panama City`,country:`巴拿馬`,kind:`capital`,tier:2,lon:-79.535,lat:8.97},{id:`K-17`,name:`布隆泉`,en:`Bloemfontein`,country:`南非`,kind:`capital`,tier:2,lon:26.2299,lat:-29.12},{id:`K-18`,name:`努山打拉`,en:`Nusantara`,country:`印尼`,kind:`capital`,tier:2,lon:116.7086,lat:-.9731},{id:`K-19`,name:`貝爾墨潘`,en:`Belmopan`,country:`貝里斯`,kind:`capital`,tier:2,lon:-88.7671,lat:17.252},{id:`K-20`,name:`瓜地馬拉市`,en:`Guatemala City`,country:`瓜地馬拉`,kind:`capital`,tier:2,lon:-90.5289,lat:14.6231},{id:`K-21`,name:`聖薩爾瓦多`,en:`San Salvador`,country:`薩爾瓦多`,kind:`capital`,tier:2,lon:-89.205,lat:13.7119},{id:`K-22`,name:`馬納瓜`,en:`Managua`,country:`尼加拉瓜`,kind:`capital`,tier:2,lon:-86.2704,lat:12.155},{id:`K-23`,name:`聖荷西`,en:`San Jose`,country:`哥斯大黎加`,kind:`capital`,tier:2,lon:-84.086,lat:9.937},{id:`K-24`,name:`拿騷`,en:`Nassau`,country:`巴哈馬`,kind:`capital`,tier:2,lon:-77.35,lat:25.0834},{id:`K-25`,name:`京斯敦`,en:`Kingston`,country:`牙買加`,kind:`capital`,tier:2,lon:-76.7674,lat:17.9771},{id:`K-26`,name:`聖多明哥`,en:`Santo Domingo`,country:`多明尼加`,kind:`capital`,tier:2,lon:-69.902,lat:18.472},{id:`K-27`,name:`巴士底`,en:`Basseterre`,country:`聖克里斯多福及尼維斯`,kind:`capital`,tier:3,lon:-62.717,lat:17.302},{id:`K-28`,name:`聖約翰`,en:`St. John's`,country:`安地卡`,kind:`capital`,tier:3,lon:-61.85,lat:17.118},{id:`K-29`,name:`羅梭`,en:`Roseau`,country:`多米尼克`,kind:`capital`,tier:3,lon:-61.387,lat:15.301},{id:`K-30`,name:`卡斯翠`,en:`Castries`,country:`聖露西亞`,kind:`capital`,tier:3,lon:-61,lat:14.002},{id:`K-31`,name:`金石城`,en:`Kingstown`,country:`聖文森及格瑞那丁`,kind:`capital`,tier:3,lon:-61.2121,lat:13.1483},{id:`K-32`,name:`橋鎮`,en:`Bridgetown`,country:`巴貝多`,kind:`capital`,tier:3,lon:-59.6165,lat:13.102},{id:`K-33`,name:`聖喬治市`,en:`St. George's`,country:`格瑞那達`,kind:`capital`,tier:3,lon:-61.7416,lat:12.0526},{id:`K-34`,name:`西班牙港`,en:`Port of Spain`,country:`千里達`,kind:`capital`,tier:3,lon:-61.517,lat:10.652}];function ly(e=typeof location>`u`?``:location.search,t=null){let n=new URLSearchParams(e).get(`hum4`);return n===`pop`||n===`pop50`||n===`minerals`?n:t}var uy=(e,t,n)=>{let r=new URLSearchParams(e).get(t);return n.find(e=>e===r)??n[0]},dy=()=>typeof location>`u`?``:location.search,fy=(e=dy())=>uy(e,`popcolor`,[`a`,`b`,`c`]),py=(e=dy())=>uy(e,`minicon`,[`a`,`b`]),my=(e=ly())=>e===`pop`||e===`pop50`,hy=(e=ly())=>e===`minerals`;function gy(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`pyramid`)===`preview`}function _y(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`trans`)===`preview`}function vy(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`worldlm`)===`preview`}function yy(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`religion`)===`preview`}function by(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`huline`)===`preview`}var xy=[[`great-wall`,`長城（八達嶺段）`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/438`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D438`],[`terracotta-army`,`秦始皇陵兵馬俑`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/441`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D441`],[`beijing-palace`,`北京故宮（紫禁城）`,`聯合國教科文組織世界遺產中心、故宮博物院`,[`https://whc.unesco.org/en/list/439`,`https://www.dpm.org.cn/explore/building/236465.html`,`https://www.dpm.org.cn/about/about_view.html`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D439`],[`yinxu`,`殷墟`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1114`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1114`],[`guilin-lijiang`,`桂林灕江`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1248`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1248`],[`huangshan`,`黃山`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/547`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D547`],[`taishan`,`泰山`,`中國國家文物局、聯合國教科文組織世界遺產中心`,[`http://www.ncha.gov.cn/art/2024/8/8/art_2791_190667.html`,`https://whc.unesco.org/en/list/437`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D437`],[`hzmb`,`港珠澳大橋`,`香港特別行政區政府港珠澳大橋網站、廣東省委港澳辦、香港特別行政區政府海事處`,[`https://www.hzmb.gov.hk/tc/index.html`,`https://www.gdhmo.gov.cn/kjjcssjs/content/post_54515.html`],`香港特別行政區政府海事處`,`https://www.mardep.gov.hk/filemanager/tc/share/notices/pdf/mdn17166c.pdf`],[`yellowstone`,`黃石國家公園`,`美國國家公園署、美國地質調查所`,[`https://www.nps.gov/yell/learn/historyculture/index.htm`,`https://www.nps.gov/yell/learn/nature/volcano.htm`,`https://www.nps.gov/yell/learn/nature/hydrothermal-features.htm`],`美國地質調查所`,`https://carto.nationalmap.gov/arcgis/rest/services/geonames/MapServer/7/query?f=json&outSR=4326&outFields=*&where=gaz_id%3D1592386`],[`yosemite`,`優勝美地國家公園`,`美國國家公園署、聯合國教科文組織世界遺產中心`,[`https://www.nps.gov/yose/learn/nature/geology.htm`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D308`],[`hawaii-volcanoes`,`夏威夷火山國家公園（基拉韋亞火山）`,`美國國家公園署、美國地質調查所`,[`https://www.nps.gov/havo/learn/nature/volcanoes.htm`,`https://www.nps.gov/havo/index.htm`],`美國地質調查所`,`https://volcanoes.usgs.gov/hans-public/notice/DOI-USGS-HVO-2026-12-22T17:47:08+00:00`],[`niagara-falls`,`尼加拉瀑布`,`美國紐約州尼加拉瀑布州立公園、美國地質調查所`,[`https://www.niagarafallsstatepark.com/park-information/amazing-niagara-facts/`],`美國地質調查所`,`https://carto.nationalmap.gov/arcgis/rest/services/geonames/MapServer/7/query?f=json&outSR=4326&outFields=*&where=gaz_id%3D958544`],[`statue-of-liberty`,`自由女神像`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/307`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D307`],[`independence-hall`,`費城獨立廳`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/78`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D78`],[`hoover-dam`,`胡佛水壩`,`美國墾務局`,[`https://www.usbr.gov/projects/index.php?id=122`,`https://www.usbr.gov/lc/hooverdam/faqs/damfaqs.html`],`美國墾務局`,`https://www.usbr.gov/projects/index.php?id=122`],[`golden-gate`,`金門大橋`,`金門大橋官方網站、美國地質調查所`,[`https://www.goldengate.org/bridge/history-research/bridge-construction/opening-fiesta-week/`,`https://www.goldengate.org/bridge/history-research/statistics-data/design-construction-stats/`],`美國地質調查所`,`https://waterdata.usgs.gov/nwis/inventory?agency_code=USGS&site_no=374906122281801`],[`kennedy-space-center`,`甘迺迪太空中心`,`美國國家航空暨太空總署、美國國家公園署`,[`https://www.nasa.gov/centers-and-facilities/kennedy/`,`https://www.nps.gov/articles/john-f-kennedy-space-center.htm`],`美國國家航空暨太空總署`,`https://www.jpl.nasa.gov/images/pia01918-john-f-kennedy-space-center/`],[`himeji-castle`,`姬路城`,`姬路市、聯合國教科文組織世界遺產中心、日本國土地理院`,[`https://www.city.himeji.lg.jp/castle/0000007750.html`,`https://whc.unesco.org/en/list/661`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%A7%AB%E8%B7%AF%E5%9F%8E`],[`kiyomizu-dera`,`京都清水寺`,`聯合國教科文組織世界遺產中心、清水寺、日本國土地理院`,[`https://whc.unesco.org/en/list/688`,`https://www.kiyomizudera.or.jp/history.php`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%B8%85%E6%B0%B4%E5%AF%BA`],[`todaiji`,`奈良東大寺`,`聯合國教科文組織世界遺產中心、奈良縣立圖書情報館、東大寺、日本國土地理院`,[`https://whc.unesco.org/en/list/870`,`https://www.library.pref.nara.jp/sites/default/files/2024-11/zuroku_shomu.pdf`,`https://www.todaiji.or.jp/history/`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%A4%A7%E4%BB%8F%E6%AE%BF`],[`genbaku-dome`,`廣島和平紀念碑`,`聯合國教科文組織世界遺產中心、廣島市、日本國土地理院`,[`https://whc.unesco.org/en/list/775`,`https://www.city.hiroshima.lg.jp/english/peace/1029920/1009857.html`,`https://www.city.hiroshima.lg.jp/atomicbomb-peace/fukko/1021101/1026919/1020911.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%8E%9F%E7%88%86%E3%83%89%E3%83%BC%E3%83%A0`],[`itsukushima`,`嚴島神社`,`聯合國教科文組織世界遺產中心、嚴島神社、日本國土地理院`,[`https://whc.unesco.org/en/list/776`,`https://www.itsukushimajinja.jp/jp/history.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%8E%B3%E5%B3%B6%E7%A5%9E%E7%A4%BE`],[`shirakawa-go`,`合掌村`,`聯合國教科文組織世界遺產中心、日本國土地理院`,[`https://whc.unesco.org/en/list/734`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E8%8D%BB%E7%94%BA%E5%90%88%E6%8E%8C%E9%80%A0%E3%82%8A%E9%9B%86%E8%90%BD`],[`lake-biwa`,`琵琶湖`,`滋賀縣、日本國土地理院`,[`https://www.pref.shiga.lg.jp/ippan/kankyoshizen/biwako/gaiyou.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E7%90%B5%E7%90%B6%E6%B9%96`],[`seikan-tunnel`,`青函隧道`,`北海道旅客鐵道株式會社、日本國土地理院`,[`https://www.jrhokkaido.co.jp/network/seikan/02.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E9%9D%92%E5%87%BD%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB`],[`akashi-bridge`,`明石海峽大橋`,`本州四國連絡高速道路株式會社、日本國土地理院`,[`https://www.jb-honshi.co.jp/bridgeworld/bridge.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%98%8E%E7%9F%B3%E6%B5%B7%E5%B3%A1%E5%A4%A7%E6%A9%8B`],[`kansai-airport`,`關西國際機場`,`大阪府、日本國土交通省、日本國土地理院`,[`https://www.pref.osaka.lg.jp/o020060/kutai/kuusen/kankuu_gaiyou.html`,`https://www.mlit.go.jp/hakusyo/transport/heisei10/index2091/1020914.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E9%96%A2%E8%A5%BF%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF`],[`gyeongju`,`慶州歷史遺址`,`聯合國教科文組織世界遺產中心、南韓國家遺產廳`,[`https://whc.unesco.org/en/list/976`],`南韓國家遺產廳`,`https://www.khs.go.kr/cha/SearchKindOpenapiList.do?pageUnit=5&ccbaMnm1=%EA%B2%BD%EC%A3%BC%20%EB%8C%80%EB%A6%89%EC%9B%90%20%EC%9D%BC%EC%9B%90`],[`bulguksa-seokguram`,`佛國寺與石窟庵`,`聯合國教科文組織世界遺產中心、美國大都會藝術博物館、南韓國家遺產廳`,[`https://whc.unesco.org/en/list/736`,`https://www.metmuseum.org/essays/korean-buddhist-sculpture-5th-9th-century`],`南韓國家遺產廳`,`https://www.khs.go.kr/cha/SearchKindOpenapiList.do?pageUnit=5&ccbaMnm1=%EA%B2%BD%EC%A3%BC%20%EB%B6%88%EA%B5%AD%EC%82%AC`],[`changdeokgung`,`昌德宮`,`南韓國家遺產廳、聯合國教科文組織世界遺產中心`,[`https://royal.khs.go.kr/ENG/contents/E102010000.do`,`https://whc.unesco.org/en/list/816`],`南韓國家遺產廳`,`https://www.khs.go.kr/cha/SearchKindOpenapiList.do?pageUnit=5&ccbaMnm1=%EC%B0%BD%EB%8D%95%EA%B6%81%20%EC%9D%B8%EC%A0%95%EC%A0%84`],[`hwaseong`,`水原華城`,`聯合國教科文組織世界遺產中心、南韓國家遺產廳`,[`https://whc.unesco.org/en/list/817`],`南韓國家遺產廳`,`https://www.khs.go.kr/cha/SearchKindOpenapiList.do?pageUnit=5&ccbaMnm1=%EC%88%98%EC%9B%90%20%ED%99%94%EC%84%B1`],[`haeinsa`,`海印寺藏經板殿`,`聯合國教科文組織世界遺產中心、南韓國家遺產廳`,[`https://whc.unesco.org/en/list/737`],`南韓國家遺產廳`,`https://www.khs.go.kr/cha/SearchKindOpenapiList.do?pageUnit=5&ccbaMnm1=%ED%95%A9%EC%B2%9C%20%ED%95%B4%EC%9D%B8%EC%82%AC%20%EC%9E%A5%EA%B2%BD%ED%8C%90%EC%A0%84`],[`hallasan`,`漢拏山`,`南韓國家地圖集（國土地理資訊院）、南韓國家遺產廳`,[`https://nationalatlas.ngii.go.kr/pages/page_3781.php`],`南韓國家遺產廳`,`https://www.khs.go.kr/cha/SearchKindOpenapiList.do?pageUnit=5&ccbaMnm1=%EB%B0%B1%EB%A1%9D%EB%8B%B4`],[`seongsan`,`城山日出峰`,`聯合國教科文組織世界遺產中心、南韓國家遺產廳`,[`https://whc.unesco.org/en/list/1264`],`南韓國家遺產廳`,`https://www.khs.go.kr/cha/SearchKindOpenapiList.do?pageUnit=5&ccbaMnm1=%EC%9D%BC%EC%B6%9C%EB%B4%89`],[`incheon-airport`,`仁川國際機場`,`仁川機場公司、南韓航空情報手冊`,[`https://www.airport.kr/co_en/4382/subview.do`],`南韓航空情報手冊`,`https://aim.koca.go.kr/eaipPub/Package/2025-07-24/html/eAIP/KR-AD-2.RKSI-en-GB.html`],[`angkor-wat`,`吳哥窟`,`柬埔寨吳哥遺址管理機關（APSARA）、聯合國教科文組織世界遺產中心、泰國詩琳通公主人類學中心「東南亞藝術」資料庫`,[`https://apsaraauthority.gov.kh/angkor-wat/`,`https://whc.unesco.org/en/list/668`],`泰國詩琳通公主人類學中心「東南亞藝術」資料庫`,`https://seaarts.sac.or.th/artwork/856?lang=en`],[`borobudur`,`婆羅浮屠`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/592`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D592`],[`ha-long-bay`,`下龍灣`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/672`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D672`],[`melaka`,`麻六甲`,`聯合國教科文組織世界遺產中心、泰國詩琳通公主人類學中心「東南亞藝術」資料庫`,[`https://whc.unesco.org/en/list/1223`],`泰國詩琳通公主人類學中心「東南亞藝術」資料庫`,`https://seaarts.sac.or.th/artwork/675?lang=en`],[`taj-mahal`,`泰姬瑪哈陵`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/252`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D252`],[`moenjodaro`,`摩亨佐達羅`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/138`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D138`],[`sundarbans`,`孫德爾本斯`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/798`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D798`],[`petra`,`佩特拉`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/326`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D326`],[`persepolis`,`波斯波利斯`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/114`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D114`],[`babylon`,`巴比倫`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/278`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D278`],[`cappadocia`,`卡帕多奇亞`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/357`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D357`],[`samarkand`,`撒馬爾罕`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/603`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D603`],[`giza-pyramids`,`吉薩金字塔`,`埃及觀光與文物部、聯合國教科文組織世界遺產中心`,[`https://egymonuments.gov.eg/archaeological-sites/giza-plateau/`,`https://egymonuments.gov.eg/monuments/the-great-pyramid/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D86`],[`abu-simbel`,`阿布辛貝神殿`,`埃及觀光與文物部、聯合國教科文組織世界遺產中心`,[`https://egymonuments.gov.eg/archaeological-sites/abu-simbel/`,`https://whc.unesco.org/en/activities/172/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D88`],[`victoria-falls`,`維多利亞瀑布`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/509`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D509`],[`serengeti`,`塞倫蓋提國家公園`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/156`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D156`],[`goree`,`戈雷島`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/26`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D26`],[`chichen-itza`,`奇琴伊察`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/483`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D483`],[`machu-picchu`,`馬丘比丘`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/274`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D274`],[`galapagos`,`加拉巴哥群島`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1`],[`iguazu-falls`,`伊瓜蘇瀑布`,`聯合國教科文組織世界遺產中心、阿根廷國家地理院（IGN）內陸水體點圖層`,[`https://whc.unesco.org/en/list/303`],`阿根廷國家地理院（IGN）內陸水體點圖層`,`https://wms.ign.gob.ar/geoserver/ows?service=WFS&version=2.0.0&request=GetFeature&count=60&outputFormat=application/json&srsName=EPSG:4326&typeNames=ign:puntos_de_aguas_continentales_BH180&bbox=-54.50,-25.75,-54.38,-25.62,EPSG:4326`],[`itaipu-dam`,`伊泰普水壩`,`伊泰普水力發電廠官網、巴西國家水務署`,[`https://www.itaipu.gov.br/sala-de-imprensa/perguntas-frequentes`],`巴西國家水務署`,`https://www.snirh.gov.br/arcgis/rest/services/SPR/Aproveitamento_Hidreletrico_AHE/MapServer/0/query?where=UPPER%28AHE_NM%29%20LIKE%20%27%25ITAIPU%25%27&outFields=*&outSR=4326&f=json`],[`easter-island`,`復活節島`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/715`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D715`],[`banff`,`班夫國家公園`,`加拿大公園管理局、聯合國教科文組織世界遺產中心、加拿大地名資料庫`,[`https://parks.canada.ca/lhn-nhs/ab/caveandbasin/culture/heritage-legacy`,`https://whc.unesco.org/en/list/304`],`加拿大地名資料庫`,`https://geogratis.gc.ca/services/geoname/en/geonames.json?q=Banff&num=12`],[`old-quebec`,`魁北克舊城`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/300`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D300`],[`rideau-canal`,`麗都運河`,`聯合國教科文組織世界遺產中心、加拿大地名資料庫`,[`https://whc.unesco.org/en/list/1221`],`加拿大地名資料庫`,`https://geogratis.gc.ca/services/geoname/en/geonames.json?q=Rideau%20Canal&num=8`],[`uluru`,`烏魯汝`,`澳大利亞國家公園署、澳大利亞北領地地名登錄冊`,[`https://uluru.gov.au/discover/highlights/uluru/`,`https://uluru.gov.au/discover/nature/geology/`,`https://uluru.gov.au/discover/culture/uluru-climb-closure/`],`澳大利亞北領地地名登錄冊`,`https://www.ntlis.nt.gov.au/placenames/view.jsp?id=10532`],[`sydney-opera-house`,`雪梨歌劇院`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/166`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D166`],[`milford-sound`,`米佛峽灣`,`聯合國教科文組織世界遺產中心、紐西蘭保育部、國際地質科學聯合會地質遺產網站、紐西蘭地名資料庫`,[`https://whc.unesco.org/en/list/551`,`https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/`,`https://iugs-geoheritage.org/geoheritage_sites/fjords-and-towering-sea-cliffs-of-fiordland/`],`紐西蘭地名資料庫`,`https://gazetteer.linz.govt.nz/places?id=7367`],[`tongariro`,`東加里羅國家公園`,`紐西蘭保育部、聯合國教科文組織世界遺產中心、紐西蘭地質災害監測網（GeoNet）`,[`https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/tongariro-national-park/`,`https://whc.unesco.org/en/list/421`],`紐西蘭地質災害監測網（GeoNet）`,`https://api.geonet.org.nz/volcano/val`],[`jungfrau-aletsch`,`少女峰與阿萊奇冰河`,`少女峰鐵道、聯合國教科文組織世界遺產中心、瑞士聯邦地形測量局`,[`https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/`,`https://whc.unesco.org/en/list/1037`],`瑞士聯邦地形測量局`,`https://api3.geo.admin.ch/rest/services/api/SearchServer?searchText=Grosser%20Aletschgletscher&type=locations&origins=gazetteer&sr=4326&limit=4`],[`geirangerfjord`,`蓋朗厄爾峽灣`,`挪威大百科全書、聯合國教科文組織世界遺產中心、挪威測繪局`,[`https://snl.no/Geirangerfjorden`,`https://whc.unesco.org/en/list/1195`],`挪威測繪局`,`https://ws.geonorge.no/stedsnavn/v1/navn?sok=Geirangerfjorden&treffPerSide=3&utkoordsys=4258`],[`thingvellir`,`辛格韋德利`,`辛格韋德利國家公園、聯合國教科文組織世界遺產中心、冰島測繪機關`,[`https://www.thingvellir.is/en/education/nature/tectonic-movements`,`https://whc.unesco.org/en/list/1152`],`冰島測繪機關`,`https://gis.lmi.is/geoserver/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=IS_50V:ornefni_linur&outputFormat=application/json&srsName=EPSG:4326&bbox=64.2595,-21.1229,64.2600,-21.1225,urn:ogc:def:crs:EPSG::4326`],[`etna`,`埃特納火山`,`聯合國教科文組織世界遺產中心、美國國家海洋暨大氣總署`,[`https://whc.unesco.org/en/list/1427`],`美國國家海洋暨大氣總署`,`https://www.ngdc.noaa.gov/hazel/hazard-service/api/v1/volcanolocs?country=Italy`],[`santorini`,`聖托里尼島`,`美國國家航空暨太空總署、美國國家海洋暨大氣總署`,[`https://science.nasa.gov/earth/earth-observatory/santorinis-hidden-worlds-154523/`],`美國國家海洋暨大氣總署`,`https://www.ngdc.noaa.gov/hazel/hazard-service/api/v1/volcanolocs?country=Greece`],[`giants-causeway`,`巨人堤道`,`聯合國教科文組織世界遺產中心、英國國民信託`,[`https://whc.unesco.org/en/list/369`,`https://www.nationaltrust.org.uk/visit/northern-ireland/giants-causeway/history-of-giants-causeway`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D369`],[`acropolis`,`雅典衛城`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/404`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D404`],[`colosseum`,`羅馬競技場`,`義大利《Treccani》百科全書、聯合國教科文組織世界遺產中心`,[`https://www.treccani.it/enciclopedia/colosseo_(Enciclopedia-Italiana)/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D91`],[`pompeii`,`龐貝古城`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/829`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D829`],[`florence`,`佛羅倫斯（聖母百花大教堂）`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/174`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D174`],[`pisa`,`比薩斜塔`,`比薩大教堂管理處、聯合國教科文組織世界遺產中心`,[`https://www.opapisa.it/en/square-of-miracles/tower/`,`https://whc.unesco.org/en/list/395`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D395`],[`versailles`,`凡爾賽宮`,`凡爾賽宮、聯合國教科文組織世界遺產中心`,[`https://en.chateauversailles.fr/discover/estate/palace`,`https://en.chateauversailles.fr/discover/estate/palace/hall-mirrors`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D83`],[`cologne-cathedral`,`科隆大教堂`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/292`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D292`],[`stonehenge`,`巨石陣`,`英格蘭遺產、聯合國教科文組織世界遺產中心`,[`https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D373`],[`westminster`,`西敏宮（大笨鐘）`,`聯合國教科文組織世界遺產中心、英國國會、英格蘭歷史建築登錄`,[`https://whc.unesco.org/en/list/426`,`https://www.parliament.uk/about/living-heritage/building/palace/big-ben/facts-figures/`],`英格蘭歷史建築登錄`,`https://services-eu1.arcgis.com/ZOdPfBS3aqqDYPUQ/arcgis/rest/services/National_Heritage_List_for_England_NHLE_v02_VIEW/FeatureServer/0/query?where=ListEntry%3D1226284&outFields=ListEntry,Name,Grade,NGR&outSR=4326&f=json`],[`auschwitz`,`奧斯威辛－比克瑙集中營遺址`,`聯合國教科文組織世界遺產中心、奧斯威辛－比克瑙紀念館`,[`https://whc.unesco.org/en/list/31`,`https://www.auschwitz.org/en/history/auschwitz-and-shoah/the-number-of-victims/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D31`],[`kremlin`,`克里姆林宮與紅場`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/545`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D545`],[`alhambra`,`阿爾罕布拉宮`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/314`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D314`],[`sagrada-familia`,`聖家堂`,`聖家堂、聯合國教科文組織世界遺產中心`,[`https://sagradafamilia.org/en/history-of-the-temple`,`https://whc.unesco.org/en/list/320`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D320`],[`eiffel-tower`,`艾菲爾鐵塔`,`艾菲爾鐵塔、法國國家地理研究院`,[`https://www.toureiffel.paris/en/the-monument/history`,`https://www.toureiffel.paris/en/the-monument/key-figures`],`法國國家地理研究院`,`https://data.geopf.fr/geocodage/search?q=tour%20eiffel%20paris&index=poi&limit=3`],[`iron-bridge`,`鐵橋（鐵橋谷）`,`英格蘭遺產、聯合國教科文組織世界遺產中心、英格蘭歷史建築登錄`,[`https://www.english-heritage.org.uk/visit/places/iron-bridge/history/`,`https://whc.unesco.org/en/list/371`],`英格蘭歷史建築登錄`,`https://services-eu1.arcgis.com/ZOdPfBS3aqqDYPUQ/arcgis/rest/services/National_Heritage_List_for_England_NHLE_v02_VIEW/FeatureServer/0/query?where=ListEntry%3D1038659&outFields=ListEntry,Name,Grade,NGR&outSR=4326&f=json`],[`kinderdijk`,`小孩堤防風車群`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/818`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D818`],[`afsluitdijk`,`須德海大堤（阿夫斯魯迪克）`,`荷蘭國家水利署、荷蘭地籍局`,[`https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/100-jaar-zuiderzeewet`,`https://www.rijkswaterstaat.nl/en/projects/iconic-structures/the-afsluitdijk`],`荷蘭地籍局`,`https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?q=Breezanddijk&rows=3&fl=weergavenaam,centroide_ll,type`],[`channel-tunnel`,`英法海底隧道`,`英國土木工程師學會、法國國家地理研究院`,[`https://www.ice.org.uk/what-is-civil-engineering/infrastructure-projects/the-channel-tunnel`],`法國國家地理研究院`,`https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:troncon_de_voie_ferree&OUTPUTFORMAT=application/json&COUNT=1000&SRSNAME=EPSG:4326&BBOX=50.9,1.2,51.15,1.80,urn:ogc:def:crs:EPSG::4326`],[`mecca`,`麥加`,`沙烏地阿拉伯外交部、美國國會圖書館、世界衛生組織東地中海區域辦事處、沙烏地阿拉伯觀光局`,[`https://www.mofa.gov.sa/en/ksa/Pages/default.aspx`,`https://blogs.loc.gov/international-collections/2022/07/the-hajj-to-mecca/`,`https://www.emro.who.int/emhj-volume-25-2019/volume-25-issue-10/health-issues-in-the-hajj-pilgrimage-a-literature-review.html`],`沙烏地阿拉伯觀光局`,`https://www.visitsaudi.com/en/makkah/attractions/al-masjed-al-haram`]],Sy=`${Ma}（學名：${Pa}，plate carrée）`,Cy={reference:`繪製參考`,data:`數據來源`},wy=[`reference`,`data`],Ty={label:`十二年國民基本教育課程綱要 社會領域（國家教育研究院）`,url:`https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf`},Ey={label:`NOAA JetStream〈Global Atmospheric Circulations〉`,url:`https://www.noaa.gov/jetstream/global-circulations`},Dy={label:`美國氣象學會 Glossary of Meteorology〈Hadley cell〉`,url:`https://glossary.ametsoc.org/wiki/hadley-cell/`},Oy={label:`美國氣象學會 Glossary of Meteorology〈intertropical convergence zone〉`,url:`https://glossary.ametsoc.org/wiki/intertropical-convergence-zone/`},ky={label:`美國氣象學會 Glossary of Meteorology〈monsoon〉`,url:`https://glossary.ametsoc.org/wiki/monsoon/`},Ay={text:`西非季風與哈麥丹風：夏季南半球的東南信風越過赤道後轉成西南季風，吹進西非帶來雨季；冬季吹來自撒哈拉沙漠的乾燥東北風（哈麥丹風），西非進入乾季。譯名「哈麥丹風」依國家教育研究院樂詞網。地圖上的西非季風箭頭是依文字描述繪製的示意位置。`,refs:[{label:`美國氣象學會 Glossary of Meteorology〈harmattan〉`,url:`https://glossary.ametsoc.org/wiki/Harmattan`},{label:`Encyclopaedia Britannica〈West African monsoon〉`,url:`https://www.britannica.com/science/West-African-monsoon`},{label:`國家教育研究院樂詞網`,url:`https://terms.naer.edu.tw/`}]},jy={label:`中央氣象署聖嬰專區〈ENSO 簡介〉`,url:`https://climate.cwa.gov.tw/ENSO?subpage=Intro`},My={label:`美國氣象局公告 PNS 26-05：2026 年 2 月 1 日起改用 Relative Oceanic Niño Index`,url:`https://www.weather.gov/media/notification/pdf_2026/pns26-05_Relative_ONI.pdf`},Ny={label:`中央氣象署地震測報中心〈地震百問〉51.何謂板塊運動?`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/52`},Py={label:`中央氣象署地震測報中心〈地震百問〉14.何謂淺層地震、深層地震?`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/14`},Fy=`https://data.gov.tw/license`,Iy=`此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：${Fy}`;function Z(e){return`政府資料開放授權條款第 1 版：${e}。${Iy}`}var Ly=[{id:`ogdl`,title:`政府開放資料`,text:`下面標示「政府資料開放授權條款第 1 版」的資料，各條的授權欄寫出提供機關、年份與資料名稱。${Iy}`,links:[{label:`政府資料開放授權條款－第 1 版`,url:Fy}]},{id:`odbl`,title:`OpenStreetMap 衍生資料`,text:`下列資料檔是由 OpenStreetMap 資料製作的衍生資料庫，依 Open Database License 1.0（https://opendatacommons.org/licenses/odbl/1-0/）提供，不適用本站其他內容的授權：data/rivers/huaihe-osm.json、data/rivers/mekong-source-osm.json、data/rivers/st-lawrence-osm.json、data/timezone/zones-4096.rle、data/timezone/manifest.json、data/human/cn-net.json。地圖資料 © OpenStreetMap contributors。`,links:[{label:`Open Database License 1.0`,url:`https://opendatacommons.org/licenses/odbl/1-0/`},{label:`© OpenStreetMap contributors`,url:`https://www.openstreetmap.org/copyright`}]}],Ry=`https://ittforeducation.github.io/digital-earth/`,zy={label:`CC BY-NC-ND 4.0 授權摘要（中文）`,url:`https://creativecommons.org/licenses/by-nc-nd/4.0/deed.zh-hant`},By=`ittforeducation@gmail.com`,Vy={title:`本站內容的授權`,lead:`數位地球儀由 BRO老師 製作，網站內容與程式碼採用創用 CC 姓名標示─非商業性─禁止改作 4.0 國際（CC BY-NC-ND 4.0）授權。`,items:[{label:`可以`,text:`上課使用；原樣截圖放進講義、學習單、校內考卷、簡報。請註明「數位地球儀（BRO老師）」並附上本站網址${`（${Ry}）`}。`},{label:`另外同意`,text:`教學用途（非商業）可以在截圖上加註箭頭、圈選、編號或文字後發給學生，請保留畫面左下的出處小字。`},{label:`不可以`,text:`拿去賣，或用在收費課程、出版品；把畫面或程式改過之後再公開分享。`},{text:`商業使用或其他用途，請來信 ${By}，或私訊 FB 粉專。`},{text:`地圖上用到的第三方資料照各自的授權，不適用上面的條件，詳見下面每一條的「授權」欄。其中氣候分區色塊、洲別配色與歐亞分界線、褶曲山脈符號位置、臺灣地形名稱位置是依翻轉地理教室圖資繪製，經原作者同意使用，請勿另行轉載；火山資料只限教育、非商業用途；OpenStreetMap 的資料檔依 ODbL 1.0 提供；長江、黃河、恆河、亞馬孫河的流域範圍依 HydroSHEDS 授權，不得單獨取用、散布。`},{text:`字型與程式庫的授權全文見頁尾「程式」一節。`}],links:[zy,{label:By,url:`mailto:${By}`},{label:`FB 粉專`,url:`https://www.facebook.com/share/1FYaBrJNcX/`}]},Hy={"moa-nature-reserve-9933":`農業部林業及自然保育署 2026 自然保留區（自然保留區1152 版）`,"moa-wildlife-refuge-25540":`農業部林業及自然保育署 2026 野生動物保護區（陸域野生動物保護區1141 版、野生動物保護區1112 版）`,"moa-wildlife-habitat-9932":`農業部林業及自然保育署 2026 野生動物重要棲息環境（陸域野生動物重要棲息環境1151 版、野生動物重要棲息環境1112 版）`,"oca-dolphin-habitat-157562":`海洋委員會海洋保育署 2026 中華白海豚野生動物重要棲息環境之圖資（2026 年 12 月取用）`,"moa-nature-protected-24914":`農業部林業及自然保育署 2026 自然保護區（自然保護區1151 版）`,"nps-national-parks-174421":`內政部國家公園署 2026 國家公園地理資訊圖層彙整（各園區範圍圖、計畫圖或分區圖，2026 年 12 月取用）`},Uy=e=>Z(Hy[e]??``),Wy=`同一處的各分區合併成一個範圍，界線簡化（容許依大小約 2～60 公尺），以原圖為準；小卡的面積用公告面積，依農業部林業及自然保育署各保護區頁的「面積」欄（https://www.forest.gov.tw/0007950 起各頁）。`,Gy=[{id:`moa-nature-reserve-9933`,kind:`data`,name:`自然保留區（政府資料開放平臺資料集 9933；自然保留區1152 版）`,provider:`農業部林業及自然保育署`,license:Uy(`moa-nature-reserve-9933`),processing:`「自然保護區域」方塊的自然保留區 22 處：${Wy}澎湖南海玄武岩自然保留區的界線檔裡，東吉嶼、西吉嶼兩塊和島的位置對不上（東吉嶼整片往南南東錯開約 0.5 公里、西吉嶼約一半落在海上；頭巾、鐵砧兩塊位置正確），本站不畫這兩塊，改在兩座島的中心（依內政部國土測繪中心縣市界的島形）標出島名，小卡面積用公告面積（173.5772 公頃）；等官方界線更新後再畫。`,url:`https://data.gov.tw/dataset/9933`},{id:`moa-wildlife-refuge-25540`,kind:`data`,name:`野生動物保護區（政府資料開放平臺資料集 25540；陸域野生動物保護區1141 版，海洋委員會主管的 5 處取同資料集 1112 版）`,provider:`農業部林業及自然保育署`,license:Uy(`moa-wildlife-refuge-25540`),processing:`「自然保護區域」方塊的野生動物保護區 21 處：${Wy}棉花嶼花瓶嶼野生動物保護區的界線檔只有島，海域部分依公告文字（低潮線向海延伸棉花嶼 500 公尺、花瓶嶼 200 公尺）由島形往外推出近似範圍；年份依林業及自然保育署各保護區頁所附的公告文件更正。`,url:`https://data.gov.tw/dataset/25540`},{id:`moa-wildlife-habitat-9932`,kind:`data`,name:`野生動物重要棲息環境（政府資料開放平臺資料集 9932；陸域野生動物重要棲息環境1151 版，海洋委員會主管的 5 處取同資料集 1112 版）`,provider:`農業部林業及自然保育署`,license:Uy(`moa-wildlife-habitat-9932`),processing:`「自然保護區域」方塊的野生動物重要棲息環境 38 處（中華白海豚見下一條）：${Wy}棉花嶼、花瓶嶼兩處的海域部分同上一條，依公告文字往外推出近似範圍；桃園觀新藻礁生態系的界線暫用同名野生動物保護區的界線（公告只有範圍圖，沒有座標）。`,url:`https://data.gov.tw/dataset/9932`},{id:`oca-dolphin-habitat-157562`,kind:`data`,name:`中華白海豚野生動物重要棲息環境之圖資（政府資料開放平臺資料集 157562）`,provider:`海洋委員會海洋保育署`,license:Uy(`oca-dolphin-habitat-157562`),processing:`「自然保護區域」方塊的中華白海豚野生動物重要棲息環境：${Wy}`,url:`https://data.gov.tw/dataset/157562`},{id:`moa-nature-protected-24914`,kind:`data`,name:`自然保護區（政府資料開放平臺資料集 24914；自然保護區1151 版）`,provider:`農業部林業及自然保育署`,license:Uy(`moa-nature-protected-24914`),processing:`「自然保護區域」方塊的自然保護區 5 處：${Wy}`,url:`https://data.gov.tw/dataset/24914`},{id:`nps-national-parks-174421`,kind:`data`,name:`國家公園地理資訊圖層彙整（政府資料開放平臺資料集 174421；各園區範圍圖、計畫圖或分區圖）`,provider:`內政部國家公園署`,license:Uy(`nps-national-parks-174421`),processing:`「自然保護區域」方塊的國家公園 9 處與國家自然公園 1 處：各園區的分區合併成一個範圍（含海域），界線簡化約 60 公尺，面積由簡化後的界線計算，以原圖為準。`,url:`https://data.gov.tw/dataset/174421`}],Ky=[[`kenting`,`墾丁國家公園管理處網站〈地域環境〉`,`內政部國家公園署墾丁國家公園管理處`,`https://www.ktnp.gov.tw/cp.aspx?n=4752B9BC22AAF612`],[`yushan`,`玉山國家公園管理處網站〈關於我們〉`,`內政部國家公園署玉山國家公園管理處`,`https://www.ysnp.gov.tw/StaticPage/AboutUs`],[`yangmingshan`,`陽明山國家公園管理處網站〈園區簡介〉`,`內政部國家公園署陽明山國家公園管理處`,`https://www.ymsnp.gov.tw/ch/sglarticle/park-introduction`],[`taroko`,`太魯閣國家公園管理處網站〈太魯閣峽谷今昔〉〈園區概述〉`,`內政部國家公園署太魯閣國家公園管理處`,`https://www.taroko.gov.tw/ch/sglarticle/taroko-gorge-past-and-present`],[`shei-pa`,`雪霸國家公園管理處網站〈認識雪霸〉`,`內政部國家公園署雪霸國家公園管理處`,`https://www.spnp.gov.tw/ch/titlelist/about-shei-pa?tab=135`],[`kinmen`,`金門國家公園管理處網站〈管理處簡介〉〈認識金門〉`,`內政部國家公園署金門國家公園管理處`,`https://www.kmnp.gov.tw/ch/titlelist/office-introduction`],[`dongsha`,`東沙環礁國家公園網站〈簡介〉`,`海洋委員會海洋國家公園管理處`,`https://dongsha.marine.gov.tw/zh_tw/about/intro`],[`taijiang`,`台江國家公園管理處網站〈成立沿革〉`,`內政部國家公園署台江國家公園管理處`,`https://www.tjnp.gov.tw/ch/sglarticle/establishment-history`],[`south-penghu`,`澎湖南方四島國家公園網站〈簡介〉`,`海洋委員會海洋國家公園管理處`,`https://southpenghu.marine.gov.tw/zh_tw/about/intro`],[`shoushan`,`內政部國家公園署〈國家(自然)公園景點介紹：壽山國家自然公園〉`,`內政部國家公園署`,`https://www.nps.gov.tw/ch/tgos/parkintro/%E5%A3%BD%E5%B1%B1%E5%9C%8B%E5%AE%B6%E8%87%AA%E7%84%B6%E5%85%AC%E5%9C%92?label=markers&id=43`]].map(([e,t,n,r])=>({id:`park-site-${e}`,kind:`reference`,name:t,provider:n,license:`使用條件見原網站`,processing:`「自然保護區域」方塊的國家（自然）公園小卡：特色與延伸說明依此頁內容改寫，數字照原頁。`,url:r})),qy={id:`ey-national-parks-intro`,kind:`reference`,name:`行政院國情簡介〈國家公園簡介〉`,provider:`行政院`,license:`使用條件見原網站`,processing:`國家（自然）公園小卡的成立年（民國年換算成西元）。`,url:`https://www.ey.gov.tw/state/4447F4A951A1EC45/dc08391a-c57c-4cf7-af9a-cc0d9e4ebb1c`},Q=`只取事實，文字由本站改寫，圖文不複製；使用條件見原網站`,Jy=[[`islands`,`鄉鎮市區界線（TWD97 經緯度）（澎湖六座島的標記點）`,`內政部國土測繪中心`,`內政部國土測繪中心 2025 鄉鎮市區界線（TWD97 經緯度）1140318 版`,`澎湖縣卡與澎湖南方四島國家公園、台江國家公園卡的標記點：虎井嶼、東吉嶼、西吉嶼、東嶼坪嶼、西嶼坪嶼、鐵砧，取界線裡各島的面積重心（本站計算）。`,`https://data.gov.tw/dataset/7441`],[`stations`,`臺鐵車站、高鐵車站（標記點）`,`內政部國土測繪中心`,`內政部國土測繪中心 2026 臺鐵車站 1151110 版；內政部國土測繪中心 2021 高鐵車站 1101208 版`,`嘉義市卡的嘉義車站（阿里山林業鐵路起點）、新竹縣卡的高鐵新竹站（高鐵車站是資料集 73225）。`,`https://data.gov.tw/dataset/73226`],[`edu`,`查詢文教設施（政府資料開放平臺資料集 139251）`,`內政部國土測繪中心`,`內政部國土測繪中心 2026 查詢文教設施（2026 年 12 月 24 日查詢）`,`新竹市卡的標記點：科學園區以園區內的科學園區探索館、陽明交通大學以光復校區、清華大學以校本部的設施點為代表。`,`https://data.gov.tw/dataset/139251`],[`bus`,`查詢工商設施（政府資料開放平臺資料集 139249）`,`內政部國土測繪中心`,`內政部國土測繪中心 2026 查詢工商設施（2026 年 12 月 24 日查詢）`,`新竹市卡的工業技術研究院（中興院區）。`,`https://data.gov.tw/dataset/139249`],[`industrial-park`,`園管局各產業園區範圍圖（政府資料開放平臺資料集 25598）`,`經濟部產業園區管理局`,`經濟部產業園區管理局 2026 園管局各產業園區範圍圖`,`雲林縣卡的離島式基礎工業區：取「雲林離島式基礎產業園區」範圍的面積重心（本站計算）。`,`https://data.gov.tw/dataset/25598`],[`tad`,`景點 - 觀光資訊資料庫（政府資料開放平臺資料集 7777）`,`交通部觀光署`,`交通部觀光署 2026 景點 - 觀光資訊資料庫（2026 年 12 月 24 日版）`,`臺南市卡的七股潟湖、花蓮縣卡與太魯閣國家公園卡的太魯閣峽谷（以九曲洞為代表點）、太魯閣國家公園卡的清水斷崖。只取經緯度。`,`https://data.gov.tw/dataset/7777`],[`ports`,`〈港區介紹〉〈港口資訊〉的港口位置`,`臺灣港務股份有限公司（基隆港務分公司、總公司）`,`臺灣港務股份有限公司 2026 〈港區介紹〉〈港口資訊〉`,`基隆市卡的基隆港、高雄市卡的高雄港（第一港口），度分秒換算成度。`,`https://www.twport.com.tw/business/PortInfo?a=512`],[`luermen`,`地名資訊服務網：地名「鹿耳門天后宮」「赤崁樓」「古寧頭戰史館」「八通關古道」「東海大學」「北回歸線標誌」`,`內政部`,`內政部 2026 地名資訊服務網`,`台江國家公園卡的鹿耳門（以鹿耳門天后宮為代表點）、臺南市卡的赤崁樓、金門縣卡與金門國家公園卡的古寧頭（以古寧頭戰史館為代表點）、玉山國家公園卡的八通關古道（取園區內的一點）、臺中市卡的東海大學、嘉義縣卡的北回歸線標誌。`,`https://gn.moi.gov.tw/GeoNames/geoNameSearch`],[`heritage`,`文資局古蹟（政府資料開放平臺資料集 6246）`,`文化部文化資產局`,`文化部文化資產局 2026 文資局古蹟`,`臺南市卡的安平古堡：取國定古蹟「熱蘭遮堡遺構」的點。`,`https://data.gov.tw/dataset/6246`]].map(([e,t,n,r,i,a])=>({id:`tw-points-${e}`,kind:`data`,name:t,provider:n,license:Z(r),processing:i,url:a})),Yy=[[`tw-point-cck`,`《臺北飛航情報區飛航指南》RCMQ AD 2.2（臺中／清泉崗的機場參考點）`,`交通部民用航空局`,Q,`臺中市卡的標記點：清泉崗機場的位置，度分秒換算成度。`,`https://ais.caa.gov.tw/eaip/AIRAC%20AIP%20AMDT%2006-26_2026_12_24/index.html`],[`tw-zeelandia`,`國家文化資產網：國定古蹟「熱蘭遮堡遺構」`,`文化部文化資產局`,Q,`臺南市卡：安平古堡的國定古蹟名稱。`,`https://nchdb.boch.gov.tw/assets/overview/monument/20230901000001`],[`tw-county-ntpc-rivers`,`新北市市管河川一覽表`,`新北市政府水利局`,Q,`新北市卡：雙溪與北海岸的溪流直接出海。`,`https://www.wrs.ntpc.gov.tw/uploaddowndoc?file=govdata/202404231046160.pdf&filedisplay=%E6%96%B0%E5%8C%97%E5%B8%82%E5%B8%82%E7%AE%A1%E6%B2%B3%E5%B7%9D%E4%B8%80%E8%A6%BD%E8%A1%A8(%E8%B5%B7%E8%A8%96%E9%BB%9E).pdf&flag=doc`],[`tw-county-taitung`,`縣府網站：臺東縣的地理位置`,`臺東縣政府`,Q,`臺東縣卡：海岸線長度。`,`https://www.taitung.gov.tw/cp.aspx?n=13346`],[`tw-county-babao`,`八堡圳`,`農業部農田水利署`,Q,`彰化縣卡：八堡圳灌溉的範圍。`,`https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=449&p=1&listid=109`],[`tw-park-luoshan`,`南區氣象服務網〈恆春風小子〉`,`交通部中央氣象署`,Q,`墾丁國家公園小卡：落山風的成因。`,`https://south.cwa.gov.tw/inner/eOxa1573529542SKMI`],[`tw-fish-fae`,`食農教育資訊整合平臺〈宜蘭縣蘇澳鎮鯖魚〉、澎湖〈康氏馬加鰆〉（土魠魚）`,`農業部`,Q,`宜蘭縣卡：黑潮帶來的洄游魚與南方澳；澎湖縣卡：冬天南下的土魠魚。`,`https://fae.moa.gov.tw/map/food_item.php?type=AS02&id=185&local_id=186`],[`tw-fish-tad`,`臺灣觀光資訊網：東部海岸賞鯨豚`,`交通部觀光署`,Q,`花蓮縣卡：黑潮帶來洄游魚類、鯨豚聚集，石梯漁港是賞鯨地點之一。`,`https://www.taiwan.net.tw/m1.aspx?sNo=0042277`],[`tw-fish-oca`,`新聞稿（2023 年 6 月 28 日）：臺灣東部海域的鯨豚`,`海洋委員會海洋保育署`,Q,`花蓮縣卡：黑潮帶來魚群，適合鯨豚覓食；花蓮海域常見的海豚種類。`,`https://www.oca.gov.tw/ch/home.jsp?id=14&parentpath=0,2&mcustomize=news_view.jsp&dataserno=202306280002`],[`tw-fish-oac-kids`,`兒童網：各海域常見的鯨豚`,`海洋委員會`,Q,`宜蘭縣卡：宜蘭海域以飛旋海豚為主。`,`https://event.oac.gov.tw/kids/home.jsp?id=69&parentpath=0%2C6`],[`tw-fish-taitung`,`縣府新聞（2021 年 4 月 27 日）：蘭嶼飛魚季`,`臺東縣政府`,Q,`臺東縣卡：飛魚隨黑潮洄游到蘭嶼海域，飛魚季開始。`,`https://www.taitung.gov.tw/News_Content.aspx?n=13370&s=99740`],[`tw-fish-fa`,`〈東海岸旗魚季〉〈屏東黑鮪魚文化觀光季〉`,`農業部漁業署`,Q,`臺東縣卡：秋冬隨黑潮洄游的旗魚與新港漁港；屏東縣卡：東港的黑鮪魚（網址：https://www.moa.gov.tw/ws.php?id=2504732 ）。`,`https://www.moa.gov.tw/ws.php?id=2505780`],[`tw-fish-tfrin`,`電子報〈談近年太平洋黑鮪的產卵場研究〉`,`農業部水產試驗所`,Q,`屏東縣卡：黑鮪魚 4 到 6 月在臺灣東部等海域產卵。`,`https://www.tfrin.gov.tw/theme_data.php?theme=epaper_data&sub_theme=E&id=283`],[`tw-fish-kmweb`,`農業知識入口網所載《大自然》148 期〈澎湖海草床現況〉`,`農業部（農業知識入口網）`,Q,`澎湖縣卡：夏季的暖水、冬季中國沿岸流帶來的冷水，與匯集的海洋生物。`,`https://kmweb.moa.gov.tw/subject/subject.php?id=64740`]].map(([e,t,n,r,i,a])=>({id:e,kind:`reference`,name:t,provider:n,license:r,processing:i,url:a})),Xy=[{id:`transverse-mercator`,kind:`reference`,name:`橫麥卡托投影與 UTM：性質、正反算公式、分帶`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395，第 8 節 Transverse Mercator Projection，頁 48–64`,license:`—（數學方法；美國政府出版品）`,processing:`地圖用球體公式，中央經線東經 121 度，只畫到離中央經線 82 度。讀座標用橢球體公式；先由畫面量出一個像素對應幾公尺，座標再進位到不小於它的 100、1,000 或 10,000 公尺。UTM 第 51 帶畫東經 120～126 度、南緯 80 度到北緯 84 度；二度分帶的色帶南北範圍畫成和它相同，只表示寬度。`,url:`https://doi.org/10.3133/pp1395`},{id:`tw-survey-rules`,kind:`reference`,name:`《基本測量實施規則》第 6 條（二度分帶的中央經線、原點與尺度比）`,provider:`內政部；全國法規資料庫`,license:`—（法規條文）`,processing:`臺灣本島用東經 121 度，澎湖、金門、馬祖用東經 119 度；中央經線尺度比 0.9999，橫座標加 250,000 公尺。`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060096`},{id:`tw-datum-terms`,kind:`reference`,name:`常用測繪名詞（大地基準、TWD67、TWD97、二度分帶）`,provider:`內政部國土測繪中心`,license:`—（只引用事實）`,processing:`說明卡的大地基準說明。`,url:`https://www.nlsc.gov.tw/News_toggle2.aspx?n=1538&sms=9699`},{id:`wgs84-datum`,kind:`reference`,name:`WGS84`,provider:`NOAA National Geodetic Survey〈Datums and Reference Frames〉`,license:`—（只引用事實）`,processing:`說明卡與讀座標小框的 WGS84 說明。`,url:`https://geodesy.noaa.gov/datums/`},{id:`twd67-97-params`,kind:`reference`,name:`〈大地坐標轉換程式〉（TWD67 與 TWD97 二度分帶的四參數換算式）`,provider:`國立成功大學水工試驗所`,license:`—（只引用公式與係數）`,processing:`讀座標小框選 TWD67 時用這組式子換算；原頁註明只適用臺灣本島、最大誤差約 2 公尺，所以離島不換算。`,url:`http://gis.thl.ncku.edu.tw/coordtrans/coordtrans.aspx`},{id:`twd67-97-check`,kind:`reference`,name:`〈以 e-GNSS 即時動態定位系統及坐標轉換方式精進臺灣省國有林班地複丈作業之研究〉（民國 106 年）`,provider:`內政部國土測繪中心自行研究報告，表 2-6-1～2-6-5`,license:`—（只引用事實）`,processing:`用表中同時有 TWD67 座標與 TWD97 實測座標的點，驗算上一筆的換算式。`,url:`https://ws.moi.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvT2xkRmlsZV9OTFNDL3VwbG9hZGZpbGUvQlI3Mjk5OTMucGRm&n=QlI3Mjk5OTMucGRm&icon=..pdf`},{id:`twd97-wgs84`,kind:`reference`,name:`TWD97 to WGS 84 (1)（EPSG:3830）`,provider:`IOGP，EPSG Geodetic Parameter Dataset`,license:`—（只引用事實）`,processing:`讀座標時，TWD97 與 WGS84 用同一組經緯度；兩者相差約 1 公尺以內，比讀數的進位小得多。`,url:`https://epsg.org/transformation_3830/TWD97-to-WGS-84-1.html`},{id:`twd97-2010`,kind:`reference`,name:`〈臺灣大地基準之一九九七坐標系統2010年成果〉`,provider:`林文勇、劉至忠、劉正倫；內政部國土測繪中心`,license:`—（只引用事實）`,processing:`說明卡：TWD97[2010] 與原本 TWD97 的座標差（表 4、表 5）。`,url:`https://ws.moi.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvT2xkRmlsZV9OTFNDL3VwbG9hZGZpbGUvNDg0ODQ5Ny5wZGY%3D&n=NDg0ODQ5Ny5wZGY%3D&icon=..pdf`},{id:`twd97-2020`,kind:`reference`,name:`〈基本測量2020年成果說明〉`,provider:`內政部國土測繪中心`,license:`—（只引用事實）`,processing:`說明卡：TWD97[2010]、TWD97[2020] 的公告與座標系統定義。`,url:`https://ws.moi.gov.tw/001/Upload/OldFile_NLSC/up_page/file/%E6%8E%A7%E5%88%B6%E6%B8%AC%E9%87%8F%E8%AA%B2/%E5%9F%BA%E6%9C%AC%E6%B8%AC%E9%87%8F2020%E5%B9%B4%E6%88%90%E6%9E%9C%E8%AA%AA%E6%98%8E.pdf`},{id:`tw-coordinate-history`,kind:`reference`,name:`Coordinate System（臺灣的四種座標系統）`,provider:`內政部國土測繪中心英文網站`,license:`—（只引用事實）`,processing:`說明卡：地籍座標系統、陸地測量系統、民國 59 年的「臺灣省三角點成果表」；TWD67 的橢球參數。`,url:`https://www.nlsc.gov.tw/en/cp.aspx?n=2122`},{id:`tw-triangulation-origin`,kind:`reference`,name:`〈日治時期大正年間台灣三角點(連絡)測量成果表簡介〉`,provider:`中央研究院人社中心地理資訊科學研究專題中心`,license:`—（只引用事實）`,processing:`說明卡：地籍三角點的原點在臺中公園，陸地測量部的原點在埔里虎子山。`,url:`https://gis.rchss.sinica.edu.tw/mapclub_20221207/`}],Zy={id:`glim-rocks`,kind:`data`,name:`Global Lithological Map Database v1.0 (gridded to 0.5° spatial resolution)（全球岩性圖，0.5 度網格）`,provider:`Hartmann, Jens; Moosdorf, Nils (2012), PANGAEA, https://doi.org/10.1594/PANGAEA.788537 ；Supplement to: Hartmann, J; Moosdorf, N (2012): The new global lithological map database GLiM: A representation of rock properties at the Earth surface. Geochemistry, Geophysics, Geosystems, 13, Q12004, https://doi.org/10.1029/2012GC004370`,license:`CC BY 3.0（https://creativecommons.org/licenses/by/3.0/ ）`,processing:`本站把原資料的 16 類歸併成火成岩（深成岩、火山岩與火山碎屑岩）、沉積岩、變質岩、鬆散沉積物、冰原與冰川，水體與無資料的地方不上色；海岸補格後依本站海岸線裁切。資料格子約 55 公里，交界經過平滑，只能看大範圍分布；放大後臺灣改用地質調查及礦業管理中心的地層資料，金門不用這份資料上色。`,url:`https://doi.org/10.1594/PANGAEA.788537`},Qy={id:`tw-rocks`,kind:`data`,name:`二十五萬分之一地層（臺灣本島、澎湖與鄰近島嶼）、五萬分之一地層（金門）`,provider:`經濟部地質調查及礦業管理中心「地質雲」`,license:Z(`經濟部地質調查及礦業管理中心 2026 二十五萬分之一地層、五萬分之一地層（地質雲，2026 年 12 月 25 日下載；原資料未寫年份）`)+`（授權依該中心開放宣告與平臺說明推定，未經逐項確認）`,processing:`本站依岩性把地層歸併成火成岩、沉積岩、變質岩、鬆散沉積物，非原機關分類；再轉成每格 0.0025 度（約 270 公尺）的網格，界線位置誤差最多約半格。含火山碎屑岩的地層（例如海岸山脈的都巒山層）歸火成岩；雪山山脈與中央山脈的硬頁岩、板岩，以及雪山山脈的大桶山層，屬輕度變質，歸變質岩。金門的紅土礫石層由河道堆積的紅土與礫石組成，依沒有膠結成岩歸鬆散沉積物。澳底層、夾在大桶山層與廬山層裡的火山岩，現有資料無法確定類別，圖例列為未分類，不上色；水體與沒有資料的地方也不上色。馬祖沒有這份地層資料，十個島（南竿、北竿、大坵、小坵、高登、亮島、東莒、西莒、東引、西引）依文獻描述整島歸火成岩，不是地質圖；島形取自內政部國土測繪中心的縣市界，其他小島不上色。`,url:`https://www.geologycloud.tw/geohome/DataService/swagger/api`},$y={text:`臺灣的海岸類型：依國中地理的分類，把本島海岸分成岬灣海岸、沙岸、斷層海岸、珊瑚礁海岸四類（108 課綱社會領域地Ab-Ⅳ-1 地形與海岸的分類）。各段的起訖依課本與政府機關的敘述；三貂角到頭城一段，本站依課本與水利署的統計歸為沙岸，東北角及宜蘭海岸國家風景區管理處與內政部的敘述則稱為斷層海岸；恆春半島東側的起點，本站依課本與國立海洋生物博物館的敘述取旭海，內政部的敘述寫到九棚。同一段海岸實際上常混有不同的地形，分色只表示主要的類型。`,refs:[Ty]},eb=[{id:`coast-types-line`,kind:`data`,name:`臺灣本島的海岸線（「海岸類型」圖層的線）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 2025 直轄市、縣市界線（TWD97 經緯度）1140318 版`),processing:`本站由直轄市、縣市界線取出本島的海岸線（容許約 5 公尺的簡化），依五個分界點（淡水河口、三貂角、蘇澳、旭海、楓港）切成五段，各段依類型上色。離島不上色。`,url:`https://data.gov.tw/dataset/7441`},{id:`coast-types-necoast`,kind:`reference`,name:`東北角及宜蘭海岸國家風景區觀光資訊網〈地質〉`,provider:`交通部觀光署東北角及宜蘭海岸國家風景區管理處`,license:Q,processing:`「海岸類型」圖層：三貂角以北、三貂角到頭城、頭城到蘇澳三段海岸的敘述。`,url:`https://www.necoast-nsa.gov.tw/Articles.aspx?a=109&l=1`},{id:`coast-types-nmmba`,kind:`reference`,name:`〈海岸水域生態環境〉珊瑚礁海岸`,provider:`國立海洋生物博物館`,license:Q,processing:`「海岸類型」圖層：珊瑚礁海岸主要分布在楓港到旭海之間。`,url:`https://www.nmmba.gov.tw/cp.aspx?n=5efaf2d5eb3360fd&s=B5AA7A1B1368C356`},{id:`coast-types-lym`,kind:`reference`,name:`蘭陽博物館電子報第 20 期〈宜蘭多樣的海岸地形與特殊地理景觀〉`,provider:`宜蘭縣立蘭陽博物館`,license:Q,processing:`「海岸類型」圖層：斷層海岸名稱的由來（岩岸有斷層經過，海岸線平直），以及離水海岸的定義。`,url:`https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/fdeb53bf-0f5b-11ea-8482-2760f1289ae7/`},{id:`coast-types-forest`,kind:`reference`,name:`臺灣地景保育網《地景保育通訊》：西南海岸的地形特色、恆春半島與小琉球的地景`,provider:`農業部林業及自然保育署`,license:Q,processing:`「海岸類型」圖層：西部海岸屬於離水海岸、恆春的珊瑚礁海岸以裙礁為主（第二份網址：https://landscape.forest.gov.tw/Front/LandscapeNews/communication/Periodicals.aspx?id=7KShBTi6PLM=&Cn=36&Sn=282 ）。`,url:`https://landscape.forest.gov.tw/Front/LandscapeNews/communication/Periodicals.aspx?id=7KShBTi6PLM=&Cn=40&Sn=315`},{id:`coast-types-kmweb`,kind:`reference`,name:`農業知識入口網珊瑚礁主題館〈珊瑚礁的型態〉`,provider:`農業部`,license:Q,processing:`「海岸類型」圖層：裙礁的定義。`,url:`https://kmweb.moa.gov.tw/subject/subject.php?id=29882`},{id:`coast-types-nlma`,kind:`reference`,name:`《整體海岸管理計畫第一次通盤檢討（草案）》（2021 年 1 月）與《永續海岸推動實施服務團及海岸環境風貌評選總結報告書》第三章`,provider:`內政部（國土管理署網站）`,license:Q,processing:`「海岸類型」圖層：淡水河口到三貂角、三貂角到頭城、頭城到北方澳、北方澳以南、二仁溪口到楓港、恆春半島各段海岸的類型，以及說明卡的清水斷崖、福隆與九棚沙丘（第二份網址：https://www.nlma.gov.tw/uploads/files/b2573f83558840aa9e4ba9023fec5bdc.pdf ）。`,url:`https://www.nlma.gov.tw/uploads/files/9d30feafb695abc9d4ff2a017f05da21.pdf`},{id:`coast-types-eland`,kind:`reference`,name:`〈宜蘭好山水〉`,provider:`宜蘭縣政府`,license:Q,processing:`「海岸類型」圖層：宜蘭沖積海岸的起訖（頭城烏石港到北方澳）與泥沙的來源。`,url:`https://www.e-land.gov.tw/cp.aspx?n=14744`}],tb={text:`中國地勢的三級階梯：各級的平均高度與主要地形依國中地理課本的寫法（約 4,000 公尺、約 1,500 公尺、約 1,000 公尺以下）；分界山脈依《中華人民共和國年鑑》的地形說明（第一、二級以崑崙、阿爾金、祁連、橫斷山脈的北緣與東緣為界，第二、三級以大興安嶺、太行、伏牛、巫山、雪峰山的東麓為界）；「最高、次高、最低階梯」是國中地理課本的名稱。`,refs:[Ty,{label:`中國政府網〈地形〉（來源：中華人民共和國年鑑）`,url:`https://www.gov.cn/guoqing/2005-09/13/content_2582624.htm`}]},nb={id:`noaa-oisst-ssta`,kind:`data`,name:`海溫距平：2013 年 11 月（正常年的例子）、2026 年 11 月（聖嬰的例子）、2010 年 11 月（反聖嬰的例子）、2020 年 11 月（反聖嬰的另一個例子）（「海溫距平」圖層；相對 1991–2020 年同月平均）`,provider:`NOAA/NCEI 1/4 Degree Daily OISST Version 2.1，NOAA PSL 整理的月平均與長期平均；data provided by the NOAA PSL, Boulder, Colorado, USA, from their website at https://psl.noaa.gov`,license:`公眾領域（NOAA PSL 網站聲明；請致謝 NOAA PSL）`,processing:`本站用四個年月各自的平均海溫減去 1991–2020 年 11 月平均，由 0.25 度簡化成 1 度格網並分成 9 級上色；疑似海冰的範圍依海溫推估，蓋成灰色，五大湖與裏海不上色。不是 NOAA 官方產品，不代表 NOAA 認可本站。年份依 NOAA 氣候預報中心的海洋聖嬰指標（ONI）季別表挑選：2010 年與 2020 年秋冬都列為反聖嬰，2013 年各季都不屬於聖嬰或反聖嬰。引用文獻：Huang, B., et al., 2021: Improvements of the Daily Optimum Interpolation Sea Surface Temperature (DOISST) Version 2.1. J. Climate, 34, 2923-2939. doi:10.1175/JCLI-D-20-0166.1`,url:`https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.highres.html`},rb={id:`china-steps`,kind:`data`,name:`中國地勢三級階梯分區（「地勢階梯」圖層的範圍與界線）`,provider:`本站計算；高程：NOAA NCEI ETOPO 2022；國界：Natural Earth 1:50m`,license:`ETOPO 2022：CC0 1.0；Natural Earth：公眾領域`,processing:`本站把高程平滑後，沿上述山脈找坡度最大的地方連成兩條界線，再用界線把陸地範圍切成三級。階梯之間其實是一段過渡的山坡，線的位置是示意，換一種平滑程度通常會差幾公里到三十公里，少數地方更多。雪峰山以南沒有文字依據的一段，沿雲貴高原東南側的邊坡延伸到國界。範圍不含臺灣，國界畫法和本站其他地圖相同。`,url:`https://doi.org/10.25921/fd45-gt74`},ib={text:`中國氣候界線：採國中地理課本判讀中國氣候的門檻——最暖月 20 °C 分出高地氣候，最冷月 0 °C 與秦嶺—淮河一線分溫帶與副熱帶季風，年降水量 500、250 毫米分出乾燥氣候與沙漠、草原。500、250 毫米和美國地質調查所引用的 Meigs（1953）相同：年降水量 250～500 毫米是半乾燥地區，不到 250 毫米是乾燥地區。秦嶺—淮河一線大致和年降水量 750 毫米的等雨量線重疊，也是課本的寫法。中國的政府與氣象資料、學術文獻多用 800、400、200 毫米等降水量線劃分乾濕地區，其中 800 毫米線也當作南方和北方的分界；鄭景雲等（2010）的氣候區劃以乾燥度為主、雨量為輔，半乾旱地區的年降水量上限是 400～500 毫米、下限是 200～250 毫米。這些和課本的門檻不完全相同，本站照課本。北回歸線當作副熱帶與熱帶季風的大致分界，是教學上的用法；同一份區劃把熱帶的北界畫在更南的雷州半島附近。`,refs:[Ty,{label:`美國地質調查所（USGS）〈What Is a Desert?〉（引用 Meigs，1953）`,url:`https://pubs.usgs.gov/gip/deserts/what/`},{label:`鄭景雲、尹雲鶴、李炳元（2010）〈中國氣候區劃新方案〉，《地理學報》65(1)，3–12`,url:`https://www.geog.com.cn/CN/PDF/10.11821/xb201001002`},{label:`中國氣象報〈天氣圖上的那些「線」〉（中國氣象局網站）`,url:`https://www.cma.gov.cn/2011xwzx/2011xqxxw/2011xqxyw/202110/t20211030_4071967.html`},{label:`〈基於植被動態的黃土高原生態地理分區〉（2015），《地理研究》34(9)`,url:`https://www.dlyj.ac.cn/article/2015/1000-0585/1000-0585-34-9-1643.shtml`},{label:`〈氣候〉（來源：中國政府網）`,url:`https://big5.locpg.gov.cn/gate/big5/www.locpg.gov.cn/zggq/2014-01/04/c_125956314.htm`}]},ab={id:`china-climate-lines`,kind:`data`,name:`中國氣候界線（「氣候界線」圖層）`,provider:`本站計算；年降水量：GPCC；平均氣溫：GHCN_CAMS（NOAA PSL）；高程：NOAA NCEI ETOPO 2022；國界：Natural Earth 1:50m；淮河：© OpenStreetMap contributors`,license:`GPCC：CC BY 4.0；GHCN_CAMS：無使用限制（請求顯名）；ETOPO 2022：CC0 1.0；Natural Earth：公眾領域；淮河河道：ODbL 1.0（另成一檔）`,processing:`等值線取本站「年降水量」「平均氣溫」圖層同一份線（1991–2020 年平均），只留中國範圍內最長的一段，高山與盆地的零星小圈、東北山地的七月 20 °C 線沒有畫。秦嶺段沿高程資料的山脊定線，接到淮河源頭；淮河畫到洪澤湖為止。一月 18 °C 線在中國範圍內沒有可畫的一段，所以沒有畫（海南島的格網一月均溫都在 18 °C 以上）。線的位置是示意，換年代或換資料都會移動。範圍不含臺灣。`,url:`https://doi.org/10.5676/DWD_GPCC/CLIM_M_V2022_025`},ob={text:`臺灣周邊島嶼的成因：依國中地理的分類，分成火山島、珊瑚礁島、大陸島三類（108 課綱社會領域地Ab-Ⅳ-1 地形與海岸的分類）。各島的歸類再與政府機關、博物館和地質調查的敘述核對。同一座島或同一群島可能不只一種岩石或成因，分色只表示主要的類型。`,refs:[Ty]},sb=[{id:`island-types-points`,kind:`data`,name:`臺灣周邊島嶼的位置與縮圖的形狀（「島嶼成因」圖層）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 2025 直轄市、縣市界線（TWD97 經緯度）1140318 版`),processing:`本站由直轄市、縣市界線與鄉鎮市區界線取出各島的位置（名稱放置點或外框中心）；縮圖直接畫界線裡的島，外框加粗，各縮圖的比例不同。`,url:`https://data.gov.tw/dataset/7441`},...[[`nlma`,`《整體海岸管理計畫第一次通盤檢討（草案）》（2021 年 1 月）與《永續海岸推動實施服務團及海岸環境風貌評選總結報告書》第三章`,`內政部（國土管理署網站）`,`龜山島、綠島、蘭嶼、琉球嶼的成因，以及說明卡裡綠島和蘭嶼的珊瑚礁（第二份網址：https://www.nlma.gov.tw/uploads/files/b2573f83558840aa9e4ba9023fec5bdc.pdf ）。`,`https://www.nlma.gov.tw/uploads/files/9d30feafb695abc9d4ff2a017f05da21.pdf`],[`necoast`,`東北角及宜蘭海岸國家風景區觀光資訊網〈地質〉`,`交通部觀光署東北角及宜蘭海岸國家風景區管理處`,`龜山島是火山島、仍有火山活動。`,`https://www.necoast-nsa.gov.tw/Articles.aspx?a=109&l=1`],[`nmns-penghu`,`〈澎湖低平火山口地質地形自然景觀登錄〉，《館訊》第 272 期`,`國立自然科學博物館（莊文星）`,`澎湖群島除花嶼外由玄武岩構成。`,`https://libknowledge.nmns.edu.tw/nmns/lib/PDF/99/272/a-5.pdf`],[`north`,`〈彭佳嶼、棉花嶼、花瓶嶼及基隆嶼之地質與地形資源〉摘要，《國家公園學報》19(4)，46–64（2009）`,`何恭算、王士偉、戴昌鳳`,`北方四座島嶼的火山地形與岩石。`,`https://tpl.ncl.edu.tw/NclService/JournalContentDetail?SysId=A10013495`],[`nmmst`,`〈基隆嶼〉的成因說明`,`國立海洋科技博物館`,`基隆嶼：岩漿在接近地表處冷卻，後來露出海面的說法。`,`https://mscloud.nmmst.gov.tw/chhtml/opencontenttab.aspx?tdid=126`],[`gsmma`,`104 年度業務成果發表會手冊（北方三島、烏坵地區）與《五萬分之一臺灣地質圖說明書 金門地區》`,`經濟部中央地質調查所（今地質調查及礦業管理中心）`,`彭佳嶼、棉花嶼、花瓶嶼的火山活動，烏坵與金門的岩石（第二份網址：https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=%2F2011%2F20110273%2F0001.pdf ）。`,`https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=%2F2016%2F201616581%2Ff1592533009640.pdf`],[`mofa`,`〈釣魚臺列嶼是中華民國的固有領土〉`,`中華民國外交部（維基文庫轉載）`,`釣魚臺列嶼的地質敘述。`,`https://zh.wikisource.org/wiki/%E9%87%A3%E9%AD%9A%E8%87%BA%E5%88%97%E5%B6%BC%E6%98%AF%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E7%9A%84%E5%9B%BA%E6%9C%89%E9%A0%98%E5%9C%9F`],[`lym`,`蘭陽博物館電子報第 163 期（釣魚臺列嶼的地質）`,`宜蘭縣立蘭陽博物館`,`釣魚臺列嶼各島的岩石。`,`https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/b09ec000-e822-11ee-a1c3-2760f1289ae7/`],[`landscape`,`自然地景資訊〈琉球嶼〉`,`農業部林業及自然保育署`,`琉球嶼的泥岩、石灰岩與地殼抬升。`,`https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=19`],[`cga`,`〈東沙群島〉`,`海洋委員會海巡署`,`東沙島的珊瑚礁與珊瑚沙。`,`https://www.cga.gov.tw/GipOpen/wSite/public/Attachment/f1259488338492.pdf`],[`nmns-taiping`,`〈重返太平島〉`,`國立自然科學博物館（宮守業）`,`太平島的珊瑚礁基底。`,`https://epub.nmns.edu.tw/i377-1/`],[`forest-matsu`,`〈馬祖地質公園〉`,`農業部林業及自然保育署`,`馬祖列島原與大陸相連、冰河期結束後被海水分隔，以及花岡岩。`,`https://www.forest.gov.tw/0010007`],[`natgeo`,`教育資源百科〈Island〉`,`National Geographic Society（國家地理學會）`,`大陸島的定義：位在大陸棚上，冰河期海面較低時曾經和大陸連在一起。`,`https://education.nationalgeographic.org/resource/island/`]].map(([e,t,n,r,i])=>({id:`island-types-${e}`,kind:`reference`,name:t,provider:n,license:Q,processing:`「島嶼成因」圖層：${r}`,url:i}))],cb=[[`nmns`,`館訊（民國 101 年 9 月，第六版：臺灣的五座山脈）`,`國立自然科學博物館`,`中央山脈的長度（約 340 公里）。玉山山脈、海岸山脈的長度依交通部觀光署。`,`https://libknowledge.nmns.edu.tw/nmns/lib/PDF/101/298/6.pdf`],[`cwa-guanshan`,`氣象資訊網：關山的說明`,`交通部中央氣象署`,`關山的位置，以及它是中央山脈在大水窟以南最高的山。`,`https://www.cwa.gov.tw/V8/C/L/Mountain/MOD/Detail/D070_Detail.html`],[`moa-daylily`,`〈夏賞金針花〉`,`農業部`,`六十石山說明卡：三處高山金針產地。`,`https://www.moa.gov.tw/ws.php?id=2503327`]].map(([e,t,n,r,i])=>({id:`tw-relief-card-${e}`,kind:`reference`,name:t,provider:n,license:Q,processing:`「地形與河川・臺灣」的說明卡：${r}`,url:i})),lb=[[`wra-rivers`,`水利署與各河川分署的河川介紹頁、〈中央管及跨省市河川基本資料〉表`,`經濟部水利署`,`頭前溪、後龍溪、大安溪、烏溪（大肚溪）、北港溪、八掌溪、曾文溪、二仁溪、四重溪、蘭陽溪、和平溪、花蓮溪、秀姑巒溪、卑南溪、鳳山溪、中港溪、朴子溪、急水溪、鹽水溪、阿公店溪、東港溪、林邊溪、荖濃溪、新店溪、基隆河、知本溪的源頭、流向、支流與長度；長度以基本資料表與各河川頁為準。荖濃溪另參考水利署電子報。`,`https://www.wra.gov.tw/cp.aspx?n=3164`],[`wra-reservoirs`,`〈主要水庫簡介〉各水庫頁、水利署電子報與水庫運用要點`,`經濟部水利署`,`翡翠、石門、寶山、永和山、鯉魚潭、德基、霧社、成功、蘭潭、仁義潭、白河、曾文、烏山頭、南化、牡丹、新山、阿公店水庫的位置、水源與用途；士林攔河堰與德基水庫另參考水利署電子報，蘭潭水庫、鳳山水庫另依〈仁義潭及蘭潭水庫串聯運用要點〉〈鳳山水庫運用要點〉。`,`https://www.wra.gov.tw/News_Content.aspx?n=3254&s=19383`],[`wra-weirs`,`北區、中區、南區水資源分署的攔河堰介紹頁，集集攔河堰網站〈水源運用〉`,`經濟部水利署北區、中區、南區水資源分署`,`鳶山堰、青潭堰、高屏溪攔河堰、集集攔河堰的位置與用途。`,`https://web.wra.gov.tw/jiji/News.aspx?n=8802&sms=13345`],[`cwa-south`,`南區氣象服務網〈不再擺尾的青暝蛇〉`,`交通部中央氣象署`,`曾文溪是臺灣第四長的河。`,`https://south.cwa.gov.tw/inner/Imav1671422223ktAY`],[`takao`,`《TAKAO 樂高雄》〈順流而下 發現二仁溪〉〈老地方新魅力 澄清湖的前世今生〉`,`高雄市政府`,`二仁溪源頭的山區、澄清湖的湖面大小（第二份網址：https://takao.kcg.gov.tw/article/2107 ）。`,`https://takao.kcg.gov.tw/article/1995`],[`archives`,`〈湖光山色：從工業走向觀光的澄清湖〉`,`國家發展委員會檔案管理局`,`澄清湖的位置與供水。`,`https://www.archives.gov.tw/tw/arctw/69-1946.html`],[`forest`,`臺灣地景保育網〈太麻里扇洲〉、台灣山林悠遊網〈里龍山步道〉`,`農業部林業及自然保育署`,`太麻里溪的源頭與長度；四重溪源頭在中央山脈南端（第二份網址：https://recreation.forest.gov.tw/Trail/RT?tr_id=133 ）。`,`https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=245`],[`dbnsa`,`〈潟湖〉`,`交通部觀光署大鵬灣國家風景區管理處`,`大鵬灣的面積、出海口與跨海大橋。`,`https://www.dbnsa.gov.tw/attraction/AttractionPage?a=215`],[`lym`,`蘭陽博物館電子報第 30 期〈細說冬山河親水公園的生成〉`,`宜蘭縣立蘭陽博物館`,`冬山河的源頭、淹水與整治。`,`https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/58498bea-ab8b-11ea-94d3-2760f1289ae7/`],[`twc`,`第一區管理處〈重要水利設施〉、第七區管理處〈澎湖營運所〉`,`台灣自來水公司`,`新山水庫、成功水庫的供水地區（第二份網址：https://www.water.gov.tw/dist7/Contents?nodeId=8759 ）。`,`https://www.water.gov.tw/dist1/Contents?nodeId=8693`],[`moenv`,`環境部新聞專區〈環保署沈署長世宏關心嘉義地區飲用水水源水質〉`,`環境部`,`蘭潭水庫、仁義潭水庫的水源。`,`https://enews.moenv.gov.tw/Page/3B3C62C78849F32F/95150a20-ee15-4470-9b8c-1674db6a059f`]].map(([e,t,n,r,i])=>({id:`tw-water-card-${e}`,kind:`reference`,name:t,provider:n,license:Q,processing:`「地形與河川・臺灣」的河川、湖潭、水庫說明卡：${r}`,url:i})),ub=e=>up()?` 「航行模擬」：${e}`:``,db={id:`caa-aip-airports`,kind:`data`,name:`《臺北飛航情報區飛航指南》AD 1.3、AD 2.2（17 座機場的名稱與座標）`,provider:`交通部民用航空局`,license:Q,processing:`「地形與河川」的「航行模擬」：取機場參考點的座標，度分秒換算成度。`,url:`https://ais.caa.gov.tw/eaip/AIRAC%20AIP%20AMDT%2006-26_2026_12_24/index.html`},fb={id:`caa-aip-airways`,kind:`data`,name:`《臺北飛航情報區飛航指南》ENR 3.1、ENR 3.3 與各機場 AD 2 的離場、到場圖（國內線的航路與航點）`,provider:`交通部民用航空局`,license:Q,processing:`「地形與河川」的「航行模擬」：取 A1、W2、W4、W6、B591 航路的航點座標與順序，以及 C14、C16、C29 小型航空器目視走廊的中心線，度分秒換算成度。機場接哪一條航路依離場圖、到場圖；要接兩條航路的航線，民航局沒有逐條公布，由本站依航路圖接起來。起飛、降落前後的路線省略，以直線表示；轉彎處修圓；飛行高度是示意。不可用於飛航。`,url:`https://ais.caa.gov.tw/eaip/AIRAC%20AIP%20AMDT%2006-26_2026_12_24/index.html`},pb={id:`caa-domestic-schedule`,kind:`data`,name:`國內定期航線班表（2026 年 12 月）`,provider:`交通部民用航空局`,license:`政府資料開放授權條款第 1 版`,processing:`「地形與河川」的「航行模擬」：只取哪兩座機場之間有定期航班，用來決定哪些起訖可以飛；有航班但查不到固定航路的不開放。`,url:`https://data.gov.tw/dataset/6066`},mb=()=>sp()||up(),hb={id:`esa-worldcover-s2`,kind:`data`,name:`ESA WorldCover Sentinel-2 RGBNIR median composite 2021（2021 年衛星影像中位數合成，原始 10 公尺）`,provider:`ESA WorldCover consortium（VITO 等）；影像來自歐盟 Copernicus 計畫的 Sentinel-2 衛星`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）。© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium。這份影像不在本教具的 CC BY-NC-ND 授權範圍內`,processing:`「地形與河川」與「人文環境特色」臺灣區域圖的「衛星」底圖。本站做了改作：裁切到臺灣本島與鄰近島嶼（東經 120～122.05 度、北緯 21.85～25.35 度）、縮成約 60 與 120 公尺一格、調整亮度與色彩，海面填成單一顏色；畫面上另疊一層淡淡的山體陰影。澎湖、金門、馬祖等影像範圍以外的地方仍用高程資料分層設色。「地形與河川」的「航行模擬」也用這份影像：貼在臺灣本島與附近小島的地形上，依坡度加上明暗；低地的水面改畫成海面顏色。引用：影像 https://doi.org/10.71570/79k4-x482 ；資料產品 Zanaga, D. 等（2022）ESA WorldCover 10 m 2021 v200，https://doi.org/10.5281/zenodo.7254221 。`,url:`https://doi.org/10.71570/79k4-x482`},gb={id:`esa-worldcover-s2-intl`,kind:`data`,name:`ESA WorldCover Sentinel-2 RGBNIR median composite 2021（45 座國外機場周邊）`,provider:hb.provider,license:hb.license,processing:`「地形與河川」的「航行模擬」國際線：目的地機場周邊約 60 公里見方的地面影像。本站做了改作：裁切、縮成約 37.5 公尺一格、調整亮度與色彩（阿布達比、杜拜的沙漠太亮，另外調暗）；沒有影像的海面補上海的顏色，陸地上沒有影像的小洞由四周的顏色補上。影像是 2021 年的，之後擴建的跑道與航廈看不到。`,url:hb.url},_b={id:`intl-airports`,kind:`data`,name:`國外機場的位置（32 座）：各國航空資料彙編與官方文件`,provider:`南韓國土交通部、香港民航處、荷蘭 LVNL、英國 NATS、德國 DFS、捷克 ŘLP ČR、奧地利 Austro Control、法國民航局（SIA）、土耳其 DHMİ、美國聯邦航空總署（FAA）、阿拉伯聯合大公國民航總局（GCAA）的航空資料；日本氣象廳、國土交通省；米蘭機場公司`,license:`—（只取機場位置的座標數字）`,processing:`「地形與河川」的「航行模擬」國際線：取機場的位置，度分秒換算成度。南韓 3 座、香港、阿姆斯特丹、倫敦、法蘭克福、慕尼黑、布拉格、維也納、巴黎、伊斯坦堡、美國 10 座、杜拜、阿布達比用航空資料；日本 7 座與米蘭用其他官方文件，部分沒有寫明是機場基準點。航線畫成大圓，沒有照真正的航路；飛行高度是示意。不可用於飛航。`,url:`https://nfdc.faa.gov/webContent/28DaySub/extra/24_Dec_2026_APT_CSV.zip`},vb={id:`intl-airports-wikidata`,kind:`data`,name:`國外機場的位置（座標待核的 13 座）：維基數據`,provider:`維基數據（Wikidata）`,license:`CC0 1.0`,processing:`「地形與河川」的「航行模擬」國際線：北京首都、上海浦東、上海虹橋、廣州、深圳、成都雙流、重慶、杭州、南京、武漢、廈門、澳門、羅馬 13 座機場查不到公開的官方座標，先用維基數據的位置，畫面上標「座標待核」。`,url:`https://www.wikidata.org/`},yb=`Schiavina, Marcello; Freire, Sergio; Alessandra Carioli; MacManus, Kytt (2023): GHS-POP R2023A - GHS population grid multitemporal (1975-2030). European Commission, Joint Research Centre (JRC) [Dataset] doi: 10.2905/2FF68A52-5B5B-4A22-8F40-C41DA8332CFE PID: http://data.europa.eu/89h/2ff68a52-5b5b-4a22-8f40-c41da8332cfe`,bb={id:`ghs-pop-dots`,kind:`data`,name:`GHS-POP R2023A，2020 年，30 角秒（「人口分布」圖層的點）`,provider:`European Commission, Joint Research Centre（JRC）`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ；依據：https://registry.opendata.aws/ghs-pop/ ）`,processing:`本站把原資料彙總成 0.25 度格的人數，再換成點：每一點代表固定人數（見圖例），點數依各地人數分配，在格內的陸地上隨機散開，只表示大致位置。原資料是模型分配的估計，不是逐地普查。引用：${yb}`,url:`https://doi.org/10.2905/2FF68A52-5B5B-4A22-8F40-C41DA8332CFE`},xb={id:`usgs-deposits-layer`,kind:`data`,name:`Major mineral deposits of the world（Open-File Report 2005-1294）（「礦產分布」圖層）`,provider:`U.S. Geological Survey；Schulz, K.J., and Briskey, J.A.（2005）`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`本站取鐵、銅、鋁三種，依原資料列出的第一個礦種歸類；倍率小時依位置減少點數，拉近後畫出更多；兩個礦床在畫面上靠得太近時只畫一個。各國資料詳略不同，點的多寡不代表蘊藏量或產量；沒有點的地方也不代表沒有礦。`,url:`https://mrdata.usgs.gov/major-deposits/`},Sb={text:`黑河—騰衝線（胡煥庸線）：胡煥庸 1935 年〈中國人口之分布〉提出，由黑龍江的璦琿（在今黑河市）到雲南的騰衝連成一線，把人口分布分成東南、西北兩部分。說明卡的比例依戚偉、劉盛和、趙美風（2015）以 2010 年人口普查計算的結果取整數：東南側面積 43.41%、人口 93.68%，西北側面積 56.59%、人口 6.32%，範圍是中國大陸，不含香港、澳門。同一團隊以 2020 年普查、改用地級行政區劃分兩側，人口比是 93.50 比 6.50。課程對應：國中地理地Ba-Ⅳ-2 傳統維生方式與人口分布。`,refs:[Ty,{label:`胡煥庸〈中國人口之分布——附統計表與密度圖〉，《地理學報》2(2)，1935`,url:`https://doi.org/10.11821/xb193502002`},{label:`戚偉、劉盛和、趙美風〈「胡煥庸線」的穩定性及其兩側人口集疏模式差異〉，《地理學報》70(4)，2015`,url:`https://doi.org/10.11821/dlxb201504004`},{label:`戚偉、劉盛和、劉振〈基於「七普」的「胡煥庸線」兩側人口集疏新態勢及影響因素〉，《地理學報》77(12)，2022`,url:`https://doi.org/10.11821/dlxb202212006`}]},Cb={id:`heihe-tengchong-line`,kind:`data`,name:`黑河、騰衝的城市座標（「黑河騰衝線」圖層）`,provider:`Natural Earth（城市點）`,license:`公眾領域（Public Domain）`,processing:`本站把兩座城市沿地球表面最短的路線（大圓）連成一線。在平面地圖上會有一點彎，和在平面地圖上直接拉的直線最多差兩百多公里。`,url:`https://www.naturalearthdata.com/`},wb={text:`中國的鐵路與公路：高速公路的名稱、編號與沿線城市依《國家公路網規劃》（2022），高速鐵路通道的名稱與沿線城市依《中長期鐵路網規劃》（2016）。京藏高速公路格爾木到那曲還沒有建成（2025 年 5 月的報導）；瀋海高速公路大連到煙臺、徐聞到海口隔著海；這三處圖上不連線。廣澳高速公路依規劃通往澳門的口岸，OpenStreetMap 的路線到珠海為止，圖上也畫到珠海。「地點」選「中國」時畫全部 24 條；全球視圖只畫依來源通往國界口岸（連霍高速公路）與香港、澳門的路線（京九鐵路、京哈—京港澳通道、京港澳高速公路、廣澳高速公路）。中國區域視圖的海岸線、國界與省級行政區界和地球用同一份 Natural Earth 資料，國界照實際控制線的畫法，沒有另外加線。`,refs:[{label:`中國交通運輸部《國家公路網規劃》，2022`,url:`https://xxgk.mot.gov.cn/2020/jigou/zhghs/202207/P020260320377810629838.pdf`},{label:`中國國家鐵路局《中長期鐵路網規劃》，2016`,url:`https://www.nra.gov.cn/jglz/fgzd/gfwj/zt/qt/202104/t20210401_134942.shtml`},{label:`中國國家鐵路局：京九鐵路`,url:`https://www.nra.gov.cn/tlfc/tpsy/202601/t20260121_350446.shtml`},{label:`中國國家鐵路局：青藏鐵路`,url:`https://www.nra.gov.cn/tlfc/tpsy/202204/t20220405_292987.shtml`},{label:`中國國家鐵路局：成昆鐵路`,url:`https://www.nra.gov.cn/tlfc/tpsy/202212/t20221228_339384.shtml`},{label:`中國國家鐵路集團：鐵路建設成就（京滬高鐵、青藏鐵路）`,url:`http://www.china-railway.com.cn/xwzx/ywsl/201909/t20190917_96208.html`},{label:`武漢市人民政府：武漢長江大橋與京廣鐵路`,url:`https://www.wuhan.gov.cn/sy/whyw/202610/t20261016_2862046.shtml`},{label:`湖南省人民政府：滬昆鐵路`,url:`https://www.hunan.gov.cn/hnyw/sy/hnyw1/201908/t20190827_10015542.html`},{label:`新華網：京藏高速公路格爾木至那曲段，2025`,url:`https://www.news.cn/politics/20250526/c18e25850b654887a38316e4fa8c941f/c.html`}]},Tb={id:`osm-cn-net`,kind:`data`,name:`中國的鐵路與公路：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,provider:`OpenStreetMap contributors`,license:`Open Database License 1.0（ODbL）`,processing:`取 24 條路線（9 條鐵路、4 條高速鐵路、11 條高速公路），2026 年 12 月 25 日擷取，接成單線並簡化（最多約 0.6 公里）；5 公里以內的小缺口補直線，還沒有建成與隔海的三處不補。逐條檢查起訖、斷口與沿線城市的距離。衍生資料檔：data/human/cn-net.json。`,url:`https://www.openstreetmap.org/copyright`},Eb={text:`人口金字塔：三階段年齡（幼年 0–14 歲、青壯年 15–64 歲、老年 65 歲以上）與扶養比（每 100 名青壯年人口所需扶養的幼年與老年人口數）依國家發展委員會的名詞定義。老年人口比例超過 7%、14%、20% 依序稱為高齡化社會、高齡社會、超高齡社會，依國家發展委員會刊載的說明；臺灣跨過各門檻的年份由本站依內政部戶政司的年底人口算出。臺灣 2026 年起是國家發展委員會的人口推估，不是實際統計：推估從年底戶籍人口出發，依假設的生育、死亡與遷移逐年推算，低、中、高推估的差別在假設的生育率。低金字塔型、高金字塔型、彈頭型是國中地理的用語；本站查到的國中教材只描述出生率、死亡率與發展程度，沒有數字標準，「同類型的國家」清單由本站自訂條件分類：先算 0–9 歲人口除以 20–59 歲平均每 10 歲的人口（底寬比），2 以上列為低金字塔型；1 以上、不到 2，而且老年人口不到 7% 列為高金字塔型；不到 1，而且老年人口占 7% 以上列為彈頭型，其中底寬比不到 0.75 的加註「底部內縮」，只看形狀，不另外加老年人口的條件；其餘不歸類。每國取兩個代表年份，至少相隔 20 年：較近的是 1990 年以後歸得進這三型的最近一年；較早的取低金字塔型（沒有就取高金字塔型）裡形狀最典型的一年，兩型都沒有的國家取底寬比最大的一年。典型程度也由本站自訂，看離分類條件多遠、輪廓是否平順、男女是否均衡。15–64 歲男性是女性 1.5 倍以上的國家（2023 年有卡達、阿拉伯聯合大公國、阿曼、巴林、馬爾地夫、沙烏地阿拉伯、科威特），形狀受外來工作人口影響，不列入清單；1.5 倍也由本站自訂。老化指數是每 100 名幼年人口相對的老年人口數，依國家發展委員會的名詞定義。課程對應：國中地理地Ad-Ⅳ-2 臺灣的人口組成。`,refs:[Ty,{label:`國家發展委員會〈人口推估名詞定義：三階段年齡〉`,url:`https://pop-proj.ndc.gov.tw/Custom_Detail_Search.aspx?n=39&t=1`},{label:`國家發展委員會〈人口推估名詞定義：扶養比〉`,url:`https://pop-proj.ndc.gov.tw/Custom_Detail_Search.aspx?n=40&t=2`},{label:`樓玉梅〈由重新劃分年齡界限看我國人口老化〉，國家發展委員會`,url:`https://ws.ndc.gov.tw/001/administrator/10/relfile/0/15590/c6f3ed62-72b5-4d3b-9f19-6e3092bfe8ca.pdf`},{label:`衛生福利部社會及家庭署：老人保護與高齡社會說明（臺灣 65 歲以上人口 2018 年 3 月突破 14%）`,url:`https://topics.mohw.gov.tw/SS/cp-4534-48127-204.html`},{label:`美國人口資料局（PRB）〈Lesson Plans on Human Population and Demographic Studies〉（高金字塔型的形狀描述）`,url:`https://www.prb.org/resources/human-population/`},{label:`世界銀行〈粗死亡率〉〈粗出生率〉（低金字塔型國家的死亡率變化）`,url:`https://data.worldbank.org/indicator/SP.DYN.CDRT.IN`},{label:`行政院主計總處〈人口金字塔〉（臺灣「金字塔型」「燈籠型」「倒金鐘型態」的說法）`,url:`https://ws.dgbas.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDYzL3JlbGZpbGUvMTEwMjQvMjMwNzQ2L%2BS6uuWPo%2BmHkeWtl%2BWhlC5wZGY%3D&n=5Lq65Y%2Bj6YeR5a2X5aGULnBkZg%3D%3D&icon=.pdf`},{label:`翰林雲端學院〈國中地理—人口金字塔〉`,url:`https://www.ehanlin.com.tw/app/keyword/國中/地理/人口金字塔.html`},{label:`翰林雲端學院〈高中地理—縮減型〉（「縮減型」名稱出處；有著作權，只核對名稱與用語）`,url:`https://www.ehanlin.com.tw/app/keyword/高中/地理/縮減型.html`}]},Db=[{id:`un-wpp-2024`,kind:`data`,name:`World Population Prospects 2024, Online Edition（「人口金字塔」圖層的各國資料）`,provider:`United Nations, Department of Economic and Social Affairs, Population Division（2024）`,license:`CC BY 3.0 IGO（https://creativecommons.org/licenses/by/3.0/igo/ ）。Copyright © 2024 by United Nations`,processing:`本站有加工：只取 1950 至 2020 年每 5 年與 2023 年（7 月 1 日人口，聯合國的估計值）、五歲一組、分性別的人數，合併欄位，換算成占總人口的百分比，並計算三段年齡的比例與扶養比。數字可能和各國自己公布的統計不同。聯合國沒有為本站背書。`,url:`https://population.un.org/wpp/`},{id:`ris-population-age`,kind:`data`,name:`年底人口按性別及年齡（「人口金字塔」圖層的臺灣資料）`,provider:`內政部戶政司`,license:Z(`內政部戶政司 2026 年底人口按性別及年齡（民國 35 年至 114 年）`),processing:`本站取民國 59 年（1970 年）以後各年的年底戶籍人口，換算成占總人口的百分比，並計算三段年齡的比例與扶養比。民國 60 年以前的資料不含金門縣及連江縣；各年的最高年齡組不同，依原資料標示。`,url:`https://www.ris.gov.tw/app/portal/346`},{id:`ndc-population-projection`,kind:`data`,name:`人口推計（「人口金字塔」圖層的臺灣未來人口，2026 年至 2075 年）`,provider:`國家發展委員會`,license:Z(`國家發展委員會 2026 人口推計（2026 年至 2075 年）`),processing:`本站取低、中、高三種推估的年底戶籍人口，把單一年齡併成五歲一組，換算成占總人口的百分比，並計算三段年齡的比例與扶養比；型態也由本站依上面的條件分類。`,url:`https://data.gov.tw/dataset/6101`}],Ob={text:`「老年人口」統計地圖：把各國 2023 年 65 歲以上的人口分成五級上色。等距分級把最小值到最大值平分成一樣寬的範圍；等量（分位數）分級讓每一級的筆數盡量相同；自然斷點分級找出讓同一級內差異合計最小的分法（Fisher–Jenks 演算法）。比例由本站用 65 歲以上人口除以總人口算出，資料和「人口金字塔」圖層相同：臺灣是內政部戶政司的年底戶籍人口，其他是聯合國估計的 7 月 1 日人口。本站的人口資料沒有單獨收錄的地區塗灰色，不列入分級；教廷只有幾百人，也不列入。「幼年和老年」把 0–14 歲與 65 歲以上占總人口的比例各分三級，兩兩組合成九種顏色（雙變量面量圖），顏色由本站自訂。`,refs:[{label:`中央研究院人社中心地理資訊科學研究專題中心〈生成式 AI 如何翻轉 GIS 教學方式？從範例地圖反推操作歷程〉`,url:`https://gis.rchss.sinica.edu.tw/mapclub_20261205/`},{label:`Essentials of Geographic Information Systems，6.3〈Data Classification〉`,url:`https://saylordotorg.github.io/text_essentials-of-geographic-information-systems/s10-03-data-classification.html`},{label:`Esri〈Data classification methods〉`,url:`https://doc.esri.com/en/arcgis-pro/latest/help/mapping/layer-properties/data-classification-methods.html`},{label:`The Pennsylvania State University，GEOG 486〈Multivariate Choropleths〉`,url:`https://courses.ems.psu.edu/geog486/node/900`}]},kb={text:`「宗教」圖層：各國依人數最多的一類上色，有兩種算法。「有宗教信仰的人」以表明有信仰的人為基數，扣掉沒有宗教信仰與未表態的人；「全部的人」以全國人口為基數，沒有宗教信仰也算一類。兩種算法盡量用同一份資料；全國的比例改用其他來源、或原文把「其他」和「無宗教」合併寫的，有信仰的人那一邊只寫最多的是哪一種，不寫比例。「基督宗教」合計天主教、基督新教、東正教等教派；「佛教」採廣義，把道教的信徒併入，日本的神道不併入（各國統計沒有儒家的人數，沒有併入），這個歸類由本站自訂，不表示它們是同一種信仰。「其他」「未表態」與原文合併寫的項目不參與比較。沒有可靠資料，或不同來源對哪一類最多結論相反的，塗「資料不足」；日本的信徒數由宗教團體申報、同一人可能重複計算，只比有信仰的人時塗「神道和佛教並存」。教派以國家為單位，依美國中央情報局《世界概況》、美國國務院報告或皮尤研究中心對各國主要教派的說明，只在來源寫明或比例分得出來時才分；科威特、卡達、沙烏地阿拉伯的教派資料只算本國人。佛教分三大派依皮尤研究中心的說明；藏傳佛教沒有另設顏色，依部分學者的分法和大乘佛教同色，不丹另依美國國務院 2000 年報告（https://1997-2001.state.gov/global/human_rights/irf/irf_rpt/irf_bhutan.html ）。「小乘佛教」「大乘佛教」依國家教育研究院高中以下地理學名詞，並列「上座部佛教」。說明卡的比例取到半成；第二大的一類占兩成以上才並列，前兩類相差不到 10 個百分點寫「人數接近」，這兩個條件由本站自訂。各國資料的年份與調查方式不同，不能直接比較。法國、荷蘭的數字不套用到海外部分。課程對應：國中歷史歷Nb-Ⅳ-1 至歷Nb-Ⅳ-3（佛教、基督教、伊斯蘭教的起源與發展）。`,refs:[Ty,{label:`國家教育研究院樂詞網〈小乘佛教〉`,url:`https://terms.naer.edu.tw/search/?query_term=小乘&query_field=title&query_op=&match_type=phrase`},{label:`教育部《重編國語辭典修訂本》〈上座部佛教〉`,url:`https://dict.revised.moe.edu.tw/dictView.jsp?ID=132151`}]},Ab=[{id:`religion-cia`,kind:`data`,name:`The World Factbook — Religions（「宗教」圖層的各國比例）`,provider:`Central Intelligence Agency（美國中央情報局；網際網路檔案館 2026-01-28 存檔）`,license:`公眾領域（Public Domain）`,processing:`本站把同一大類的細項相加，再比較哪一類最多；資料年份多在 2005 至 2024 年，少數國家的原文沒有標年份。和較新或較直接的統計不同時，改用下面各筆。`,url:`https://web.archive.org/web/20260128191807/https://www.cia.gov/the-world-factbook/field/religions/`},{id:`religion-state`,kind:`data`,name:`2023 Report on International Religious Freedom（臺灣、俄羅斯、巴拿馬、越南、德國、象牙海岸等國的比例，以及各國主要教派）`,provider:`U.S. Department of State（美國國務院）`,license:Q,processing:`報告轉引各國普查、政府統計或民意調查；本站只取各國的宗教人口比例、主要教派與信仰並存的說明。臺灣的比例是報告轉引的中央研究院社會學研究所調查（2021 年公布）。`,url:`https://www.state.gov/reports/2023-report-on-international-religious-freedom/`},{id:`religion-census`,kind:`data`,name:`各國普查與官方調查（南非、紐西蘭、英國、印度、巴西、匈牙利、捷克、愛沙尼亞、法國、阿爾巴尼亞）`,provider:`南非統計局、紐西蘭統計局、英國國家統計局、印度新聞局、巴西政府新聞社、匈牙利中央統計局、捷克統計局、愛沙尼亞統計局、法國國家統計與經濟研究所、阿爾巴尼亞統計局`,license:Q,processing:`用較新的普查數字取代或核對上面的資料：https://www.stats.govt.nz/information-releases/2023-census-population-dwelling-and-housing-highlights/ 、https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/religion/bulletins/religionenglandandwales/census2021 、https://www.pib.gov.in/newsite/printrelease.aspx?relid=126326&reg=48&lang=2 、https://agenciagov.ebc.com.br/noticias/202506/censo-2022-catolicos-seguem-em-queda-evangelicos-e-sem-religiao-crescem-no-pais 、https://www.ksh.hu/press_release_26_09_2023 、https://scitani.gov.cz/religious-beliefs 、https://www.stat.ee/en/news/population-census-proportion-people-religious-affiliation-remains-stable-orthodox-christianity-still-most-widespread 、https://www.insee.fr/fr/statistiques/6793308 、https://www.instat.gov.al/media/14303/cens-2023.pdf 。英國的數字只含英格蘭與威爾斯。`,url:`https://www.statssa.gov.za/?p=18173`},{id:`religion-pew`,kind:`data`,name:`Religious Landscape Study 2023–24；How the Global Religious Landscape Changed From 2010 to 2020（美國、烏拉圭的比例；中國、日本、越南、澳門的核對）`,provider:`Pew Research Center（皮尤研究中心）`,license:Q,processing:`只引用報告寫出的個別數字，沒有收錄各國組成表；澳門對照了報告附錄的各國組成表（https://www.pewresearch.org/wp-content/uploads/sites/20/2025/06/PR_2025.06.09_global-religious-change_report.pdf ），只用來判斷不同資料的結論是否一致；分類與文字由本站負責，和皮尤研究中心的立場無關。佛教大乘、小乘的分布另見 https://www.pewresearch.org/religion/2012/12/18/global-religious-landscape-buddhist/ 、https://www.pewresearch.org/short-reads/2023/09/21/6-facts-about-buddhism-in-china/ 。另見 https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ 、https://www.pewresearch.org/religion/2025/06/09/religiously-unaffiliated-population-change/ 。`,url:`https://www.pewresearch.org/religion/2025/02/26/religious-landscape-study-executive-summary/`},{id:`religion-moi`,kind:`data`,name:`寺廟登記概況、教會（堂）登記概況（臺灣說明卡，民國 114 年底）`,provider:`內政部統計處（內政統計查詢網）`,license:`依內政部網站資料開放宣告使用，註明出處`,processing:`只寫哪一類登記的寺廟、教堂最多；座數不是信仰人口，本站沒有換算成比例。`,url:`https://statis.moi.gov.tw/micst/webMain.aspx?sys=100&funid=defjsp`}],jb={text:`臺灣的鐵路、公路、捷運輕軌：路線與車站位置取自內政部國土測繪中心的開放資料，由本站重新繪製。捷運、輕軌、纜車各線的顏色參考各營運單位公布的路線色，由本站取相近的顏色，不是官方色碼；其他線的顏色與所有線型是本站自訂。沒有畫出的路線不代表不存在：快速公路以外的省道，只收台 63 線、台 74 甲線，以及台 76、台 82、台 84、台 86 線中不屬快速公路的一段；其他一般省道與部分興建中的路線沒有收。台 61 線在新竹的鳳山溪橋到浸水橋之間現為台 15 線，沒有畫。台 61 線南端的曾文溪橋還在施工，也沒有畫。快速公路的範圍依交通部公路局公布的行駛路段與速限統計表；台 76 線縣道 148 號到埔鹽交流道的一段在民國 115 年 11 月通車，表上還沒有列，依國土測繪中心的資料畫成快速公路。各營運機關的官方路線圖或車站頁面請看下列連結。`,refs:[{label:`臺鐵〈車站與周邊資訊〉`,url:`https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/goTH41`},{label:`台灣高鐵〈車站資訊〉`,url:`https://www.thsrc.com.tw/ArticleContent/2f940836-cedc-41ef-8e28-c2336ac8fe68`},{label:`交通部高速公路局〈國道地圖〉`,url:`https://www.freeway.gov.tw/Publish.aspx?cnid=181`},{label:`交通部高速公路局〈路網示意圖〉`,url:`https://www.freeway.gov.tw/way_net.aspx?cnid=476`},{label:`交通部公路局`,url:`https://www.thb.gov.tw/`},{label:`交通部公路局〈省道快速公路行駛路段範圍表〉`,url:`https://www.thb.gov.tw/News_ExpresswaySection.aspx?n=151&sms=13790`},{label:`交通部公路局〈通車情形與速限統計表〉`,url:`https://www.thb.gov.tw/News_ExpresswaySpeedLimit.aspx?n=165&sms=13790`},{label:`臺北捷運〈路網圖、各站資訊及時刻表〉`,url:`https://www.metro.taipei/cp.aspx?n=73B51F32ED23C5E1`},{label:`新北捷運〈路線圖〉`,url:`https://www.ntmetro.com.tw/basic/?node=10070`},{label:`桃園捷運〈路網圖〉`,url:`https://www.tymetro.com.tw/tymetro-new/tw/_pages/travel-guide/road02.php`},{label:`臺中捷運〈路網圖〉`,url:`https://www.tmrt.com.tw/metro-life/map`},{label:`高雄捷運〈路線圖〉`,url:`https://www.krtc.com.tw/Guide/guide_map`},{label:`高雄輕軌〈路線圖〉`,url:`https://www.krtc.com.tw/KLRT/guide_map`},{label:`貓空纜車〈路線與系統〉`,url:`https://www.gondola.taipei/cp.aspx?n=8FE9610BDDB5332A`}]},Mb=[[`rail`,`臺灣鐵路`,`2026`,`1151110 版`,73220,`「鐵路」圖層的臺鐵幹線、支線、臨港貨運線與舊山線，以及阿里山林業鐵路的阿里山線、神木線、祝山線（眠月線沒有畫）。側線與機廠線沒有畫；起訖點之間取成一條線，再簡化約 60 公尺（阿里山林業鐵路約 20 公尺）。`],[`rail-station`,`臺鐵車站`,`2026`,`1151110 版`,73226,`「鐵路」圖層的臺鐵與阿里山林業鐵路車站位置與站名。`],[`hsr`,`高速鐵路`,`2024`,`1130417 版`,73221,`「鐵路」圖層的高鐵路線，簡化約 60 公尺。`],[`hsr-station`,`高鐵車站`,`2021`,`1101208 版`,73225,`「鐵路」圖層的高鐵車站位置與站名。`],[`road`,`國道及省道(含快速公路以上等級)道路中線`,`2026`,`1151110 版`,73232,`「公路」圖層：只取國道、快速公路，台 63 線、台 74 甲線，以及台 76、台 82、台 84、台 86 線中不屬快速公路的一段（用一般省道的線型），加上資料中連接彼此的交流道連絡段（其他省道沒有畫），兩個方向的車道畫成一條線，簡化約 60 公尺。`],[`mrt`,`捷運`,`2026`,`1151110 版`,73222,`「捷運輕軌」圖層的捷運路線與貓空纜車，簡化約 20 公尺；資料標為興建中的路線畫成虛線。`],[`mrt-station`,`捷運車站`,`2026`,`1151110 版`,73233,`「捷運輕軌」圖層的捷運與貓空纜車車站位置與站名；臺中捷運「高鐵臺中站」依臺中捷運公司的現行站名更正（原檔「臺中高鐵站」）。`],[`lrt`,`輕軌捷運`,`2026`,`1150409 版`,73229,`「捷運輕軌」圖層的淡海、安坑、高雄輕軌路線，簡化約 20 公尺。`],[`lrt-station`,`輕軌捷運車站`,`2022`,`1110415 版`,73230,`「捷運輕軌」圖層的輕軌車站位置與站名；高雄輕軌 C15、C26、C27、C31、C37 五站的站名依高雄捷運公司的現行站名表更正（https://www.krtc.com.tw/KLRT/guide_map ）。`]],Nb=Mb.map(([e,t,n,r,i,a])=>({id:`nlsc-transport-${e}`,kind:`data`,name:`${t}（政府資料開放平臺資料集 ${i}）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 ${n} ${t} ${r}`),processing:a,url:`https://data.gov.tw/dataset/${i}`})),Pb={text:`臺灣的機場與港口：國際商港、國內商港依商港法第 3 條區分，漁港依漁港法，工業專用港是產業園區專用的港埠，不屬於商港。機場以民航局〈機場分佈圖〉名稱裡有沒有「國際」分成兩類；飛航指南只把桃園、高雄列為國際機場，兩種分法不同。沒有畫出的漁港不代表不存在。`,refs:[{label:`商港法`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0080001`},{label:`漁港法`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=M0050010`},{label:`工業專用港的定義（產業園區相關法規）`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0030104`},{label:`產業創新條例第十章`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0040051`},{label:`交通部民用航空局〈機場分佈圖〉`,url:`https://www.caa.gov.tw/Article.aspx?a=982&lang=1`},{label:`行政院國情簡介：國際商港與國內商港名單`,url:`https://www.ey.gov.tw/state/A44E5E33CDA7E738/f71d5650-83bc-4b76-908d-e1fd89d72c72`}]},Fb=Q,Ib=[[`aip`,`《臺北飛航情報區飛航指南》AD 2.2（17 座機場的座標）`,`交通部民用航空局`,Q,`「機場」圖層的位置：取機場參考點，度分秒換算成度；花蓮、嘉義、金門、北竿、恆春、臺中的說明卡也取所在行政區等事實。`,`https://ais.caa.gov.tw/eaip/AIRAC%20AIP%20AMDT%2006-26_2026_12_24/index.html`],[`caa-stat`,`民航統計年報（民國 114 年）`,`交通部民用航空局`,Fb,`機場說明卡的旅客人次、排名與定期航線；比例與概數由本站計算。`,`https://www.caa.gov.tw/FileAtt.ashx?lang=1&id=40832`],[`caa-map`,`〈機場分佈圖〉`,`交通部民用航空局`,Fb,`機場的名稱，以及哪些機場是軍民合用。`,`https://www.caa.gov.tw/Article.aspx?a=982&lang=1`],[`caa-taichung`,`臺中航空站：機場沿革`,`交通部民用航空局臺中航空站`,Fb,`臺中的機場由水湳搬到清泉崗的年份與航線。`,`https://www.tca.gov.tw/index.php?code=list&ids=23`],[`caa-tainan`,`臺南航空站：機場介紹`,`交通部民用航空局臺南航空站`,Fb,`臺南機場的航線與軍民合用。`,`https://www.tna.gov.tw/StaticPage/AboutUs01`],[`caa-penghu`,`澎湖航空站`,`交通部民用航空局澎湖航空站`,Fb,`澎湖對外交通主要依靠空運。`,`https://www.mkport.gov.tw/DefPage/index.aspx?MenuID=7A216129C10C7C62`],[`caa-ludao`,`臺東航空站：綠島機場、蘭嶼機場`,`交通部民用航空局臺東航空站`,Fb,`綠島、蘭嶼機場的興建年份與跑道長度（蘭嶼：https://www.tta.gov.tw/Lanyu/StaticPage/AirportInfo ）。`,`https://www.tta.gov.tw/Green/StaticPage/AirportInfo`],[`ey-airport`,`國情簡介：機場`,`行政院`,Fb,`桃園機場的啟用年與規模。`,`https://www.ey.gov.tw/state/A44E5E33CDA7E738/ae15995e-7800-47de-85c8-abc833ae7535`],[`ey-port`,`國情簡介：港口`,`行政院`,Fb,`馬祖、金門往來中國的客船航線。`,`https://www.ey.gov.tw/state/A44E5E33CDA7E738/f71d5650-83bc-4b76-908d-e1fd89d72c72`],[`twport`,`〈港口資訊〉各港介紹、沿革與民國 114 年營運統計`,`臺灣港務股份有限公司`,Z(`臺灣港務股份有限公司 2026 〈港口資訊〉各港介紹與統計`),`「港口」圖層 7 個國際商港與布袋港、澎湖港的位置，度分秒換算成度（高雄港取第一港口、澎湖港取馬公港區；布袋港的來源只寫到分）；說明卡的沿革與裝卸量、旅客人次，比例與概數由本站計算。連結是高雄港那一頁，其他港由同一個目錄進入。`,`https://www.twport.com.tw/business/Articles?a=114`],[`kinmen`,`金門港介紹`,`金門縣港務處`,Fb,`金門港的位置（取料羅港區）與說明卡。`,`https://harbor.kinmen.gov.tw/cp.aspx?n=64A591A21A146440`],[`navy`,`航船布告（民國 114 年第 116 號、112 年第 79 號）`,`中華民國海軍`,Fb,`馬祖港的位置取福澳港外的燈浮，麥寮工業專用港取港區疊標（https://navy.mnd.gov.tw/Files/Other/23-79%28%E6%B0%91%29.pdf ），都不是碼頭中心。不可用於航海。`,`https://navy.mnd.gov.tw/Files/Others/25-116%28%E6%B0%91%29.pdf`],[`cga`,`安檢所名冊（北部、南部）`,`海洋委員會海巡署`,Fb,`南方澳漁港、東港鹽埔漁港的位置取安檢所，是岸上建物，不是港區中心（南部：https://www.cga.gov.tw/GipOpen/wSite/public/Attachment/f2026072304.pdf ）。`,`https://www.cga.gov.tw/GipOpen/wSite/public/Attachment/f2026072302.pdf`],[`moa-donggang`,`東港的鮪魚與黑鮪魚`,`農業部`,Q,`東港鹽埔漁港的說明卡。`,`https://www.moa.gov.tw/ws.php?id=2504732`],[`customs-mailiao`,`麥寮工業專用港簡介`,`財政部關務署臺中關`,Fb,`麥寮工業專用港的說明卡。`,`https://web.customs.gov.tw/taichung/singlehtml/286`]].map(([e,t,n,r,i,a])=>({id:`tw-port-${e}`,kind:`data`,name:t,provider:n,license:r,processing:i,url:a})),$=Q,Lb=[[`road`,`國道及省道(含快速公路以上等級)道路中線（隧道與橋梁的線段）`,`內政部國土測繪中心`,Z(`內政部國土測繪中心 2026 國道及省道(含快速公路以上等級)道路中線 1151110 版`),`雪山、八卦山、觀音、草埔森永、中寮隧道與淡江大橋、關渡大橋：依橋隧名稱欄選出線段，雙孔、雙向只留一條，簡化約 10 公尺，符號放在沿線中點；關渡大橋只取主橋一段，不含引道與匝道；高屏溪斜張橋取國道 3 號跨縣市界的位置。`,`https://data.gov.tw/dataset/73232`],[`ressub`,`水庫蓄水範圍（抽蓄電廠的下池）`,`經濟部水利署`,Z(`經濟部水利署 2024 水庫蓄水範圍（建置日期 20240617）`),`明潭發電廠、大觀二廠的位置取下池水面（明潭下池、明湖下池），不是廠房。`,`https://data.gov.tw/dataset/13795`],[`kinmen-piers`,`金門大橋工程橋墩座標`,`交通部高速公路局`,Z(`交通部高速公路局 2023 金門大橋工程橋墩座標`),`金門大橋的位置：取靠烈嶼一側的一座橋墩，不是橋的中點。`,`https://data.gov.tw/dataset/139926`],[`navy-wind`,`航船布告（民國 108 年第 62 號）`,`海軍大氣海洋局`,$,`海洋示範風場的位置：22 座風機座標的平均。不可用於航海。`,`https://navy.mnd.gov.tw/Files/Others/19-62(%E6%B0%91).pdf`],[`moenv`,`台中發電廠減量計畫的廠址座標`,`台灣電力股份有限公司（刊於環境部網站）`,$,`臺中發電廠的位置。`,`https://ghgregistry.moenv.gov.tw/upload/method/TM003_%E6%87%89%E7%94%A8%E7%AF%84%E4%BE%8B.pdf`],[`freeway`,`雪山隧道、高屏溪斜張橋與隧道安全報告`,`交通部高速公路局`,$,`說明卡的所在地、長度與通車年（斜張橋：https://www.freeway.gov.tw/Publish.aspx?cnid=3007&p=8918 、https://www.freeway.gov.tw/Southernarchives/publish.aspx?NID=3332&P=12895 ；八卦山隧道長度取自民國 106 年委託報告）。`,`https://www.freeway.gov.tw/Publish.aspx?cnid=610&p=119`],[`thb`,`八卦山隧道、蘇花改、觀音隧道、淡江大橋`,`交通部公路局`,$,`說明卡的地質、路線與隧道數（蘇花改：https://thbu4.thb.gov.tw/cp.aspx?n=5214 ；淡江大橋：https://www.thb.gov.tw/News_Content_Table.aspx?n=7839&s=297069 ；觀音隧道：https://www.thb.gov.tw/News_Content_table.aspx?n=87&s=51457 ）。`,`https://history.thb.gov.tw/tw/cp-1086-5799-6debb-3.html`],[`ly`,`坍方都在舊蘇花　蘇花改通車6年未中斷`,`立法院`,$,`觀音隧道說明卡：舊蘇花公路坍方中斷的情形。`,`https://www.ly.gov.tw/Pages/Detail.aspx?nodeid=54301&pid=240517`],[`168`,`草埔長隧道通車`,`交通部 168 交通安全入口網`,$,`草埔森永隧道的長度與通車年。`,`https://168.motc.gov.tw/theme/news/post/2001021515144`],[`moea-wind`,`風力發電單一服務窗口〈離岸／陸域〉`,`經濟部能源署`,$,`海洋示範風場、海能、彰芳暨西島、中能、允能風場的座數、裝置容量與完工年；台電離岸風電一期、大彰化風場的座數與完工年。`,`https://ea01.moeaea.gov.tw/d0107/Dynamo`],[`miaoli-wind`,`新聞〈竹南外海海洋風場完工 我國離岸風場里程碑〉`,`苗栗縣政府`,$,`海洋示範風場的位置，以及它是國內第一座離岸風場。`,`https://www.miaoli.gov.tw/economic_development/News_Content.aspx?n=1028&s=261599`],[`thb-tai76`,`行旅台灣〈台76線〉`,`交通部公路局`,$,`八卦山隧道的長度。`,`https://drivetaiwan.thb.gov.tw/tw/cp-2-70-0348d-1.html`],[`kinmen`,`新聞稿〈金門大橋通車效益斐然〉`,`交通部`,$,`金門大橋的長度、通車年與對居民的影響（計畫緣起：https://www.freeway.gov.tw/SEO/Publish.aspx?cnid=3744&p=9827 ）。`,`https://www.motc.gov.tw/ch/app/data/view?module=news&id=14&serno=71b002e0-3f4b-49ab-9f31-c92ca0183537`],[`tad`,`西螺大橋、澎湖跨海大橋、台北101 與地標景點`,`交通部觀光署`,$,`各處的位置與部分說明（台北101：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=7927 ；澎湖跨海大橋：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=658 ；國父紀念館：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=2889 ；中正紀念堂：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=73 ；太平雲梯：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00238 ；蓮池潭：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=2149 ；衛武營：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00057 ；高雄85大樓：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=9328 ；臺中歌劇院：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00235 ；紅毛城：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=2129 ；蘭陽博物館：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00569 ；鹿港龍山寺：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=2156 ；北回歸線標誌：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=8969 ；故宮博物院：https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=74 ；故宮南院：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00234 ）。`,`https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=9493`],[`ia`,`八堡圳`,`農業部農田水利署`,$,`圳道起點的位置、開鑿經過與完工年（基本資訊：https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=14 ）。`,`https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=449&p=3&listid=109`],[`moea-taichung`,`本部新聞〈台電台中燃煤1、2號機啟動拆除〉`,`經濟部`,$,`臺中發電廠燃煤 1、2 號機除役。`,`https://www.moea.gov.tw/MNS/populace/news/News.aspx?kind=1&menu_id=40&news_id=124185`],[`taipower-mingtan`,`台電綠網〈明潭發電廠〉`,`台灣電力股份有限公司`,$,`明潭發電廠所在的鄉與村。`,`https://service.taipower.com.tw/greennet/ecofriendly/education/location/91`],[`taipower`,`台中電廠`,`台灣電力股份有限公司`,$,`臺中發電廠的燃料、機組與裝置容量。`,`https://www.taipower.com.tw/2289/2558/2387/10649/`],[`wra-epaper`,`水利署電子報：抽蓄發電`,`經濟部水利署`,$,`大觀二廠、明潭發電廠的抽蓄發電說明。`,`https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=2008&n=30173`],[`sipa`,`新竹科學園區：園區簡介`,`國家科學及技術委員會新竹科學園區管理局`,$,`新竹科學園區的說明；位置同縣市卡的標記點。`,`https://www.sipa.gov.tw/home.jsp?serno=201001210039&mserno=201001210037&menudata=ChineseMenu&contlink=content/introduction_2_1.jsp&level3=Y&serno3=201002010007`],[`fpg`,`六輕故事`,`台塑企業`,$,`六輕的說明；位置同縣市卡的離島式基礎工業區標記點。`,`http://mailiao.fpg.com.tw/j2pk/page/aboutus.do`],[`taipei101`,`臺北101 的高度與風阻尼球`,`臺北市政府財政局、台北金融大樓股份有限公司`,$,`臺北101 的說明（風阻尼球：https://www.taipei-101.com.tw/tw/observatory/feature/damper ）。`,`https://land.dof.gov.taipei/cp.aspx?n=F2C9F6EA2A053B01`],[`thb-penghu`,`澎湖跨海大橋建構概況`,`交通部公路局南區養護工程分局`,$,`澎湖跨海大橋的原橋、改建與長度。`,`https://thbu3.thb.gov.tw/cp.aspx?n=4811`],[`yatsen`,`國立國父紀念館：沿革`,`國立國父紀念館`,$,`國父紀念館的落成年、設計者與館內設施。`,`https://www.yatsen.gov.tw/cp.aspx?n=6494`],[`cksmh`,`國立中正紀念堂：園區介紹`,`國立中正紀念堂管理處`,$,`中正紀念堂的落成年、設計者、高度與園區建築。`,`https://www.cksmh.gov.tw/cp.aspx?n=5882`],[`alinsa`,`太平雲梯`,`交通部觀光署阿里山國家風景區管理處`,$,`太平雲梯的位置、長度與海拔。`,`https://www.ali-nsa.net/zh-tw/attractions/detail/263`],[`weiwuying`,`關於衛武營`,`國家表演藝術中心衛武營國家藝術文化中心`,$,`衛武營的位置與建築外形。`,`https://www.npac-weiwuying.org/about`],[`opera`,`臺中國家歌劇院：建築設計、開幕新聞`,`國家表演藝術中心臺中國家歌劇院、臺中市政府`,$,`臺中歌劇院的曲牆與開幕年（開幕新聞：https://www.taichung.gov.tw/984971/post ）。`,`https://www.npac-ntt.org/about/architecture/design`],[`mpb`,`燈塔資訊：鵝鑾鼻燈塔`,`交通部航港局`,$,`鵝鑾鼻燈塔的位置與說明。不可用於航海。`,`https://www.motcmpb.gov.tw/Lighthouse/Detail/eda2df84-8e3b-45d2-b65a-9fc70f6f32ee?SiteId=1&NodeId=50091`],[`lym`,`蘭陽博物館：建築景觀、常見問答`,`宜蘭縣立蘭陽博物館`,$,`蘭陽博物館的建築與開館年（常見問答：https://www.lym.gov.tw/ch/audience-service/faq/ ）。`,`https://www.lym.gov.tw/ch/about/architectural/`],[`tshs`,`紅毛城`,`新北市立淡水古蹟博物館`,$,`紅毛城的重建年代與用途。`,`https://www.tshs.ntpc.gov.tw/xmdoc/cont?xsmsid=0G245655848901208901&sid=0I092411356795852419`],[`boch`,`國家文化資產網：鹿港龍山寺`,`文化部文化資產局`,$,`鹿港龍山寺的古蹟級別、遷建年代與戲臺藻井。`,`https://nchdb.boch.gov.tw/city/CWH/assets/overview/monument/19831228000005`],[`tour-open`,`觀光多媒體開放資料：北回地標公園（頁名仍是北回歸線標誌公園）、八五大樓`,`嘉義縣文化觀光局、高雄市政府觀光局`,$,`北回地標公園的位置與說明；高雄85大樓的樓層數與完工年（https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_397000000a_001052 ）。`,`https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_376500000a_000065`],[`rail`,`臺灣鐵路（新觀音隧道的線段）`,`內政部國土測繪中心`,Z(`內政部國土測繪中心 2026 臺灣鐵路 1151110 版`),`新觀音隧道：依橋隧名稱欄選出北迴線的線段，簡化約 10 公尺，符號放在沿線中點。`,`https://data.gov.tw/dataset/73220`],[`gn`,`地名資訊服務網`,`內政部`,$,`過港隧道、前鎮科技產業園區（原高雄加工出口區）、中國鋼鐵的位置。`,`https://gn.moi.gov.tw/GeoNames/geoNameSearch`],[`nlsc-emap`,`臺灣通用電子地圖`,`內政部國土測繪中心`,$,`石岡壩、大潭發電廠、中科臺中園區、南科臺南園區的位置：由圖上標註讀出，誤差約數十到數百公尺。永安液化天然氣廠：取圖上陸地廠區的中央。`,`https://maps.nlsc.gov.tw/`],[`twport-tunnel`,`過港隧道簡介`,`臺灣港務股份有限公司高雄港務分公司`,$,`過港隧道的沉埋管數與通車年。`,`https://tunnel2.twport.com.tw/%E9%81%8E%E6%B8%AF%E9%9A%A7%E9%81%93%E7%B0%A1%E4%BB%8B`],[`archives`,`檔案樂活情報：過港隧道、關渡大橋`,`國家發展委員會檔案管理局`,$,`過港隧道與關渡大橋的興建經過、長度與通車年（關渡大橋：https://www.archives.gov.tw/tw/arctw/336-8855.html ）。`,`https://www.archives.gov.tw/tw/arctw/69-1730.html`],[`fw-zhongliao`,`中寮隧道段改善工程`,`交通部高速公路局南區養護工程分局`,$,`中寮隧道的地形、斷層與改善工程（完工年：https://www.freeway.gov.tw/seo/Publish.aspx?cnid=3836 ）。`,`https://www.freeway.gov.tw/Southernarchives/publish.aspx?NID=3332&P=12893`],[`gsmma-fault`,`臺灣活動斷層：活動斷層分布圖`,`經濟部地質調查及礦業管理中心`,$,`中寮隧道說明卡：旗山斷層是活動斷層（36 條活動斷層名單之一；名單裡沒有龍船斷層）。`,`https://fault.gsmma.gov.tw/About/fault_map`],[`cyhg-rename`,`北回地標公園與展館更名的公告`,`嘉義縣東石鄉公所`,$,`北回地標公園說明卡的園區名稱：「太陽館園區」更名為「北回地標公園」、「北回歸線太陽館」更名為「北回歸線第六代地標」。`,`https://dongshih.cyhg.gov.tw/News_Content.aspx?n=865&s=1327632`],[`president`,`新聞：北迴鐵路雙軌化`,`總統府`,$,`新觀音隧道的長度與興建背景。`,`https://www.president.gov.tw/NEWS/7349`],[`nanfangao`,`南方澳大橋的位置、斷橋與重建`,`宜蘭縣政府、交通部公路局、行政院`,$,`南方澳大橋的位置與說明（通車：https://www.thb.gov.tw/News_Content.aspx?n=87&s=206708 ；橋梁檢查：https://www.ey.gov.tw/Page/9277F759E41CCD91/6a54da96-aa39-43d5-a62f-d129796c3a50 ）。`,`https://travel.yilan.gov.tw/zh-tw/attraction/17/`],[`ia2`,`曹公圳、瑠公圳、桃園大圳、烏山嶺引水隧道`,`農業部農田水利署`,$,`圳道起點或取水口的位置、開鑿經過與用途（曹公圳基本資訊：https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=24 ；瑠公圳沿革：https://www.ialgo.nat.gov.tw/about/Articles?a=10853 ；瑠公圳：https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=1 、https://www.ia.gov.tw/fun/articles?a=1943 ；桃園大圳：https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=441&p=3&listid=109 、https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=4 ；烏山嶺引水隧道：https://www.ia.gov.tw/zh-TW/about/EngineeringContent?a=95&id=15&sdate=&edate=&q=&p=3&listid=95 、https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=23 ）。`,`https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=430&p=2&listid=109`],[`shigang`,`石岡壩`,`經濟部水利署中區水資源分署`,$,`石岡壩的位置、用途與九二一地震受損情形（主要設施：https://web.wra.gov.tw/shingang/cp.aspx?n=8747 ；921 的震撼：https://web.wra.gov.tw/shingang/cp.aspx?n=8755 ）。`,`https://web.wra.gov.tw/shingang/cp.aspx?n=8743`],[`taipower2`,`大潭發電廠、離岸風電一期`,`台灣電力股份有限公司`,$,`大潭發電廠的燃料與興建目的；台電離岸風電一期的位置、座數與完工年（https://service.taipower.com.tw/csr/news/kZ/detail ）。`,`https://www.taipower.com.tw/2289/2558/2387/10647/`],[`navy-wind2`,`航船布告（民國 111 年第 199 號、113 年第 145 號）`,`海軍大氣海洋局`,$,`台電離岸風電一期、大彰化風場的位置：取風場區域的中心（大彰化：https://navy.mnd.gov.tw/Files/Other/24-145(%E6%B0%91).pdf ）。不可用於航海。`,`https://navy.mnd.gov.tw/Files/Other/22-199(%E6%B0%91).pdf`],[`navy-wind3`,`航船布告（民國 109 年第 65 號、110 年第 97 號、114 年第 68 號與第 101 號、115 年第 199 號）`,`海軍大氣海洋局`,$,`風場的位置。中能、允能：風機座標的平均（中能：https://navy.mnd.gov.tw/Files/Others/25-68(%E6%B0%91).pdf ；允能：https://navy.mnd.gov.tw/Files/Others/25-101(%E6%B0%91).pdf ）。大彰化第二階段：西北風場 42 座風機座標的平均（https://navy.mnd.gov.tw/Files/Others/26-199(%E6%B0%91-%E5%90%AB%E9%99%84%E4%BB%B6)-1151211%E4%BF%AE%E6%AD%A3.pdf ）。海能沒有完工布告，取 109 年風機安裝作業範圍的中心；彰芳暨西島沒有完工布告，取 110 年海上工程範圍的中心，去掉海纜段（https://navy.mnd.gov.tw/Files/Others/21-97(%E6%B0%91).pdf ）。不可用於航海。`,`https://navy.mnd.gov.tw/Files/Others/20-65(%E6%B0%91).pdf`],[`miaoli-haineng`,`新聞〈總統、縣長啟用離岸風電第二階段首座完工海能風場〉`,`苗栗縣政府`,$,`海能風場的所在海域與離岸距離。`,`https://www.miaoli.gov.tw/News_Content2.aspx?n=285&s=657726`],[`cfxd`,`離岸風場介紹`,`彰芳暨西島離岸風場`,$,`彰芳暨西島風場的所在海域。`,`https://www.cfxd.com.tw/offshore_detall.php?lang=tw&idx=20`],[`csc-zhongneng`,`中能發電股份有限公司`,`中國鋼鐵股份有限公司`,$,`中能風場的所在海域、離岸距離與開發者。`,`https://www.csc.com.tw/csc/gc/gro_ser_p5.html`],[`ly-wind`,`114年底風力發電累計裝置容量低於規劃目標（引用能源署統計表）`,`立法院`,$,`允能風場分兩期興建。`,`https://www.ly.gov.tw/Pages/Detail.aspx?nodeid=56678&pid=264106`],[`changhua2`,`大彰化西南第二階段及西北離岸風場完工、全面正式商轉`,`行政院、沃旭能源`,$,`大彰化風場第二階段的座數、裝置容量、完工與商轉時間（商轉：https://orsted.tw/zh/news/2026/12/chw2204_cod ）。`,`https://www.ey.gov.tw/Page/9277F759E41CCD91/3b4f755e-87c7-4255-b5b6-e79162d5795f`],[`yuanshanzi`,`員山子分洪道`,`行政院、經濟部水利署第十河川分署`,$,`位置取行政院行程頁所列「員山子分洪管理中心」的座標，不是進水口；分洪的目的、隧道長度與完工年（https://www.wra.gov.tw/wra10/cp.aspx?n=32138 ）。`,`https://www.ey.gov.tw/Page/98C9B1D4B4F70B85?page=1&T=3&SD=20230902&ED=20230902&K=`],[`yantian`,`臺南鹽田太陽光電場`,`行政院、臺南市政府`,$,`位置取行政院行程頁所列啟用典禮地點（將軍區南 30 鄉道），不是場區中心；所在行政區、土地與裝置容量（https://www.tainan.gov.tw/News_Content.aspx?n=13370&s=7755003 ）。`,`https://www.ey.gov.tw/Page/278197D37F0FCDA?page=1&T=1&SD=20210331&ED=20210331`],[`changhua-uav`,`遙控無人機禁止或限制飛航區域公告附件（民國 114 年 6 月 20 日）`,`彰化縣政府`,$,`彰濱太陽光電場的位置：取公告「彰222」各角點圍成範圍的中心，不是大門。只取中心點，不畫範圍。`,`https://www.changhua.gov.tw/Upload/RowView/%E3%80%8C%E5%BD%B0%E5%8C%96%E7%B8%A3%E9%81%99%E6%8E%A7%E7%84%A1%E4%BA%BA%E6%A9%9F%E9%A3%9B%E8%88%AA%E6%B4%BB%E5%8B%95%E4%B9%8B%E5%8D%80%E5%9F%9F%E3%80%81%E6%99%82%E9%96%93%E5%8F%8A%E5%85%B6%E4%BB%96%E7%AE%A1%E7%90%86%E4%BA%8B%E9%A0%85%E3%80%8D1140620%E5%85%AC%E5%91%8A%E9%99%84%E4%BB%B6.xlsx`],[`zhangbin`,`彰濱太陽光電場`,`行政院、經濟部能源署再生能源資訊網`,$,`彰濱太陽光電場的裝置容量、併聯時間與所在工業區（所在工業區：https://ea02.moeaea.gov.tw/d0308/news/more.aspx?cid=198&id=2546 ）。`,`https://www.ey.gov.tw/achievement/212C54ECAD28A29E`],[`yongan`,`永安液化天然氣廠`,`台灣中油股份有限公司、高雄市政府`,$,`完成年、用途與冷排水養殖（高雄畫刊：https://takao.kcg.gov.tw/article/338 ）。位置另以高雄市政府遙控無人機禁航公告「高32」的範圍核對，公告範圍含外海港區，不畫出（https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/288/relfile/66837/300320/96e9d285-c7b7-4aff-b3b0-ed25555a3bf0.pdf ）。`,`https://ws.cpc.com.tw/cpcannual/2025/files/basic-html/page20.html`],[`ctsp`,`中部科學園區：園區簡介、設立沿革`,`國家科學及技術委員會中部科學園區管理局`,$,`中科臺中園區的位置與產業（設立沿革：https://www.ctsp.gov.tw/chinese/03-Intro/01-develop.aspx?v=1&fr=1028&no=1029 ）。`,`https://www.ctsp.gov.tw/chinese/03-Intro/02-intro.aspx?v=1&fr=1028&no=1030`],[`stsp`,`南部科學園區：常見問答`,`國家科學及技術委員會南部科學園區管理局`,$,`南科臺南園區的位置與產業。`,`https://renoir.stsp.gov.tw/web/WEB/Jsp/Page/cindex.jsp?frontTarget=DEFAULT&thisRootID=94&PageNbr=2`],[`bip`,`前鎮科技產業園區、創設沿革`,`經濟部產業園區管理局`,$,`前鎮科技產業園區的位置、設立年與名稱（創設沿革：https://www.bip.gov.tw/CP/5784 ）。`,`https://land.bip.gov.tw/supply/Environ/Show?ParkID=E03`],[`steel`,`大煉鋼廠、製造流程`,`國軍退除役官兵輔導委員會、中國鋼鐵股份有限公司`,$,`中國鋼鐵的興建背景、廠區與原料（https://lov.vac.gov.tw/zh-tw/pioneer_c_4_108.htm?1= ；製造流程：https://www.csc.com.tw/csc/pd/pd.html ；石灰石的處理：https://www.csc.com.tw/csc/esg/env/env4_2.html ）。`,`https://lov.vac.gov.tw/zh-tw/story_c_4_9_11.htm?1=`],[`npm`,`國立故宮博物院：院史、南部院區`,`國立故宮博物院`,$,`故宮博物院與故宮南院的開館年、建築與設立目的（南部院區：https://south.npm.gov.tw/AboutUs/Info.htm ；南院開館十周年新聞：https://www.npm.gov.tw/News-Content.aspx?sno=04014090&l=1&idstr=MDMwMDAwOTY= ）。`,`https://www.npm.gov.tw/Articles.aspx?sno=03012533&l=1`],[`lm-tad`,`臺灣地標第二批：各景點的介紹頁`,`交通部觀光署`,$,`各處的所在鄉鎮、位置與部分說明（二沙灣砲臺（海門天險）：https://www.taiwan.net.tw/m1.aspx?sNo=0001105&id=205 ；總統府：https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=137 ；臺北龍山寺：https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=93 ；陽明山溫泉區_小油坑：https://www.taiwan.net.tw/m1.aspx?sno=0001090&id=a12-00251 ；陽明山國家公園：https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=738 ；野柳地質公園：https://www.taiwan.net.tw/m1.aspx?sNo=0001091&id=2890 ；三貂角燈塔：https://www.taiwan.net.tw/m1.aspx?sNo=0001091&id=A12-00202 ；石門水庫：https://www.taiwan.net.tw/m1.aspx?sNo=0001107&id=2540 ；大溪老街：https://www.taiwan.net.tw/m1.aspx?sNo=0001107&id=2488 ；竹塹城迎曦門：https://www.taiwan.net.tw/m1.aspx?sNo=0001109&id=C100_408 ；內灣風景區：https://www.taiwan.net.tw/m1.aspx?sNo=0001108&id=10387 ；勝興車站：https://www.taiwan.net.tw/m1.aspx?sNo=0001110&id=C100_341 ；龍騰斷橋：https://www.taiwan.net.tw/m1.aspx?sNo=0001110&id=C100_342 ；高美濕地：https://www.taiwan.net.tw/m1.aspx?sNo=0001112&id=R117 ；霧峰林家宮保第園區：https://www.taiwan.net.tw/m1.aspx?sNo=0001112&id=A12-00640 ；扇形車庫：https://www.taiwan.net.tw/m1.aspx?sNo=0001113&id=A12-00401 ；八卦山大佛風景區：https://www.taiwan.net.tw/m1.aspx?id=2154&sNo=0001113 ；臺灣地理中心碑：https://www.taiwan.net.tw/m1.aspx?sNo=0001114&id=644 ；日月潭國家風景區－向山遊客中心：https://www.taiwan.net.tw/m1.aspx?id=412&sNo=0001114 ；集集火車站：https://www.taiwan.net.tw/m1.aspx?sNo=0001114&id=C100_250 ；北港朝天宮：https://www.taiwan.net.tw/m1.aspx?sNo=0001115&id=2249 ；阿里山林業村暨檜意森活村：https://www.taiwan.net.tw/m1.aspx?sNo=0001117&id=A12-00445 ；阿里山國家森林遊樂區：https://www.taiwan.net.tw/m1.aspx?sNo=0001116&id=10949 ；奮起湖風景區：https://www.taiwan.net.tw/m1.aspx?sNo=0001116&id=C100_437 ；安平古堡：https://www.taiwan.net.tw/m1.aspx?sNo=0001119&id=147 ；赤崁樓：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=10889 ；臺南孔廟：https://www.taiwan.net.tw/m1.aspx?sNo=0001119&id=9638 ；打狗英國領事館文化園區：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=440 ；田寮月世界：https://taiwan.net.tw/m1.aspx?sNo=0001121&id=631 ；恆春古城：https://www.taiwan.net.tw/m1.aspx?sNo=0001122&id=2112 ；小琉球：https://www.taiwan.net.tw/m1.aspx?id=2344&sNo=0001122 ；龜山島：https://www.taiwan.net.tw/m1.aspx?sNo=0001106&id=c100_164 ；蘇澳冷泉：https://www.taiwan.net.tw/m1.aspx?sNo=0001106&id=612 ；太魯閣國家公園－太魯閣遊客中心：https://www.taiwan.net.tw/m1.aspx?sNo=0001124&id=R43 ；清水斷崖：https://www.taiwan.net.tw/m1.aspx?sno=0001124&id=2228 ；國立臺灣史前文化博物館－卑南遺址公園：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=9576 ；三仙台：https://www.taiwan.net.tw/m1.aspx?sNo=0001123&id=745 ；澎湖天后宮：https://www.taiwan.net.tw/m1.aspx?sNo=0001125&id=2140 ；雙心石滬：https://www.taiwan.net.tw/m1.aspx?sNo=0001125&id=A12-00278 ；莒光樓：https://www.taiwan.net.tw/m1.aspx?sNo=0001126&id=C100_224 ；東引島燈塔：https://www.taiwan.net.tw/m1.aspx?sNo=0001127&id=A12-00213 ）。`,`https://www.taiwan.net.tw/m1.aspx?sNo=0001105&id=635`],[`lm-boch`,`國家文化資產網：古蹟、歷史建築、考古遺址與文化景觀`,`文化部文化資產局`,$,`創建與完工年代、用途、建築特色；金廣福公館、檜意森活村的位置（艋舺龍山寺：https://nchdb.boch.gov.tw/assets/overview/monument/20181206000001 ；竹塹城迎曦門：https://nchdb.boch.gov.tw/assets/overview/monument/19850819000054 ；金廣福公館：https://nchdb.boch.gov.tw/assets/overview/monument/19831228000003 ；勝興火車站：https://nchdb.boch.gov.tw/assets/overview/monument/19990416000001 ；魚藤坪斷橋：https://nchdb.boch.gov.tw/assets/overview/monument/20031125000001 ；霧峰林家：https://nchdb.boch.gov.tw/assets/overview/monument/19851127000001 ；彰化扇形車庫：https://nchdb.boch.gov.tw/assets/overview/monument/20220804000001 ；彰化八卦山大佛：http://nchdb.boch.gov.tw/assets/advanceSearch/historicalBuilding/20201221000001 ；集集火車站：http://nchdb.boch.gov.tw/assets/advanceSearch/historicalBuilding/20041221000003 ；歷史建築嘉義市共和路與北門街林管處國有宿眷舍：https://nchdb.boch.gov.tw/assets/advanceSearch/historicalBuilding/20051026000003 ；熱蘭遮堡遺構：https://nchdb.boch.gov.tw/assets/overview/monument/20230901000001 ；赤嵌樓：https://nchdb.boch.gov.tw/assets/overview/monument/19831228000008 ；臺南孔子廟：https://nchdb.boch.gov.tw/assets/overview/monument/19831228000007 ；打狗英國領事館及官邸：https://nchdb.boch.gov.tw/assets/overview/monument/20190223000001 ；恆春古城：https://nchdb.boch.gov.tw/assets/overview/monument/19850819000085 ；卑南考古遺址：http://nchdb.boch.gov.tw/assets/advanceSearch/archaeologicalSite/20060501000006 ；澎湖天后宮：https://nchdb.boch.gov.tw/assets/overview/monument/19831228000013 ；七美雙心石滬：http://nchdb.boch.gov.tw/assets/advanceSearch/culturalLandscape/20061027000001 ；莒光樓：https://nchdb.boch.gov.tw/assets/overview/monument/20060613000004 ；東湧燈塔：https://nchdb.boch.gov.tw/assets/overview/monument/20160601000001 ）。`,`https://nchdb.boch.gov.tw/assets/overview/monument/19831228000001`],[`lm-forest`,`地景保育網、臺灣山林悠遊網`,`農業部林業及自然保育署`,$,`女王頭、田寮月世界、蘇澳冷泉、清水斷崖、阿里山、奮起湖的說明（阿里山國家森林遊樂區：https://recreation.forest.gov.tw/forest/ra?typ_id=0500001 ；奮起湖步道：https://recreation.forest.gov.tw/Trail/RT?tr_id=099&typ=1 ；月世界：https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=44 ；蘇澳冷泉：https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=314 ；清水斷崖：https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=306 ）。`,`https://landscape.forest.gov.tw/Front/LandscapeNews/communication/Periodicals.aspx?id=7KShBTi6PLM%3D&Cn=53&Sn=422`],[`lm-moa`,`檜意森活村`,`農業部`,$,`園區裡建築的棟數。`,`https://www.moa.gov.tw/ws.php?id=2446105`],[`lm-president`,`總統府建築`,`總統府`,$,`完工年與成為總統府的時間。`,`https://www.president.gov.tw/Page/45`],[`lm-north`,`和平島的地形與岩石`,`交通部觀光署北海岸及觀音山國家風景區管理處、和平島公園`,$,`和平島地質公園的海蝕地形、豆腐岩的成因（小島工的地質分享：島的石頭：https://www.hpigeopark.org/single-post/%E5%B0%8F%E5%B3%B6%E5%B7%A5%E7%9A%84%E5%9C%B0%E8%B3%AA%E5%88%86%E4%BA%AB-%E5%B3%B6%E7%9A%84%E7%9F%B3%E9%A0%AD ）。`,`https://www.northguan-nsa.gov.tw/user/article.aspx?Lang=1&SNo=04005328`],[`lm-volcano`,`小油坑、火山活動`,`臺北市政府觀光傳播局、國立自然科學博物館`,$,`小油坑的景觀與後火山作用（火山活動：https://libknowledge.nmns.edu.tw/nmns/upload/lib/000003905/209000c/314-5.pdf ）。`,`https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_379000000a_000010`],[`lm-mpb`,`燈塔資訊：三貂角燈塔`,`交通部航港局`,$,`位置特色、啟用與開放參觀的年份。`,`https://www.motcmpb.gov.tw/Lighthouse/Detail/358b3a83-0aad-4b41-8258-394ac1fab10e?SiteId=1&NodeId=50091`],[`lm-daxi`,`大溪老街`,`桃園市大溪區公所`,$,`河港、轉運的貨物與商店數。`,`https://www.daxi.tycg.gov.tw/cp.aspx?n=7518`],[`lm-neiwan`,`檔案樂活情報：內灣線`,`國家發展委員會檔案管理局`,$,`內灣線的通車年與運送的物資。`,`https://www.archives.gov.tw/tw/arctw/69-1898.html`],[`lm-gaomei`,`高美重要濕地（國家級）保育利用計畫`,`臺中市政府農業局`,$,`底棲生物與候鳥。`,`https://www.agriculture.taichung.gov.tw/media/729843/%E9%AB%98%E7%BE%8E%E9%87%8D%E8%A6%81%E6%BF%95%E5%9C%B0-%E5%9C%8B%E5%AE%B6%E7%B4%9A-%E4%BF%9D%E8%82%B2%E5%88%A9%E7%94%A8%E8%A8%88%E7%95%AB.pdf`],[`lm-center`,`臺灣地理中心碑與埔里的三角原點`,`交通部觀光署日月潭國家風景區管理處、中央研究院人社中心`,$,`石階、山頂的測量原點與它的用途（埔里虎子山一等天文三角原點標誌之沿革：https://gis.rchss.sinica.edu.tw/mapclub_20250630/ ）。`,`https://www.sunmoonlake.gov.tw/attractions/Attractions?A=20&Id=128&R=10008020&P=1`],[`lm-beigang`,`臺灣宗教文化地圖：北港朝天宮`,`內政部`,$,`沿革、分靈與香客。`,`https://taiwangods.moi.gov.tw/html/landscape/1_0011.aspx?i=57`],[`lm-fenqihu`,`便當王國奮起湖`,`嘉義縣教育網路中心`,$,`舊名的由來。`,`https://alishan.cyc.edu.tw/1996/alishan/html/als-5-3.htm`],[`lm-sanxiantai`,`三仙台`,`交通部觀光署東部海岸國家風景區管理處`,$,`離岸島的成因與岩石。`,`https://www.eastcoast-nsa.gov.tw/zh-tw/attractions/detail/41/`],[`lm-years`,`太平雲梯開幕、鵝鑾鼻燈塔動工`,`嘉義縣政府、內政部國家公園署`,$,`太平雲梯的啟用年、鵝鑾鼻燈塔的動工年（鵝鑾鼻燈塔：https://www.taiwan.nps.gov.tw/home/zh-tw/quarterly/7958/7364.html ）。`,`https://news.cyhg.gov.tw/News_Content.aspx?n=422&s=169943`]].map(([e,t,n,r,i,a])=>({id:`tw-work-${e}`,kind:`data`,name:t,provider:n,license:r,processing:i,url:a})),Rb=[[`rb`,`台灣高鐵、南迴鐵路電氣化`,`交通部鐵道局`,`高鐵的長度、車站、通車年與功能，臺鐵的功能；南迴線的起訖、長度與電氣化（南迴：https://www.rb.gov.tw/zh-TW/main/main_28/20250505_152320/20251104_134001/20250505_155256/ ）。`,`https://www.rb.gov.tw/zh-TW/main/main_28/20250505_152320/20251104_134001/20250505_180533/`],[`ey`,`國情簡介〈南北高速鐵路〉`,`行政院`,`高鐵的起訖站。`,`https://www.ey.gov.tw/state/A44E5E33CDA7E738/5930b373-fd7d-4d8f-87e8-7f6ff15c67a7`],[`tcmb`,`國家文化記憶庫：新竹火車站、南迴線正式營運`,`文化部`,`縱貫線的通車年；日治時期完成的鐵路、南迴線的路線與通車典禮（南迴線：https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Object&id=684710 ）。`,`https://tcmb.culture.tw/zh-tw/detail?indexCode=BOCH_CountryCulture_11&id=19980623000001`],[`archives`,`檔案局專欄：臺灣鐵道線路圖、北迴鐵路`,`國家發展委員會檔案管理局`,`縱貫線的南端；北迴線的起訖、工程與影響（北迴鐵路：https://www.archives.gov.tw/tw/arctw/69-1880.html ）。`,`https://www.archives.gov.tw/tw/arctw/69-2011.html`],[`tra`,`大事紀`,`國營臺灣鐵路股份有限公司`,`北迴線的通車年、南迴線的正式營運年。`,`https://www.railway.gov.tw/tra-tip-web/adr/about-timeline?selectIndex=17`],[`freeway`,`國道 1 號、3 號、5 號的里程、歷史專區與大事紀`,`交通部高速公路局`,`三條國道的起訖、長度、通車年、興建目的與路線特色，雪山隧道的長度與縮短的車程（里程一覽表：https://www.freeway.gov.tw/Publish.aspx?cnid=1906&p=4617 ；組織與職掌：https://www.freeway.gov.tw/Publish.aspx?cnid=540 ；從第一代國道到第三代國道：https://www.freeway.gov.tw/Publish.aspx?cnid=3005 ；大事紀：https://www.freeway.gov.tw/Publish.aspx?cnid=2989 ；國道 5 號：https://www.freeway.gov.tw/Publish.aspx?cnid=3009&p=8919 、https://www.freeway.gov.tw/Publish.aspx?cnid=610&p=119 、https://www.freeway.gov.tw/Publish.aspx?cnid=610&p=120 ；《國道視窗》2026 年 8 月：https://www.freeway.gov.tw/Upload/Html/202684349/files/basic-html/page12.html ）。`,`https://www.freeway.gov.tw/Publish.aspx?cnid=3007&p=8918`]].map(([e,t,n,r,i])=>({id:`tw-route-${e}`,kind:`data`,name:`交通路線說明卡：${t}`,provider:n,license:$,processing:r,url:i})),zb=xy.map(([e,t,n,r,i,a])=>({id:`world-lm-${e}`,kind:`data`,name:`世界地標：${t}`,provider:n,license:`${r.some(e=>e.includes(`unesco.org`))||a.includes(`unesco.org`)?`© UNESCO 的內容為 CC BY-SA 3.0 IGO。`:``}${Q}`,processing:`說明卡的事實${r.length>1?`（另見 ${r.slice(1).join(` 、`)} ）`:``}；位置取自${i}（${a} ），是代表點，不是範圍。`,url:r[0]})),Bb=`https://eduforeveryone123.wixsite.com/flippinggeography/blog`,Vb=`經原作者同意授權引用（須標出處）`,Hb=`${Vb}。此部分不在本教具的 CC 授權範圍內，請勿另行轉載。`,Ub=[{id:`famous-quakes-check-tangshan-mwr`,quake:`tangshan1976`,kind:`data`,name:`著名地震（世界）：〈我國發生過的地震之最〉`,provider:`中國水利部`,license:`只取事實並註明出處，圖文不複製`,processing:`唐山大地震的規模 7.8。`,url:`http://gjkj.mwr.gov.cn/rdzt/2242/2244/202209/t20220903_1372616.html`},{id:`famous-quakes-check-tangshan-caltech`,quake:`tangshan1976`,kind:`data`,name:`著名地震（世界）：Butler, Stewart, Kanamori〈The July 27, 1976 Tangshan, China earthquake—A complex sequence of intraplate events〉`,provider:`加州理工學院論文典藏（CaltechAUTHORS）`,license:`只取事實並註明出處，圖文不複製`,processing:`唐山大地震屬於板塊內部的地震，斷層水平錯動。`,url:`https://authors.library.caltech.edu/48410/`},{id:`famous-quakes-check-tangshan-nilim`,quake:`tangshan1976`,kind:`data`,name:`著名地震（世界）：國總研資料第 535 號第 7 章〈中國的耐震設計基準〉（中国の耐震設計基準）`,provider:`日本國土技術政策總合研究所、建築研究所`,license:`只取事實並註明出處，圖文不複製`,processing:`1978 年中國依唐山大地震的經驗修改建築耐震規範。`,url:`https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0535pdf/ks053510.pdf`},{id:`famous-quakes-check-mexico-beck-hall`,quake:`mexico1985`,kind:`data`,name:`著名地震（世界）：Beck、Hall（1986）〈Factors contributing to the catastrophe in Mexico City during the earthquake of September 19, 1985〉，《Geophysical Research Letters》13(6)，593–596`,provider:`James L. Beck、John F. Hall；全文讀自 earthjay.com 的副本`,license:`只取事實並註明出處，圖文不複製`,processing:`科克斯板塊隱沒到北美板塊下方；墨西哥市古湖泊的軟泥把搖晃放大。`,url:`https://doi.org/10.1029/GL013i006p00593`},{id:`famous-quakes-check-mexico-cndh`,quake:`mexico1985`,kind:`data`,name:`著名地震（世界）：〈Conmemoración de los sismos de 1985, 2017 y 2022〉`,provider:`墨西哥國家人權委員會（CNDH）`,license:`只取事實並註明出處，圖文不複製`,processing:`1985 年墨西哥大地震後，墨西哥市大幅修改建築規範。`,url:`https://www.cndh.org.mx/sites/default/files/documentos/2025-09/FRN_SEP_19.pdf`},{id:`famous-quakes-check-wenchuan-ndrc`,quake:`wenchuan2008`,kind:`data`,name:`著名地震（世界）：國務院〈汶川地震災後恢復重建總體規劃〉（國發〔2008〕31 號）`,provider:`中國國家發展和改革委員會網站`,license:`只取事實並註明出處，圖文不複製`,processing:`汶川大地震的規模 8.0。`,url:`https://www.ndrc.gov.cn/xxgk/zcfb/qt/200809/t20080924_967737.html`},{id:`famous-quakes-check-wenchuan-mee`,quake:`wenchuan2008`,kind:`data`,name:`著名地震（世界）：國務院〈汶川地震災後恢復重建總體規劃〉（同一份文件，另一個網站的版本）`,provider:`中國生態環境部網站`,license:`只取事實並註明出處，圖文不複製`,processing:`核對汶川大地震的規模 8.0。`,url:`https://www.mee.gov.cn/zcwj/gwywj/201811/t20181129_676461.shtml`},{id:`famous-quakes-check-wenchuan-consulate`,quake:`wenchuan2008`,kind:`data`,name:`著名地震（世界）：〈國務院新聞辦發表《中國的減災行動》白皮書〉（2009-05-12）`,provider:`中國駐紐約總領事館`,license:`只取事實並註明出處，圖文不複製`,processing:`2009 年 5 月 12 日是中國第一個全國防災減災日。`,url:`https://newyork.china-consulate.gov.cn/xw/200905/t20090512_4235980.htm`},{id:`famous-quakes-check-turkey-springer`,quake:`turkey2023`,kind:`data`,name:`著名地震（世界）：Demir 等（2024）〈Destructive impact of successive high magnitude earthquakes occurred in Türkiye’s Kahramanmaraş on February 6, 2023〉，《Bulletin of Earthquake Engineering》23(3)，893–919`,provider:`Springer`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`災區多數鋼筋混凝土建築建於 2000 年以前，以及建築倒塌的原因；文字由本站改寫。`,url:`https://doi.org/10.1007/s10518-024-01865-5`}];function Wb(e=Vp,t=!1){let n=new Set(e.filter(e=>e.verified||t).map(e=>e.id));return Ub.filter(e=>n.has(e.quake)).map(({quake:e,...t})=>t)}var Gb=[{id:`base`,title:`地球底座`,basis:[{text:`地形底圖以數值高程模型（陸地高程與海底水深的格網資料）依高度分層設色，並加上山體陰影表現起伏。ETOPO 2022 整合各區域與全球的地形、水深與海岸線資料。`,refs:[{label:`NOAA NCEI〈ETOPO Global Relief Model〉`,url:`https://www.ncei.noaa.gov/products/etopo-global-relief-model`}]},{text:`地名譯名以國家教育研究院樂詞網的教科書名詞為優先依據，再對照翻轉地理教室圖資與課本；國名寫法由教師裁定；國界畫法的依據見「人文環境特色」一節。`,refs:[{label:`國家教育研究院樂詞網`,url:`https://terms.naer.edu.tw/`}]},{text:`課程對應：國中地理地Aa-Ⅳ-2 全球海陸分布、地Ab-Ⅳ-1 地形與海岸的分類。`,refs:[Ty]}],entries:[{id:`etopo2022`,kind:`data`,name:`ETOPO 2022 Global Relief Model，60 弧秒，冰面（surface）版 v1`,provider:`NOAA National Centers for Environmental Information (NCEI)`,license:`CC0 1.0（NCEI 中繼資料頁寫明 CC0-1.0）`,processing:`「地形」底圖由這份高程資料計算：在原始 60 弧秒網格上，陸地依高度分層設色、海洋依水深分層藍，加上光源在西北的山體陰影（陸地垂直誇大 14 倍、海底 6.5 倍），再面積平均縮成 8192×4096 與 4096×2048 的經緯度網格。海陸判定：高度在海平面以下、又和海洋相連的地方畫成海；但落在 Natural Earth 陸地輪廓內的大片低地（裏海北岸、荷蘭、波河與密西西比河三角洲等）仍畫成陸地，裏海的湖岸以 Natural Earth 為準。格陵蘭與南極是冰面高度。引用：NOAA National Centers for Environmental Information (2022). ETOPO 2022 60 Arc-Second Global Relief Model.`,url:`https://doi.org/10.25921/fd45-gt74`},{id:`natural-earth-terrain`,kind:`data`,name:`Natural Earth 1:10m land、1:50m lakes、1:50m Antarctic ice shelves`,provider:`Natural Earth`,license:`公眾領域（Public Domain）`,processing:`只當遮罩用在「地形」底圖：陸地窪地與海平面以下低地的海陸判定、湖泊填色、南極冰棚填色（不畫線）。Made with Natural Earth.`,url:`https://www.naturalearthdata.com/`},{id:`natural-earth`,kind:`data`,name:`Natural Earth 1:5 千萬 國家界線與陸地輪廓（4.1.0 版）`,provider:`Natural Earth（naturalearthdata.com）`,license:`公眾領域（Public Domain）`,processing:`取自 world-atlas 套件（2.0.2 版，ISC 授權）轉成 TopoJSON 的版本。本站由國家多邊形取出海岸線與國界，濾掉 180 度經線與南極點上為了封閉多邊形而加的邊；「素面」底圖（以及地形底圖還沒載入時）是由陸地輪廓塗色而成。國界以 Natural Earth 資料為底，只改畫克里米亞與西撒哈拉兩處，其餘照原資料。湖泊取自 Natural Earth 1:50m 湖泊，剔除澳大利亞的間歇性鹽湖與小湖。`,url:`https://www.naturalearthdata.com/`},{id:`natural-earth-rivers`,kind:`data`,name:`Natural Earth 1:10m Rivers + lake centerlines（5.0 版）`,provider:`Natural Earth`,license:`公眾領域（Public Domain）`,processing:`「河川」方塊的世界大河主流線：取 44 條大河的主流（含湖心線），線段拼接、簡化約 1.5 公里；河口線頭對齊本站海岸線：伸到海上的切在海岸上，沒到海的接 Natural Earth 1:50m 同一條河的線，沒有可接的線時補一小段直線（示意）；長江鎮江以下沿 Natural Earth 1:10m 陸地挖空的江面算中線，經江陰、走南支接到地形底圖上的長江口（示意）。淮河、湄公河源頭段、聖羅倫斯河改用下三條。Made with Natural Earth.`,url:`https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-rivers-lake-centerlines/`},{id:`osm-huaihe`,kind:`data`,name:`淮河河道：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,provider:`OpenStreetMap contributors`,license:`ODbL 1.0（Open Database License）`,processing:`「河川」方塊的淮河：取 OpenStreetMap 淮河（relation 407487）從源頭經洪澤湖、入江水道到三江營入長江的河道，洪澤湖出口斷開的一段以同一來源的水道補接，簡化約 1.5 公里。`,url:`https://www.openstreetmap.org/copyright`},{id:`osm-mekong-source`,kind:`data`,name:`湄公河（瀾滄江）源頭段河道：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,provider:`OpenStreetMap contributors`,license:`ODbL 1.0（Open Database License）`,processing:`「河川」方塊的湄公河：Natural Earth 的線只到扎曲中段（東經 96.94 度），上游改取 OpenStreetMap 扎曲（relation 9395016）與扎阿曲（5 條 way）從源頭到接點的河道，簡化約 1.5 公里，接在 Natural Earth 線的上游端。正源與源頭的依據：周長進、關志華、冷允法（2000）〈瀾滄江（湄公河）正源問題〉《水利水電科技進展》20(3):15–17——正源為扎阿曲，源頭在青海省雜多縣果宗木查山；周長進、關志華（2001）《地理研究》20(2):184–190。`,url:`https://www.openstreetmap.org/copyright`},{id:`osm-st-lawrence`,kind:`data`,name:`聖羅倫斯河河道：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,provider:`OpenStreetMap contributors`,license:`ODbL 1.0（Open Database License）`,processing:`「河川」方塊與地形剖面的聖羅倫斯河：取 OpenStreetMap 聖羅倫斯河（relation 6122656）從安大略湖出口經蒙特婁、魁北克市，沿河口灣中線到安蒂科斯蒂島西南的河道，簡化約 1.5 公里。河口的位置依加拿大水道測量局《Sailing Directions ATL 110》所載、加拿大地理委員會決定的河與灣的界線（羅西耶角 Cap des Rosiers 到安蒂科斯蒂島西端 Pointe Ouest）；長度參考美國國家海洋暨大氣總署《United States Coast Pilot 6》第 4 章（744 英里，約 1,197 公里）。`,url:`https://www.openstreetmap.org/copyright`}]},{id:`timezone`,title:`時區與航程換算`,basis:[{text:`理論時區：地球自轉一圈 24 小時，經度每 15 度相差 1 小時；1884 年的國際子午線會議選定以格林威治子午線為本初子午線。`,refs:[{label:`英國皇家格林威治博物館〈Greenwich Mean Time (GMT)〉`,url:`https://www.rmg.co.uk/stories/topics/greenwich-mean-time-gmt`}]},{text:`世界時間標準：世界協調時（UTC），以國際原子時為基礎，由國際度量衡局（BIPM）計算發布。`,refs:[{label:`國家時間與頻率標準實驗室〈閏秒調整〉`,url:`https://www.stdtime.gov.tw/chrono/index_1_4.html`},{label:`BIPM〈Time metrology〉`,url:`https://www.bipm.org/en/time-metrology`}]},{text:`實際時區：各國自行訂定標準時間；IANA 時區資料庫記錄世界各地當地時間的歷史與現況。`,refs:[{label:`IANA〈Time Zone Database〉`,url:`https://www.iana.org/time-zones`}]},{text:`國際換日線：沒有國際法律地位，大致沿 180 度經線，依各國選用的日期彎折。`,refs:[{label:`NOAA National Ocean Service〈What is the international date line?〉`,url:`https://oceanservice.noaa.gov/facts/international-date-line.html`}]},{text:`晝夜與晨昏線：依太陽赤緯計算；對應 108 課綱自然科學領域 Id-Ⅳ-1～3（晝夜長短、太陽照射角度、四季成因）。`,refs:[{label:`NOAA GML〈General Solar Position Calculations〉`,url:`https://gml.noaa.gov/grad/solcalc/solareqns.PDF`}]},{text:`課程對應：國中地理地Aa-Ⅳ-1 全球經緯度座標系統。`,refs:[Ty]}],entries:[{id:`tz-boundary-builder`,kind:`data`,name:`timezone-boundary-builder 時區界線（2026f 版，timezones-with-oceans-now）`,provider:`timezone-boundary-builder（Evan Siroky 等）；界線取自 © OpenStreetMap contributors`,license:`ODbL 1.0（Open Database License）`,processing:`轉成約 0.09 度格網；每一塊依 IANA 時區代號取標準時間（不計夏令時間）；新疆的重疊取北京時間；Eucla（+8:45）併入 +8；克里米亞畫 +2、西撒哈拉畫 0（用 Natural Earth 國家多邊形覆寫）；南極洲陸地與冰棚不上色；沿岸海上幾格取鄰近陸地的值`,url:`https://github.com/evansiroky/timezone-boundary-builder`},{id:`ne-date-line`,kind:`data`,name:`Natural Earth 1:10m 地理線（Geographic Lines，5.0.0 版）的國際換日線`,provider:`Natural Earth`,license:`公眾領域`,processing:`五段依端點接成一條，原樣繪製，未簡化、未改線；也用來決定日期分區（理論時區與實際時區的日期都以這條線為界）。換日線沒有國際條約規定的畫法`,url:`https://www.naturalearthdata.com/`},{id:`iana-tzdb`,kind:`data`,name:`IANA 時區資料庫（tzdb）`,provider:`IANA`,license:`公眾領域（tz 資料庫 LICENSE 檔：所有程式與資料檔屬公眾領域）`,processing:`只用來決定各時區代號的標準時間（不含夏令時間）。時區界線的分群是 2026f 版（timezone-boundary-builder 2026f）；各群的標準時間用 Node.js 內建的 2026a 版時區資料計算，再以 Chrome 內建的較新版本逐一核對。時區主題 31 城中的 17 城（首爾、新加坡、加德滿都、德黑蘭等）座標取 2026f 版 zone1970.tab（雷克雅維克取 zone.tab）的時區代表點，四捨五入到 0.01 度`,url:`https://www.iana.org/time-zones`},{id:`ne-populated-places`,kind:`data`,name:`Natural Earth 1:10m Populated Places（simple 版，5.1.2 版）`,provider:`Natural Earth`,license:`公眾領域`,processing:`時區主題 31 城中的 14 城（臺北、東京、北京、曼谷、杜拜、新德里、倫敦、開羅、約翰尼斯堡、紐約、洛杉磯、里約熱內盧、雪梨、奧克蘭）的城市點座標，四捨五入到 0.01 度。Made with Natural Earth.`,url:`https://www.naturalearthdata.com/`},{id:`noaa-solar`,kind:`data`,name:`太陽位置的一般近似式（General Solar Position Calculations）`,provider:`NOAA Global Monitoring Laboratory`,license:`公有領域（NOAA GML 網站聲明：不得宣稱為己有、不得暗示 NOAA 背書、不得修改後當成官方資料）`,processing:`用其中的太陽赤緯公式算晝夜與晨昏線；直射點的經度預設用平太陽（不計均時差），切到「真太陽」時加上同一文件的均時差公式；晨昏線未計大氣折射。公式由本站改寫成程式，不是官方資料。Data provided by NOAA Global Monitoring Laboratory, Boulder, Colorado, USA (https://gml.noaa.gov)`,url:`https://gml.noaa.gov/grad/solcalc/solareqns.PDF`},{id:`ci-timetable`,kind:`data`,name:`中華航空 2026/10/25–2027/3/27 時刻表（Issue 1）`,provider:`中華航空`,license:`航空公司公開的時刻表，只引用班次時刻與飛行時間；使用條件見原網站`,processing:`依中華航空 2026/10/25–2027/3/27 時刻表，取 CI100（桃園→成田）、CI101（成田→桃園）的起飛、抵達當地時刻與飛行時間，用在臺北⇄東京的航程換算、去回對照與鐘面時間。班表每年夏、冬兩季會調整`,url:`https://www.china-airlines.com/tw/zh/booking/timetable`},{id:`br-schedule`,kind:`data`,name:`長榮航空官網航班時刻表`,provider:`長榮航空`,license:`航空公司公開的時刻表，只引用班次時刻；使用條件見原網站`,processing:`依長榮航空官網航班時刻表（2026 年 11 月查詢，冬季班次）：BR12（桃園→洛杉磯）、BR11（洛杉磯→桃園）用在臺北⇄洛杉磯的航程換算與去回對照；去回對照的冬季／夏季小表用 BR198、BR197、BR12、BR11（冬季為 2026 年 11–12 月班次、夏季為 2027 年 7 月班次）。飛行時間由起飛、抵達的當地時刻換算。班表每年夏、冬兩季會調整`,url:`https://booking.evaair.com/flyeva/eva/b2c/flight-schedules.aspx?lang=zh-tw`}],note:`高空西風的位置與粗細、空速與風速都是示意，不是資料；航程換算的飛行時數除了取自上列班表的臺北⇄東京、臺北⇄洛杉磯，都是示意。高空西風的學理見「大氣環流與洋流」一節。`},{id:`circulation`,title:`大氣環流與洋流`,basis:[{text:`三胞環流模式：每個半球有哈德里胞、佛雷爾胞、極地胞三個環流；高壓帶約在南北緯 30 度與兩極。真實環流比模型複雜。`,refs:[Ey,Dy]},{text:`風的成因：氣壓差產生風，水平運動受氣壓梯度力、科氏力和摩擦力影響（108 課綱自然科學領域 Ib-Ⅳ-2、EIb-Vc-6）。`},{text:`季風：陸地與海洋受熱差異造成冬夏風向反轉；臺灣秋冬受東北季風、夏季受西南季風影響（108 課綱自然科學領域 Ib-Ⅳ-6）。`,refs:[ky]},Ay,{text:`間熱帶輻合帶：兩半球信風的輻合帶，與哈德里胞上升支位置相同，隨季節南北移動。`,refs:[Oy,{label:`Schneider、Bischoff 與 Haug（2014）〈Migrations and dynamics of the intertropical convergence zone〉，Nature 513`,url:`https://www.whoi.edu/cms/files/schneider14nat_285505.pdf`}]},{text:`表層洋流：主要由盛行風驅動，受科氏力偏轉（艾克曼螺旋）；大洋西側的邊界流強而窄、東側弱而寬（108 課綱自然科學領域 EIc-Vc-1）。`,refs:[{label:`NOAA National Ocean Service〈The Coriolis Effect〉`,url:`https://oceanservice.noaa.gov/education/tutorial_currents/04currents1.html`},{label:`NOAA National Ocean Service〈Boundary Currents〉`,url:`https://oceanservice.noaa.gov/education/tutorial_currents/04currents3.html`},{label:`NOAA National Ocean Service〈The Ekman Spiral〉`,url:`https://oceanservice.noaa.gov/education/tutorial_currents/04currents4.html`}]},{text:`赤道逆流：太平洋與大西洋的北赤道逆流約在北緯 4 到 10 度之間向東流，太平洋段由西往東略往北移；印度洋在冬季風期，向東的南赤道逆流在赤道以南。本站依此定出赤道逆流的緯度。`,refs:[{label:`Leetmaa、McCreary 與 Moore（1981）〈Equatorial Currents: Observations and Theory〉，Evolution of Physical Oceanography 第 6 章`,url:`https://ocw.mit.edu/ans7870/textbooks/Wunsch/Edited/Chapter6.pdf`},{label:`Johnson 等（2002）Progress in Oceanography 52（NOAA PMEL）`,url:`https://pmel.noaa.gov/pubs/outstand/john2337/zonal_velocity.shtml`},{label:`Schott 與 McCreary（2001）Progress in Oceanography 51`,url:`https://www.whoi.edu/cms/files/schott_mccreary_41948.pdf`}]},{text:`溫鹽環流：由海水密度差異驅動的深層流動（108 課綱自然科學領域 EIc-Va-1）；北大西洋、印度洋、太平洋的深層水往南流，在南極周圍的海洋湧升。圖上南極周圍的「湧升」標在極鋒以南，位置是示意。`,refs:[{label:`Marshall 與 Speer（2012）〈Closure of the meridional overturning circulation through Southern Ocean upwelling〉，Nature Geoscience 5`,url:`https://www.whoi.edu/cms/files/marshall_speer_natgeo2012_270284.pdf`},{label:`Talley（2013）〈Closure of the global overturning circulation through the Indian, Pacific, and Southern Oceans〉，Oceanography 26`,url:`https://talleylab.ucsd.edu/ltalley/papers/2010s/talley_GOC_oceanography_feb2013.pdf`}]},{text:`臺灣海峽的海流：海峽東側往北流的海水，夏季以南海的海水為主，其他季節以黑潮支流的海水為主；本站夏季的路線由南海畫進海峽，和部分課本示意圖由巴士海峽畫起不同。`,refs:[{label:`Jan 等（2002）〈Seasonal variation of the circulation in the Taiwan Strait〉，Journal of Marine Systems 35（臺灣大學學術典藏）`,url:`https://scholars.lib.ntu.edu.tw/entities/publication/cd7de2b9-bf79-4511-8692-9172ecbe638b`}]},{text:`南赤道洋流的緯度範圍：依美國氣象學會《氣象詞彙》，太平洋與大西洋約在北緯 3 度到南緯 25 度，印度洋約在南緯 8 到 30 度（9 月往北擴到南緯 6 度）。`,refs:[{label:`美國氣象學會 Glossary of Meteorology〈South Equatorial Current〉`,url:`https://glossary.ametsoc.org/wiki/South_equatorial_current`}]},{text:`洋流流量（線條粗細）：以美國氣象學會《氣象詞彙》各洋流條目的體積流量為主（1 Sv＝每秒 100 萬立方公尺）；查不到可靠數字的洋流，粗細不代表流量。`,refs:[{label:`美國氣象學會 Glossary of Meteorology〈Antarctic Circumpolar Current〉等`,url:`https://glossary.ametsoc.org/`},{label:`Donohue 等（2016）Geophysical Research Letters 43（西風漂流流量實測）`,url:`https://digitalcommons.uri.edu/gsofacpubs/1235/`}]},{text:`課程對應：高中地理地Ba-Ⅴ-2 大氣環流與洋流。`,refs:[Ty]}],entries:[{id:`circulation-ecc-wwd`,kind:`reference`,name:`赤道逆流、西風漂流的說明：JetStream MAX〈Major Ocean Currents〉、〈Antarctic Ocean Circulation〉`,provider:`NOAA National Weather Service（JetStream MAX，威斯康辛大學 CIMSS 轉載）、Woods Hole Oceanographic Institution（伍茲霍爾海洋研究所 Dive & Discover）`,license:`NOAA：美國政府作品，公有領域；WHOI：—（只取事實）`,processing:`只取「赤道逆流的方向和盛行風相反」「西風漂流由西風推動、是唯一環繞地球一圈並連接三大洋的洋流」這幾項事實；文字由本站改寫。`,url:`https://divediscover.whoi.edu/polar-regions/antarctic-ocean-circulation`},{id:`circulation-drawn`,kind:`reference`,name:`氣壓帶、風帶、洋流、溫鹽環流、間熱帶輻合帶的示意路徑`,provider:`本網站繪製`,license:`—`,processing:`依上列文獻的文字描述，自己用經緯度定點，沒有描圖、沒有用實測流場；個別洋流的位置依 Talley（SIO 210 課程講義）、Schott 與 McCreary（2001）、Johnson 等（2002）的研究定位。環流圈高度誇大；一月、七月氣壓帶移動約 5 度為示意；暖流、涼流、寒流沿用課本分類。`,url:``}]},{id:`enso`,title:`聖嬰與反聖嬰`,basis:[{text:`聖嬰—南方振盪（ENSO）：赤道太平洋大氣與海洋的交互作用。正常年西太平洋的溫暖洋面使空氣上升，在對流層頂附近流向東太平洋後下沉，形成沃克環流；聖嬰時中、東太平洋海溫偏高、信風減弱。聖嬰以 Niño 3.4 區海溫距平的三個月滑動平均（ONI）判定，連續 5 個值達 +0.5 以上為聖嬰。`,refs:[jy]},{text:`採用的指標：本站依中央氣象署，用海洋聖嬰指標（ONI）判定聖嬰。美國氣象局自 2026 年 2 月 1 日起，官方監測與預測改用「相對海洋聖嬰指標（RONI）」，先扣掉整個熱帶海域的平均海溫距平再計算；兩種指標對同一段時間的判定可能不同。`,refs:[jy,My]},{text:`課程對應：108 課綱自然科學領域 EIb-Vc-7「大氣與海洋的交互作用會影響天氣，造成氣候變化，例如：聖嬰現象」。`}],entries:[{id:`cwa-enso-walker`,kind:`reference`,name:`聖嬰專區〈ENSO 簡介〉沃克環流示意圖（正常年、聖嬰、反聖嬰）`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`只參考三種狀態的環流圈數與上升、下沉位置，圖由本站重繪；箭頭長短與暖水範圍只是比較用，不是某一年的觀測；環流高度誇大。`,url:`https://climate.cwa.gov.tw/ENSO?subpage=Intro`},{id:`enso-2026-status`,kind:`reference`,name:`2026 年聖嬰現況與展望（說明卡「2026 年的聖嬰」的數字與用語）`,provider:`NOAA Climate Prediction Center〈ENSO Diagnostic Discussion〉2026-12-10；中央氣象署聖嬰專區〈聖嬰展望〉115 年 12 月 15 日、〈現況監測〉〈過去事件〉〈氣候影響〉，〈季長期天氣展望〉115 年 11 月 30 日；世界氣象組織 2026-12-03 發布的聖嬰訊息`,license:`NOAA／NWS：公眾領域；中央氣象署：政府網站資料開放宣告（須註明出處）`,processing:`強度分級、「超強」用語與海洋聖嬰指標（ONI）名稱依中央氣象署；海溫高出平常的度數（2026 年 9～11 月季平均約 2.7°C）與「1950 年以來同期最高」依中央氣象署〈聖嬰展望〉與〈現況監測〉，並和 NOAA 的季平均核對；高峰與減弱時間依 NOAA 與氣象署展望；超強聖嬰發展的冬天臺灣西半部雨量偏多，依〈季長期天氣展望〉；「是不是有紀錄以來最強」並列世界氣象組織與 NOAA 的說法。數字會隨新一期修正，讀取日期 2026-12-16。`,url:`https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_dec2026/ensodisc.shtml`},{id:`noaa-crw-ssta-20261206`,kind:`data`,name:`全球每日海面溫度距平圖（2026 年 12 月 6 日，Daily 5km SST Anomalies v3.1）`,provider:`NOAA Coral Reef Watch（美國國家海洋暨大氣總署珊瑚礁觀測計畫）`,license:`公眾領域（NOAA Coral Reef Watch 網站聲明；請署名 NOAA Coral Reef Watch）`,processing:`原圖原樣轉載，只轉成 WebP 並等比例縮小（1787 → 1600 像素寬），未裁切、未改色、未加字；圖上的 NOAA 標誌屬原圖的一部分。本站轉載不代表 NOAA 認可本站。`,url:`https://coralreefwatch.noaa.gov/product/5km/index_5km_ssta.php`},...pp()?[nb]:[],{id:`noaa-cpc-oni`,kind:`data`,name:`海洋聖嬰指標（ONI）數值表，1950 年至 2026 年 9～11 月（說明卡「2026 年的聖嬰」延伸說明的折線圖）`,provider:`NOAA Climate Prediction Center（美國國家海洋暨大氣總署氣候預報中心），Oceanic Niño Index（ERSSTv6）`,license:`公眾領域（美國聯邦政府作品）`,processing:`取用數值表的三個月滑動平均距平（°C），本站自繪折線圖：比平常暖塗紅、比平常冷塗藍，畫出 ±0.5°C 參考線，標出 1982–83、1997–98、2015–16 與 2026 的高峰。數值未修改；取得日期 2026-12-12，數值會隨新一期修正。`,url:`https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt`}]},{id:`climate`,title:`氣候分區與氣候圖`,basis:[{text:`分類法：柯本—蓋格氣候分類法（Köppen–Geiger），以最冷月、最暖月均溫與年雨量、雨季分配劃分氣候，是最常用的氣候分類。主要門檻：最冷月均溫 18 °C 以上為熱帶；最暖月均溫不到 10 °C 為極地氣候（E 類；國內課本的「寒帶氣候」還包含副極地）；溫帶與冷溫帶以最冷月 −3 °C（柯本原訂，Kottek 等 2006 沿用）或 0 °C（Peel 等 2007、Beck 等 2018 採用）為界；乾燥氣候以年雨量和依氣溫計算的門檻比較。`,refs:[{label:`Kottek 等（2006）World Map of the Köppen-Geiger climate classification updated`,url:`https://doi.org/10.1127/0941-2948/2006/0130`},{label:`Peel 等（2007）Updated world map of the Köppen-Geiger climate classification`,url:`https://hess.copernicus.org/articles/11/1633/2007/`},{label:`Beck 等（2018）Present and future Köppen-Geiger climate classification maps at 1-km resolution`,url:`https://doi.org/10.1038/sdata.2018.214`}]},{text:`本站的分類：採國內課本的 16 類名稱。氣溫分界採用 Peel、Finlayson、McMahon（2007）柯本—蓋格分類的門檻（例如最冷月均溫 0 °C、18 °C，最暖月均溫 10 °C、22 °C）；沙漠約 250 毫米以下、草原約 250～500 毫米的年雨量是概略值；季風、高地氣候依課本歸類，高地氣候不設固定的溫度門檻。這是教學用的簡化判準，與柯本代碼的計算方式不完全相同。季風三類、夏雨型暖溫帶、高地氣候在柯本系統中沒有同名類別；高地氣候不屬於柯本原始或修訂的系統。各類型卡的「延伸說明」列出大致對應的柯本代碼。`,refs:[{label:`Peel、Finlayson、McMahon（2007）Updated world map of the Köppen-Geiger climate classification`,url:`https://hess.copernicus.org/articles/11/1633/2007/`},{label:`大英百科〈highland climate〉`,url:`https://www.britannica.com/science/highland-climate`}]},{text:`年降水量圖：分級照國中課本的年降水量分布圖（50、100、250、500、750、1000、1500、2000 毫米），等雨量線畫 250、500、750、1000 毫米。`},{text:`平均氣溫圖：一月、七月的月均溫分 10 級（−30、−20、−10、0、10、18、20、25、30 °C 為界），級界取課本判讀氣候的門檻：最冷月 0 °C、18 °C，最暖月 10 °C；20 °C 是課本判讀中國境內高地氣候時用的最暖月界線，不是各地通用的標準。等溫線畫一月 0 °C、18 °C 與七月 10 °C、20 °C。課本以秦嶺—淮河一線作為中國一月 0 °C 等溫線的大致位置；本圖用 1991–2020 年資料，0 °C 線東段在黃河下游一帶，比淮河偏北。山區的 0 °C 等溫線是隨資料時段升降的高度帶（白紅英等 2012，秦嶺 1959–2009 年平均上升約 144 公尺）。`,refs:[{label:`白紅英、馬新萍、高翔、侯欽磊（2012）〈基於 DEM 的秦嶺山地 1 月氣溫及 0℃ 等溫線變化〉，《地理學報》67(11)`,url:`https://doi.org/10.11821/xb201211001`}]},...zf()?[ib]:[],{text:`成因：氣壓帶與行星風系、季風、洋流（見「大氣環流與洋流」一節）。`,refs:[Ey]},Ay,{text:`氣候平均值：採世界氣象組織的 30 年氣候標準值（1991–2020）。`,refs:[{label:`NOAA NCEI〈WMO Climate Normals〉`,url:`https://www.ncei.noaa.gov/products/wmo-climate-normals`}]},{text:`課程對應：高中地理地Ba-Ⅴ-3 氣候類型、地Ba-Ⅴ-2 大氣環流與洋流、地Ba-Ⅴ-4 氣候與自然景觀帶；國中地理地Ac-Ⅳ-1 天氣與氣候、地Ac-Ⅳ-2 臺灣的氣候特色。課綱沒有指定氣候分類法。`,refs:[Ty]}],entries:[...zf()?[ab]:[],{id:`ftj-climate-map`,kind:`reference`,name:`世界氣候分區圖；〈中國氣候與傳統農牧〉圖；115 年全攻略填圖集（p.16、p.32–34）`,provider:`翻轉地理教室`,license:Hb,processing:`分類學理：柯本—蓋格氣候分類（見上方學理依據），並依國中社會課綱與教科書的簡化類型歸併為 16 類。數據依據：代表城市的月均溫與月雨量取自世界氣象組織 1991–2020 氣候標準值（臺灣城市用中央氣象署月平均）；年降水量、平均氣溫圖層取自 GPCC 與 NOAA 的格網資料（見本節其他條目）。分區範圍：參酌翻轉地理教室〈世界氣候分區圖〉繪製（經原作者同意使用；此部分不在本教具的 CC 授權範圍內）——配準取樣成 0.125 度格網並平滑，界線是概略的；中國境內參酌〈中國氣候與傳統農牧〉圖；臺灣以北回歸線分副熱帶季風與熱帶季風（填圖集 p.16）；參考圖沒有畫出或沒有上色的小島，先依同緯度最近陸地推定，再逐批依測站的氣溫與雨量更正：世界氣象組織 1991–2020 標準值、NOAA GHCN 月資料（第 4 版：https://www.ncei.noaa.gov/data/ghcnm/v4/precipitation/ ），島上沒有測站的參考鄰近測站與 GPCC 格網雨量；還沒有資料可對的仍是推定。大陸部分，澳大利亞維多利亞州南部、索馬利亞南部依測站資料並對照國中課本更正。課本的分區是教學用的簡化畫法，界線位置與依實測資料逐格計算的柯本分類圖不盡相同。`,url:Bb},{id:`wmo-normals-9120`,kind:`data`,name:`WMO 1991–2020 氣候標準值（v6.6 彙整檔：TAVG、PRCP）`,provider:`世界氣象組織（WMO）會員國，NOAA NCEI 典藏（Accession 0253808）`,license:`典藏頁只要求照格式引用：WMO Member Nations (2023). WMO Climatological Standard Normals for 1991-2020 (NCEI Accession 0253808). TAVG、PRCP 月值，v6.6 彙整檔. NOAA National Centers for Environmental Information. Dataset. https://doi.org/10.25921/800j-vn07`,processing:`取各城測站的月均溫與月降水量，照原值顯示；站號列在圖卡的資料說明。`,url:`https://doi.org/10.25921/800j-vn07`},{id:`gpcc-clim-v2022`,kind:`data`,name:`GPCC Climatology Version 2022 at 0.25°（1991–2020 月降水量氣候值）`,provider:`Global Precipitation Climatology Centre（GPCC），Deutscher Wetterdienst；Rustemeier, E.; Hänsel, S.; Finger, P.; Schneider, U.; Ziese, M. (2022)`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ；Deutscher Wetterdienst 開放資料），須註明來源；DOI 10.5676/DWD_GPCC/CLIM_M_V2022_025。Datenbasis: Deutscher Wetterdienst, Rasterdaten bildlich wiedergegeben`,processing:`本站依課本分級重新分類繪製：12 個月加總成年降水量，分成 9 級上色（只畫陸地，南極洲沒有資料）；等雨量線由平滑後的格網計算。城市的雨量數字仍用測站值，不用這份格網。`,url:`https://doi.org/10.5676/DWD_GPCC/CLIM_M_V2022_025`},{id:`ghcn-cams-temp`,kind:`data`,name:`GHCN_CAMS Gridded 2m Temperature (Land)，1991–2020 長期月平均（0.5°；一月、七月）`,provider:`GHCN_CAMS Gridded 2m Temperature (Land) data provided by the NOAA PSL, Boulder, Colorado, USA, from their website at https://psl.noaa.gov；Fan, Y., and H. van den Dool (2008), A global monthly land surface air temperature analysis for 1948-present, J. Geophys. Res., 113, D01103, doi:10.1029/2007JD008470`,license:`資料頁 Usage Restrictions: None（請求顯名 NOAA PSL 並引用上列論文）`,processing:`本站取一月、七月，依 10 級重新分類上色（只畫陸地，南極洲沒有資料），等溫線由平滑後的格網計算。是實際近地面氣溫（依格網平均高度），沒有換算到海平面；0.5 度格把山與谷平均在一起，山區和測站可能差很多。做過四處假值修正：哥倫比亞亞馬孫（向南連到秘魯亞馬孫）一塊沒有測站的格網高達 59 °C，附近測站約 27 °C，高於 30 °C 的那一塊改用外圍正常格的中位數（一月 27.5 °C、七月 27.1 °C）；哥倫比亞太平洋岸 Chocó 低地一塊格網 29～34 °C，附近測站 El Carano 一月 26.8 °C，高於 29 °C 的那一塊同樣改用外圍正常低地格（24～29 °C）的中位數（一月 27.6 °C、七月 27.2 °C）；秘魯南部到智利北部海岸一條 1～3 格寬的帶子比海岸測站（Arica、Iquique 一月約 22 °C）高出 3～16 °C，標成無資料、不上色；秘魯中北部海岸（利馬一帶）一條 1～2 格寬的帶子格網一月 26～30 °C，明顯高於沿岸的實際氣溫，同樣標成無資料。資料限制：撒哈拉、阿拉伯沒有測站的地方七月格網值偏高（最高約 50 °C），分級（30 °C 以上）不受影響。`,url:`https://psl.noaa.gov/data/gridded/data.ghcncams.html`},{id:`cwa-monthly-mean`,kind:`data`,name:`氣候月平均（1991–2020）：臺北、高雄（舊高雄站 467440）、淡水、花蓮、臺中、恆春`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`照原值顯示。`,url:`https://www.cwa.gov.tw/V8/C/C/Statistics/monthlymean.html`},{id:`cwa-station-hengchun`,kind:`data`,name:`恆春氣象站（46759）測站位置`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`城市點的經緯度取到小數 3 位（120.746°E、22.004°N），海拔 22.3 公尺。`,url:`https://www.cwa.gov.tw/V8/C/A/organ/46759.html`},{id:`ipma-normals-9120`,kind:`data`,name:`氣候平年值 1991–2020：里斯本（535 Lisboa, Geofísico）`,provider:`葡萄牙海洋大氣研究所（Instituto Português do Mar e da Atmosfera，IPMA）`,license:`依 IPMA 網站使用條件：可免費使用，不得營利，須註明來源（https://www.ipma.pt/pt/siteinfo/ ）。Fonte: IPMA。此部分不在本教具的 CC 授權範圍內`,processing:`取月平均氣溫與月降水量，照原值顯示；網頁沒有年值，年均溫與年雨量由 12 個月計算。`,url:`https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/`},{id:`eccc-normals-9120`,kind:`data`,name:`Canadian Climate Normals 1991–2020：溫哥華（VANCOUVER INTERNATIONAL (AIRPORT)，Climate ID 1108395）、多倫多（TORONTO PEARSON (AIRPORT)，Climate ID 6158731）`,provider:`加拿大環境與氣候變遷部（Environment and Climate Change Canada，ECCC）`,license:`須註明出處：based on Environment and Climate Change Canada data；不得對產品本身收費（加值服務可以收）；再散布時接手的人須同意相同條件（合約：https://climate.weather.gc.ca/prods_servs/attachment1_e.html ）`,processing:`取月平均氣溫（Daily Average）與月降水量、年值，照原值顯示。`,url:`https://climate.weather.gc.ca/climate_normals/results_1991_2020_e.html?searchType=stnName_1991&txtStationName_1991=vancouver&searchMethod=contains&txtCentralLatMin=0&txtCentralLatSec=0&txtCentralLongMin=0&txtCentralLongSec=0&climate_id=1108395&dispBack=0`},{id:`scar-reader-vostok`,kind:`data`,name:`SCAR READER 地面測站月均溫：沃斯托克站（89606 Vostok）`,provider:`英國南極調查所（British Antarctic Survey，BAS）`,license:`Open Government Licence v3.0（https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/ ），須註明來源。Contains public sector information licensed under the Open Government Licence v3.0.`,processing:`取 1991–2020 年逐年的月均溫，由本站平均（缺測的月份略過，每個月有 27～29 年的資料），不是官方公布的平年值；年均溫由 12 個月計算。降水沒有可靠的觀測值，不列。`,url:`https://legacy.bas.ac.uk/met/READER/surface/Vostok.All.temperature.html`},{id:`jma-world-normals`,kind:`data`,name:`世界各地平年值（世界の地点別平年値）：加爾各答（42807）、胡志明市（48900）、雅典（16716）、奈洛比（63740）、阿迪斯阿貝巴（63450）、利馬（84628）`,provider:`日本氣象廳（Japan Meteorological Agency，JMA）`,license:`Public Data License (Version 1.0)，與 CC BY 4.0 相容，須註明來源（https://www.jma.go.jp/jma/en/copyright.html ）。Source: Japan Meteorological Agency website (https://www.data.jma.go.jp/cpd/monitor/nrmlist/NrmMonth.php?stn=42807 、https://www.data.jma.go.jp/cpd/monitor/nrmlist/NrmMonth.php?stn=48900 ，以及 stn=16716、63740、63450、84628 各頁)。年均溫與年雨量由本站計算：Based on “世界の地点別平年値” (Japan Meteorological Agency) (https://www.data.jma.go.jp/cpd/monitor/nrmlist/ )`,processing:`加爾各答取月均溫與月降水量；胡志明市這裡只有月均溫，雨量另取自世界天氣資訊網（見下一筆），所以氣溫與雨量出自兩個來源。月值照原值顯示，年均溫與年雨量由本站用 12 個月計算。雅典、奈洛比、阿迪斯阿貝巴、利馬取月均溫與月降水量。這是日本氣象廳整理的數值，不是印度、越南、希臘、肯亞、衣索比亞、秘魯官方公布的平年值；統計期間為 1991–2020 年（見日本氣象廳「世界の地点別平年値」說明頁）。`,url:`https://www.data.jma.go.jp/cpd/monitor/nrmlist/NrmMonth.php?stn=42807`},{id:`wwis-hochiminh`,kind:`data`,name:`世界天氣資訊網（World Weather Information Service）：胡志明市月降水量（1991–2020）`,provider:`世界氣象組織（WMO），資料由越南氣象水文機構提供`,license:`使用說明要求註明來源（“Acknowledgement must be given to the WMO World Weather Information Service (https://worldweather.wmo.int) as the source of information”）並照原值引用；此部分維持原條款，不在本教具的 CC 授權範圍內（https://worldweather.wmo.int/en/dataguide.html ）`,processing:`月降水量照原值（整數）顯示；年雨量由本站用 12 個月計算。氣溫取自日本氣象廳（見上一筆）。`,url:`https://worldweather.wmo.int/en/json/309_en.xml`},{id:`jma-normals-kawaguchiko`,kind:`data`,name:`平年值 1991–2020：河口湖（47640）`,provider:`日本氣象廳（Japan Meteorological Agency，JMA）`,license:`Public Data License (Version 1.0)，與 CC BY 4.0 相容，須註明來源（https://www.jma.go.jp/jma/en/copyright.html ）。Source: Japan Meteorological Agency website (https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=49&block_no=47640 )`,processing:`取月平均氣溫、月降水量與年值，照原值顯示。測站位置與海拔（35.50°N、138.76°E、860 公尺）取自同機關的測站表（https://www.jma.go.jp/bosai/amedas/const/amedastable.json ）。`,url:`https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=49&block_no=47640`},{id:`natural-earth-climate-mask`,kind:`data`,name:`Natural Earth 陸地輪廓（與「地球底座」一節的條目相同）`,provider:`Natural Earth（world-atlas）`,license:`公眾領域（Public Domain）`,processing:`分區只畫在陸地上：用同一份陸地輪廓做遮罩。`,url:`https://www.naturalearthdata.com/`}],note:`成因線索沿用「大氣環流與洋流」主題的資料。`},{id:`terrain`,title:`地形與河川`,basis:[{text:`地形分類與地形區名稱：課綱國中地理地Ab-Ⅳ-1 地形與海岸的分類、高中地理地Bb-Ⅴ-2 各類地形系統；地形區名稱依翻轉地理教室圖資與課本，譯名參考國家教育研究院樂詞網。`,refs:[Ty,{label:`國家教育研究院樂詞網`,url:`https://terms.naer.edu.tw/`}]},{text:`等高線與地形剖面：依國中地理課本〈繪製地形剖面圖〉的步驟（剖面線與等高線的交點 → 標到剖面圖 → 連成曲線）。「示意地形」的八種地形是本站用數學函式產生的理想化地形，不是真實地點，也沒有取用任何地形資料。`,refs:[Ty]},...cp()?[$y]:[],...fp()?[tb]:[],...lp()?[ob]:[]],entries:[...fp()?[rb]:[],{id:`tw-range-areas-method`,kind:`reference`,name:`五大山脈的大致範圍與走向線：山地定義與地形分區`,provider:`Körner 等（2011、2017）全球山地生物多樣性評估（GMBA）山地定義；林朝棨（1957）臺灣地形分區`,license:`學術文獻與政府網頁文字，只引用定義、分區界線與地名，不複製圖表`,processing:`「地形名稱」的五大山脈大致範圍由本網站計算。哪裡算山地：依 GMBA 的山地定義（Körner 等 2011；Körner 等 2017，Alpine Botany 第 127 卷）——3×3 個相距 30 弧秒的點，最高與最低相差超過 200 公尺就算山地；原定義用固定的 2.5 弧分方格，本站改成以每一格為中心的移動視窗，高程用內政部 20 公尺數值地形模型，並扣掉谷底平地（縱谷、盆地、寬河谷）。怎麼分成五塊：依林朝棨（1957）臺灣地形分區的界線（本站未見原書，依中文維基百科〈中央山脈〉〈雪山山脈〉〈玉山山脈〉〈阿里山山脈〉條目的轉述）——匹亞南構造線（蘭陽溪、大甲溪上游、濁水溪、郡大溪、荖濃溪）、濁水溪、陳有蘭溪與楠梓仙溪、花東縱谷；河道用經濟部水利署河川河道。大甲溪上游到濁水溪上游之間沒有界河，由本站取兩條主稜之間的谷。五條主稜同時往外長，在河谷相遇，五塊互不重疊；加里山一帶併入雪山山脈。山脈兩端的岬角、低丘陵與河口一帶高差不到門檻，不畫進範圍，所以範圍比山脈的起訖短。範圍是示意。五大山脈走向線：由內政部 20 公尺數值地形（降成約 200 公尺的格網）沿主稜、經過主要山峰追出；起訖地名依交通部觀光署臺灣觀光資訊網各山脈頁的文字，並對照經濟部中央地質調查所《梨山》地質圖幅說明書與國立自然科學博物館館訊。`,url:`https://doi.org/10.1007/s00035-016-0182-6`},{id:`moi-dtm20`,kind:`data`,name:`全臺灣 20 公尺網格數值地形模型 DTM（2022、2025、2026 年版；含澎湖、金門）`,provider:`內政部地政司`,license:Z(`內政部地政司 2022／2025／2026 全臺灣 20 公尺網格數值地形模型 DTM`),processing:`「地形與河川・臺灣」區域視圖的陸地高程：重新取樣成約 400、100、30 公尺三級格網，依高度分層設色並加上光源在西北的山體陰影；陸地或海洋以內政部國土測繪中心的縣市界為準。也用來計算「地形名稱」五大山脈的大致範圍與走向線（見〈五大山脈的大致範圍與走向線〉）。「人文環境特色・臺灣」選「地形」底圖時，陸地用同一份約 400、100 公尺格網與同一套設色、陰影（海不畫）。`+ub(`臺灣陸地的立體地形，以及山名標籤貼在山頂的高度（約 400、100 公尺格網）。`),url:`https://data.gov.tw/dataset/176927`},{id:`nlsc-boundary-1140318`,kind:`data`,name:`直轄市、縣市界線與鄉鎮市區界線（TWD97 經緯度，1140318 版）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 2025 直轄市、縣市界線（TWD97 經緯度）1140318 版；內政部國土測繪中心 2025 鄉鎮市區界線（TWD97 經緯度）1140318 版`),processing:`「地形與河川・臺灣」區域視圖的縣市界、鄉鎮市區界與名稱，以及判斷陸地或海洋的海岸線：界線經簡化（縣市之間與縣市內部的界線容許約 60 公尺、海岸約 5 公尺），以原圖為準。`+ub(`判斷哪裡是陸地、哪裡是海。`),url:`https://data.gov.tw/dataset/7441`},{id:`wra-rivers-reservoirs`,kind:`data`,name:`河川河道（資料集 25781）、水庫蓄水範圍（資料集 13795）；河川支流（資料集 25780）只用來核對名稱`,provider:`經濟部水利署`,license:Z(`經濟部水利署 2026 河川河道（統計年度 2000，詮釋資料 2026-11-14 更新）；經濟部水利署 2024 水庫蓄水範圍（建置日期 20240617）；經濟部水利署 2026 河川支流（統計年度 2000）`),processing:`「地形與河川・臺灣」區域視圖的河川湖泊：取課本與填圖集出現的 33 條河川的河道面、23 座水庫與攔河堰的蓄水範圍，以及日月潭、澄清湖、大鵬灣、鯉魚潭（花蓮縣壽豐鄉）的水面；轉成經緯度後簡化（容許約 25 公尺），以原圖為準。河道也用來劃分「地形名稱」五大山脈大致範圍的界河（見〈五大山脈的大致範圍與走向線〉）。`,url:`https://data.gov.tw/dataset/25781`},{id:`wra-basin`,kind:`data`,name:`經濟部水利署 2020 河川流域範圍圖（資料集 9823；清冊建置日期 20201007，圖資 2000 年產製）`,provider:`經濟部水利署`,license:`政府資料開放授權條款－第 1 版：此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：https://data.gov.tw/license`,processing:`「地形與河川・臺灣」區域視圖的流域：取填圖集 11 條主要河川的流域範圍，相鄰流域共用同一條界線、簡化（容許約 70 公尺），靠海的一側沿內政部國土測繪中心縣市界的海岸線；以原圖為準。`,url:`https://data.gov.tw/dataset/9823`},{id:`hydrobasins`,kind:`data`,name:`HydroBASINS v1c（標準版，第 12 層；亞洲、南美洲）`,provider:`World Wildlife Fund（WWF）HydroSHEDS`,license:`HydroSHEDS 授權合約（HydroBASINS 適用同一份合約）。這份流域資料依 HydroSHEDS 授權使用，不適用本站的 CC 授權，不得單獨取用、散布。`,processing:`「地形與河川」全球視圖的長江、黃河、恆河、亞馬孫河流域範圍取自 HydroBASINS，經合併化簡（同一條河的子流域合併成一個範圍，界線容許約 5 公里）；恆河只畫本流（與布拉馬普得拉河匯流處以上），長江不含淮河，黃河含鄂爾多斯內流區。This product 數位地球儀 incorporates data from the HydroSHEDS version 1 database which is © World Wildlife Fund, Inc. (2006-2022) and has been used herein under license. WWF has not evaluated the data as altered and incorporated within 數位地球儀, and therefore gives no warranty regarding its accuracy, completeness, currency or suitability for any particular purpose. Portions of the HydroSHEDS v1 database incorporate data which are the intellectual property rights of © USGS (2006-2008), NASA (2000-2005), ESRI (1992-1998), CIAT (2004-2006), UNEP-WCMC (1993), WWF (2004), Commonwealth of Australia (2007), and Her Royal Majesty and the British Crown and are used under license. The HydroSHEDS v1 database and more information are available at https://www.hydrosheds.org. Lehner, B., Verdin, K., Jarvis, A. (2008): New global hydrography derived from spaceborne elevation data. Eos, Transactions, AGU, 89(10): 93-94. 引用：Lehner, B., Grill G. (2013): Global river hydrography and network routing: baseline data and new approaches to study the world's large river systems. Hydrological Processes, 27(15): 2171–2186. Data is available at www.hydrosheds.org.`,url:`https://www.hydrosheds.org/products/hydrobasins`},{id:`gsmma-50k-fault`,kind:`data`,name:`五萬分之一臺灣地質圖—斷層（地質資料整合查詢 WMS 服務）`,provider:`經濟部地質調查及礦業管理中心`,license:Z(`經濟部地質調查及礦業管理中心 2026 五萬分之一臺灣地質圖—斷層（地質資料整合查詢 WMS 服務，2026 年 12 月取用）`),processing:`加里山山脈東界的斷層線位：經濟部地質調查及礦業管理中心「五萬分之一臺灣地質圖—斷層」（地質資料整合查詢 WMS 服務），依政府資料開放授權條款第 1 版使用；本站描繪並簡化。`,url:`https://www.gsmma.gov.tw/nss/p/J003`},{id:`ftj-taiwan-terrain-names`,kind:`reference`,name:`地名用字與位置：《115年全攻略填圖集（解答）》第 4 頁〈臺灣地形圖〉`,provider:`翻轉地理教室`,license:Hb,processing:`「地形與河川・臺灣」區域視圖的地形名稱（山脈、台地、盆地、丘陵、平原、山峰、離島、岬角、海域）用字照圖、名稱點依圖重新定位；圖不複製（五大山脈走向線與範圍的畫法見〈五大山脈的大致範圍與走向線〉）。`,url:Bb},{id:`etopo2022-15s`,kind:`data`,name:`ETOPO 2022 Global Relief Model，15 弧秒，冰面（surface）版 v1`,provider:`NOAA National Centers for Environmental Information (NCEI)`,license:`CC0 1.0`,processing:`「地形與河川・臺灣」區域視圖（東經 118.0～122.5 度、北緯 21.7～26.5 度）的海底地形；雪山山脈北段內政部 DTM 缺漏的一塊也以它補上。引用：NOAA National Centers for Environmental Information. 2022: ETOPO 2022 15 Arc-Second Global Relief Model. https://doi.org/10.25921/fd45-gt74`+ub(`臺灣周邊約 450 公尺的高程格網，補上另外兩份高程沒有涵蓋的陸地（海面一律畫成平的）。`),url:`https://doi.org/10.25921/fd45-gt74`},{id:`copernicus-glo30`,kind:`data`,name:`Copernicus DEM GLO-30（30 公尺；含建物與樹冠高度的地表模型）`,provider:`European Union / ESA（Copernicus）`,license:`Copernicus DEM 免費授權（依授權第 6(b) 條顯名、第 6(c) 條聲明）`,processing:`富士山區域，以及「地形與河川・臺灣」區域視圖的馬祖、烏坵與福建沿岸陸地：重新取樣成約 100、30 公尺格網後分層設色（「人文環境特色・臺灣」的「地形」底圖也用其中馬祖、烏坵的部分）。顯名（授權第 6(b) 條）：produced using Copernicus WorldDEM™-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved。聲明（授權第 6(c) 條）：The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM™-30（依法或受託負責 Copernicus 計畫的機構，對 Copernicus WorldDEM™-30 的任何使用不負任何責任）。`+ub(`馬祖、烏坵與福建沿岸陸地的立體地形。`),url:`https://registry.opendata.aws/copernicus-dem/`},{id:`copernicus-glo90`,kind:`data`,name:`Copernicus DEM GLO-90（90 公尺；含建物與樹冠高度的地表模型）`,provider:`European Union / ESA（Copernicus）`,license:`Copernicus DEM 免費授權（依授權第 6(b) 條顯名、第 6(c) 條聲明）`,processing:`大峽谷區域的陸地高程。顯名（授權第 6(b) 條）：produced using Copernicus WorldDEM™-90 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved。聲明（授權第 6(c) 條）：The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM™-90（依法或受託負責 Copernicus 計畫的機構，對 Copernicus WorldDEM™-90 的任何使用不負任何責任）。`,url:`https://registry.opendata.aws/copernicus-dem/`},{id:`profile-lakes`,kind:`data`,name:`剖面圖的湖泊範圍與湖面高度（本站整理）`,provider:`本站整理自 Natural Earth 1:50m lakes 與 ETOPO 2022`,license:`—`,processing:`湖泊範圍用地形底圖同一份 Natural Earth 1:50m 湖泊遮罩（約 4.9 公里格）；裏海從海洋中扣掉、改當湖（湖面海平面下 28 公尺）。湖面高度：裏海、五大湖查表（見下兩條）；ETOPO 2022 在湖內幾乎同一個高度的湖（資料只有湖面、沒有湖底，例如坦干依喀湖、維多利亞湖、死海）取湖內最常見的高度；其餘有湖底水深的湖（例如貝加爾湖）以「ETOPO 湖岸推估」：湖外一圈約 5 公里內陸地高度的第 10 百分位。湖面範圍變化大的湖（南鹹海、烏爾米耶湖）與澳大利亞的間歇性鹽湖不畫水；死海只畫北邊的湖（南邊的蒸發池一帶不畫水、不標名稱）。DAHITI 湖面高度資料的授權未確認，未使用。`,url:``},{id:`samant-prange-2023`,kind:`data`,name:`Samant & Prange（2023）Climate-driven 21st century Caspian Sea level decline estimated from CMIP6 projections，Communications Earth & Environment 4, 357`,provider:`Samant, R. & Prange, M.`,license:`期刊論文（只引用數值）`,processing:`剖面圖的裏海湖面：取文中近年湖面約海平面下 28 公尺（湖面近年持續下降）。`,url:`https://doi.org/10.1038/s43247-023-01017-8`},{id:`noaa-great-lakes-lwd`,kind:`data`,name:`NOAA〈Great Lakes Water Level Datums〉低水位基準（Low Water Datum，IGLD 1985）`,provider:`NOAA Center for Operational Oceanographic Products and Services`,license:`美國聯邦政府著作（公有領域）`,processing:`剖面圖的五大湖湖面：蘇必略湖 183.2、密西根湖與休倫湖 176.0、伊利湖 173.5、安大略湖 74.2 公尺（低水位基準，實際湖面通常略高）。`,url:`https://tidesandcurrents.noaa.gov/gldatums.html`},{id:`profile-taiwan-water`,kind:`data`,name:`剖面圖的臺灣湖潭、水庫水面與河道（本站整理）`,provider:`本站整理自經濟部水利署〈河川河道〉〈水庫蓄水範圍〉與內政部 20 公尺數值地形模型`,license:`—`,processing:`湖潭、水庫的水面高度：數值地形在水面量到的是測量當時的水位，取水面範圍內最常見的高度；沒有湖底資料，剖面只畫貼著水面的一層薄水。河川：剖面線經過〈河川河道〉的河道面時畫一層薄水色並標河名（示意）。世界大河只標剖面線與河的交點（Natural Earth 河川主流線，同「河川」方塊）。`,url:``},{id:`profile-global`,kind:`data`,name:`全球視圖剖面圖的高度資料（本站整理）`,provider:`本站整理自 ETOPO 2022（2 弧分全球格網、區域較細格網）與內政部 20 公尺數值地形模型`,license:`—`,processing:`全球視圖的剖面沿線取 ETOPO 2022 的 2 弧分全球格網（赤道附近約 3.7 公里一格）；線經過喜馬拉雅、安地斯、東非、阿爾卑斯、臺灣周邊等已做好的區域時，改用該區較細的格網（1 弧分、15 弧秒），經過富士山、大峽谷時用 Copernicus DEM，經過臺灣陸地時用內政部 20 公尺數值地形模型的衍生網格（線長 500 公里以內才用到 30 公尺級）。取樣點數依線長與經過的最細格距決定（最多 8,000 點），圖下小字寫的是這條線實際用到的格距。長的自己畫的線走大圓（地球表面兩點間最短的路線），預設的沿緯線剖面照緯線走。格網是一格格的平均，所以剖面上的山頂會比實際低，海溝底會比實際淺（例如馬里亞納海溝格網約 10,260 公尺、實測約 10,900 公尺）；線旁 5 公里內的世界山峰（珠穆朗瑪峰、阿空加瓜山、吉力馬札羅山、白朗峰、富士山）另外標出實際高度（同本站地形名稱卡）。`,url:``},{id:`region-view-etopo`,kind:`data`,name:`喜馬拉雅山與青藏高原、安地斯山、馬里亞納海溝的區域視圖（本站整理）`,provider:`本站整理自 ETOPO 2022 與 Natural Earth 1:10m 陸地輪廓`,license:`—`,processing:`地形：喜馬拉雅、安地斯用 ETOPO 2022 的 1 弧分格網（赤道附近約 1.9 公里一格），馬里亞納與周圍補滿畫面的部分用 2 弧分格網（約 3.7 公里一格），交界處漸變。海陸：Natural Earth 1:10m 陸地輪廓以內，或高度在海平面以上的地方算陸地；低於海平面的內陸窪地仍畫成陸地。格網是一格格的平均，海溝底與山頂會比實測淺、低。`,url:``},{id:`region-view-reg2`,kind:`data`,name:`富士山、大峽谷、阿爾卑斯山、東非大裂谷的區域視圖，以及馬里亞納海溝區域視圖的海溝線（本站整理）`,provider:`本站整理自 Copernicus DEM、ETOPO 2022 與 Natural Earth 1:10m 陸地與湖泊輪廓`,license:`—`,processing:`地形：富士山用 Copernicus DEM GLO-30（約 30 公尺一格），大峽谷用 GLO-90（約 90 公尺一格），阿爾卑斯山用 ETOPO 2022 的 15 弧秒格網（約 460 公尺一格），東非大裂谷用 1 弧分格網（約 1.9 公里一格），放大後換成 15 弧秒格網（約 460 公尺一格）；阿爾卑斯山、東非大裂谷周圍補滿畫面的部分用 2 弧分格網，交界處漸變。海陸判斷同上一條。東非大裂谷的湖面用 Natural Earth 1:10m 湖泊輪廓（盧夸湖用 1:50m）。海溝線：馬里亞納海溝區域視圖的線沿 ETOPO 2022 的 2 弧分格網逐點找最深處，再平滑成曲線，是示意的軸線。`,url:``},{id:`region-view-rift-danley`,kind:`data`,name:`東非大裂谷說明卡：Danley 等（2012）〈The impact of the geologic history and paleoclimate on the diversification of East African cichlids〉，《International Journal of Evolutionary Biology》2012: 574851（DOI 10.1155/2012/574851）`,provider:`Patrick D. Danley、Martin Husemann、Baoqing Ding、Lyndsay M. Dipietro、Emily J. Beverly、Daniel J. Peppe`,license:`CC BY。只取事實並註明出處，圖文不複製`,processing:`裂谷分成東、西兩支，維多利亞湖在兩支之間的東非高原上；文字由本站改寫。`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC3408716/`},{id:`terrain-trench-hasterok`,kind:`data`,name:op()?`阿留申、千島、東加、爪哇、克馬德克海溝的軸線`:`阿留申、千島、東加、爪哇海溝的軸線`,provider:`Hasterok, D. 等（2022），Zenodo`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`改繪自 Hasterok, D. 等（2022）〈New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file〉（Version 1），Zenodo，https://doi.org/10.5281/zenodo.6586972 ，依 CC BY 4.0 使用。本站只取這${op()?`五`:`四`}條海溝的隱沒帶邊界段，接成一條線，座標不改；位置用 ETOPO 2022 的 2 弧分格網核對。範圍對照 GEBCO 海底地名辭典：千島海溝含原資料另標的堪察加段，東加海溝往南接到克馬德克海溝的北端（南緯 25.8 度）。`+(op()?`克馬德克海溝從那裡往南，畫到原資料標的南端（南緯 37.5 度）。`:``),url:`https://doi.org/10.5281/zenodo.6586972`},{id:`terrain-trench-aleutian-card`,kind:`data`,name:`阿留申海溝說明卡：USGS〈Seismicity of the Earth 1900–2010, Aleutian arc and vicinity〉等三份資料`,provider:`美國地質調查所（USGS）、美國國家海洋暨大氣總署海洋探勘計畫（NOAA Ocean Exploration）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒方向、群島與海溝的成因、兩端位置依 USGS 開放檔案報告 2010-1083-B；長度依 NOAA（https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-seascape-alaska-ex2302-features-logan-updates-media-aleutian-trench/ ）；最深處與海嘯依 NOAA（https://oceanexplorer.noaa.gov/expedition-feature/okeanos-seascape-alaska-ex2304-features-geology/ ）。`,url:`https://pubs.usgs.gov/publication/ofr20101083B`},{id:`terrain-trench-kuril-card`,kind:`data`,name:`千島海溝說明卡：USGS〈Seismicity of the Earth 1900–2007, Kuril-Kamchatka arc and vicinity〉等三份資料`,provider:`美國地質調查所（USGS）、GEBCO 海底地名辭典、《Frontiers in Marine Science》`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒、群島與海溝的成因、範圍與長度、板塊移動速度依 USGS 開放檔案報告 2010-1083-C（2,100 公里是報告寫的島弧長度）；名稱依 GEBCO 海底地名辭典；最深處依《Frontiers in Marine Science》9: 812464（2022，https://doi.org/10.3389/fmars.2022.812464 ）。`,url:`https://pubs.usgs.gov/of/2010/1083/c/`},{id:`terrain-trench-tonga-card`,kind:`data`,name:`東加海溝說明卡：2006 年 5 月 3 日地震事件頁的構造摘要等三份資料`,provider:`美國地質調查所（USGS）、GEBCO 海底地名辭典、Bongiovanni 等（2021）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒方向依 USGS；深度、「南半球最深」與接上克馬德克海溝的位置依 GEBCO 海底地名辭典；「在太平洋僅次於馬里亞納海溝」依 Bongiovanni 等（2021）《Geoscience Data Journal》（https://nora.nerc.ac.uk/id/eprint/530930/ ）。USGS 寫澳洲板塊，本站依課本寫印澳板塊。`,url:`https://earthquake.usgs.gov/earthquakes/eventpage/usp000eg5g/executive`},{id:`terrain-trench-java-card`,kind:`data`,name:`爪哇海溝（巽他海溝）說明卡：USGS〈Seismicity of the Earth 1900–2012, Java and vicinity〉等四份資料`,provider:`美國地質調查所（USGS）、《Frontiers in Marine Science》、Bongiovanni 等（2021）、GEBCO 海底地名辭典`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒與長度依 USGS 開放檔案報告 2010-1083-N；「印度洋最深」依 Jamieson 等（2022）《Frontiers in Marine Science》9: 856992（https://doi.org/10.3389/fmars.2022.856992 ）；深度依 Bongiovanni 等（2021）《Geoscience Data Journal》（https://nora.nerc.ac.uk/id/eprint/530930/ ）；名稱依 GEBCO 海底地名辭典。USGS 寫印度板塊、澳洲板塊與巽他板塊，本站依課本寫印澳板塊與歐亞板塊。`,url:`https://pubs.usgs.gov/publication/ofr20101083N`},...op()?[{id:`terrain-trench-kermadec-card`,kind:`data`,name:`克馬德克海溝說明卡：2021 年 3 月 4 日地震事件頁的構造摘要等四份資料`,provider:`美國地質調查所（USGS）、紐西蘭國家水與大氣研究院（NIWA）、紐西蘭保育部（DOC）、GEBCO 海底地名辭典`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒方向、隱沒帶長度與 2021 年地震依 USGS；深度、長度與南端位置依 NIWA（https://niwa.co.nz/news/scientists-explore-deepest-depths-kermadec-trench ）；「紐西蘭海域最深」依 DOC（https://www.doc.govt.nz/nature/habitats/marine/the-deep-ocean/ ）；北端依 GEBCO 海底地名辭典。USGS 寫澳洲板塊，本站依課本寫印澳板塊。`,url:`https://earthquake.usgs.gov/earthquakes/eventpage/us7000dflf/executive`}]:[],...mb()?[hb]:[],{id:`terrain-place-points`,kind:`data`,name:`海峽、湖泊、運河與臺灣新增山峰的位置（本站整理）`,provider:`本站整理自 Natural Earth 1:10m 與內政部 20 公尺數值地形模型`,license:`—`,processing:`海峽、湖泊的名稱點放在水面中央，用 Natural Earth 1:10m 陸地與湖泊輪廓核對；鹹海的名稱點是原來湖盆的中央，羅布泊已經乾涸，位置是約略值。蘇伊士運河、巴拿馬運河的線取自 Natural Earth 1:10m 河川資料；基爾運河、伊利運河的線見下面兩條。臺灣新增的山峰放在數值地形模型的山頂最高格；寫「約」的高度是由模型讀出或取概數，不是測量標高。`,url:``},{id:`terrain-marine-regions`,kind:`data`,name:`Marine Regions 地名庫（部分海峽的名稱點）`,provider:`Flanders Marine Institute（VLIZ，比利時法蘭德斯海洋研究所）`,license:`CC BY（https://www.marineregions.org/disclaimer.php ），須註明來源。Flanders Marine Institute (2026): MarineRegions.org. Available online at www.marineregions.org. Consulted on 2026-12-23.`,processing:`部分海峽的名稱點取自地名庫的點或海域範圍中心，再用 Natural Earth 1:10m 陸地輪廓核對落在海面上；經緯度取到小數第四位以內。`,url:`https://www.marineregions.org/`},{id:`terrain-canal-kiel`,kind:`data`,name:`PEGELONLINE 水位站位置（基爾運河的示意走線）`,provider:`Wasserstraßen- und Schifffahrtsverwaltung des Bundes（德國聯邦水道航運管理局）`,license:`DL-DE→Zero-2.0（https://www.govdata.de/dl-de/zero-2-0 ）`,processing:`取運河沿線 6 個水位站與兩端海側各 1 個水位站的經緯度，由西向東依序連成線。站與站之間是直線，不是運河的實際彎曲，所以標「示意走線」。`,url:`https://www.pegelonline.wsv.de/`},{id:`terrain-canal-erie`,kind:`data`,name:`紐約州運河船閘、升降橋、擋水閘與美國地質調查所測站的位置（伊利運河的示意走線）`,provider:`New York State Canal Corporation（紐約州運河公司，資料公布於 data.ny.gov）；U.S. Geological Survey（美國地質調查所）`,license:`紐約州部分依〈OPEN-NY Terms of Use〉（2013-03-08 版）：可自由使用，不要求標示來源，授權可撤回（https://data.ny.gov/download/77gx-ii52/application/pdf ）；美國地質調查所部分為美國政府作品，公有領域（U.S. Public Domain）`,processing:`取兩份資料公布的經緯度，由東向西依序連成線，點與點之間是直線，所以標「示意走線」。線是現在通航的路線：東端接哈德遜河，西端接尼加拉河，和 1825 年完工時的路線不完全相同。`,url:`https://data.ny.gov/Transportation/Canal-System-Locks/ta83-js48`},{id:`terrain-china-waterworks`,kind:`reference`,name:`京杭大運河、平陸運河的示意走線與三峽大壩、都江堰的位置（本站整理）`,provider:`聯合國教科文組織世界遺產中心〈The Grand Canal〉〈Mount Qingcheng and the Dujiangyan Irrigation System〉；廣西壯族自治區交通運輸廳公布的《廣西壯族自治區平陸運河保護與管理條例》；Natural Earth；Wikidata；GeoNames`,license:`只取位置，圖文不複製。Natural Earth 為公眾領域；Wikidata 為 CC0 1.0（https://creativecommons.org/publicdomain/zero/1.0/ ）。GeoNames 為 CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`大運河取 17 個遺產要素的座標，另有 2 點（鎮江、杭州）是估計；平陸運河依條例寫的起點（平塘江口）、經過地（靈山縣陸屋鎮、欽江）和終點（欽州港），取 6 個地點依序連成線：起點用 Natural Earth 的鬱江，其餘用 Wikidata 的座標；馬道、企石樞紐用所在的鎮代表，不是壩址。點與點之間是直線，所以標「示意走線」。都江堰取世界遺產頁的座標；三峽大壩的點放在壩體上，和 GeoNames 的點相差約 0.5 公里。`,url:`https://whc.unesco.org/en/list/1443/maps/`},...cb,...lb,...cp()?eb:[],...lp()?sb:[]],pending:`地形剖面工具已在各區域視圖與全球視圖上線；等高線只在區域視圖（全球視圖不畫等高線）。全球地形底圖的資料見「地球底座」。`,note:`地形剖面判斷海陸用的全球海陸遮罩（8192×4096 經緯度網格），和「地球底座」的地形底圖是同一張：由 ETOPO 2022 高程與 Natural Earth 1:10m 陸地輪廓，依底圖的海陸判定規則算出，沒有另外取用其他資料。`},{id:`plates`,title:`板塊與地震火山分布`,basis:[{text:`板塊構造學說：地球最外層的岩石圈分成數個板塊，在軟流圈上緩慢移動；多數地震、火山與造山運動發生在板塊交界（108 課綱自然科學領域 Ia-Ⅳ-2～4、EIa-Vc-1）。`,refs:[Ny]},{text:`板塊邊界三類型：依相對運動分為聚合、張裂（分離）、錯動（轉形）三類（108 課綱自然科學領域 EIa-Vc-2）。`,refs:[{label:`USGS〈Understanding plate motions〉`,url:`https://pubs.usgs.gov/gip/dynamic/understanding.html`},{label:`NOAA Ocean Exploration：plate boundaries`,url:`https://oceanexplorer.noaa.gov/facts/plate-boundaries.html`}]},{text:`大分水嶺：在古近紀、新近紀由澳大利亞東部的高地抬升形成；澳大利亞東部有些岩層早在志留紀初期就已經褶曲。`,refs:[{label:`澳大利亞地球科學局〈The long history of Australian landforms〉`,url:`https://www.ga.gov.au/scientific-topics/national-location-information/geography/history-of-australian-landforms`},{label:`新南威爾斯州地質調查所〈Statewide tectonics〉`,url:`https://resources.nsw.gov.au/geological-survey/geology/statewide-tectonics`}]},{text:`古老陸塊的地勢：拉布拉多東北部與阿拉伯半島西南部有高大崎嶇的山地。`,refs:[{label:`加拿大國家公園署〈Torngat Mountains National Park〉`,url:`https://parks.canada.ca/pn-np/nl/torngats/nature`},{label:`美國地質調查所 Open-File Report 87-512`,url:`https://pubs.usgs.gov/of/1987/0512/report.pdf`}]},{text:`新、古褶曲（褶皺）山脈：都由板塊互相擠壓形成；新褶曲山脈年代較近、多半高聳，古褶曲山脈年代久遠、經長期侵蝕而多半較低緩。`,refs:[{label:`美國國家公園署〈Collisional Mountain Ranges〉`,url:`https://www.nps.gov/subjects/geology/plate-tectonics-collisional-mountain-ranges.htm`},{label:`國家地理學會〈Fold Mountain〉`,url:`https://education.nationalgeographic.org/resource/fold-mountain/`}]},{text:`全球板塊邊界的學術資料：Hasterok 等（2022）整合多份板塊模型與地質區資料，為每段邊界標出類型（張裂、聚合、隱沒、轉形錯動等）；PB2002（Bird 2003）是常用的全球板塊邊界數值模型。本站以前者為主、後者對照，並依課本歸成聚合、張裂、錯動三類。`,refs:[{label:`Hasterok 等（2022）New maps of global geological provinces and tectonic plates，Earth-Science Reviews 231`,url:`https://doi.org/10.1016/j.earscirev.2022.104069`},{label:`Bird (2003) An updated digital model of plate boundaries`,url:`https://doi.org/10.1029/2001GC000252`}]},{text:`庫頁島到日本中部一帶，有些研究另劃出鄂霍次克板塊或阿穆爾板塊；本站依日本氣象廳的劃法，寫成歐亞板塊與北美板塊。`,refs:[{label:`日本氣象廳〈地震発生のしくみ〉`,url:`https://www.jma.go.jp/jma/kishou/know/jishin/jishin/about_eq.html`}]},...ay()?[{text:`岩石分類：火成岩、沉積岩、變質岩三大類，特徵和成因各不相同（108 課綱自然科學領域 Fa-Ⅳ-2）；還沒固結的沉積物、冰原與冰川不屬於三大類，分開標示。`,refs:[{label:`經濟部地質調查及礦業管理中心《地質百科》〈岩石〉`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=143272&ctNode=1233&mp=105`},{label:`美國國家公園署〈Igneous Rocks〉`,url:`https://www.nps.gov/subjects/geology/igneous.htm`},{label:`美國國家公園署〈Sedimentary Rocks〉`,url:`https://www.nps.gov/subjects/geology/sedimentary.htm`},{label:`美國國家公園署〈Metamorphic Rocks〉`,url:`https://www.nps.gov/subjects/geology/metamorphic.htm`},{label:`美國地質調查所詞彙庫〈unconsolidated deposits〉`,url:`https://apps.usgs.gov/thesaurus/term-simple.php?thcode=2&code=1199`},{label:`美國國家冰雪資料中心〈Glaciers〉`,url:`https://nsidc.org/learn/parts-cryosphere/glaciers`}]},{text:`臺灣的岩石歸類：岩性依地層資料的說明欄；雪山山脈的地層受造山運動影響，輕度變質，所以硬頁岩、板岩與大桶山層歸變質岩。中央山脈東側的蛇紋岩由區域變質形成，歸變質岩；火山碎屑岩歸火成岩，是分類上的選擇。金門的歸類依地質圖說明書；馬祖的歸類依文獻的文字描述，不是地質圖。`,refs:[{label:`經濟部地質調查及礦業管理中心《山崩與地滑地質敏感區劃定計畫書》新竹縣市`,url:`https://www.gsmma.gov.tw/uploads/1695373987626CtmTVogP.pdf`},{label:`經濟部地質調查及礦業管理中心《山崩與地滑地質敏感區劃定計畫書》苗栗縣`,url:`https://www.gsmma.gov.tw/uploads/1695373986880nMle6rFr.pdf`},{label:`經濟部地質調查及礦業管理中心《山崩與地滑地質敏感區劃定計畫書》花蓮縣`,url:`https://www.gsmma.gov.tw/uploads/1695373422835NIiA1qEW.pdf`},{label:`Chen 等（2019），Tectonics`,url:`https://doi.org/10.1029/2019TC005604`},{label:`經濟部地質調查及礦業管理中心《地質百科》〈蛇紋石〉`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=125971&ctNode=1233&mp=105`},{label:`鄭遠昌（2016）〈金門海岸的特殊地景〉，《地景保育通訊》42`,url:`https://landscape.forest.gov.tw/File/Periodicals/AF-BA-E9-E4-39-05-93-F0-1D-6D-13-C4-36-8B-5C-67.pdf`},{label:`林蔚等（2011）《五萬分之一地質圖金門地區說明書》，經濟部中央地質調查所`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=%2F2011%2F20110273%2F0006.pdf`},{label:`林務局《臺灣的地景百選 3》〈烈嶼青岐村海岸與復興嶼〉`,url:`https://www.forest.gov.tw/file/73611`},{label:`連江縣政府（2018）《107 年度國土綠網地質公園推動計畫成果報告書》（馬祖各島的岩石）`,url:`https://www.forest.gov.tw/file/71952`},{label:`《地景保育通訊》45（2017）地質公園專論（馬祖的岩石）`,url:`https://landscape.forest.gov.tw/File/Periodicals/F2-09-A3-12-07-0B-48-EB-AD-7A-FC-03-C0-C8-55-81.pdf`}]}]:[],{text:`臺灣一帶的板塊邊界依中央氣象署的畫法，把歐亞板塊與菲律賓海板塊的交界畫在花東縱谷，往南經巴士海峽到呂宋島東側；馬尼拉海溝的位置取自 PB2002（Bird 2003），北端到臺灣西南外海的一段取自 Hasterok 等（2022）。學術資料的畫法與此不同：例如 Hasterok 等（2022）把兩個板塊的主要界線畫在臺灣東方外海的東呂宋海溝，臺灣本島劃入兩者之間的變形帶，馬尼拉海溝列為次要邊界。`,refs:[Ny]},{text:`板塊移動方向：依 NNR-MORVEL56 板塊運動模型（Argus, Gordon & DeMets 2011）的板塊角速度，在箭頭所在位置計算移動方向與速率；參考框架為「無淨旋轉」（全球岩石圈整體不轉動）。印澳板塊的印度、澳洲部分分別用印度、澳洲板塊的角速度，非洲板塊用努比亞板塊的角速度；南極、蘇格夏板塊不畫箭頭。箭頭位置與長度由本站選定，長度不代表速率。`,refs:[{label:`Argus, Gordon & DeMets (2011) Geologically current motion of 56 plates relative to the no-net-rotation reference frame, G³ 12, Q11001`,url:`https://doi.org/10.1029/2011GC003751`},{label:`驗算：Altamimi 等 (2023) ITRF2020 plate motion model, GRL 50`,url:`https://doi.org/10.1029/2023GL106373`}]},{text:`地震：規模表示地震釋放能量的大小，本站資料以地震矩規模為主；震源深度依中央氣象署分為極淺、淺層、中層、深層四級。`,refs:[{label:`USGS〈Magnitude Types〉`,url:`https://www.usgs.gov/programs/earthquake-hazards/magnitude-types`},Py]},{text:`著名地震的規模：臺灣的事件以中央氣象署的芮氏規模（ML）為主，另附美國地質調查所的地震矩規模（Mw）；其他地區以美國地質調查所的地震矩規模為主，並列當地機構的數值。兩種規模的算法不同，同一次地震的數字會不一樣。「二十世紀臺灣陸地上規模最大」是依中央氣象署的規模。`,refs:[{label:`中央氣象署地震測報中心〈1901 年後災害性地震列表〉`,url:`https://scweb.cwa.gov.tw/zh-tw/page/disaster/5`},{label:`中央氣象局技術報告 MOTC-CWB-90-E-17（第 24 頁：集集地震的規模）`,url:`https://scweb.cwa.gov.tw/Uploads/Reports/MOTC-CWB-90-E-17.pdf`},{label:`中央氣象署地震測報中心〈地震百問〉70（臺灣損害、死傷最大的地震）`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/71`}]},{text:`火山：全球地震、火山分布在特定的地帶，且兩者相當吻合（108 課綱自然科學領域 Ia-Ⅳ-4）；火山資料依史密森尼全球火山計畫的全新世火山清單。`,refs:[{label:`Global Volcanism Program, Smithsonian Institution`,url:`https://volcano.si.edu/`},{label:`日本氣象廳〈55. Fujisan〉（富士山寶永噴發的起訖日期）`,url:`https://www.data.jma.go.jp/vois/data/filing/souran_eng/volcanoes/055_fujisan.pdf`}]}],entries:[{id:`ftj-world-terrain-plates`,kind:`reference`,name:`世界地形圖（確定版，2026）上的板塊邊界`,provider:`翻轉地理教室`,license:Vb,processing:`板塊邊界改用 Hasterok 等 2022 與 PB2002 繪製後，以這張圖比對校正邊界位置與齒向（本站不從圖上取線）。`,url:Bb},{id:`ftj-fold-plates`,kind:`reference`,name:`〈板塊與褶曲山脈空白圖〉、《115 年全攻略填圖集（解答）》第 21–22 頁（新褶曲山脈、古褶曲山脈）`,provider:`翻轉地理教室`,license:Hb,processing:`抽出褶曲（褶皺）山脈的山形符號位置後，依高程資料把符號移到山脈上（部分人工定位），並依課本地形圖增補海岸、庇里牛斯、喀爾巴阡、興都庫什、札格洛斯五條；原圖的橘色符號（古褶曲山脈）在本站改用桃紅，以便和火山符號區分。`,url:Bb},{id:`ftj-atlas-plates-notes`,kind:`reference`,name:`《115 年全攻略填圖集（解答）》主題 20 世界地形（第 15、22、27 頁）、東南亞主題（第 24 頁）、大洋洲主題`,provider:`翻轉地理教室`,license:Vb,processing:`板塊邊界說明卡的地名與說法（安地斯山脈、阿空加瓜山、菲律賓海板塊、菲律賓多地震、山脈走向受板塊擠壓方向影響、阿爾卑斯山、亞特拉斯山、紐西蘭北島多火山、東非大裂谷、東非高原、紅海）對照這本圖集；文字由本站改寫，圖不複製。`,url:Bb},{id:`hasterok-cratons`,kind:`data`,name:`New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file（Version 1）（古老陸塊範圍）`,provider:`Hasterok, D. 等（2022），Zenodo`,license:`CC BY 4.0`,processing:`古老陸塊範圍：改繪自 Hasterok, D. 等（2022）〈New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file〉（Version 1），Zenodo，https://doi.org/10.5281/zenodo.6586972 ，依 CC BY 4.0 授權（https://creativecommons.org/licenses/by/4.0/）使用。本站已選取部分地質區、合併、裁切到陸地範圍（拉布拉多一塊另以魁北克省、紐芬蘭與拉布拉多省的省界為西界與南界）、沿海岸往內縮約 5 公里並簡化。`,url:`https://doi.org/10.5281/zenodo.6586972`},{id:`cwa-plates-ref`,kind:`reference`,name:`地震百問 51〈何謂板塊運動？〉世界板塊圖；數位科普網〈漂浮的大地—板塊運動〉七大板塊分布圖；〈臺灣地區地震活動特性探討〉`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`只參考，圖不複製：臺灣一帶（花蓮外海經花東縱谷、巴士海峽到呂宋島東側）的板塊邊界位置，臺灣本島一段的齒向；臺灣示意圖的板塊運動速率與方向說法。`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/52`},{id:`plates-schem-ai`,kind:`reference`,name:`板塊示意圖五張（海洋板塊隱沒、兩塊大陸相撞、海底中洋脊、陸地裂谷、臺灣）`,provider:`本網站製作`,license:`本網站製作`,processing:`示意圖，非按比例。圖以 AI 影像生成工具繪製，文字與箭頭由本網站加上。臺灣一張：上表面是 AI 生成圖，再由本網站修圖（刪去離臺灣太近的小島、把琉球海溝改畫到島鏈南側、補畫與那國島與西表島、淡化東岸外海的深色溝）；正面與右側兩個切面由本網站重畫，隱沒方向依中央氣象署地震測報中心〈臺灣地區地震活動特性探討〉與〈地震百問〉；板塊厚度、下沉角度、島嶼的大小與距離都是示意。`,url:``},{id:`hasterok-boundaries`,kind:`data`,name:`New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file（Version 1）（板塊邊界（主要來源））`,provider:`Hasterok, D.; Halpin, J.; Collins, A.; Hand, M.; Kreemer, C.; Gard, M.; Glorie, S.（2022），Zenodo`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`板塊邊界與類型：改繪自 Hasterok, D. 等（2022）〈New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file〉（Version 1），Zenodo，https://doi.org/10.5281/zenodo.6586972 ，依 CC BY 4.0 使用。本站已把原資料的板塊併成課本的 14 塊，只畫合併後仍是兩塊不同板塊之間的邊界（東非大裂谷例外保留）；把邊界類型歸成聚合（含隱沒與碰撞）、張裂、錯動三類；依原資料的點序與上覆板塊畫三角齒（相模海槽一段依日本氣象廳改成北美板塊在上；哈馬赫拉北方一段構造複雜，不畫三角齒）；阿尤海槽原資料歸碰撞帶，依 Bird（2003）與 PB2002 的分類（慢速擴張的海槽）改成張裂邊界；查不到哪一塊板塊在上面、或各段說法互相矛盾的地方不畫三角齒：庫頁島、日本海東緣、系魚川—靜岡構造線、北非的馬格里布前緣逆衝帶、新幾內亞東南方外海的特羅布里恩海槽、巴拿馬南方外海約西經 80.5 度以東、拉姆—馬卡姆斷層最西端（這兩處把原資料的一段切成兩段）；中洋脊上長 40 公里以上的錯開段依 PB2002 的邊界分類切成錯動段，錯動方向（右移、左移）依原資料或 PB2002；小安地列斯以東與蘇格夏板塊南緣的幾段，錯動方向查不到一致的說法，不畫錯動箭頭；接上 3 處小缺口與換日線斷口。臺灣一帶（花蓮外海到呂宋島東側）不用這份資料的線，改依中央氣象署的畫法；馬尼拉海溝只取北緯 20.63 度以北的 3 點（北端在北緯 21.97 度、東經 119.71 度）。錯動邊界旁的黑色箭頭、交界兩側的金黃色短箭頭是本站依邊界類型加的示意，不代表實際速度。`,url:`https://doi.org/10.5281/zenodo.6586972`},{id:`pb2002`,kind:`data`,name:`PB2002 板塊邊界模型（Bird, P. (2003) An updated digital model of plate boundaries, Geochemistry Geophysics Geosystems 4(3), 1027, doi:10.1029/2001GC000252）`,provider:`Peter Bird；GeoJSON 轉檔：Hugo Ahlenius（Nordpil）、Peter Bird，GitHub fraxen/tectonicplates`,license:`ODC Attribution License 1.0（https://opendatacommons.org/licenses/by/1-0/ ）：Contains information from PB2002, which is made available under the ODC Attribution License.`,processing:`用來對照 Hasterok 等 2022 的邊界位置與三角齒的方向；馬尼拉海溝北緯 20.63 度以南的 9 點取 PB2002 座標，原樣不改（以北改取 Hasterok 等 2022），三角形朝東；中洋脊上的錯開段依 PB2002 原始資料（PB2002_steps）每一小段的邊界分類與相對運動，決定哪些段畫成錯動邊界、往哪邊錯開（本站只取分類與方向，未轉載檔案）。`,url:`https://github.com/fraxen/tectonicplates`},...ay()?[Zy,Qy]:[],{id:`usgs-comcat`,kind:`data`,name:`ANSS Comprehensive Earthquake Catalog（ComCat）地震目錄：規模 6 以上、1976-01-01 至 2026-01-01（世界標準時間）`,provider:`USGS Earthquake Hazards Program（美國地質調查所地震災害計畫）`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`以 USGS FDSN 事件查詢下載（format=csv、starttime=1976-01-01、endtime=2026-01-01、minmagnitude=6、orderby=time-asc；下載時間 2026-11-28T16:13Z，即臺灣時間 2026-11-29）；只留類型為地震（earthquake）的 7,031 筆，濾掉核爆 54 筆。規模取自目錄所列值，約 87% 為地震矩規模（Mw 系列）。點的顏色依震源深度分四級，分級依中央氣象署地震測報中心〈地震百問〉14.何謂淺層地震、深層地震?：0–30 公里極淺地震、30–70 公里淺層地震、70–300 公里中層地震、300–700 公里深層地震（剛好在分界上的歸較深的一級）。地點描述照 USGS 英文原文，未翻譯。`,url:`https://earthquake.usgs.gov/fdsnws/event/1/query?format=csv&starttime=1976-01-01&endtime=2026-01-01&minmagnitude=6&orderby=time-asc`},{id:`quake-signal-greenland`,kind:`data`,name:`Svennevig 等（2024）〈A rockslide-generated tsunami in a Greenland fjord rang Earth for 9 days〉，《Science》385，1196–1205`,provider:`Kristian Svennevig 等（丹麥與格陵蘭地質調查所等機構）`,license:`—（只取事實，文字由本站改寫）`,processing:`取 2023 年 9 月格陵蘭東部岩石與冰崩落進峽灣、引發海嘯，海水來回晃動的訊號被全球地震儀記錄、持續 9 天這幾項事實。`,url:`https://doi.org/10.1126/science.adm9247`},{id:`quake-signal-nepal`,kind:`data`,name:`2026 年 8 月 26 日尼泊爾與中國邊界山區的山體與冰川崩塌、土石流：USGS 事件頁（us7000tbwb）、GFZ 新聞稿`,provider:`USGS Earthquake Hazards Program（美國地質調查所）、GFZ Helmholtz Centre for Geosciences（德國地球科學研究中心）`,license:`USGS：美國政府作品，公有領域；GFZ：—（只取事實）`,processing:`取事件的時間、地點、崩塌的是冰川和下方岩盤、一開始被記為地震、後來判定沒有發生地震這幾項事實；文字由本站改寫。`,url:`https://earthquake.usgs.gov/earthquakes/eventpage/us7000tbwb/executive`},{id:`famous-quakes-cwa`,kind:`data`,name:`著名地震（臺灣）：〈1901 年後災害性地震列表〉、〈臺灣十大災害地震圖集〉、〈土壤液化〉事件頁、地震報告、〈地震百問〉、海嘯資訊、技術報告 MOTC-CWB-90-E-17`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`取臺灣 14 件地震的發生時間、震央、深度、規模、震度、傷亡與災情紀錄，以及 2024 年 4 月 3 日海嘯警報的發布時間；文字由本站改寫。1906、1935、1941、1951、1964 年這 5 件的標記位置用氣象署座標，其餘 9 件用美國地質調查所座標。`,url:`https://scweb.cwa.gov.tw/zh-tw/page/disaster/5`},{id:`famous-quakes-nfa`,kind:`data`,name:`著名地震（臺灣）：〈臺灣地區天然災害損失統計表〉`,provider:`內政部消防署`,license:`只取統計數字並註明出處`,processing:`921 等事件的死亡、失蹤、受傷人數。`,url:`https://www.nfa.gov.tw/cht/index.php?code=list&ids=233`},{id:`famous-quakes-ncdr`,kind:`data`,name:`著名地震（臺灣）：2022 年 9 月 18 日池上地震災害事件應變作業報告；〈0403 花蓮地震應變作業、地質特性及災情資料綜整〉（NCDR 113-A25）`,provider:`國家災害防救科技中心（NCDR）`,license:`只取事實並註明出處，圖文不複製`,processing:`池上地震的主要錯動斷層（中央山脈斷層）與高寮大橋災情；核對 0403 海嘯警報的發布時間。`,url:`https://ncdr.nat.gov.tw/presentation2023/pdf/area2/3/01%E5%9C%B0%E4%BA%BA%E7%B5%84-%E6%87%89%E7%94%A8%E9%A1%9E-20220918%E6%B1%A0%E4%B8%8A%E5%9C%B0%E9%9C%87%E7%81%BD%E5%AE%B3%E4%BA%8B%E4%BB%B6%E6%87%89%E8%AE%8A%E4%BD%9C%E6%A5%AD%E8%88%87%E7%8F%BE%E5%9C%B0%E5%8B%98%E6%9F%A5%E5%A0%B1%E5%91%8A.pdf`},{id:`famous-quakes-tw-others`,kind:`data`,name:`著名地震（臺灣）：其他官方資料`,provider:`國立自然科學博物館、行政院、中央災害防救會報、國家地震工程研究中心、地質調查及礦業管理中心、經濟部水利署、國防部、臺南市政府、臺灣臺南地方檢察署、內政部國土管理署、太魯閣國家公園管理處`,license:`只取事實並註明出處，圖文不複製`,processing:`早期地震的調查與災情、發震斷層、耐震規範與災害防救法、土壤液化、草嶺潭的變化（1942、1951 年）、維冠金龍大樓的罹難人數、步道封閉與開放等；文字由本站改寫。`,url:`https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=1196&n=30173`},{id:`famous-quakes-usgs`,kind:`data`,name:`著名地震（全部）：各事件頁的震源參數、災情摘要與構造說明`,provider:`USGS Earthquake Hazards Program（美國地質調查所地震災害計畫）`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`取發生時間、震央、深度、地震矩規模與傷亡摘要。地震目錄（1976–2025 年）裡沒有的事件另外補畫；深度剛好 10 公里的多是資料不足時的固定值，說明卡有註明。`,url:`https://earthquake.usgs.gov/earthquakes/search/`},{id:`famous-quakes-jma`,kind:`data`,name:`著名地震（日本）：〈日本付近で発生した主な被害地震〉與各地震的特設頁`,provider:`日本氣象廳（Japan Meteorological Agency，JMA）`,license:`Public Data License (Version 1.0)，與 CC BY 4.0 相容，須註明來源（https://www.jma.go.jp/jma/en/copyright.html ）。Based on “日本付近で発生した主な被害地震” (Japan Meteorological Agency) (https://www.data.jma.go.jp/eqev/data/higai/higai1996-new.html )`,processing:`日本事件的規模（Mj）、最大震度與傷亡人數；文字由本站改寫，不是日本氣象廳製作。`,url:`https://www.data.jma.go.jp/eqev/data/higai/higai1996-new.html`},{id:`famous-quakes-world-others`,kind:`data`,name:`著名地震（世界）：其他官方與國際組織資料`,provider:`日本國土交通省、總務省消防廳、地震調查研究推進本部、國土地理院、復興廳、環境省、熊本市；聯合國人道事務協調廳（OCHA）、聯合國新聞、世界銀行；美國國家海洋暨大氣總署（NOAA）；墨西哥國家防災中心（CENAPRED）`,license:`只取事實並註明出處，圖文不複製`,processing:`災情、法規與制度改變、傷亡的不同統計；文字由本站改寫。`,url:`https://www.mlit.go.jp/hakusyo/mlit/r02/hakusho/r03/html/n1122000.html`},...Wb(),{id:`gvp-votw`,kind:`data`,name:`Volcanoes of the World 5.4.1 全新世火山清單（Holocene Volcano List，1,209 座；2026-11-28 下載）`,provider:`Global Volcanism Program, Smithsonian Institution`,license:`Smithsonian 使用條款：可供個人、教育與其他非商業用途使用；最低引用標準為標示「Global Volcanism Program, Smithsonian Institution」並連結首頁 https://volcano.si.edu/ 。資料庫彙編是美國政府雇員的職務成果（使用條款智慧財產權一節第 (2) 類）。這部分資料不在本教具的 CC 授權範圍內，不得商業使用；本站不使用 GVP 的照片。引用（照官方範例格式）：Global Volcanism Program, 2026. [Database] Volcanoes of the World (v. 5.4.1; 15 Nov 2026). Distributed by Smithsonian Institution, compiled by Venzke, E. https://doi.org/10.5479/si.GVP.VOTW5-2026.5.4`,processing:`取每座火山的名稱、國家、類型、活動證據、最近已知噴發年份、海拔與板塊環境，畫成橘紅三角形；名稱、國家與類別保留資料庫英文原文，類別的中文是本站的對照；有主權爭議寫法的 13 座國家欄顯示「—」。`,url:`https://volcano.si.edu/`},{id:`natural-earth-plates`,kind:`data`,name:`Natural Earth 國家界線與陸地輪廓（與「地球底座」一節的條目相同）`,provider:`Natural Earth（world-atlas）`,license:`公眾領域（Public Domain）`,processing:`板塊邊界疊在全站共用的國界與海岸線上。`,url:`https://www.naturalearthdata.com/`}]},{id:`human`,title:`人文環境特色`,basis:[{text:`大洲是依慣例劃分的陸地單元，常用七大洲；歐洲與亞洲同在歐亞大陸上，多數地理學者因文化差異仍分成兩洲，分界線大致沿烏拉爾山脈向南到裏海與黑海，各家畫法不完全相同。`,refs:[{label:`National Geographic Education〈Continent〉`,url:`https://education.nationalgeographic.org/resource/Continent/`}]},{text:`亞塞拜然與喬治亞的歸屬依分類標準而不同：聯合國統計司 M49 分區把兩國列在亞洲的西亞（Asia › Western Asia）；中華民國外交部全球資訊網列在「亞西地區」；兩國都在歐洲理事會的成員國名單上，足球協會都是歐洲足球總會（UEFA）的會員協會。`,refs:[{label:`聯合國統計司〈Standard country or area codes for statistical use (M49)〉`,url:`https://unstats.un.org/unsd/methodology/m49/overview/`},{label:`中華民國外交部全球資訊網 亞西地區〈亞塞拜然共和國〉`,url:`https://www.mofa.gov.tw/CountryInfo.aspx?CASN=3&n=162&sms=33&s=152`},{label:`〈喬治亞〉`,url:`https://www.mofa.gov.tw/CountryInfo.aspx?CASN=3&n=162&sms=33&s=162`},{label:`歐洲理事會〈成員國名單〉（Member States）`,url:`https://www.coe.int/en/web/portal/members-states`},{label:`UEFA 會員協會〈亞塞拜然〉`,url:`https://www.uefa.com/nationalassociations/aze/`},{label:`〈喬治亞〉`,url:`https://www.uefa.com/nationalassociations/geo/`},{label:`歐洲歌唱大賽官方網站〈Azerbaijan〉`,url:`https://www.eurovision.com/eurovision-song-contest/countries/azerbaijan/`}]},{text:`國界畫法：各國國界用 Natural Earth 資料，只改兩處。克里米亞：聯合國大會 2014 年 3 月 27 日通過第 68/262 號決議〈烏克蘭的領土完整〉，呼籲各國不承認克里米亞自治共和國與塞瓦斯托波爾市地位的改變，本站把半島畫在烏克蘭境內。西撒哈拉：自 1963 年起列在聯合國的非自治領土名單上，本站把它和摩洛哥之間的界線補畫出來。`,refs:[{label:`聯合國新聞〈Backing Ukraine’s territorial integrity, UN Assembly declares Crimea referendum invalid〉（2014-03-27）`,url:`https://news.un.org/en/story/2014/03/464812`},{label:`聯合國數位圖書館 A/RES/68/262〈Territorial integrity of Ukraine〉`,url:`https://digitallibrary.un.org/record/767565`},{label:`聯合國〈Non-Self-Governing Territories〉名單`,url:`https://www.un.org/dppa/decolonization/en/nsgt`}]},...by()?[Sb]:[],...sy()?[wb]:[],...gy()?[Eb]:[],...oy()?[Ob]:[],...yy()?[kb]:[],..._y()?[jb,Pb]:[],{text:`課程對應：國中地理地Aa-Ⅳ-2 全球海陸分布。`,refs:[Ty]},{text:`臺灣的區域劃分沒有單一的法定分法，各機關的分法略有不同；「五大區域」依交通部觀光署臺灣觀光資訊網的地區劃分：北部、中部、南部、東部、離島地區。課程對應：國中地理地Af-Ⅳ-3 臺灣的區域發展及其空間差異。`,refs:[{label:`交通部觀光署 臺灣觀光資訊網〈北部地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000501`},{label:`〈中部地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000502`},{label:`〈南部地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000503`},{label:`〈東部地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000504`},{label:`〈離島地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000505`},Ty]},{text:`臺灣的自然保護區域依法源分為六類：自然保留區（文化資產保存法）、野生動物保護區與野生動物重要棲息環境（野生動物保育法）、國家公園與國家自然公園（國家公園法）、自然保護區（森林法）。類別名稱與處數依農業部林業及自然保育署「自然保護區域總表」（臺灣國家保護區系統面積統計表，共 97 處）；各類範圍可能互相重疊。`,refs:[{label:`農業部林業及自然保育署〈自然保護區域總表〉`,url:`https://www.forest.gov.tw/total`}]}],entries:[{id:`ftj-admin-map`,kind:`reference`,name:`世界行政區圖`,provider:`翻轉地理教室`,license:Hb,processing:`各國依所在的洲上色，洲別依這張圖；洲界（歐亞分界線與蘇伊士運河段）由圖上的紅線配準後描出（位置誤差約 7 到 10 公里），俄羅斯、土耳其、哈薩克、亞塞拜然、喬治亞依歐亞分界線分成歐洲與亞洲兩色。分界線有多種畫法，本站採這張圖的畫法。克里米亞與西撒哈拉兩處國界的畫法和這張圖相同，但依據是聯合國決議與非自治領土名單（見上方學理依據），這張圖只作比對。`,url:Bb},{id:`natural-earth-human`,kind:`data`,name:`Natural Earth 國家界線與陸地輪廓（與「地球底座」一節的條目相同）`,provider:`Natural Earth（world-atlas）`,license:`公眾領域（Public Domain）`,processing:`把各國多邊形轉成 4096×2048 的格網上色，色塊只畫在陸地上（用同一份陸地輪廓做遮罩）；點國家時也用同一份國家多邊形。克里米亞與西撒哈拉兩處改畫（全站國界相同，依據見上方學理依據）：克里米亞半島那一塊多邊形由俄羅斯改歸烏克蘭；西撒哈拉北界沿資料中西撒哈拉北緣的緯線（約北緯 27°40′），由海岸補畫到沙牆北端，沙牆照資料畫。翻轉地理教室〈世界行政區圖〉的畫法相同，只作比對。`,url:`https://www.naturalearthdata.com/`},{id:`natural-earth-admin1`,kind:`data`,name:`Natural Earth 一級行政區界（Admin 1 – States, Provinces，10m，5.1.1 版）`,provider:`Natural Earth`,license:`公眾領域（Public Domain）`,processing:`「省州界」方塊：取中國、香港、澳門、日本、南韓、美國的一級行政區，只畫同一國兩區之間的界線，並裁到本站國界之內（國界與海岸沿用本站底圖）；界線簡化約 1 公里（香港約 100 公尺）。西沙群島、釣魚臺列嶼不列入（點選時不出省州小卡）；南韓的全羅南道與光州廣域市自 2026 年 7 月 1 日起廢止，合併為新的光州特別市（全名：全南光州統合特別市），依新制的 16 個一級行政區畫。名稱依課本〈中國行政區〉圖、教育部《重編國語辭典修訂本》、國家教育研究院樂詞網與各國法規的漢字名稱。臺灣的縣市界用內政部國土測繪中心的縣市界線（同「地形與河川」一節的條目），只畫線、不標名。「地形與河川」主題全球視圖的「行政區界」方塊用同一份界線與名稱。`,url:`https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/`},...Gy,...Ky,qy,{id:`taiwan-net-regions`,kind:`reference`,name:`臺灣觀光資訊網「地區」頁（北部、中部、南部、東部、離島地區）`,provider:`交通部觀光署`,license:`只取縣市分區的事實，圖文不複製`,processing:`「五大區域」方塊：22 個縣市的分區照各地區頁所列的縣市（北部 7、中部 5、南部 5、東部 2、離島 3）；區界不另外畫，是把內政部國土測繪中心的縣市界（同「地形與河川」一節的條目）中兩側屬於不同區的那幾段加粗。`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000501`},...Jy,...Yy,{id:`dgbas-county-unemployment`,kind:`reference`,name:`人力資源調查縣市別失業率（政府資料開放平臺資料集 6640）`,provider:`行政院主計總處`,license:Z(`行政院主計總處 2026 人力資源調查縣市別失業率（資料集 6640，2026 年取用）`),processing:`五大區域圖例與澎湖縣卡的附註：澎湖縣在這項統計的區域劃分列在南部地區；金門縣、連江縣不在調查範圍。`,url:`https://data.gov.tw/dataset/6640`},{id:`ne-populated-places-human`,kind:`data`,name:`Natural Earth 1:10m Populated Places（simple 版，5.1.2 版）`,provider:`Natural Earth`,license:`公眾領域`,processing:`「首都與城市」方塊：首都與重要城市共 201 個點，其中 194 個取這份資料的城市點（四捨五入到小數第四位）；恩吉魯穆德用資料中帛琉首都的點（原名稱 Melekeok）。其餘 6 個資料裡沒有，改用氣象站的位置：稚內、千歲、千葉、輕井澤、御殿場（日本氣象廳）、酒泉（世界氣象組織 1991–2020 氣候標準值的測站）；努山打拉（印尼興建中的新首都）用 GeoNames 的點（CC BY 4.0，geonames.org）。中文名稱依國家教育研究院樂詞網、外交部與國內通行寫法。Made with Natural Earth.`,url:`https://www.naturalearthdata.com/`},{id:`jma-amedas-stations`,kind:`data`,name:`AMeDAS 測站表（測站經緯度）`,provider:`日本氣象廳`,license:`Public Data License (Version 1.0)，與 CC BY 4.0 相容，須註明來源（https://www.jma.go.jp/jma/en/copyright.html ）。Source: Japan Meteorological Agency website (https://www.jma.go.jp/bosai/amedas/const/amedastable.json )。換算過的座標：Based on “AMeDAS station table” (Japan Meteorological Agency)（同一網址）`,processing:`「首都與城市」方塊：稚內、千歲、千葉、輕井澤、御殿場五個點用同名測站的經緯度（由度分換算成度）。`,url:`https://www.jma.go.jp/`},{id:`geonames`,kind:`data`,name:`GeoNames 地名資料庫（努山打拉、三峽大壩的點）`,provider:`GeoNames`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`「首都與城市」方塊的努山打拉用 GeoNames 的點；地形主題三峽大壩的點用 GeoNames 核對。`,url:`https://www.geonames.org/`},{id:`cc-cia-factbook`,kind:`data`,name:`重點國家卡：〈The World Factbook〉各國頁`,provider:`美國中央情報局（CIA）；2026 年 2 月停刊，讀網際網路檔案館（Internet Archive）的存檔頁`,license:`公眾領域（CIA 說明頁）`,processing:`地形、氣候、農產、產業與人口分布等一般事實；文字由本站改寫，不使用 CIA 的標誌。`,url:`https://web.archive.org/web/2026/https://www.cia.gov/the-world-factbook/`},{id:`cc-unesco-world-heritage`,kind:`data`,name:`重點國家卡：世界遺產名錄各遺產頁`,provider:`聯合國教科文組織世界遺產中心（UNESCO World Heritage Centre）`,license:`© UNESCO 的內容為 CC BY-SA 3.0 IGO；本站只取事實，文字由本站改寫，不使用照片`,processing:`遺產的位置、年代、地形與文化背景等事實；文字由本站改寫。`,url:`https://whc.unesco.org/en/list/`},{id:`cc-unesco-ich`,kind:`data`,name:`重點國家卡：無形文化遺產名錄各項目頁；人與生物圈計畫的卡法（Kafa）、塔納湖（Lake Tana）生物圈保護區頁`,provider:`聯合國教科文組織（UNESCO）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`越冬泡菜、蒙古包、地下渠道、長棍麵包、披薩、阿甘樹、探戈等傳統的做法與背景，以及阿拉比卡咖啡的原產地、藍尼羅河的源頭；文字由本站改寫。`,url:`https://ich.unesco.org/en/lists`},{id:`cc-britannica`,kind:`reference`,name:`重點國家卡：《大英百科全書》（Encyclopaedia Britannica）呵叻高原條目`,provider:`大英百科全書公司（Encyclopaedia Britannica, Inc.）`,license:`—（只取事實，文字由本站改寫）`,processing:`泰國卡「東北部是呵叻高原」的方位依據；文字由本站改寫。`,url:`https://www.britannica.com/place/Khorat-Plateau`},{id:`cc-un-comtrade`,kind:`data`,name:`重點國家卡：聯合國商品貿易統計（UN Comtrade），各國 2023 或 2025 年出口`,provider:`聯合國統計司（United Nations Statistics Division）`,license:`UN Comtrade 使用政策：原始資料轉散布須經同意，免費的視覺化與分析應用不在此限；引用寫「Source: UN Comtrade」（見 UN Comtrade 說明中心的 Policy on Comtrade Data Use）。本站只取主要出口品項，不提供其中的數值`,processing:`各國「主要出口」的品項：由本站用各品項占出口總值的比例判斷，卡片只寫品項名稱，不列數值；品項的中文名稱是本站對應的。`,url:`https://comtradeplus.un.org/`},{id:`cc-world-bank`,kind:`data`,name:`重點國家卡：世界銀行開放資料（人口、人口密度、都市人口、耕地、森林、面積）；〈Mongolia Country Climate and Development Report〉概要`,provider:`世界銀行（World Bank）`,license:`世界銀行產製的資料集預設為 CC BY 4.0（https://datacatalog.worldbank.org/public-licenses ）；報告只取事實與數字`,processing:`比例由本站換算並取概數，例如最大都市占全國人口的比例、森林面積占全世界的比例；蒙古雪災的牲畜損失取自報告。`,url:`https://data.worldbank.org/`},{id:`cc-fao`,kind:`data`,name:`重點國家卡：各國糧食概況（GIEWS Country Briefs）、埃及概況、咖啡市場、國際駱駝科年等頁`,provider:`聯合國糧食及農業組織（FAO）`,license:`可供研究與教學使用，須註明來源（https://www.fao.org/contact-us/terms/en/ ）；本站只取事實與數字，文字由本站改寫`,processing:`稻米、小麥、咖啡等農產，埃及人口集中在尼羅河沿岸，安地斯山區的駱馬與羊駝等。`,url:`https://www.fao.org/giews/countrybrief/`},{id:`cc-intl-orgs`,kind:`data`,name:`重點國家卡：其他國際組織與研究機構`,provider:`國際咖啡組織（ICO）、國際橄欖理事會（IOC）、亞洲開發銀行（ADB）、國際馬鈴薯中心（CIP）、歐洲南方天文臺（ESO）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`越南的咖啡、西班牙的橄欖油產量、昭披耶河與稻田、帛琉的觀光、馬鈴薯的起源與品種、阿塔卡馬沙漠的觀測站。`,url:`https://ico.org/documents/cy2015-16/icc-117-11e-vietnam-declaration.pdf`},{id:`cc-us-agencies`,kind:`data`,name:`重點國家卡：美國政府機關資料`,provider:`美國地質調查所（USGS）、美國國家航空暨太空總署（NASA）、美國能源資訊署（EIA）、美國商務部國際貿易署（ITA）、美國農業部經濟研究局（ERS）、美國環境保護署（EPA）、美國國家公園管理局（NPS）、美國國家海洋暨大氣總署圖書館（NOAA）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`皮納圖博火山與印尼的火山、各國銅產量、墨西哥市的海拔、彭巴草原、阿塔卡馬沙漠的乾燥程度、俄羅斯的能源出口，以及美國的玉米、五大湖、大峽谷的岩層與國家公園、貝加爾湖占地表淡水的比例。`,url:`https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-copper.pdf`},{id:`cc-national-statistics`,kind:`data`,name:`重點國家卡：各國統計機關與人口普查`,provider:`日本總務省統計局、泰國國家統計局、馬來西亞統計局、沙烏地阿拉伯統計總局、德國聯邦與各邦統計局、荷蘭統計局（CBS）、加拿大統計局、墨西哥經濟部 Data México、智利國家統計局；菲律賓 2024 年普查總人口依總統公告第 973 號（LawPhil 法規庫）與菲律賓國營電視臺（PTV）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`人口分布與比例、沙烏地阿拉伯的海水淡化、荷蘭的球根花卉、加拿大的楓糖等；比例由本站換算並取概數。`,url:`https://www.statcan.gc.ca/`},{id:`cc-gov-asia`,kind:`data`,name:`重點國家卡：亞洲各國政府機關網站`,provider:`日本氣象廳、日本國土交通省觀光廳（多語言解說資料庫）、山梨縣官方觀光網、蒙古家庭、勞動與社會保障部、越南政府網、菲律賓大氣地球物理天文管理局（PAGASA）、新加坡公用事業局（PUB）、國家公園局（NParks）、海事及港務管理局（MPA）、氣象署（MSS）、馬來西亞氣象局、印度氣象局（IMD）、印度政府新聞局（PIB）、香港教育局、杜拜政府媒體辦公室、阿聯通訊社（WAM）、泰國政府入口網、泰國氣象局`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`富士山的高度與火山類型、山腳神社的由來、河口湖畔的櫻花、日本冬季兩側天氣、合掌屋屋頂、有感地震次數、牧民人數、國土長度、颱風次數、供水、最高點、貨櫃量、氣候、季風雨量、降水分布、機場旅客與用水來源。`,url:`https://www.weather.gov.sg/`},{id:`cc-gov-others`,kind:`data`,name:`重點國家卡：歐洲、非洲、美洲、大洋洲各國政府與公營機構網站`,provider:`瑞士外交部、瑞士聯邦總理府、西班牙農業漁業食品部（MAPA）、希臘投資貿易促進機構（Enterprise Greece）、希臘國家旅遊組織（Visit Greece）、挪威能源部〈Energifakta Norge〉、荷蘭環境評估署（PBL）、南非政府、肯亞野生生物署（KWS）、加拿大環境及氣候變遷部、伊泰普水力發電廠（Itaipu Binacional）、阿根廷國家地理院（IGN）、澳大利亞地球科學局（Geoscience Australia）、大堡礁海洋公園管理局、紐西蘭保育部（DOC）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`瑞士的國家語言、各國官方語言、西班牙的橄欖油、希臘的出口與景觀、水力發電、低地範圍、首都、小紅鶴數量、湖泊、阿空加瓜山高度、鐵礦、珊瑚礁與奇異鳥等。`,url:`https://www.canada.ca/en/environment-climate-change/services/water-overview/sources/lakes.html`},{id:`cc-rmg`,kind:`data`,name:`重點國家卡：〈What is the Prime Meridian and why is it in Greenwich?〉`,provider:`英國皇家格林威治博物館（Royal Museums Greenwich）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`本初子午線與格林威治標準時間的由來。`,url:`https://www.rmg.co.uk/stories/time/what-prime-meridian-why-it-greenwich`},{id:`cc-media-others`,kind:`data`,name:`重點國家卡：新聞媒體、大學與其他機構網頁`,provider:`人民日報；亞洲新聞網（Asia News Network）、《亞洲經濟》（轉述南韓官方登記人口）；Chequeado（轉述阿根廷 2022 年普查）；加拿大拉瓦爾大學（帛琉憲法的官方語言條文）；雙子星塔官方網站；土耳其榛果產業簡報（Nocciolare 轉載）；nippon.com（日本公益財團法人經營的多語網站）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`秦嶺—淮河的農業分界、首爾與布宜諾斯艾利斯一帶的人口比例、帛琉的官方語言、雙子星塔高度、土耳其的榛果、神社鳥居的意義。`,url:`https://paper.people.com.cn/rmrbwap/html/2022-01/11/nw.D110000renmrb_20220111_2-14.htm`},{id:`cc-textbook`,kind:`reference`,name:`重點國家卡：國中社會課本的區域地理單元（氣候、地形、特有生物）`,provider:`國中社會課本`,license:`有著作權；只用來核對氣候類型、地形分區與用語，圖文不複製`,processing:`南韓、東南亞、南亞、西亞、非洲、中南美洲與澳洲的氣候類型與地形分區依課本的說法，並和本站的氣候分區核對；文字由本站改寫。`,url:``},...by()?[Cb]:[],...sy()?[Tb]:[],...up()?[db,fb,pb]:[],...dp()?[gb,_b,vb]:[],...gy()?Db:oy()?Db.slice(0,2):[],...yy()?Ab:[],..._y()?[...Nb,...Ib,...Lb,...Rb]:[],...vy()?zb:[],...my()?[bb]:[],...hy()?[xb]:[],{id:`ghs-pop`,kind:`data`,name:`GHS-POP R2023A，2020 年，30 角秒（人口密度）`,provider:`European Commission, Joint Research Centre（JRC）`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ；依據：https://registry.opendata.aws/ghs-pop/ ）`,processing:`資料檔已隨網站提供，圖層尚未開放。彙總成 0.25 度格，換算成陸地人口密度並分 6 級。引用：${yb}`,url:`https://doi.org/10.2905/2FF68A52-5B5B-4A22-8F40-C41DA8332CFE`},{id:`usgs-major-deposits`,kind:`data`,name:`Major mineral deposits of the world（Open-File Report 2005-1294）（主要礦床）`,provider:`U.S. Geological Survey`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`資料檔已隨網站提供，圖層尚未開放。取 7 種礦，依主要礦種歸類、疏化分級。引用：Schulz, K.J., and Briskey, J.A., 2005, Major mineral deposits of the world: U.S. Geological Survey Open-File Report 2005-1294.`,url:`https://mrdata.usgs.gov/major-deposits/`}]},{id:`projection`,title:`地圖投影`,basis:[{text:`平面地圖可切換五種投影，預設為 Equal Earth 等積投影（面積比例正確的偽圓柱投影）；另有麥卡托（正形，兩極在無限遠，本站只畫到南北緯 82 度）、羅賓森（折衷）、等積圓柱投影（等積的圓柱投影，標準緯線可選 0°、30°、45°，預設 30°）、${Ma}（學名：${Pa}，plate carrée；沿經線與沿赤道量的距離正確）。「地圖投影」主題另可切換等距方位投影（中心可選北極或臺灣（臺北）；北極中心可選畫到南極或畫到南緯 60°，臺灣中心畫到離中心 160 度；只有從中心量出去的距離與方位正確；地圖上每 5,000 公里一圈的等距圈，半徑＝公里數 ÷ 地球平均半徑 6371.0088 公里）。任何平面世界地圖都有面積、形狀、方向或距離的變形。課程對應：高中地理地Ac-Ⅴ（地圖），課綱提醒介紹投影時「應著重於介紹地圖投影的變形及合宜應用的案例」。`,refs:[{label:`Šavrič、Patterson、Jenny（2019）The Equal Earth map projection`,url:`https://doi.org/10.1080/13658816.2018.1504949`},{label:`Snyder（1987）Map Projections: A Working Manual（USGS Professional Paper 1395）`,url:`https://doi.org/10.3133/pp1395`},Ty]}],entries:[{id:`equal-earth`,kind:`data`,name:`Equal Earth 投影`,provider:`Šavrič, B., Patterson, T., & Jenny, B. (2019). International Journal of Geographical Information Science 33(3), 454–465`,license:`—（數學方法）；程式取自 d3-geo（ISC 授權）`,processing:`全站平面地圖的預設投影。`,url:`https://doi.org/10.1080/13658816.2018.1504949`},{id:`mercator-equirect`,kind:`reference`,name:`麥卡托投影、${Sy}：性質與正反算公式`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395`,license:`—（數學方法；美國政府出版品）；程式取自 d3-geo（ISC 授權）`,processing:`使用者可切換的平面投影。麥卡托的兩極在無限遠，本站裁在南北緯 82 度。`,url:`https://doi.org/10.3133/pp1395`},{id:`robinson`,kind:`reference`,name:`羅賓森投影`,provider:`Snyder, J. P., & Voxland, P. M. (1989). An Album of Map Projections. U.S. Geological Survey Professional Paper 1453`,license:`—（數學方法；美國政府出版品）；程式取自 d3-geo-projection（ISC 授權，查表內插）`,processing:`使用者可切換的平面投影（折衷投影）。`,url:`https://doi.org/10.3133/pp1453`},{id:`cylindrical-equal-area`,kind:`reference`,name:`等積圓柱投影（標準緯線 0°、30°、45°）：性質與正反算公式`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395，第 10 節 Cylindrical Equal-Area Projection，頁 76–85`,license:`—（數學方法；美國政府出版品）；程式取自 d3-geo-projection（ISC 授權）`,processing:`使用者可切換的平面投影（等積）。標準緯線三種：切在赤道（蘭伯特等積圓柱投影）、割在 30°（貝爾曼投影，Behrmann）、割在 45°（高爾正射圓柱投影，Gall orthographic；常稱高爾—彼得斯投影，Gall–Peters）；預設割在 30°。`,url:`https://doi.org/10.3133/pp1395`},{id:`azimuthal-equidistant`,kind:`reference`,name:`等距方位投影（北極、臺灣、自選中心）：性質、正反算公式與圖上讀數`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395，第 25 節 Azimuthal Equidistant Projection，頁 191–202（球體公式頁 195–196）`,license:`—（數學方法；美國政府出版品）`,processing:`只在「地圖投影」主題開放的平面投影。以北極為中心，可選畫到南極（整個地球，外框是一個圓）或畫到南緯 60°；從中心沿半徑方向的比例尺處處為 1，所以從中心量到各地的距離與方位正確，離中心越遠，垂直半徑方向拉得越長（形狀、面積變形越大）。等距圈：從中心每 5,000 公里一圈，角距＝公里數 ÷ 地球平均半徑（6371.0088 公里，IUGG 平均半徑，和本站大圓距離同一個常數）；北極中心時 5,000 公里圈約在北緯 45.03 度、10,000 公里圈約在北緯 0.07 度、15,000 公里圈約在南緯 44.90 度。離外框不到 3 度的圈不畫。中心有兩種：北極，或臺灣（取本站臺北示範城市點的經緯度，北緯 25.04 度、東經 121.56 度；用同一組通式，Snyder 式 25-2、22-4、22-5、5-3）。臺灣中心只畫到離中心 160 度，臺北的正對面附近不畫；這時另畫從中心放射的方位線，每 45 度一條（從中心出發的大圓在圖上是直線，方位角就是圖上的方向）。自選中心：在圖上點一個地方當中心（以反算求出經緯度，四捨五入到小數 2 位；緯度超過 89 度的當作極點），同樣只畫到離中心 160 度、另畫方位線。圖上讀數：點一個地方，畫出從中心到那裡的大圓（在圖上是直線），距離用球體大圓角距（haversine 式）乘以同一個地球平均半徑 6371.0088 公里，四捨五入到 10 公里；方位是從中心出發的初始方位角（以正北為 0 度、順時針），四捨五入到整數度，並寫成八方位（北、東北、東、東南、南、西南、西、西北，每個方位涵蓋 45 度）；以極點為中心時所有方向都是正南（或正北），改寫那個地方所在的經線。地球當作正球體計算，和實際（橢球體）的大圓距離可能差到千分之幾。`,url:`https://doi.org/10.3133/pp1395`},{id:`un-emblem`,kind:`reference`,name:`聯合國徽章上的世界地圖（說明卡文字提及）`,provider:`United Nations〈United Nations Emblem and Flag〉（聯合國官網；頁面引自文件 A/107）；聯合國大會第 92(I) 號決議（1946 年 12 月 7 日）`,license:`—（本站只以文字提及，未使用徽章圖像）`,processing:`等距方位投影說明卡的延伸說明有一句：聯合國徽章上的世界地圖就是以北極為中心的等距方位投影，畫到南緯 60 度（依聯合國官網的描述）。本站只以文字提及，沒有放徽章、也沒有仿畫徽章（不畫橄欖枝）；第 92(I) 號決議建議各會員國防止未經秘書長授權使用聯合國的徽章與名稱。投影切換鈕上的範圍方塊只寫切法（「畫到南緯 60°」），不寫機構名。`,url:`https://www.un.org/en/about-us/un-emblem-and-flag`},{id:`map-compass-scale`,kind:`reference`,name:`指北針與比例尺`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395（各投影的比例變化）`,license:`—（本站自行計算）`,processing:`比例尺的長度由畫面上實際用的投影量出，距離用球體大圓距離（地球平均半徑 6371.0088 公里）。平面地圖看整張圖時只有麥卡托與方格投影有比例尺，並寫明在哪一條線上成立；放大後，畫面中間三成的範圍比例相差不到一成（本站自訂的門檻）才放「附近」的比例尺。指北針只放在圓柱投影的平面地圖上；立體地球要傾斜地軸或平移之後才出現，指向畫面中央那一點的正北。`,url:`https://doi.org/10.3133/pp1395`},...Ba()?Xy:[]]},{id:`live`,title:`即時資料`,basis:[{text:`近期地震的震源深度分四級，和「板塊與地震火山分布」一節相同，依中央氣象署的分級；用來對照地震分布與板塊邊界。`,refs:[{label:`USGS〈GeoJSON Summary Format〉（即時摘要的欄位說明）`,url:`https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php`}]},{text:`海面溫度是 GHRSST 第四級（L4）分析產品：以最佳內插法整合多顆衛星與海上實測的海面溫度，填成沒有空缺的每日全球格網。`,refs:[{label:`Chin、Vazquez-Cuervo、Armstrong（2017）A multi-scale high-resolution analysis of global sea surface temperature`,url:`https://doi.org/10.1016/j.rse.2017.07.029`}]},{text:`水庫蓄水率＝有效蓄水量 ÷ 有效容量，兩個數值都取自經濟部水利署。`,refs:[{label:`政府資料開放平臺〈水庫水情資料〉（欄位說明與用色注意事項）`,url:`https://data.gov.tw/dataset/45501`}]},{text:`城市天氣是數值天氣預報模式的計算結果，不是測站觀測；天氣狀況依世界氣象組織（WMO）的天氣代碼寫成中文，圓點顏色沿用氣候主題「平均氣溫」的分級。`,refs:[{label:`Open-Meteo〈Weather Forecast API〉（欄位與天氣代碼說明）`,url:`https://open-meteo.com/en/docs`}]},{text:`空氣品質指標（AQI）的六個等級、名稱與顏色，依環境部〈空氣品質指標〉；指標值取臭氧、細懸浮微粒、懸浮微粒、一氧化碳、二氧化硫、二氧化氮六種副指標的最大值。`,refs:[{label:`環境部空氣品質監測網〈空氣品質指標〉`,url:`https://airtw.moenv.gov.tw/CHT/Information/Standard/AirQualityIndicatorNew.aspx`}]}],entries:[{id:`live-usgs-quakes`,kind:`data`,name:`過去 7 天規模 4.5 以上地震（即時摘要 GeoJSON）`,provider:`U.S. Geological Survey（USGS）Earthquake Hazards Program`,license:`美國公有領域（USGS 產製的資料；少數地震的震源由其他地震網提供、經 USGS 彙整發布）。Credit: U.S. Geological Survey。授權說明：https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits`,processing:`打開「近期地震」時由瀏覽器直接讀取，網站不存檔；開著時每 5 分鐘更新。只留天然地震，依震源深度上色、依規模分四級大小；時間換算成臺灣時間，規模寫到小數一位、深度取整數，地點維持 USGS 英文原文。`,url:`https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson`},{id:`live-gibs-mur-sst`,kind:`data`,name:`GHRSST Level 4 MUR Global Foundation Sea Surface Temperature Analysis (v4.1)`,provider:`NASA/JPL（2015），NASA Physical Oceanography Distributed Active Archive Center（PO.DAAC），https://doi.org/10.5067/GHGMR-4FJ04；影像由 NASA Global Imagery Browse Services（GIBS）提供`,license:`NASA 開放資料，無使用限制。We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS). 授權說明：https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance`,processing:`打開「海面溫度」時由瀏覽器直接讀取最近一天有內容的全球影像（寬 2048 像素），網站不存檔。影像顏色未修改，貼在地球上；陸地與沒有資料的水面由本站畫成灰色。圖例的顏色取自 GIBS 公布的色票，每 2 °C 取一格。`,url:`https://www.earthdata.nasa.gov/data/catalog/pocloud-mur-jpl-l4-glob-v4.1-4.1`},{id:`live-wra-reservoir-now`,kind:`data`,name:`水庫水情資料（資料集 45501）`,provider:`經濟部水利署`,license:Z(`經濟部水利署 2026 水庫水情資料`),processing:`打開「水庫蓄水」時由瀏覽器直接讀取，網站不存檔。每座水庫取有蓄水量的最新一筆，除以〈水庫每日營運狀況〉的有效容量算出蓄水率，取整數，超過 100% 時以 100% 顯示。依水利署的提醒，蓄水率不用綠、黃、橙、紅色，避免和水情燈號混淆。只列臺灣本島有效容量 500 萬立方公尺以上的 21 座水庫，不含攔河堰與抽蓄發電的下池；水庫位置取自〈水庫蓄水範圍〉（見「地形與河川」一節）。`,url:`https://data.gov.tw/dataset/45501`},{id:`live-wra-reservoir-daily`,kind:`data`,name:`水庫每日營運狀況（資料集 41568）`,provider:`經濟部水利署`,license:Z(`經濟部水利署 2026 水庫每日營運狀況`),processing:`只取有效容量（萬立方公尺），用來計算蓄水率。當天沒有登打資料的水庫顯示「無資料」。`,url:`https://data.gov.tw/dataset/41568`},{id:`live-open-meteo`,kind:`data`,name:`Weather data by Open-Meteo.com（Weather Forecast API）`,provider:`Open-Meteo（整合各國氣象機構公開的數值預報模式）`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/）；免金鑰的查詢服務限非商業使用。授權與條款：https://open-meteo.com/en/licence 、https://open-meteo.com/en/terms`,processing:`打開「城市天氣」時由瀏覽器一次查詢 30 個城市，結果在使用者的瀏覽器裡保留一小時，網站不存檔。氣溫取整數；降雨機率是當地今天各時段的最高值；天氣代碼由本站寫成中文。城市位置取自 Natural Earth。`,url:`https://open-meteo.com/`},{id:`live-moenv-aqi`,kind:`data`,name:`空氣品質指標（AQI）（AQX_P_432）`,provider:`環境部；經民生公共物聯網資料服務平臺取得`,license:Z(`環境部 2026 空氣品質指標（AQI）`),processing:`打開「空氣品質」時由瀏覽器直接讀取，網站不存檔；開著時每 30 分鐘更新。只取環境部測站最新一筆 AQI，依環境部的分級上色；資料超過 3 小時的測站不畫。`,url:`https://data.moenv.gov.tw/dataset/detail/AQX_P_432`}],note:`即時資料由瀏覽器直接向 USGS、NASA、Open-Meteo、經濟部水利署與民生公共物聯網（環境部資料，sta.colife.org.tw）的伺服器讀取，不帶 Cookie，也不送出使用者資料；和任何網頁連線一樣，對方伺服器會看到連線的網路位址（IP）。Open-Meteo 說明其紀錄檔保留 90 天後刪除。`}],Kb={basis:{text:`規模是地震本身的大小，震度是各地感受到的搖晃程度或物體受破壞的程度；震度分十級，依中央氣象署。`,refs:[{label:`中央氣象署〈地震百問〉25. 何謂規模？`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/26`},{label:`中央氣象署〈地震百問〉35. 何謂震度？`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/36`}]},entry:{id:`live-cwa-intensity`,kind:`data`,name:`顯著有感地震報告（E-A0015-001）、小區域有感地震報告（E-A0016-001）`,provider:`交通部中央氣象署`,license:Z(`交通部中央氣象署 2026 顯著有感地震報告、小區域有感地震報告`),processing:`打開「各地震度」時讀取最近幾次地震的規模、深度、震央與各測站震度，網站不存檔；開著時每 5 分鐘更新。圓點顏色由本站自訂。`,url:`https://opendata.cwa.gov.tw/dataset/all/E-A0015-001`},note:`各地震度經本站設在 Google Apps Script 的程式向中央氣象署讀取，Google 也會看到連線的網路位址（IP）。`},qb=[{id:`transport`,name:`臺灣交通路網（鐵路、公路、捷運、輕軌、纜車的路線與車站）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 ${Mb.map(([,e,t,n])=>`${t} ${e} ${n}`).join(`、`)}`),url:`https://data.gov.tw/dataset/73220`,released:()=>_y()},{id:`tw-ports`,name:`臺灣機場與港口（位置與說明文字）`,provider:`交通部民用航空局、臺灣港務股份有限公司、金門縣港務處、中華民國海軍、海洋委員會海巡署`,license:`臺灣港務公司的部分：${Z(`臺灣港務股份有限公司 2026 〈港口資訊〉各港介紹與統計`)}其他機關：${Q}`,url:`https://www.twport.com.tw/business/Articles?a=114`,released:()=>_y()},{id:`tw-works`,name:`臺灣重大工程與設施（位置、線段與說明文字）`,provider:`內政部國土測繪中心、內政部、經濟部水利署、交通部高速公路局、交通部觀光署、農業部農田水利署、海軍大氣海洋局、台灣電力股份有限公司等`,license:`線段與部分位置：${Z(`內政部國土測繪中心 2026 國道及省道(含快速公路以上等級)道路中線 1151110 版、2026 臺灣鐵路 1151110 版；經濟部水利署 2024 水庫蓄水範圍；交通部高速公路局 2023 金門大橋工程橋墩座標`)}其他：${Q}`,url:`https://data.gov.tw/dataset/73220`,released:()=>_y()},{id:`tw-routes`,name:`臺灣交通路線的說明文字（高鐵、臺鐵、國道）`,provider:`交通部鐵道局、行政院、文化部、國家發展委員會檔案管理局、國營臺灣鐵路股份有限公司、交通部高速公路局`,license:Q,url:`https://www.freeway.gov.tw/Publish.aspx?cnid=3007&p=8918`,released:()=>_y()},{id:`pyramid-world`,name:`World Population Prospects 2024, Online Edition（各國 1950 至 2023 年分性別、五歲一組的人口）`,provider:Db[0].provider,license:`${Db[0].license}。本站有加工，聯合國沒有為本站背書`,url:Db[0].url,released:()=>gy()||oy()},{id:`pyramid-taiwan`,name:`年底人口按性別及年齡（臺灣歷年人口）`,provider:Db[1].provider,license:Db[1].license,url:Db[1].url,released:()=>gy()||oy()},{id:`pyramid-taiwan-projection`,name:`人口推計（臺灣 2026 年至 2075 年的人口推估）`,provider:Db[2].provider,license:Db[2].license,url:Db[2].url,released:()=>gy()},{id:`ssta`,name:`海溫距平（2010、2013、2020、2026 年 11 月）`,provider:nb.provider,license:`${nb.license}。本站計算，不是 NOAA 官方產品`,url:nb.url,released:()=>pp()},{id:`china-steps`,name:`中國地勢三級階梯分區`,provider:rb.provider,license:rb.license,url:rb.url,released:()=>fp()},{id:`china-climate-lines`,name:`中國氣候界線`,provider:ab.provider,license:ab.license,url:ab.url,released:()=>zf()},{id:`pop-dots`,name:`GHS-POP R2023A，2020 年（人口分布）`,provider:bb.provider,license:`${bb.license}。本站有加工`,url:bb.url,released:()=>my()},{id:`minerals`,name:`Major mineral deposits of the world（主要礦床）`,provider:xb.provider,license:xb.license,url:xb.url,released:()=>hy()},{id:`cn-net`,name:`中國的鐵路與公路`,provider:Tb.provider,license:`${Tb.license}。本站有加工`,url:Tb.url,released:()=>sy()},{id:`rocks`,name:Zy.name,provider:Zy.provider,license:`${Zy.license}。本站有加工`,url:Zy.url,released:()=>ay()},{id:`tw-rocks`,name:Qy.name,provider:Qy.provider,license:`${Qy.license}。本站有加工`,url:Qy.url,released:()=>ay()},{id:`satellite`,name:hb.name,provider:hb.provider,license:`${hb.license}。本站有加工`,url:hb.url,released:()=>mb()},{id:`satellite-intl`,name:gb.name,provider:gb.provider,license:`${gb.license}。本站有加工`,url:gb.url,released:()=>dp()}],Jb=`隨站附帶、尚未啟用的資料`,Yb=`下列資料的檔案已隨網站提供，對應的圖層尚未開放。`,Xb=qb.filter(e=>!e.released()),Zb={label:`各函式庫與字型的版權聲明及授權全文（純文字檔）`,url:`THIRD-PARTY-LICENSES.txt`},Qb=[{name:`three.js`,license:`MIT`},{name:`d3-geo（內含 GeographicLib，MIT）`,license:`ISC`},{name:`d3-geo-projection（內含 integrate-adaptive-simpson，MIT）`,license:`ISC`},{name:`d3-array`,license:`ISC`},{name:`internmap`,license:`ISC`},{name:`topojson-client`,license:`ISC`},{name:`world-atlas`,license:`ISC`},{name:`Noto Sans TC 字型`,license:`SIL Open Font License 1.1`},{name:`Noto Serif TC 字型`,license:`SIL Open Font License 1.1`},{name:`Vite（建置時加入的一小段載入程式）`,license:`MIT`}];export{Gh as $,Lf as $n,ns as $r,Dm as $t,Kv as A,za as Ai,xp as An,Ll as Ar,sg as At,uv as B,Ja as Bi,op as Bn,Mc as Br,Lh as Bt,cy as C,ka as Ci,Op as Cn,hu as Cr,ag as Ct,Ov as D,Za as Di,jp as Dn,$l as Dr,Zh as Dt,ay as E,Pa as Ei,Ap as En,cu as Er,qh as Et,ty as F,Ua as Fi,up as Fn,yl as Fr,$m as Ft,Mg as G,xa as Gi,Zf as Gn,yc as Gr,ah as Gt,u_ as H,Oa as Hi,Hf as Hn,Dc as Hr,ph as Ht,fv as I,Wa as Ii,dp as In,rl as Ir,Eh as It,Jg as J,ha as Ji,ip as Jn,vc as Jr,Pm as Jt,Ag as K,ba as Ki,ap as Kn,_c as Kr,oh as Kt,_v as L,Da as Li,lp as Ln,nl as Lr,th as Lt,Dv as M,Ea as Mi,mp as Mn,Rl as Mr,Jm as Mt,iy as N,Ra as Ni,pp as Nn,_l as Nr,rh as Nt,Bv as O,wa as Oi,_p as On,Ql as Or,Qh as Ot,Xv as P,Ga as Pi,fp as Pn,gl as Pr,lh as Pt,Vh as Q,Rf as Qn,hs as Qr,zm as Qt,xv as R,Ha as Ri,cp as Rn,Oc as Rr,Ch as Rt,my as S,Qa as Si,kp as Sn,Cu as Sr,og as St,oy as T,Ta as Ti,Mp as Tn,du as Tr,zg as Tt,l_ as U,Ba as Ui,Uf as Un,Sc as Ur,yh as Ut,d_ as V,qa as Vi,Vf as Vn,Nc as Vr,dh as Vt,jg as W,da as Wi,Wf as Wn,Cc as Wr,uh as Wt,Rh as X,_a as Xi,qf as Xn,Ws as Xr,Km as Xt,Pg as Y,va as Yi,Xf as Yn,Rs as Yr,Mm as Yt,Bh as Z,zf as Zn,Y as Zr,Im as Zt,gy as _,cs as _i,hm as _n,ed as _r,o_ as _t,Vy as a,Qo as ai,fm as an,pf as ar,zh as at,hy as b,Wo as bi,Cp as bn,Nu as br,dg as bt,wy as c,Yo as ci,Kp as cn,qd as cr,Ig as ct,Gb as d,ss as di,rm as dn,kd as dr,Vg as dt,qo as ei,qm as en,Ef as er,Ng as et,Zb as f,is as fi,cm as fn,Od as fr,Jh as ft,_y as g,fs as gi,sm as gn,rd as gr,Sg as gt,vy as h,Zo as hi,am as hn,sd as hr,Yh as ht,Kb as i,ds as ii,Xp as in,df as ir,Hh as it,Ev as j,Sa as ji,bp as jn,Il as jr,ng as jt,ny as k,La as ki,gp as kn,Ml as kr,Wg as kt,Cy as l,gs as li,im as ln,Wd as lr,r_ as lt,yy as m,Jo as mi,Cm as mn,gd as mr,$h as mt,Xb as n,Ts as ni,Am as nn,_f as nr,a_ as nt,Ry as o,Cs as oi,Yp as on,uf as or,eg as ot,by as p,os as pi,nm as pn,Ed as pr,kg as pt,Fg as q,ya as qi,Gf as qn,pc as qr,Nm as qt,Jb as r,Xo as ri,Gp as rn,ff as rr,Wh as rt,Qb as s,ls as si,Jp as sn,Zd as sr,n_ as st,Yb as t,xs as ti,Fm as tn,bf as tr,i_ as tt,Ly as u,ps as ui,om as un,Ad as ur,Ug as ut,ly as v,Es as vi,Zp as vn,qu as vr,lg as vt,sy as w,Va as wi,Sp as wn,mu as wr,Rg as wt,fy as x,Vo as xi,Dp as xn,Ou as xr,ug as xt,py as y,ms as yi,Vp as yn,Vu as yr,tg as yt,lv as z,Ya as zi,sp as zn,jc as zr,bh as zt};