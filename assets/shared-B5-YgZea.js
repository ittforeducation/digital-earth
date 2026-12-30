import{t as e}from"./shared-DK3Fl9T5.js";import{$ as t,$n as n,A as r,At as i,B as a,Ct as o,D as s,Dn as c,Dt as l,E as u,En as d,Et as f,F as p,Fn as m,G as h,Gn as g,H as _,Hn as v,I as y,In as b,It as x,J as S,Jn as C,K as w,Kn as T,L as E,Ln as D,Lt as ee,M as O,Mn as k,Mt as A,Nn as j,O as M,On as N,Ot as te,P as ne,Pn as re,Q as P,Qn as ie,St as F,Tn as ae,Tt as oe,U as se,Un as ce,V as I,Vn as le,W as ue,Wn as de,X as fe,Xn as pe,Y as me,Yn as he,Z as ge,Zn as _e,_ as ve,_t as ye,ar as L,at as be,bn as xe,bt as Se,cr as Ce,dt as we,er as R,et as Te,ft as Ee,gn as De,gt as z,hn as Oe,ht as ke,ir as Ae,j as je,jn as Me,k as Ne,mn as Pe,mt as Fe,n as Ie,nr as B,nt as Le,or as Re,ot as ze,p as Be,pn as Ve,pt as He,q as V,qn as Ue,rr as We,rt as Ge,sr as H,t as U,tr as W,tt as Ke,ut as qe,vn as Je,vt as Ye,wt as Xe,xt as Ze,yn as Qe,yt as $e,z as et,zn as tt}from"./shared-BbbNMV5d.js";import{d as nt,f as rt,l as it,n as at,p as ot,t as st}from"./shared-CS0mdh6Y.js";import{l as ct,s as lt}from"./shared-CQNDsoTP.js";import{C as ut,a as dt,b as ft,m as pt,o as mt,s as ht,t as gt,x as _t}from"./shared-DxXbRfmF.js";import{At as vt,G as yt,H as bt,N as xt,Ot as St,Z as Ct,et as wt,i as Tt,jt as Et,lt as Dt,m as Ot,o as kt,ot as At,r as jt,rt as Mt,st as Nt,t as Pt,tn as Ft,vn as It}from"./shared-CvJeMmeA.js";import{a as Lt,c as Rt,l as zt,s as Bt}from"./shared-DDMAgzKm.js";import{O as Vt,S as Ht,_ as Ut,a as Wt,g as Gt,s as Kt,y as qt}from"./shared-BLgLpJ-n.js";import{_ as Jt,x as Yt,y as Xt}from"./shared-XSkmXxjl.js";import{f as Zt,h as Qt,m as $t,p as en,s as tn,v as nn}from"./shared-Dna25YLc.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function rn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function an(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},K={common:{diffuse:{value:new I(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new g(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new I(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new I(16777215)},opacity:{value:1},center:{value:new g(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},on={basic:{uniforms:L([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:L([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new I(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:L([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new I(0)},specular:{value:new I(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:L([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:L([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new I(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:L([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:L([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:L([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:L([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:L([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:L([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:L([K.common,K.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:L([K.lights,K.fog,{color:{value:new I(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};on.physical={uniforms:L([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new g(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new g},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new I(0)},specularColor:{value:new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new g},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var sn={r:0,b:0,g:0},cn=new ye,ln=new z;ln.set(-1,0,0,0,1,0,0,0,1);function un(e,t,n,r,i,a){let o=new I(0),s=i===!0?0:1,c,l,u=null,f=0,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function g(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ye(new p(1,1,1),new N({name:`BackgroundCubeMaterial`,uniforms:_e(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ln),l.material.toneMapped=_.getTransfer(i.colorSpace)!==d,(u!==i||f!==i.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,f=i.version,m=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ye(new te(2,2),new N({name:`BackgroundMaterial`,uniforms:_e(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_.getTransfer(i.colorSpace)!==d,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||f!==i.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,f=i.version,m=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function y(t,r){t.getRGB(sn,We(e)),n.buffers.color.setClear(sn.r,sn.g,sn.b,r,a)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:g,addToRenderList:v,dispose:b}}function dn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function fn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function pn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function mn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new l,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=d(e,t,0)},this.setState=function(t,o,s){let l=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||l===null||l.length===0||a&&!p)a?d(null):u();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=d(l,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function d(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hn=class extends he{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new h(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new p(5,5,5),i=new N({name:`CubemapFromEquirect`,uniforms:_e(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ye(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=we),new se(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gn=256,_n=3,vn=20,yn=256,bn=16,xn=3,Sn=new T,Cn=new I,wn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new se(1,10,null),this._boxMesh=new Ye(new p(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cn));let h=new se(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=An(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gn,W(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tn(e,!1,!1),n=Math.log2(e)-_n;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=jn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=An()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dn(),this._integrationMaterial=On());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Tn(e,t,n){return new hn(e,{minFilter:Ee,generateMipmaps:t,type:ze,colorSpace:Fe,depthBuffer:n})}function En(e,t,n){return new N({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Dn(){return En(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yn}u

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
	`)}function On(){return En(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bn}},`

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
	`)}function kn(){return En(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vn}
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
	`)}function An(){return En(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function jn(){return En(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new hn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new wn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new wn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Nn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ce(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Pn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?m:re)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Fn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function In(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ln(e,t,n){let r=new WeakMap,i=new Ue;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new V(h,p,m,u);_.type=Ke,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new g(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Rn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var zn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Bn(e,t,n,r,i,a){let o=new he(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new E;u.setAttribute(`position`,new Te([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Te([0,2,0,0,2,0],2));let d=new Oe({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ye(u,d),p=new oe(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new he(t,n,{type:ze,depthBuffer:!1,stencilBuffer:!1}),c=new he(t,n,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ge(t,n),a===!0&&(l.format=fe,l.type=tt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=zn[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Vn=new k,Hn=new ge(1,1),Un=new ue(1),Wn=new V,Gn=new w,Kn=new h,qn=[],Jn=[],Yn=new Float32Array(16),Xn=new Float32Array(9),Zn=new Float32Array(4);function Qn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=qn[i];if(a===void 0&&(a=new Float32Array(i),qn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function $n(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function er(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tr(e,t){let n=Jn[t];n===void 0&&(n=new Int32Array(t),Jn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($n(n,t))return;e.uniform2fv(this.addr,t),er(n,t)}}function ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if($n(n,t))return;e.uniform3fv(this.addr,t),er(n,t)}}function ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($n(n,t))return;e.uniform4fv(this.addr,t),er(n,t)}}function or(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($n(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),er(n,t)}else{if($n(n,r))return;Zn.set(r),e.uniformMatrix2fv(this.addr,!1,Zn),er(n,r)}}function sr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($n(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),er(n,t)}else{if($n(n,r))return;Xn.set(r),e.uniformMatrix3fv(this.addr,!1,Xn),er(n,r)}}function cr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($n(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),er(n,t)}else{if($n(n,r))return;Yn.set(r),e.uniformMatrix4fv(this.addr,!1,Yn),er(n,r)}}function lr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ur(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($n(n,t))return;e.uniform2iv(this.addr,t),er(n,t)}}function dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($n(n,t))return;e.uniform3iv(this.addr,t),er(n,t)}}function fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($n(n,t))return;e.uniform4iv(this.addr,t),er(n,t)}}function pr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($n(n,t))return;e.uniform2uiv(this.addr,t),er(n,t)}}function hr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($n(n,t))return;e.uniform3uiv(this.addr,t),er(n,t)}}function gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($n(n,t))return;e.uniform4uiv(this.addr,t),er(n,t)}}function _r(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?_r(Hn):Vn,n.setTexture2D(t||a,i)}function yr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Gn,i)}function br(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?_r(Un):Kn,n.setTextureCube(t||a,i)}function xr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Wn,i)}function Sr(e){switch(e){case 5126:return nr;case 35664:return rr;case 35665:return ir;case 35666:return ar;case 35674:return or;case 35675:return sr;case 35676:return cr;case 5124:case 35670:return lr;case 35667:case 35671:return ur;case 35668:case 35672:return dr;case 35669:case 35673:return fr;case 5125:return pr;case 36294:return mr;case 36295:return hr;case 36296:return gr;case 35678:case 36198:case 36298:case 36306:case 35682:return vr;case 35679:case 36299:case 36307:return yr;case 35680:case 36300:case 36308:case 36293:return br;case 36289:case 36303:case 36311:case 36292:return xr}}function Cr(e,t){e.uniform1fv(this.addr,t)}function wr(e,t){let n=Qn(t,this.size,2);e.uniform2fv(this.addr,n)}function Tr(e,t){let n=Qn(t,this.size,3);e.uniform3fv(this.addr,n)}function Er(e,t){let n=Qn(t,this.size,4);e.uniform4fv(this.addr,n)}function Dr(e,t){let n=Qn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Or(e,t){let n=Qn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function kr(e,t){let n=Qn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ar(e,t){e.uniform1iv(this.addr,t)}function jr(e,t){e.uniform2iv(this.addr,t)}function Mr(e,t){e.uniform3iv(this.addr,t)}function Nr(e,t){e.uniform4iv(this.addr,t)}function Pr(e,t){e.uniform1uiv(this.addr,t)}function Fr(e,t){e.uniform2uiv(this.addr,t)}function Ir(e,t){e.uniform3uiv(this.addr,t)}function Lr(e,t){e.uniform4uiv(this.addr,t)}function Rr(e,t,n){let r=this.cache,i=t.length,a=tr(n,i);$n(r,a)||(e.uniform1iv(this.addr,a),er(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?_r(Hn):Vn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function zr(e,t,n){let r=this.cache,i=t.length,a=tr(n,i);$n(r,a)||(e.uniform1iv(this.addr,a),er(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Gn,a[e])}function Br(e,t,n){let r=this.cache,i=t.length,a=tr(n,i);$n(r,a)||(e.uniform1iv(this.addr,a),er(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?_r(Un):Kn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Vr(e,t,n){let r=this.cache,i=t.length,a=tr(n,i);$n(r,a)||(e.uniform1iv(this.addr,a),er(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Wn,a[e])}function Hr(e){switch(e){case 5126:return Cr;case 35664:return wr;case 35665:return Tr;case 35666:return Er;case 35674:return Dr;case 35675:return Or;case 35676:return kr;case 5124:case 35670:return Ar;case 35667:case 35671:return jr;case 35668:case 35672:return Mr;case 35669:case 35673:return Nr;case 5125:return Pr;case 36294:return Fr;case 36295:return Ir;case 36296:return Lr;case 35678:case 36198:case 36298:case 36306:case 35682:return Rr;case 35679:case 36299:case 36307:return zr;case 35680:case 36300:case 36308:case 36293:return Br;case 36289:case 36303:case 36311:case 36292:return Vr}}var Ur=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sr(t.type)}},Wr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hr(t.type)}},Gr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Kr=/(\w+)(\])?(\[|\.)?/g;function qr(e,t){e.seq.push(t),e.map[t.id]=t}function Jr(e,t,n){let r=e.name,i=r.length;for(Kr.lastIndex=0;;){let a=Kr.exec(r),o=Kr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){qr(n,l===void 0?new Ur(s,e,t):new Wr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Gr(s),qr(n,e)),n=e}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Jr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Xr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Zr=37297,Qr=0;function $r(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ei=new z;function ti(e){_._getMatrix(ei,_.workingColorSpace,e);let t=`mat3( ${ei.elements.map(e=>e.toFixed(4))} )`;switch(_.getTransfer(e)){case ke:return[t,`LinearTransferOETF`];case d:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ni(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+$r(e.getShaderSource(t),r)}return i}function ri(e,t){let n=ti(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ii={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ai(e,t){let n=ii[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var oi=new T;function si(){return _.getLuminanceCoefficients(oi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${oi.x.toFixed(4)}, ${oi.y.toFixed(4)}, ${oi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ci(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(di).join(`
`)}function li(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ui(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function di(e){return e!==``}function fi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mi=/^[ \t]*#include +<([\w\d./]+)>/gm;function hi(e){return e.replace(mi,gi)}function gi(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return hi(n)}var _i=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vi(e){return e.replace(_i,yi)}function yi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function bi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var xi={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Si(e){return xi[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ci={302:`ENVMAP_MODE_REFRACTION`};function wi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ci[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ti={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ei(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ti[e.combine]||`ENVMAP_BLENDING_NONE`}function Di(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Si(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=wi(n),d=Ei(n),f=ci(n),p=li(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(di).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(di).join(`
`),g.length>0&&(g+=`
`)):(h=[bi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(di).join(`
`),g=[bi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:ai(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,ri(`linearToOutputTexel`,n.outputColorSpace),si(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(di).join(`
`)),o=hi(o),o=fi(o,n),o=pi(o,n),s=hi(s),s=fi(s,n),s=pi(s,n),o=vi(o),s=vi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Xr(i,i.VERTEX_SHADER,v),x=Xr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ni(i,b,`vertex`),n=ni(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Yr(i,m),w=ui(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Zr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Qr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Oi=0,ki=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ai(e),t.set(e,n)),n}},Ai=class{constructor(e){this.id=Oi++,this.code=e,this.usedTimes=0}};function ji(e){return e===1030||e===37490||e===36285}function Mi(e,t,n,r,i,a){let o=new qe,s=new ki,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,ee,O,k;if(S){let e=on[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,I=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,L=de&&!!i.clearcoatNormalMap,be=de&&!!i.clearcoatRoughnessMap,xe=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,R=ge&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,z=_e&&!!i.transmissionMap,Oe=_e&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Ie={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?Fe.length-1:null,envMapSize:P?Fe[0].width:null,aoMap:ie,lightMap:F,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&ji(i.normalMap.format),metalnessMap:I,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:L,clearcoatRoughnessMap:be,diffuseRoughness:fe,diffuseRoughnessMap:xe,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:R,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:_e,transmissionMap:z,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:L&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:z&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&_.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&_.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=f[e.type],n;if(t){let e=on[t];n=b.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r=u.get(n);return r===void 0?(r=new Di(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function S(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function C(e){s.remove(e)}function w(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:w}}function Ni(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Pi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Fi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ii(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Pi),r.length>1&&r.sort(t||Fi),i.length>1&&i.sort(t||Fi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Li(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ii,e.set(t,[i])):n>=r.length?(i=new Ii,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ri(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new T,color:new I};break;case`SpotLight`:n={position:new T,direction:new T,color:new I,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new T,color:new I,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new T,skyColor:new I,groundColor:new I};break;case`RectAreaLight`:n={color:new I,position:new T,halfWidth:new T,halfHeight:new T}}return e[t.id]=n,n}}}function zi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Bi=0;function Vi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Hi(e){let t=new Ri,n=zi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new T);let i=new T,a=new ye,o=new ye;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Vi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Bi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ui(e){let t=new Hi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Wi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ui(e),t.set(n,[a])):r>=i.length?(a=new Ui(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ki=`uniform sampler2D shadow_pass;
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
}`,qi=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],Ji=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],Yi=new ye,Xi=new T,Zi=new T;function Qi(e,t,n){let r=new Le,i=new g,a=new g,o=new Ue,s=new $e,c=new Se,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new N({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new g},radius:{value:4}},vertexShader:Gi,fragmentShader:Ki}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new E;m.setAttribute(`position`,new y(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ye(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new he(i.x,i.y,{format:Ve,type:ze,minFilter:we,magFilter:we,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ge(i.x,i.y,Ke),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=me,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F}else l.isPointLight?(d.map=new hn(i.x),d.map.depthTexture=new ue(i.x,le)):(d.map=new he(i.x,i.y),d.map.depthTexture=new ge(i.x,i.y,le)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=me,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=we,d.map.depthTexture.magFilter=we):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Xi.setFromMatrixPosition(l.matrixWorld),e.position.copy(Xi),Zi.copy(e.position),Zi.add(qi[t]),e.up.copy(Ji[t]),e.lookAt(Zi),e.updateMatrixWorld(),n.makeTranslation(-Xi.x,-Xi.y,-Xi.z),Yi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Yi,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new he(i.x,i.y,{format:Ve,type:ze}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function $i(e,t){function n(){let t=!1,n=new Ue,r=null,i=new Ue(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new I(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let ne=null,re={},P=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),F=new Ue().fromArray(P),ae=new Ue().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),ce(e.CULL_FACE),he(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),L(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function ye(t){t!==O&&(M&&e.lineWidth(t),O=t)}function L(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function be(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+j-1),ne!==t&&(e.activeTexture(t),ne=t)}function Ce(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+j-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function we(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function z(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function B(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new I(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,A=null,F.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:L,setScissorTest:be,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Me,texImage3D:Ne,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:Ae,texStorage3D:je,texSubImage2D:De,texSubImage3D:z,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Ie,viewport:B,reset:ze}}function ea(e,t,r,i,s,c,l){let u=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new g,p=new WeakMap,m=new Set,h,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):n(`canvas`)}function C(e,t,n){let r=1,i=Re(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=S(n,a));let o=t?S(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ke:_.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);i.get(e).__ref=t,y.add(t),b.register(e,t,t)}function A(e){let t=i.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function j(e){N(e.target)}function M(e){te(e.target)}function N(e){e.removeEventListener(`dispose`,j),A(e),re(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function te(e){e.removeEventListener(`dispose`,M),A(e),ie(e)}function ne(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):N(t))}y.clear(),m.clear()}function re(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=v.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&P(e),Object.keys(r).length===0&&v.delete(n)}i.remove(e)}function P(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=v.get(r);delete a[n.__cacheKey],l.memory.textures--}function ie(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&N(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),l.memory.textures--),i.remove(a[t])}i.remove(t)}let ae=0;function oe(){ae=0}function se(){return ae}function ce(e){ae=e}function I(){let e=ae;return e>=s.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+s.maxTextures),ae+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,n){let a=i.get(t);if(t.isVideoTexture&&Ie(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,n);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+n)}function de(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,n):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+n))}function pe(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?xe(a,t,n):r.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+n)}function me(t,n){let a=i.get(t);t.version>0&&a.__version!==t.version?Se(a,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+n)}let he={[Qe]:e.REPEAT,[a]:e.CLAMP_TO_EDGE,[Ze]:e.MIRRORED_REPEAT},ge={[F]:e.NEAREST,[Xe]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[we]:e.LINEAR,[He]:e.LINEAR_MIPMAP_NEAREST,[Ee]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,he[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,s.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),k(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=L(r.start,n.width,4),c=L(t.start,n.width,4);r.start<=i+1&&a===c&&L(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,n,a){let o=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(o=e.TEXTURE_3D);let l=ye(t,n),u=n.source;r.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=i.get(u);if(u.version!==d.__version||l===!0){if(r.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=_.getPrimaries(_.workingColorSpace),i=n.colorSpace===``?null:_.getPrimaries(n.colorSpace),a=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=C(n.image,!1,s.maxTextureSize);t=Le(n,t);let i=c.convert(n.format,n.colorSpace),f=c.convert(n.type),p=D(n.internalFormat,i,f,n.normalized,n.colorSpace,n.isVideoTexture);ve(o,n);let h,g=n.mipmaps,v=n.isVideoTexture!==!0,y=d.__version===void 0||l===!0,b=u.dataReady,x=O(n,t);if(n.isDepthTexture)p=ee(n.format===fe,n.type),y&&(v?r.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):r.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,i,f,null));else if(n.isDataTexture){if(g.length>0){v&&y&&r.texStorage2D(e.TEXTURE_2D,x,p,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],v?b&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,i,f,h.data):r.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,i,f,h.data);n.generateMipmaps=!1}else v?(y&&r.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height),b&&be(n,t,i,f)):r.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,i,f,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){v&&y&&r.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,g[0].width,g[0].height,t.depth);for(let a=0,o=g.length;a<o;a++)if(h=g[a],n.format!==1023){if(i!==null){if(v){if(b){if(n.layerUpdates.size>0){let t=B(h.width,h.height,n.format,n.type);for(let o of n.layerUpdates){let n=h.data.subarray(o*t/h.data.BYTES_PER_ELEMENT,(o+1)*t/h.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,h.width,h.height,1,i,n)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,t.depth,i,h.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,h.width,h.height,t.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,t.depth,i,f,h.data):r.texImage3D(e.TEXTURE_2D_ARRAY,a,p,h.width,h.height,t.depth,0,i,f,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{v&&y&&r.texStorage2D(e.TEXTURE_2D,x,p,g[0].width,g[0].height);for(let t=0,a=g.length;t<a;t++)h=g[t],n.format===1023?v?b&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,i,f,h.data):r.texImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,i,f,h.data):i===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,i,h.data):r.compressedTexImage2D(e.TEXTURE_2D,t,p,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(v){if(y&&r.texStorage3D(e.TEXTURE_2D_ARRAY,x,p,t.width,t.height,t.depth),b){if(n.layerUpdates.size>0){let a=B(t.width,t.height,n.format,n.type);for(let o of n.layerUpdates){let n=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,i,f,n)}n.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,f,t.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,i,f,t.data)}else if(n.isData3DTexture)v?(y&&r.texStorage3D(e.TEXTURE_3D,x,p,t.width,t.height,t.depth),b&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,f,t.data)):r.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,i,f,t.data);else if(n.isFramebufferTexture){if(y){if(v)r.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height);else{let n=t.width,a=t.height;for(let t=0;t<x;t++)r.texImage2D(e.TEXTURE_2D,t,p,n,a,0,i,f,null),n>>=1,a>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),m.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Re(g[0]);r.texStorage2D(e.TEXTURE_2D,x,p,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],v?b&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,i,f,h):r.texImage2D(e.TEXTURE_2D,t,p,i,f,h);n.generateMipmaps=!1}else if(v){if(y){let n=Re(t);r.texStorage2D(e.TEXTURE_2D,x,p,n.width,n.height)}b&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,i,f,t)}else r.texImage2D(e.TEXTURE_2D,0,p,i,f,t);w(n)&&n.mipmapsAutoUpdate===!0&&T(o),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,a){if(n.image.length!==6)return;let o=ye(t,n),l=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let u=i.get(l);if(l.version!==u.__version||o===!0){r.activeTexture(e.TEXTURE0+a);let t=_.getPrimaries(_.workingColorSpace),i=n.colorSpace===``?null:_.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(n.image[e],!0,s.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=Le(n,m[e]);let h=m[0],g=c.convert(n.format,n.colorSpace),v=c.convert(n.type),y=D(n.internalFormat,g,v,n.normalized,n.colorSpace),b=n.isVideoTexture!==!0,x=u.__version===void 0||o===!0,S=l.dataReady,E=O(n,h);ve(e.TEXTURE_CUBE_MAP,n);let k;if(n.isDepthTexture){if(y=ee(n.format===fe,n.type),x){if(b)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,v,null)}}else if(f){b&&x&&r.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let i=0;i<k.length;i++){let a=k[i];n.format===1023?b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,v,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,g,v,a.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,a.data)}}}else{if(k=n.mipmaps,b&&x){k.length>0&&E++;let t=Re(m[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,E,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,v,m[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,v,m[t].data);for(let n=0;n<k.length;n++){let i=k[n].image[t].image;b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,g,v,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,i.width,i.height,0,g,v,i.data)}}else{b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,v,m[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,v,m[t]);for(let n=0;n<k.length;n++){let i=k[n];b?S&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,v,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,g,v,i.image[t])}}}w(n)&&n.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,a,o,s,l){let d=c.convert(a.format,a.colorSpace),f=c.convert(a.type),p=D(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>l),i=Math.max(1,n.height>>l);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?r.texImage3D(s,l,p,t,i,n.depth,0,d,f,null):r.texImage2D(s,l,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),Fe(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,Pe(n)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,l),r.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Fe(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=c.convert(a.format,a.colorSpace),s=c.convert(a.type),l=D(a.internalFormat,o,s,a.normalized,a.colorSpace);Fe(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Pe(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(t,n,a){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(n.depthTexture);s.__renderTarget=n;let c=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),o?me(n.depthTexture,0):ue(n.depthTexture,0);let l=s.__webglTexture,d=Pe(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Fe(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(n.depthTexture.format===1027)Fe(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function z(t){let n=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)De(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?De(n.__webglFramebuffer[0],t,0):De(n.__webglFramebuffer,t,0)}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),Te(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Te(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,r){let a=i.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&z(t)}function Ae(t){let n=t.texture,a=i.get(t),o=i.get(n);t.addEventListener(`dispose`,M),k(t);let s=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=s.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=n.version,l.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[t][r]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=s.length;t<n;t++){let n=i.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),l.memory.textures++)}if(t.samples>0&&Fe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=c.convert(r.format,r.colorSpace),o=c.convert(r.type),l=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ve(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ce(a.__webglFramebuffer[r][i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);w(n)?T(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,o=s.length;n<o;n++){let o=s[n],c=i.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(l,c.__webglTexture),ve(l,o),Ce(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,l,0),w(o)&&T(l)}r.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(i,o.__webglTexture),ve(i,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)Ce(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,i,r);else Ce(a.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,i,0);w(n)?T(i):n.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&z(t)}function je(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=E(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),T(t),r.unbindTexture()}}}let Me=[];function Ne(t){if(t.samples>0){if(Fe(t)===!1){let n=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=i.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[r]);let t=i.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),d===!0&&(Me.length=0,Me.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Me))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=i.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Pe(e){return Math.min(s.maxSamples,e.samples)}function Fe(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ie(e){let t=l.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}function Le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Re(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=I,this.resetTextureUnits=oe,this.getTextureUnits=se,this.setTextureUnits=ce,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=pe,this.setTextureCube=me,this.rebindTextures=Oe,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Fe,this.dispose=ne}function ta(e,t){function n(n,r=``){let i,a=_.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var na=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ra=`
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

}`,ia=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let r=new t(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new N({vertexShader:na,fragmentShader:ra,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},aa=class extends P{constructor(e,n){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,p=null,m=null,h=null,_=typeof XRWebGLBinding<`u`,v=new ia,y={},b=n.getContextAttributes(),S=null,C=null,w=[],T=[],E=new g,ee=null,O=null,k=new f;k.viewport=new Ue;let j=new f;j.viewport=new Ue;let M=[k,j],N=new ne,te=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new pe,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new pe,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new pe,w[e]=t),t.getHandSpace()};function P(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){i.removeEventListener(`select`,P),i.removeEventListener(`selectstart`,P),i.removeEventListener(`selectend`,P),i.removeEventListener(`squeeze`,P),i.removeEventListener(`squeezestart`,P),i.removeEventListener(`squeezeend`,P),i.removeEventListener(`end`,ie),i.removeEventListener(`inputsourceschange`,F);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}te=null,re=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(S),m=null,p=null,d=null,i=null,C=null,I.stop(),r.isPresenting=!1,e.setPixelRatio(ee),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,n)),d},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(t){if(i=t,i!==null){if(S=e.getRenderTarget(),i.addEventListener(`select`,P),i.addEventListener(`selectstart`,P),i.addEventListener(`selectend`,P),i.addEventListener(`squeeze`,P),i.addEventListener(`squeezestart`,P),i.addEventListener(`squeezeend`,P),i.addEventListener(`end`,ie),i.addEventListener(`inputsourceschange`,F),b.xrCompatible!==!0&&await n.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(E),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let t=null,r=null,o=null;b.depth&&(o=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,t=b.stencil?fe:me,r=b.stencil?tt:le);let s={colorFormat:n.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),p=d.createProjectionLayer(s),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new he(p.textureWidth,p.textureHeight,{format:x,type:D,depthTexture:new ge(p.textureWidth,p.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,t),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let t={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,n,t),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new he(m.framebufferWidth,m.framebufferHeight,{format:x,type:D,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),I.setContext(i),I.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),N.near=j.near=k.near=t,N.far=j.far=k.far=n,(te!==N.near||re!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,re=N.far),N.layers.mask=e.layers.mask|6,k.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let r=e.parent,a=N.cameras;ae(N,r);for(let e=0;e<a.length;e++)ae(a[e],r);N.projectionMatrix.copy(k.projectionMatrix),N.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,N,r)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=A*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(p!==null||m!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(e){return y[e]};let se=null;function ce(n,a){if(u=a.getViewerPose(l||o),h=a,u!==null){let n=u.views;m!==null&&(e.setRenderTargetFramebuffer(C,m.framebuffer),e.setRenderTarget(C));let a=!1;n.length!==N.cameras.length&&(N.cameras.length=0,a=!0);for(let t=0;t<n.length;t++){let r=n[t],i=null;if(m!==null)i=m.getViewport(r);else{let n=d.getViewSubImage(p,r);i=n.viewport,t===0&&(e.setRenderTargetTextures(C,n.colorTexture,n.depthStencilTexture),e.setRenderTarget(C))}let o=M[t];o===void 0&&(o=new f,o.layers.enable(t),o.viewport=new Ue,M[t]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(i.x,i.y,i.width,i.height),t===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),a===!0&&N.cameras.push(o)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){d=r.getBinding();let e=d.getDepthInformation(n[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&_){e.state.unbindTexture(),d=r.getBinding();for(let e=0;e<n.length;e++){let r=n[e].camera;if(r){let e=y[r];e||(e=new t,y[r]=e);let n=d.getCameraImage(r);e.sourceTexture=n}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,a,l||o)}se&&se(n,a),a.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:a}),h=null}let I=new rn;I.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},oa=new ye,sa=new z;sa.set(-1,0,0,0,1,0,0,0,1);function ca(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,We(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(oa.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(sa),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function la(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ua=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),da=null;function fa(){return da===null&&(da=new S(ua,16,16,Ve,ze),da.name=`DFG_LUT`,da.minFilter=we,da.magFilter=we,da.wrapS=a,da.wrapT=a,da.generateMipmaps=!1,da.needsUpdate=!0),da}var pa=class{constructor(e={}){let{canvas:t=ie(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=D}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ee,Pe,Je]),g=new Set([D,le,de,tt,v,ce]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,w=null,E=[],O=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,N=null,te=null,ne=null;this._outputColorSpace=ae;let re=0,P=0,F=null,oe=-1,se=null,ue=new Ue,fe=new Ue,pe=null,me=new I(0),ge=0,_e=t.width,ve=t.height,L=1,be=null,xe=null,Se=new Ue(0,0,_e,ve),Ce=new Ue(0,0,_e,ve),we=!1,Te=new Le,De=new Ge,z=!1,Oe=!1,ke=new ye,je=new T,Me=new Ue,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ie(){return F===null?L:1}let B=n;function Be(e,n){return t.getContext(e,n)}let Ve,He,V,We,U,W,Ke,qe,Ye,Xe,Ze,Qe,$e,et,nt,rt,it,at,ot,st,ct,lt,ut;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),B===null){let t=`webgl2`;if(B=Be(t,e),B===null)throw Be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dt()}catch(e){throw t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),R(`WebGLRenderer: `+e.message),e}function dt(){Ve=new Nn(B),Ve.init(),ct=new ta(B,Ve),He=new pn(B,Ve,e,ct),V=new $i(B,Ve),He.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),N=B.createFramebuffer(),te=B.createFramebuffer(),ne=B.createFramebuffer(),We=new In(B),U=new Ni,W=new ea(B,Ve,V,U,He,ct,We),Ke=new Mn(A),qe=new an(B),lt=new dn(B,qe),Ye=new Pn(B,qe,We,lt),Xe=new Rn(B,Ye,qe,lt,We),at=new Ln(B,He,W),nt=new mn(U),Ze=new Mi(A,Ke,Ve,He,lt,nt),Qe=new ca(A,U),$e=new Li,et=new Wi(Ve),it=new un(A,Ke,V,Xe,p,s),rt=new Qi(A,Xe,He),ut=new la(B,We,He,V),ot=new fn(B,Ve,We),st=new Fn(B,Ve,We),We.programs=Ze.programs,A.capabilities=He,A.extensions=Ve,A.properties=U,A.renderLists=$e,A.shadowMap=rt,A.state=V,A.info=We}m!==1009&&(k=new Bn(m,t.width,t.height,o,r,i));let ft=new aa(A,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=Ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ft.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*L,ve*L).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),V.viewport(ue.copy(Se).multiplyScalar(Ie()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),V.scissor(fe.copy(Ce).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){V.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=h.has(t)}if(e){let e=F.texture.type,t=g.has(e),n=it.getClearColor(),r=it.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,B.clearBufferiv(B.COLOR,0,b))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),it.dispose(),$e.dispose(),et.dispose(),W.dispose(),U.dispose(),Ke.dispose(),Xe.dispose(),Ye.dispose(),lt.dispose(),ut.dispose(),Ze.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,St),ft.removeEventListener(`sessionend`,Ct),wt.stop()};function pt(e){e.preventDefault(),Ae(`WebGLRenderer: Context Lost.`),j=!0}function mt(){Ae(`WebGLRenderer: Context Restored.`),j=!1;let e=We.autoReset,t=rt.enabled,n=rt.autoUpdate,r=rt.needsUpdate,i=rt.type;dt(),We.autoReset=e,rt.enabled=t,rt.autoUpdate=n,rt.needsUpdate=r,rt.type=i}function ht(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),_t(t)}function _t(e){vt(e),U.remove(e)}function vt(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ze.releaseProgram(e)}),e.isShaderMaterial&&Ze.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ye.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=qe.get(c),g=st,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*Ie()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*Ie()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(Ve.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?qe.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yt(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),z===!0&&nt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),w=et.get(n),w.init(t),O.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),M!==null&&M.updateLights(w.state.lightsArray),Oe=this.localClippingEnabled,z=nt.init(this.clippingPlanes,Oe),z===!0&&nt.setGlobalState(this.clippingPlanes,t),M!==null&&rt.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),w=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(e){bt&&bt(e)}function St(){wt.stop()}function Ct(){wt.start()}let wt=new rn;wt.setAnimationLoop(xt),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){bt=e,ft.setAnimationLoop(e),e===null?wt.stop():wt.start()},ft.addEventListener(`sessionstart`,St),ft.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=k!==null&&(F===null||n)&&k.begin(A,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,F),w=et.get(e,O.length),w.init(t),w.state.textureUnits=W.getTextureUnits(),O.push(w),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,C,t.reversedDepth),Oe=this.localClippingEnabled,z=nt.init(this.clippingPlanes,Oe),S=$e.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,A.sortObjects)}Tt(e,t,0,A.sortObjects),S.finish(),M!==null&&M.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(be,xe),Fe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Fe&&it.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),z===!0&&nt.beginShadows();let i=w.state.shadowsArray;if(rt.render(i,e,t),z===!0&&nt.endShadows(),(r&&k.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Dt(n,r,e,a)}Fe&&it.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(S,e,n,n.viewport)}}else r.length>0&&Dt(n,r,e,t),Fe&&it.render(e),Et(S,e,t)}F!==null&&P===0&&(W.updateMultisampleRenderTarget(F),W.updateRenderTargetMipmap(F)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),lt.resetDefaultState(),oe=-1,se=null,O.pop(),O.length>0?(w=O[O.length-1],W.setTextureUnits(w.state.textureUnits),z===!0&&nt.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,E.pop(),S=E.length>0?E[E.length-1]:null,M!==null&&M.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Xe.update(e),a=e.material;a.visible&&S.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Xe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,Me.z,s,t)}}else a.visible&&S.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),z===!0&&nt.setGlobalState(A.clippingPlanes,n),r&&V.viewport(ue.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Dt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=Ve.has(`EXT_color_buffer_half_float`)||Ve.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new he(1,1,{generateMipmaps:!0,type:e?ze:D,minFilter:Ee,samples:Math.max(4,He.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(me),ge=A.getClearAlpha(),ge<1&&A.setClearColor(16777215,.5),A.clear(),Fe&&it.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),z===!0&&nt.setGlobalState(A.clippingPlanes,r),Ot(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),Ve.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(me,ge),d!==void 0&&(r.viewport=d),A.toneMapping=u}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Ne);let r=U.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=Ze.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=Ze.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Pt(e,s),d}else s.uniforms=Ze.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=Ze.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nt.uniform),Pt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Yr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Pt(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Ne),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:_.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=g===void 0?0:g.length,y=U.get(r),b=w.state.lights;if(z===!0&&(Oe===!0||e!==se)){let t=e===se&&r.id===oe;nt.setState(r,e,t)}let S=!1,C=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?S=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==nt.numPlanes||y.numIntersection!==nt.numIntersection)?S=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.morphTargetsCount===v&&y.numLightProbeGrids===At(w.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,y.__version=r.version);let T=y.currentProgram;(S===!0||C===!0)&&(T=C===!0?Mt(r,t,i,s,h):jt(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,T,y));let E=!1,D=!1,ee=!1,O=T.getUniforms(),k=y.uniforms;if(V.useProgram(T.program)&&(E=!0,D=!0,ee=!0),r.id!==oe&&(oe=r.id,D=!0),E||se!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(B,`projectionMatrix`,e.projectionMatrix),O.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(B,je.setFromMatrixPosition(e.matrixWorld)),He.logarithmicDepthBuffer&&O.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,D=!0,ee=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(B,`sunShadowMap`,b.state.sunShadowMap,W),b.state.directionalShadowMap.length>0&&O.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,W),b.state.spotShadowMap.length>0&&O.setValue(B,`spotShadowMap`,b.state.spotShadowMap,W),b.state.pointShadowMap.length>0&&O.setValue(B,`pointShadowMap`,b.state.pointShadowMap,W)),i.isSkinnedMesh){O.setOptional(B,i,`bindMatrix`),O.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(B,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(O.setOptional(B,i,`batchingTexture`),O.setValue(B,`batchingTexture`,i._matricesTexture,W),O.setOptional(B,i,`batchingIdTexture`),O.setValue(B,`batchingIdTexture`,i._indirectTexture,W),O.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(B,`batchingColorTexture`,i._colorsTexture,W));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&at.update(i,n,T),(D||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,O.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=fa()),D){if(O.setValue(B,`toneMappingExposure`,A.toneMappingExposure),y.needsLights&&It(k,ee),a&&r.fog===!0&&Qe.refreshFogUniforms(k,a),Qe.refreshMaterialUniforms(k,r,L,ve,w.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Yr.upload(B,Nt(y),k,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Yr.upload(B,Nt(y),k,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(B,`center`,i.center),O.setValue(B,`modelViewMatrix`,i.modelViewMatrix),O.setValue(B,`normalMatrix`,i.normalMatrix),O.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,T),ut.bind(n,T)}}return T}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,re=t,P=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,V.viewport(ue),V.scissor(fe),V.setScissorTest(pe),oe=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else ue.copy(Se).multiplyScalar(L).floor(),fe.copy(Ce).multiplyScalar(L).floor(),pe=we;if(n!==0&&(r=N),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(ue),V.scissor(fe),V.setScissorTest(pe),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function Rt(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=He.textureFormatReadable(e.format),t.__typeReadable=He.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{let e=F===null?null:U.get(F).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,ct.convert(l),ct.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=F===null?null:U.get(F).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Re(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,te),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){re=0,P=0,F=null,V.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return C}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_._getDrawingBufferColorSpace(e),t.unpackColorSpace=_._getUnpackColorSpace()}},ma=4,ha=class{run;raf=0;timer=null;full=!1;last=-1/0;interval;covered;constructor(e,t={}){this.run=e;let n=t.flowFps??0;this.interval=n>0?1e3/n:0,this.covered=t.covered??(()=>!1)}request(){this.full=!0,this.schedule()}requestFlow(){this.interval===0?this.request():this.schedule()}cancel(){this.raf&&cancelAnimationFrame(this.raf),this.timer!==null&&clearTimeout(this.timer),this.raf=0,this.timer=null,this.full=!1}schedule(){if(this.raf===0){if(this.timer!==null){if(!this.full)return;clearTimeout(this.timer),this.timer=null}this.raf=requestAnimationFrame(this.tick)}}tick=e=>{if(this.raf=0,!this.full){if(this.covered()){this.timer=setTimeout(()=>{this.timer=null,this.schedule()},250);return}if(typeof document<`u`&&document.visibilityState===`hidden`||e-this.last<this.interval-ma){this.schedule();return}}this.full=!1,this.last=e,this.run(e)}},ga=class{start=-1/0;last=-1/0;held=!1;touch(e,t=!1){this.recent(e)||(this.start=e),this.last=e,this.held=t}release(){this.held=!1}active(e){return this.recent(e)&&this.last-this.start>=100}recent(e){return e-this.last<(this.held?500:200)}},_a={slopPx:10,maxDurationMs:300,doubleTapMs:350,doubleTapSlopPx:30};function va(e,t,n=_a){return e<n.slopPx&&t<n.maxDurationMs?`tap`:`drag`}var ya=class{config;startX=0;startY=0;startTime=0;maxDistance=0;dragging=!1;cancelled=!1;constructor(e=_a){this.config=e}setConfig(e){this.config=e}down(e,t,n){this.startX=e,this.startY=t,this.startTime=n,this.maxDistance=0,this.dragging=!1,this.cancelled=!1}move(e,t){let n=Math.hypot(e-this.startX,t-this.startY);return n>this.maxDistance&&(this.maxDistance=n),!this.dragging&&this.maxDistance>=this.config.slopPx&&(this.dragging=!0,!0)}cancel(){this.cancelled=!0}get isDragging(){return this.dragging}up(e,t,n){return this.move(e,t),this.cancelled?`drag`:va(this.maxDistance,n-this.startTime,this.config)}},ba=class{config;lastTime=-1/0;lastX=0;lastY=0;constructor(e=_a){this.config=e}setConfig(e){this.config=e}tap(e,t,n){let r=n-this.lastTime<=this.config.doubleTapMs&&Math.hypot(e-this.lastX,t-this.lastY)<=this.config.doubleTapSlopPx;return r?this.lastTime=-1/0:(this.lastTime=n,this.lastX=e,this.lastY=t),r}},xa=40,Sa=class{el;target;clock;pointers=new Map;press;doubleTap;config;pinchDistance=0;pinchMidX=0;pinchMidY=0;multiTouch=!1;lastMoveTime=0;velX=0;velY=0;enabled=!0;dragMode=`rotate`;panGesture=!1;secondaryButton=!1;constructor(e,t,n={},r=null){this.el=e,this.target=t,this.clock=r,this.config={..._a,...n},this.press=new ya(this.config),this.doubleTap=new ba(this.config),e.addEventListener(`pointerdown`,this.onPointerDown),e.addEventListener(`pointermove`,this.onPointerMove),e.addEventListener(`pointerup`,this.onPointerUp),e.addEventListener(`pointercancel`,this.onPointerCancel),e.addEventListener(`pointerleave`,this.onPointerLeave),e.addEventListener(`wheel`,this.onWheel,{passive:!1}),e.addEventListener(`keydown`,this.onKeyDown),e.addEventListener(`dblclick`,this.preventDefault),e.addEventListener(`contextmenu`,this.preventDefault)}setDragMode(e){this.dragMode=e}getDragMode(){return this.dragMode}setTapConfig(e){this.config={...this.config,...e},this.press.setConfig(this.config),this.doubleTap.setConfig(this.config)}setEnabled(e){this.enabled=e,e||(this.pointers.clear(),this.clock?.release(),this.el.classList.remove(`is-dragging`))}dispose(){let e=this.el;e.removeEventListener(`pointerdown`,this.onPointerDown),e.removeEventListener(`pointermove`,this.onPointerMove),e.removeEventListener(`pointerup`,this.onPointerUp),e.removeEventListener(`pointercancel`,this.onPointerCancel),e.removeEventListener(`pointerleave`,this.onPointerLeave),e.removeEventListener(`wheel`,this.onWheel),e.removeEventListener(`keydown`,this.onKeyDown),e.removeEventListener(`dblclick`,this.preventDefault),e.removeEventListener(`contextmenu`,this.preventDefault)}preventDefault=e=>{e.preventDefault()};onPointerDown=e=>{if(this.enabled&&(e.pointerType!==`mouse`||e.button===0||e.button===2)&&!(this.pointers.size>=2)){this.pointers.size===0&&(this.secondaryButton=e.pointerType===`mouse`&&e.button===2,this.panGesture=this.secondaryButton||e.shiftKey||this.dragMode===`pan`);try{this.el.setPointerCapture(e.pointerId)}catch{}this.target.interruptMotion(),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1?(this.multiTouch=!1,this.press.down(e.clientX,e.clientY,e.timeStamp),this.velX=0,this.velY=0,this.lastMoveTime=e.timeStamp):(this.multiTouch=!0,this.press.cancel(),this.beginPinch())}};beginPinch(){let[e,t]=[...this.pointers.values()];e&&t&&(this.pinchDistance=Math.hypot(e.x-t.x,e.y-t.y),this.pinchMidX=(e.x+t.x)/2,this.pinchMidY=(e.y+t.y)/2)}onPointerMove=e=>{let t=this.pointers.get(e.pointerId);if(!t){this.enabled&&e.pointerType===`mouse`&&this.target.handleHover(e.clientX,e.clientY);return}let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.pointers.size>=2){this.clock?.touch(performance.now(),!0);let[e,t]=[...this.pointers.values()];if(!e||!t)return;let n=Math.hypot(e.x-t.x,e.y-t.y),r=(e.x+t.x)/2,i=(e.y+t.y)/2;this.pinchDistance>0&&n>0&&(this.target.panScreenBy(r-this.pinchMidX,i-this.pinchMidY),this.target.zoomBy(n/this.pinchDistance,r,i)),this.pinchDistance=n,this.pinchMidX=r,this.pinchMidY=i;return}if(this.press.move(e.clientX,e.clientY)){this.el.classList.add(`is-dragging`),this.lastMoveTime=e.timeStamp;return}if(!this.press.isDragging)return;if(this.clock?.touch(performance.now(),!0),this.panGesture){this.target.panScreenBy(n,r);return}this.target.panByPixels(n,r);let i=e.timeStamp-this.lastMoveTime;if(i>0){let t=Math.min(1,i/60);this.velX+=(n/i-this.velX)*t,this.velY+=(r/i-this.velY)*t,this.lastMoveTime=e.timeStamp}};onPointerUp=e=>{if(!this.pointers.get(e.pointerId))return;if(this.pointers.delete(e.pointerId),this.releaseCapture(e.pointerId),this.pointers.size===1){this.pinchDistance=0;return}if(this.pointers.size>0||(this.clock?.release(),this.el.classList.remove(`is-dragging`),this.multiTouch))return;let t=this.press.up(e.clientX,e.clientY,e.timeStamp);this.secondaryButton||(t===`tap`?(this.target.handleTap(e.clientX,e.clientY,e.pointerType),this.doubleTap.tap(e.clientX,e.clientY,e.timeStamp)&&this.target.handleDoubleTap(e.clientX,e.clientY)):!this.panGesture&&this.press.isDragging&&e.timeStamp-this.lastMoveTime<80&&this.target.startInertia(this.velX,this.velY))};onPointerCancel=e=>{this.pointers.delete(e.pointerId)&&(this.releaseCapture(e.pointerId),this.press.cancel(),this.pinchDistance=0,this.pointers.size===0&&(this.clock?.release(),this.el.classList.remove(`is-dragging`)))};onPointerLeave=e=>{e.pointerType===`mouse`&&!this.pointers.has(e.pointerId)&&this.target.handleHoverEnd()};releaseCapture(e){try{this.el.releasePointerCapture(e)}catch{}}onWheel=e=>{if(!this.enabled||e.ctrlKey)return;e.preventDefault();let t=e.deltaY;e.deltaMode===1?t*=16:e.deltaMode===2&&(t*=400),t=Math.max(-300,Math.min(300,t)),this.clock?.touch(performance.now()),this.target.interruptMotion(),this.target.zoomBy(Math.exp(-t*.0015),e.clientX,e.clientY)};onKeyDown=e=>{if(!this.enabled||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.shiftKey?15:5;if(this.dragMode===`pan`&&e.key.startsWith(`Arrow`)){let t=xa*(e.shiftKey?3:1),n={ArrowLeft:[-t,0],ArrowRight:[t,0],ArrowUp:[0,-t],ArrowDown:[0,t]}[e.key];if(n){this.clock?.touch(performance.now()),this.target.interruptMotion(),this.target.panScreenBy(n[0],n[1]),e.preventDefault();return}}switch(e.key){case`ArrowLeft`:this.target.panByDegrees(-t,0);break;case`ArrowRight`:this.target.panByDegrees(t,0);break;case`ArrowUp`:this.target.panByDegrees(0,t);break;case`ArrowDown`:this.target.panByDegrees(0,-t);break;case`+`:case`=`:this.target.zoomBy(1.5);break;case`-`:case`_`:this.target.zoomBy(1/1.5);break;case`0`:this.target.resetView();break;default:return}e.key!==`0`&&this.clock?.touch(performance.now()),e.preventDefault()}},Ca=Math.PI/2;function wa(e,t,n,r){if(!(n>0&&n<1)||!r.unfolds)return null;let i=1-n,a=1/i,o=e[2]-(i-a),s=e[0]*t[0]+e[1]*t[1]+o*t[2],c=e[0]**2+e[1]**2+o*o-a*a,l=s*s-c;if(l<0)return null;let u=-s-Math.sqrt(l);if(u<0)return null;let d=(e[0]+t[0]*u)/a,f=(e[1]+t[1]*u)/a,p=(o+t[2]*u)/a,m=Math.atan2(d,p)/i,h=Math.asin(Math.min(1,Math.max(-1,f)))/i,g=[0,0],_=e=>(r.forwardRad(0,e,g),e*i+g[1]*n),v=-Ca,y=Ca;if(h<_(v)||h>_(y))return null;for(let e=0;e<48;e++){let e=(v+y)/2;_(e)<h?v=e:y=e}let b=(v+y)/2;r.forwardRad(1,b,g);let x=m/(i+g[0]*n);return Math.abs(x)<=Math.PI?{relLon:x,lat:b}:null}function Ta(e,t,n){if(!(n>0&&n<1))return null;let r=1-n,i=1/r,a=e[2]-(r-i),o=e[0]*t[0]+e[1]*t[1]+a*t[2],s=o*o-(e[0]**2+e[1]**2+a*a-i*i);if(s<0)return null;let c=-o-Math.sqrt(s);if(c<0)return null;let l=(e[0]+t[0]*c)/i,u=(e[1]+t[1]*c)/i,d=(a+t[2]*c)/i,f=Math.atan2(u,d)/r;if(Math.abs(f)>Math.PI+1e-9)return null;let p=Math.asin(Math.min(1,Math.max(-1,l)))/r,m=e=>e*r+Math.min(ot,Math.atanh(Math.min(Math.sin(e),1-1e-12)))*n,h=Math.abs(p);if(h>m(Ca))return null;let g=0,_=Ca;for(let e=0;e<48;e++){let e=(g+_)/2;m(e)<h?g=e:_=e}let v=Math.sign(p)*(g+_)/2,y=Math.cos(v);return{relLon:Math.atan2(Math.sin(v),y*Math.cos(f)),lat:Math.asin(y*Math.sin(f))}}function Ea(e,t){let n=Math.cos(t)*Math.sin(e);return{turn:Math.atan2(Math.sin(t),Math.cos(t)*Math.cos(e)),tilt:Math.asin(Math.min(1,Math.max(-1,n))),roll:Math.atan2(-Math.sin(t)*Math.sin(e),Math.cos(e))}}function Da(e,t){let n=Math.PI/180,r=e=>Math.abs(Math.cos(e.lat*n)*Math.sin(e.rel*n));if(r(t)>Math.sin(84*n)&&r(t)>r(e))return e;let i=e.lat>=0;return Math.cos(t.rel*n)<0&&t.lat>=0!==i?{rel:t.rel,lat:i?0:-.01}:t}function Oa(e,t,n,r){if(!(n>0&&n<1))return null;let i=1-n,a=1/i,o=e[2]-(i-a),s=e[0]*t[0]+e[1]*t[1]+o*t[2],c=s*s-(e[0]**2+e[1]**2+o*o-a*a);if(c<0)return null;let l=-s-Math.sqrt(c);if(l<0)return null;let u=(e[0]+t[0]*l)/a,d=(e[1]+t[1]*l)/a,f=(o+t[2]*l)/a,p=Math.hypot(u,d),m=Math.atan2(p,f)/i;return m>r?null:p<1e-15?[0,0]:[u/p*m,d/p*m]}var ka=class extends Error{constructor(){super(`此瀏覽器或裝置不支援 WebGL2，無法顯示地球。`),this.name=`WebGLUnsupportedError`}},Aa=`這台裝置無法顯示立體地球`,ja=`這個瀏覽器或這台電腦不支援顯示地球需要的繪圖功能（WebGL2）。請改用新版的 Chrome、Edge 或 Safari；如果還是看不到，請告訴老師，或換一台電腦試試看。`,Ma=`畫面暫時中斷`,Na=`繪圖裝置正在恢復。如果等一下還是沒有畫面，請重新整理這一頁。`;function Pa(e,t,n){let r=document.createElement(`div`);r.className=`de-globe-message`,r.setAttribute(`role`,`alert`);let i=document.createElement(`p`);i.className=`de-globe-message-title`,i.textContent=t;let a=document.createElement(`p`);return a.className=`de-globe-message-body`,a.textContent=n,r.append(i,a),e.appendChild(r),r}function Fa(e,t){try{return e.getContext(`webgl2`,t)}catch{return null}}var Ia=`
  attribute vec2 corner;
  void main() {
    gl_Position = vec4(corner, 0.0, 1.0);
  }
`,La=`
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
`,Ra=class{mesh;material;constructor(e,t){let n=new E;n.setAttribute(`corner`,new y(new Float32Array([-1,-1,3,-1,-1,3]),2)),n.setAttribute(`position`,new y(new Float32Array(9),3)),n.boundingSphere=new Me(new T,1e6),this.material=new N({uniforms:{uResolution:e,uCenter:{value:new g},uRadius:{value:1},uSphere:{value:1},uBase:{value:new I},uGlow:{value:new I},uShadow:{value:new I},uGlowStrength:{value:.55},uShadowStrength:{value:.18},uRim:{value:new I},uRimOpacity:{value:0},uRimWidth:{value:1}},vertexShader:Ia,fragmentShader:La,depthTest:!1,depthWrite:!1}),this.mesh=new Ye(n,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-2e3,this.setStyle(t)}setStyle(e){let t=this.material.uniforms;t.uBase.value.set(e.base),t.uGlow.value.set(e.glow??`#dcecf8`),t.uShadow.value.set(e.shadow??`#4b5b6b`),t.uGlowStrength.value=e.glowStrength??.55,t.uShadowStrength.value=e.shadowStrength??.18,t.uRim.value.set(e.rim??`#ffffff`),t.uRimOpacity.value=e.rim?e.rimOpacity??.16:0,this.rimWidth=e.rimWidth??1}rimWidth=1;update(e,t,n,r,i=1){let a=this.material.uniforms;a.uRimWidth.value=this.rimWidth*i,a.uCenter.value.set(e,t),a.uRadius.value=n,a.uSphere.value=r}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},za=512,Ba=60,Va=`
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
`,Ha=`
  void main() {
    gl_FragColor = vec4(0.0);
  }
`,Ua=class{mesh;material;constructor(){let e=new Float32Array(2052);for(let t=0;t<=za;t++){let n=2*Math.PI*t/za;e.set([0,n,1,n],t*4)}let t=new Uint32Array(za*6);for(let e=0;e<za;e++){let n=e*2;t.set([n,n+1,n+3,n,n+3,n+2],e*6)}let n=new E;n.setAttribute(`aRing`,new y(e,2)),n.setAttribute(`position`,new y(new Float32Array(3078),3)),n.setIndex(new y(t,1)),n.boundingSphere=new Me(new T,Ba),this.material=new N({uniforms:{uInner:{value:Math.PI},uOuter:{value:Ba},uRect:{value:new g}},vertexShader:Va,fragmentShader:Ha,colorWrite:!1,depthWrite:!0,depthTest:!0,depthFunc:1,transparent:!1,side:2}),this.mesh=new Ye(n,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1500,this.mesh.visible=!1}update(e,t){let n=Wa(e,t);if(this.mesh.visible=n,n){let t=this.material.uniforms.uRect.value;e.wrapsY?t.set(e.halfWidth,e.halfHeight):(t.set(0,0),this.material.uniforms.uInner.value=e.maxRadius)}return n}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}};function Wa(e,t){return t<1?!1:e.wrapsY||e.family===`azimuthal`&&e.clipCaps.length>0}function Ga(e,t,n=.86){let r=Math.tan(e/2),i=1/(n*Math.min(1,t)*r);return Math.sqrt(i*i+1)}function Ka(e,t){return 1+(t-1)/e}function qa(e,t,n,r,i=.04){let a=Math.tan(e/2),o=n*(1+i)/(a*t),s=r*(1+i)/a;return Math.max(o,s)}function Ja(e,t,n){let r=n*Math.tan(e/2);return{halfW:r*t,halfH:r}}function Ya(e,t,n,r,i,a){let o=Math.max(0,n-i),s=Math.max(0,r-a);return[Math.min(o,Math.max(-o,e)),Math.min(s,Math.max(-s,t))]}var Xa=.9;function Za(e,t){if(!(e>.9)||!(t>1))return 0;let n=Math.min(1,(e-Xa)/.09999999999999998);return(1-1/t)*n*n*(3-2*n)}function q(e,t,n){return Math.min(n,Math.max(t,e))}var Qa=1.15;function $a(e){return Math.max(1,e)}var eo=35,to=new T(1,0,0),no=new T(0,0,1),ro=new T(0,1,0),io=900,ao=320,oo=85,so=600,co=120,lo=2,uo=class{container;canvas;overlay;renderer;scene=new c;camera=new f(eo,1,.05,50);globe=new be;surface;discMask=new Ua;surfaceControl;uniforms;input;layers=new Map;handlers=new Map;resizeObserver;reducedMotionQuery;projection;centralMeridianSetting;mode;morph;unfold=1;sphere;flat={x:0,y:0,zoom:1};home;morphDurationMs;maxPixelRatio;globeZoomRange;flatZoomRange;globeFill;respectReducedMotion;inertiaEnabled;limbShade;lighting;backdrop;lowPower;width=1;height=1;pixelRatio=1;frames;gestures=new ga;continuous=!1;morphAnim=null;viewAnim=null;inertia=null;roll=0;rollAnim=null;latLock=null;screenPan={x:0,y:0};frameOffset={x:0,y:0};flatInset={top:0,bottom:0,right:0};viewChanged=!1;projectionToken=0;nextOrder=0;disposed=!1;contextLostMessage=null;framesRendered=0;lastFrameCpuMs=0;frameLog=null;gpuName=``;raycaster=new De;tmpV=new T;tmpN=new T;tmpNdc=new g;tmpQuat=new i;tmpP=[0,0,0];tmpNormal=[0,0,0];tmpFlat=[0,0];unitSphere=new Me(new T,1);flatPlane=new l(new T(0,0,1),0);constructor(e,t={}){this.container=e,e.classList.add(`de-globe`),this.frames=new ha(e=>this.renderNow(e),{flowFps:t.flowFps,covered:t.flowCovered}),this.morphDurationMs=t.morphDurationMs??1200,this.maxPixelRatio=t.maxPixelRatio??2,this.globeZoomRange=t.globeZoomRange??[.8,8],this.flatZoomRange=t.flatZoomRange??[1,16],this.globeFill=t.globeFill??.86,this.respectReducedMotion=t.respectReducedMotion??!0,this.inertiaEnabled=t.inertia??!0,this.limbShade=t.limbShade??.3,this.lighting=t.lighting??0,this.lowPower=t.lowPower??!1,this.mode=t.mode??`globe`,this.morph=+(this.mode===`flat`),this.centralMeridianSetting=it(t.centralMeridian??150),this.projection=new ht(t.projection??`equalEarth`,this.centralMeridianSetting,t.standardParallel,t.projectionCenter,t.projectionExtent);let n=t.home??{lon:121,lat:23.5,zoom:1};this.home={lon:it(n.lon),lat:q(n.lat,-85,oo),zoom:q(n.zoom??1,this.globeZoomRange[0],this.globeZoomRange[1])},this.sphere={...this.home},this.canvas=document.createElement(`canvas`),this.canvas.className=`de-globe-canvas`,this.canvas.tabIndex=0,this.canvas.setAttribute(`role`,`application`),this.canvas.setAttribute(`aria-label`,`地球畫布。方向鍵旋轉（平移模式時平移畫面），加號與減號縮放，數字0回到預設視角。`),e.appendChild(this.canvas);let r=t.antialias??!0,i=Fa(this.canvas,{alpha:!1,antialias:r,depth:!0,stencil:!1,powerPreference:`default`,premultipliedAlpha:!0});if(!i)throw this.canvas.remove(),Pa(e,Aa,ja),new ka;this.renderer=new pa({canvas:this.canvas,context:i,antialias:r}),this.scene.background=new I(t.backgroundColor??`#f2f4f7`);let a=i.getExtension(`WEBGL_debug_renderer_info`);this.gpuName=String(a?i.getParameter(a.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)),this.overlay=document.createElement(`div`),this.overlay.className=`de-globe-overlay`,e.appendChild(this.overlay),this.uniforms={uMorph:{value:this.morph},uLiftCut:{value:0},uResolution:{value:new g(1,1)},uPixelRatio:{value:1},uCentralLon:{value:this.projection.centralLon*st},uDashScale:{value:1},uLimbShade:{value:this.limbShade},uLight:{value:this.lighting}},this.backdrop=t.backdrop?new Ra(this.uniforms.uResolution,t.backdrop):null,this.backdrop&&this.scene.add(this.backdrop.mesh),this.globe.rotation.order=`XYZ`,this.scene.add(this.globe),this.surface=new It(this.uniforms,t.surfaceColor??`#cfe1f0`),this.surface.updateProjection(this.projection),this.globe.add(this.surface.mesh),this.globe.add(this.discMask.mesh);let o=this.surface,s=this.renderer,c=()=>this.requestRender();this.surfaceControl={setTextures(e,t,n,r){o.setTextures(e,t,n,r),c()},setRelief(e){o.setRelief(e),c()},setColor(e){o.setColor(e),c()},setWash(e,t){o.setWash(e,t),c()},get maxAnisotropy(){return s.capabilities.getMaxAnisotropy()},get maxTextureSize(){return s.capabilities.maxTextureSize}},this.reducedMotionQuery=typeof window.matchMedia==`function`?window.matchMedia(`(prefers-reduced-motion: reduce)`):null,this.input=new Sa(this.canvas,this,t.tap,this.gestures),this.canvas.addEventListener(`webglcontextlost`,this.onContextLost),this.canvas.addEventListener(`webglcontextrestored`,this.onContextRestored),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.resize()}on(e,t){let n=this.handlers.get(e);return n||(n=new Set,this.handlers.set(e,n)),n.add(t),()=>{n.delete(t)}}emit(e,t){let n=this.handlers.get(e);if(n)for(let e of n)e(t)}addLayer(e,t){if(this.layers.has(e.id))throw Error(`圖層代號重複：${e.id}`);let n=new be,r=t??this.nextOrder;return this.nextOrder=Math.max(this.nextOrder,r)+10,n.renderOrder=r,this.globe.add(n),this.layers.set(e.id,{layer:e,group:n,order:r}),e.attach(this.makeContext(n)),this.requestRender(),e}removeLayer(e){let t=this.layers.get(e);t&&(t.layer.detach(),this.globe.remove(t.group),this.layers.delete(e),this.requestRender())}getLayer(e){return this.layers.get(e)?.layer}getLayerIds(){return[...this.layers.values()].sort((e,t)=>e.order-t.order).map(e=>e.layer.id)}makeContext(e){let t=this;return{group:e,overlay:this.overlay,uniforms:this.uniforms,surface:this.surfaceControl,surfaceGeometry:this.surface.geometry,get projection(){return t.projection},get mode(){return t.mode},get morph(){return t.morph},project:(e,t,n)=>this.project(e,t,n),pick:(e,t)=>this.pick(e,t),requestRender:()=>this.requestRender(),requestFlowFrame:()=>{this.disposed||this.frames.requestFlow()}}}getMode(){return this.mode}getMorph(){return this.morph}isMorphing(){return this.morphAnim!==null}setMode(e,t={}){let n=+(e===`flat`),r=e!==this.mode;this.mode=e,this.unfold=1,this.finishMorphAnimation(),r&&(this.inertia=null,this.emit(`modechange`,{mode:e}));let i=(t.animate??!0)&&this.animationsAllowed(),a=t.durationMs??this.morphDurationMs;return i&&!this.projection.unfolds&&this.morph!==n?(this.applyMorph(n),this.fadeIn(),Promise.resolve()):!i||a<=0||this.morph===n?(this.applyMorph(n),Promise.resolve()):new Promise(e=>{let t=Math.abs(n-this.morph);this.morphAnim={from:this.morph,to:n,start:-1,duration:a*t,resolve:e},this.requestRender()})}toggleMode(e={}){return this.setMode(this.mode===`flat`?`globe`:`flat`,e)}setMorph(e){this.finishMorphAnimation();let t=q(e,0,1),n=t>=.5?`flat`:`globe`;n!==this.mode&&(this.mode=n,this.emit(`modechange`,{mode:n})),this.applyMorph(t)}setUnfold(e){if(this.mode!==`flat`||!_t(this.projection.id)||!Number.isFinite(e))return;let t=q(e,0,1);if(this.interruptMotion(),this.unfold===1&&t<1){let e=this.projection.unproject(this.flat.x,this.flat.y);e&&(this.sphere.lon=e.lon,this.sphere.lat=this.clampLat(e.lat))}this.unfold=t,this.finishMorphAnimation(),this.viewChanged=!0,this.applyMorph(t)}viewMode(){return this.mode===`flat`&&this.unfold>=.5?`flat`:`globe`}turnSphereLon(e){if(this.morph>0&&this.morph<1){let t=rt(this.sphere.lon-this.projection.centralLon);this.sphere.lon=it(this.projection.centralLon+q(t+e,-179.9,179.9))}else this.sphere.lon=it(this.sphere.lon+e)}turnSphere(e,t){let n=this.projection.centralLon,r={rel:rt(this.sphere.lon-n),lat:this.sphere.lat};if(this.turnSphereLon(e),this.sphere.lat=this.clampLat(this.sphere.lat+t),!this.transverseBetween())return;let i=Da(r,{rel:rt(this.sphere.lon-n),lat:this.sphere.lat});this.sphere.lon=it(n+i.rel),this.sphere.lat=i.lat}fadeIn(){if(this.animationsAllowed())for(let e of[this.canvas,this.overlay])typeof e.animate==`function`&&e.animate([{opacity:0},{opacity:1}],{duration:ao,easing:`ease-out`})}applyMorph(e){e!==this.morph&&(this.morph=e,this.emit(`morph`,{t:e})),this.updateCamera(),this.requestRender()}finishMorphAnimation(){let e=this.morphAnim;e&&(this.morphAnim=null,e.resolve())}getProjection(){return this.projection}setProjection(e,t={}){let n=++this.projectionToken;this.unfold!==1&&!_t(e)&&(this.unfold=1,this.applyMorph(1));let r=(t.animate??!1)&&this.animationsAllowed()&&this.mode===`flat`&&this.unfold===1,i=t.standardParallel??this.projection.standardParallel,a=t.center??this.projection.center,o=t.extent??this.projection.extent,s=()=>new ht(e,this.centralMeridianSetting,i,a,o),c=()=>ft(e,i,a,o)===this.projection.shapeKey,l=r&&(!pt(e)||!this.projection.unfolds);if(!r||l)return l&&(this.finishMorphAnimation(),this.morph!==1&&this.applyMorph(1)),c()||(this.replaceProjection(s(),!0),l&&this.fadeIn()),Promise.resolve();if(c()&&this.morph===1)return Promise.resolve();let u=Math.max(0,(t.durationMs??io)/2),d=this.projection.unproject(this.flat.x,this.flat.y);return d&&this.morph===1&&(this.sphere.lon=d.lon,this.sphere.lat=this.clampLat(d.lat)),this.morphTo(0,u*this.morph).then(()=>{if(n===this.projectionToken&&(c()||this.replaceProjection(s(),!0,d),this.mode===`flat`&&this.unfold===1))return this.morphTo(1,u)})}morphTo(e,t){return this.finishMorphAnimation(),t<=0||this.morph===e?(this.applyMorph(e),Promise.resolve()):new Promise(n=>{this.morphAnim={from:this.morph,to:e,start:-1,duration:t,resolve:n},this.requestRender()})}getCentralMeridian(){return this.projection.centralLon}setCentralMeridian(e){let t=it(e);this.centralMeridianSetting=t,this.projection.unfolds&&t!==this.projection.centralLon&&this.replaceProjection(new ht(this.projection.id,t,this.projection.standardParallel,this.projection.center,this.projection.extent))}replaceProjection(e,t=!1,n){let r=t?n??this.projection.unproject(this.flat.x,this.flat.y):null;if(this.projection=e,r){let[t,n]=e.project(r.lon,r.lat);this.flat.x=t,this.flat.y=n}this.uniforms.uCentralLon.value=e.centralLon*st,this.surface.updateProjection(e);for(let{layer:e}of this.layers.values())e.onProjectionChange?.();if(this.clampFlatView(),this.discBetween()&&this.viewMode()===`flat`){let t=e.unproject(this.flat.x,this.flat.y);t&&(this.sphere.lon=t.lon,this.sphere.lat=this.clampLat(t.lat))}this.updateCamera(),this.emit(`projectionchange`,{projection:e.id,centralMeridian:e.centralLon}),this.viewChanged=!0,this.requestRender()}getView(){if(this.viewMode()===`globe`)return{...this.sphere};let e=this.projection.unproject(this.flat.x,this.flat.y);return{lon:e?e.lon:this.projection.centralLon,lat:e?e.lat:0,zoom:this.flat.zoom}}flyTo(e,t={}){this.interruptMotion();let n={lon:it(e.lon),lat:this.clampLat(e.lat),zoom:q(e.zoom??this.sphere.zoom,this.globeZoomRange[0],this.globeZoomRange[1])},r=q(e.zoom??this.flat.zoom,this.flatZoomRange[0],this.flatZoomRange[1]),[i,a]=this.projection.project(e.lon,q(e.lat,-90,90)),[o,s]=this.clampFlat(i,a,r),c={x:o,y:s,zoom:r},l=(t.animate??!0)&&this.animationsAllowed(),u=t.durationMs??900;return!l||u<=0?(Object.assign(this.sphere,n),Object.assign(this.flat,c),this.afterViewChange(),Promise.resolve()):new Promise(e=>{this.viewAnim={start:-1,duration:u,sFrom:{...this.sphere},sTo:n,fFrom:{...this.flat},fTo:c,resolve:e},this.requestRender()})}setView(e){this.flyTo(e,{animate:!1})}resetView(e={}){this.interruptMotion();let t=(e.animate??!0)&&this.animationsAllowed(),n={...this.home,lat:this.clampLat(this.home.lat)},r={x:0,y:0,zoom:this.flatZoomRange[0]};return t?new Promise(t=>{this.viewAnim={start:-1,duration:e.durationMs??600,sFrom:{...this.sphere},sTo:n,fFrom:{...this.flat},fTo:r,pFrom:{...this.screenPan},pTo:{x:0,y:0},resolve:t},this.requestRender()}):(Object.assign(this.sphere,n),Object.assign(this.flat,r),this.screenPan.x=0,this.screenPan.y=0,this.afterViewChange(),Promise.resolve())}setGlobeZoomRange(e){let[t,n]=e;if(!(t>0)||!(n>=t)||t===this.globeZoomRange[0]&&n===this.globeZoomRange[1])return;this.globeZoomRange=[t,n],this.viewAnim&&(this.viewAnim.sTo.zoom=q(this.viewAnim.sTo.zoom,t,n));let r=q(this.sphere.zoom,t,n);if(r!==this.sphere.zoom){let e=this.sphere.zoom;if(this.sphere.zoom=r,this.screenPan.x!==0||this.screenPan.y!==0){let t=this.globeScreenRadius(r)/this.globeScreenRadius(e);this.screenPan.x*=t,this.screenPan.y*=t,this.clampScreenPan()}this.afterViewChange()}}setFlatZoomRange(e){let[t,n]=e;if(!(t>0)||!(n>=t)||t===this.flatZoomRange[0]&&n===this.flatZoomRange[1])return;this.flatZoomRange=[t,n],this.viewAnim&&(this.viewAnim.fTo.zoom=q(this.viewAnim.fTo.zoom,t,n));let r=q(this.flat.zoom,t,n);r!==this.flat.zoom&&(this.flat.zoom=r,this.clampFlatView(),this.afterViewChange())}getZoomRange(){return this.viewMode()===`flat`?this.flatZoomRange:this.globeZoomRange}zoomBy(e,t,n){if(e>0&&Number.isFinite(e)){if(this.viewMode()===`flat`){let r=this.flat.zoom,i=q(r*e,this.flatZoomRange[0],this.flatZoomRange[1]);if(i===r)return;if(t!==void 0&&n!==void 0){let e=this.canvas.getBoundingClientRect(),a=(t-e.left)/e.width*2-1,o=-((n-e.top)/e.height*2-1),s=this.flatHalfExtent(r),c=this.flatHalfExtent(i),l=o+2*this.flatShiftY()/this.height,u=a-2*this.flatShiftX()/this.width;this.flat.x+=u*(s.halfW-c.halfW),this.flat.y+=l*(s.halfH-c.halfH)}this.flat.zoom=i,this.clampFlatView()}else{let t=this.sphere.zoom,n=q(t*e,this.globeZoomRange[0],this.globeZoomRange[1]);if(n===t)return;if(this.sphere.zoom=n,this.screenPan.x!==0||this.screenPan.y!==0){let e=this.globeScreenRadius(n)/this.globeScreenRadius(t);this.screenPan.x*=e,this.screenPan.y*=e,this.clampScreenPan()}}this.afterViewChange()}}panScreenBy(e,t){(e!==0||t!==0)&&(this.mode===`flat`?this.panByPixels(e,t):(this.screenPan.x+=e,this.screenPan.y+=t,this.clampScreenPan(),this.afterViewChange()))}getScreenPan(){return{...this.screenPan}}setFrameOffset(e,t){let n=Number.isFinite(e)?e:0,r=Number.isFinite(t)?t:0;(n!==this.frameOffset.x||r!==this.frameOffset.y)&&(this.frameOffset.x=n,this.frameOffset.y=r,this.afterViewChange())}getFrameOffset(){return{...this.frameOffset}}setFlatInsets(e,t,n=0){let r=Number.isFinite(e)?Math.max(0,e):0,i=Number.isFinite(t)?Math.max(0,t):0,a=Number.isFinite(n)?Math.max(0,n):0;(r!==this.flatInset.top||i!==this.flatInset.bottom||a!==this.flatInset.right)&&(this.flatInset.top=r,this.flatInset.bottom=i,this.flatInset.right=a,this.clampFlatView(),this.afterViewChange())}getFlatInsets(){return{...this.flatInset}}flatUsable(){let{top:e,bottom:t}=this.flatInset;return e===0&&t===0?1:Math.max(.5,(this.height-e-t)/Math.max(1,this.height))}flatShiftY(){let{top:e,bottom:t}=this.flatInset;if(e===0&&t===0)return 0;let n=this.flatUsable()*this.height,r=(this.height-n)/Math.max(1e-6,e+t);return(e-t)*r/2}flatUsableW(){let{right:e}=this.flatInset;return e===0?1:Math.max(.5,(this.width-e)/Math.max(1,this.width))}flatShiftX(){return this.flatInset.right===0?0:-(this.width*(1-this.flatUsableW()))/2}setScreenPan(e,t){this.screenPan.x=Number.isFinite(e)?e:0,this.screenPan.y=Number.isFinite(t)?t:0,this.clampScreenPan(),this.afterViewChange()}setDragMode(e){this.input.setDragMode(e)}getDragMode(){return this.input.getDragMode()}globeScreenRadius(e){let t=Math.tan(eo*st/2),n=Math.max(1.0001,this.sphereDistance(e));return this.height*$a(e)/(2*Math.sqrt(n*n-1)*t)}clampScreenPan(){let e=this.globeScreenRadius(this.sphere.zoom)*Qa,t=Math.max(this.width/2,e),n=Math.max(this.height/2,e);this.screenPan.x=q(this.screenPan.x,-t,t),this.screenPan.y=q(this.screenPan.y,-n,n)}panByPixels(e,t){if(e===0&&t===0)return;let n=Math.tan(eo*st/2);if(this.viewMode()===`flat`){let r=2*this.flatDistance(this.flat.zoom)*n/this.height;this.flat.x-=e*r,this.flat.y+=t*r,this.clampFlatView()}else{let r=2*(this.sphereDistance(this.sphere.zoom)-1)*n/this.height/$a(this.sphere.zoom),i=this.currentRoll()*st,a=e*Math.cos(i)+t*Math.sin(i),o=-e*Math.sin(i)+t*Math.cos(i),s=Math.max(.2,Math.cos(this.sphere.lat*st));this.turnSphere(-(a*r*at)/s,o*r*at)}this.afterViewChange()}panByDegrees(e,t){this.interruptMotion(),this.viewMode()===`flat`?(this.flat.x+=e*st,this.flat.y+=t*st,this.clampFlatView()):this.turnSphere(e,t),this.afterViewChange()}interruptMotion(){this.inertia=null;let e=this.viewAnim;e&&(this.viewAnim=null,e.resolve())}startInertia(e,t){if(!this.inertiaEnabled||!this.animationsAllowed())return;let n=Math.hypot(e,t);if(n<.05)return;let r=Math.min(1,lo/n);this.inertia={vx:e*r,vy:t*r,start:-1,last:-1},this.requestRender()}isGesturing(){return this.gestures.active(performance.now())}setInteractive(e){this.input.setEnabled(e),e||(this.inertia=null)}setTapConfig(e){this.input.setTapConfig(e)}setLatLock(e){let t=e===null?null:q(e,-85,oo);if(t===this.latLock||(this.latLock=t,t===null))return;let n=this.viewAnim;n?n.sTo.lat=t:this.sphere.lat!==t&&this.flyTo({lon:this.sphere.lon,lat:t,zoom:this.sphere.zoom},{durationMs:600})}getLatLock(){return this.latLock}setRoll(e,t={}){let n=q(e,-45,45);if(n===(this.rollAnim?this.rollAnim.to:this.roll))return;let r=(t.animate??!0)&&this.animationsAllowed(),i=t.durationMs??600;!r||i<=0?(this.rollAnim=null,this.roll=n,this.afterViewChange()):(this.rollAnim={from:this.roll,to:n,start:-1,duration:i},this.requestRender())}getRoll(){return this.roll}currentRoll(){return this.roll*(1-this.morph)}clampLat(e){return this.latLock??q(e,-85,oo)}afterViewChange(){this.updateCamera(),this.viewChanged=!0,this.requestRender()}setGlobeFill(e){let t=Math.min(.98,Math.max(.3,e));Math.abs(t-this.globeFill)<1e-6||(this.globeFill=t,this.afterViewChange())}sphereDistance(e){let t=Ga(eo*st,this.camera.aspect,this.globeFill);return Ka(Math.min(1,e),t)}flatDistance(e){return qa(eo*st,this.camera.aspect,this.projection.halfWidth/this.flatUsableW(),this.projection.halfHeight/this.flatUsable())/e}flatHalfExtent(e){return Ja(eo*st,this.camera.aspect,this.flatDistance(e))}clampFlat(e,t,n){let r=this.flatHalfExtent(n);return Ya(e,t,this.projection.halfWidth,this.projection.halfHeight,r.halfW*this.flatUsableW(),r.halfH*this.flatUsable())}clampFlatView(){let[e,t]=this.clampFlat(this.flat.x,this.flat.y,this.flat.zoom);this.flat.x=e,this.flat.y=t}discBetween(){return this.projection.family===`azimuthal`&&this.morph>0&&this.morph<1}transverseBetween(){return this.projection.wrapsY&&this.morph>0&&this.morph<1}updateCamera(){let e=this.morph,t=1-e,n=-rt(this.sphere.lon-this.projection.centralLon)*st,i=this.sphere.lat*st,a=this.discBetween(),o=this.transverseBetween();if(o){let e=Ea(-n,i),r=this.globe.quaternion.setFromAxisAngle(no,e.roll*t);r.multiply(this.tmpQuat.setFromAxisAngle(ro,-e.tilt*t)),r.multiply(this.tmpQuat.setFromAxisAngle(to,e.turn*t))}else if(a){let e=this.projection.center.lat*st,r=this.globe.quaternion.setFromAxisAngle(to,e+(i-e)*t);r.multiply(this.tmpQuat.setFromAxisAngle(ro,n*t)),r.multiply(this.tmpQuat.setFromAxisAngle(to,-e))}else this.globe.rotation.set(i*t,n*t,0);this.globe.updateMatrixWorld(!0);let s=this.sphereDistance(this.sphere.zoom),c=this.flatDistance(this.flat.zoom),l=s+(c-s)*e,u=this.camera;u.position.set(this.flat.x*e,this.flat.y*e,l);let d=1+($a(this.sphere.zoom)-1)*t;u.zoom=d,u.rotation.set(0,0,this.currentRoll()*st),u.near=Math.max(.01,(l-t-.02)*.5),u.far=l+3.5;let f=(this.screenPan.x+this.frameOffset.x)*t+this.flatShiftX()*e,p=(this.screenPan.y+this.frameOffset.y)*t+this.flatShiftY()*e;f!==0||p!==0?u.setViewOffset(this.width,this.height,-f,-p,this.width,this.height):u.view?.enabled&&u.clearViewOffset(),u.updateProjectionMatrix(),u.updateMatrixWorld(!0),this.discMask.update(this.projection,e);let m=this.uniforms;m.uMorph.value=a?Ne(e,this.projection.extent):o?r(e):e,m.uLiftCut.value=Za(e,this.flat.zoom),m.uLimbShade.value=this.limbShade*t,m.uLight.value=this.lighting*t,this.backdrop&&this.updateBackdrop(l,t,d);let h=Math.tan(eo*st/2),g=this.height*this.pixelRatio,_=g*$a(this.sphere.zoom)/(2*(s-1)*h),v=g/(2*c*h);m.uDashScale.value=_+(v-_)*e}updateBackdrop(e,t,n){let r=this.uniforms.uResolution.value,i=this.tmpV.set(0,0,0).project(this.camera),a=Math.tan(eo*st/2),o=Math.max(1.0001,e),s=n/(Math.sqrt(o*o-1)*a);this.backdrop.update((i.x+1)/2*r.x,(i.y+1)/2*r.y,s*r.y/2,t*t,this.pixelRatio)}setBackdropStyle(e){this.backdrop?.setStyle(e),this.requestRender()}setBackgroundColor(e){this.scene.background instanceof I?this.scene.background.set(e):this.scene.background=new I(e),this.requestRender()}pick(e,t){let n=this.morph!==0&&this.morph!==1;if(n&&this.morphAnim!==null)return null;let r=this.canvas.getBoundingClientRect();if(r.width===0||r.height===0)return null;this.tmpNdc.set((e-r.left)/r.width*2-1,-((t-r.top)/r.height*2-1)),this.raycaster.setFromCamera(this.tmpNdc,this.camera);let i=this.raycaster.ray,a=this.tmpV;if(n){let e=this.tmpQuat.copy(this.globe.quaternion).invert(),t=a.copy(i.origin).applyQuaternion(e),n=this.tmpN.copy(i.direction).applyQuaternion(e);if(this.discBetween()){let e=Oa([t.x,t.y,t.z],[n.x,n.y,n.z],this.morph,this.projection.maxRadius);return e&&this.projection.unproject(e[0],e[1])}let r=this.transverseBetween()?Ta([t.x,t.y,t.z],[n.x,n.y,n.z],this.morph):wa([t.x,t.y,t.z],[n.x,n.y,n.z],this.morph,this.projection);return r?{lon:it(r.relLon*at+this.projection.centralLon),lat:r.lat*at}:null}if(this.morph===0){if(!i.intersectSphere(this.unitSphere,a))return null;a.applyQuaternion(this.tmpQuat.copy(this.globe.quaternion).invert());let e=Math.atan2(a.x,a.z)*at,t=Math.asin(q(a.y,-1,1))*at;return{lon:it(e+this.projection.centralLon),lat:t}}return i.intersectPlane(this.flatPlane,a)?this.projection.unproject(a.x,a.y):null}project(e,t,n=0){let r=this.projection.relativeLon(e)*st,i=t*st;this.projection.forwardRad(r,i,this.tmpFlat);let a=n*(1-this.uniforms.uLiftCut.value),[o,s]=this.tmpFlat,c=this.discBetween();c?u(o,s,this.morph,a,this.tmpP,this.tmpNormal):this.transverseBetween()?O(o,s,this.morph,a,this.tmpP,this.tmpNormal):je(r,i,o,s,this.morph,a,this.tmpP,this.tmpNormal);let l=this.tmpV.set(this.tmpP[0],this.tmpP[1],this.tmpP[2]);l.applyMatrix4(this.globe.matrixWorld);let d=this.tmpN.set(this.tmpNormal[0],this.tmpNormal[1],this.tmpNormal[2]);d.applyQuaternion(this.globe.quaternion);let f=this.camera.position,p=f.x-l.x,m=f.y-l.y,h=f.z-l.z,g=(d.x*p+d.y*m+d.z*h)/Math.hypot(p,m,h),_=g>.05;if(n>.02&&this.morph===0){let e=p*p+m*m+h*h,t=-2*(f.x*p+f.y*m+f.z*h),n=f.x*f.x+f.y*f.y+f.z*f.z-1,r=t*t-4*e*n,i=r>0?(-t-Math.sqrt(r))/(2*e):-1;_=!(i>0&&i<.9999)}l.project(this.camera);let v=(l.x+1)/2*this.width,y=(1-l.y)/2*this.height,b=Math.abs(l.x)<=1&&Math.abs(l.y)<=1,x=!c&&(this.morph<.5||this.transverseBetween())||this.projection.inView(e,t);return{x:v,y,visible:_&&b&&x,facing:g}}handleTap(e,t,n){this.emit(`tap`,{lonLat:this.pick(e,t),clientX:e,clientY:t,pointerType:n})}handleDoubleTap(e,t){let n=this.pick(e,t),r=this.getZoomRange(),i=q((this.viewMode()===`flat`?this.flat.zoom:this.sphere.zoom)*2,r[0],r[1]);n?this.flyTo({lon:n.lon,lat:n.lat,zoom:i},{durationMs:350}):this.zoomBy(2)}handleHover(e,t){this.handlers.get(`hover`)?.size&&this.emit(`hover`,{lonLat:this.pick(e,t),clientX:e,clientY:t})}handleHoverEnd(){this.emit(`hoverend`,void 0)}animationsAllowed(){return!(this.lowPower||this.respectReducedMotion&&this.reducedMotionQuery?.matches)}isLowPower(){return this.lowPower}getMaxTextureSize(){return this.renderer.capabilities.maxTextureSize}setLowPower(e){e!==this.lowPower&&(this.lowPower=e,e&&(this.finishMorphAnimationAtTarget(),this.inertia=null),this.resize())}finishMorphAnimationAtTarget(){let e=this.morphAnim;e&&(this.morphAnim=null,this.applyMorph(e.to),e.resolve())}requestRender(){this.disposed||this.frames.request()}setContinuousRendering(e){this.continuous=e,e&&this.requestRender()}startFrameLog(){this.frameLog=[]}stopFrameLog(){let e=this.frameLog??[];return this.frameLog=null,e}getStats(){let e=this.renderer.info.render;return{framesRendered:this.framesRendered,lastFrameCpuMs:this.lastFrameCpuMs,drawCalls:e.calls,triangles:e.triangles,pixelRatio:this.pixelRatio,gpu:this.gpuName}}getSize(){return{width:this.width,height:this.height}}resize(){let e=this.lowPower?1:this.maxPixelRatio;this.applySize(Math.min(window.devicePixelRatio||1,e))}captureFrame(e,t){if(this.disposed||this.contextLostMessage)return null;let n=this.scene.background,r=this.backdrop?.mesh.visible??!1;try{t!==void 0&&(this.scene.background=new I(t),this.backdrop&&(this.backdrop.mesh.visible=!1)),this.applySize(e);let n=document.createElement(`canvas`);return n.width=this.canvas.width,n.height=this.canvas.height,n.getContext(`2d`)?.drawImage(this.canvas,0,0),n}finally{this.scene.background=n,this.backdrop&&(this.backdrop.mesh.visible=r),this.resize()}}applySize(e){if(this.disposed)return;let t=Math.max(1,Math.floor(this.container.clientWidth)),n=Math.max(1,Math.floor(this.container.clientHeight));this.width=t,this.height=n,this.pixelRatio=e,this.renderer.setPixelRatio(e),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.uniforms.uPixelRatio.value=e,this.renderer.getDrawingBufferSize(this.uniforms.uResolution.value),this.clampFlatView(),this.clampScreenPan(),this.updateCamera(),this.viewChanged=!0,this.renderNow(performance.now())}renderNow(e){let t=performance.now(),n=!1,r=this.morphAnim;if(r){r.start<0&&(r.start=e);let t=r.duration>0?q((e-r.start)/r.duration,0,1):1,i=r.from+(r.to-r.from)*s(t);t>=1?(this.morphAnim=null,this.setMorphValue(r.to),r.resolve()):(this.setMorphValue(i),n=!0)}let i=this.viewAnim;if(i){i.start<0&&(i.start=e);let t=i.duration>0?q((e-i.start)/i.duration,0,1):1,r=s(t);this.sphere.lon=it(i.sFrom.lon+nt(i.sFrom.lon,i.sTo.lon)*r),this.sphere.lat=i.sFrom.lat+(i.sTo.lat-i.sFrom.lat)*r,this.sphere.zoom=i.sFrom.zoom*(i.sTo.zoom/i.sFrom.zoom)**+r,this.flat.x=i.fFrom.x+(i.fTo.x-i.fFrom.x)*r,this.flat.y=i.fFrom.y+(i.fTo.y-i.fFrom.y)*r,this.flat.zoom=i.fFrom.zoom*(i.fTo.zoom/i.fFrom.zoom)**+r,i.pFrom&&i.pTo&&(this.screenPan.x=i.pFrom.x+(i.pTo.x-i.pFrom.x)*r,this.screenPan.y=i.pFrom.y+(i.pTo.y-i.pFrom.y)*r),this.viewChanged=!0,t>=1?(this.viewAnim=null,i.resolve()):n=!0}let a=this.rollAnim;if(a){a.start<0&&(a.start=e);let t=a.duration>0?q((e-a.start)/a.duration,0,1):1;this.roll=a.from+(a.to-a.from)*s(t),this.viewChanged=!0,t>=1?this.rollAnim=null:n=!0}let o=this.inertia;if(o){o.start<0&&(o.start=e,o.last=e);let t=Math.min(64,e-o.last);o.last=e;let r=e-o.start,i=M(q(1-r/so,0,1)),a=Math.exp(-r/co)*i,s=o.vx*a,c=o.vy*a;r>=so||Math.hypot(s,c)<.01?this.inertia=null:(t>0&&this.panByPixels(s*t,c*t),this.gestures.touch(performance.now()),n=!0)}this.updateCamera();let c={time:e,morph:this.morph,mode:this.mode,width:this.width,height:this.height,pixelRatio:this.pixelRatio,animating:this.morphAnim!==null};for(let{layer:e}of this.layers.values())e.visible&&e.onFrame?.(c);this.renderer.render(this.scene,this.camera),this.framesRendered++,this.lastFrameCpuMs=performance.now()-t,this.frameLog&&this.frameLog.push(e),this.viewChanged&&(this.viewChanged=!1,this.emit(`viewchange`,this.getView())),this.emit(`frame`,c),(n||this.continuous)&&this.requestRender()}setMorphValue(e){e!==this.morph&&(this.morph=e,this.emit(`morph`,{t:e}))}onContextLost=e=>{e.preventDefault(),this.contextLostMessage||=Pa(this.container,Ma,Na),this.emit(`contextlost`,void 0)};onContextRestored=()=>{this.contextLostMessage?.remove(),this.contextLostMessage=null,this.emit(`contextrestored`,void 0),this.requestRender()};dispose(){if(!this.disposed){this.finishMorphAnimation(),this.interruptMotion();for(let e of[...this.layers.keys()])this.removeLayer(e);this.disposed=!0,this.frames.cancel(),this.resizeObserver.disconnect(),this.input.dispose(),this.canvas.removeEventListener(`webglcontextlost`,this.onContextLost),this.canvas.removeEventListener(`webglcontextrestored`,this.onContextRestored),this.surface.dispose(),this.discMask.dispose(),this.backdrop?.dispose(),this.renderer.dispose(),this.canvas.remove(),this.overlay.remove(),this.contextLostMessage?.remove(),this.container.classList.remove(`de-globe`),this.handlers.clear()}}},fo=class{topics;state;listeners=new Set;memory=new Map;globeBeforeFlat=null;constructor(e,t){this.topics=e,this.state=zt(t,e)}getState(){return this.state}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}watch(e,t){return this.subscribe(n=>{e.some(e=>n.changed.has(e))&&t(n)})}replace(e,t=`url`){let n=zt(e,this.topics);this.flatOnEnter(n.topic)?this.flatOnEnter(this.state.topic)||(this.globeBeforeFlat=this.state.globe):this.globeBeforeFlat=null,this.commit(n,t)}update(e,t=`ui`){let n=this.state;e.topic!==void 0&&e.topic!==n.topic&&(n=this.switchTopic(n,e.topic));let r={...n,...e,topic:n.topic},i=r.topic===null?void 0:this.topics.get(r.topic),a=Gt(i);if(a&&typeof e.view==`string`&&e.layers===void 0?(r.layers=null,e.step===void 0&&(r.step=0),r.stepAsking=!1):e.view!==void 0&&e.view!==n.view&&e.step===void 0&&i&&(r.step=Ut(i,e.view,r.advanced),r.stepAsking=!1),i&&a&&qt(i,r.view)&&e.step!==void 0&&e.step!==n.step&&e.step>0&&e.layers===void 0&&r.layers!==null){let t=Vt(i,r.view,r.advanced)[e.step-1];t?.layers&&(r.layers=[...t.layers]);let n=i.guideStepPatch?.(e.step,r);if(n){let e={...n};delete e.topic,delete e.step,delete e.stepAsking,delete e.layers,delete e.mode,Object.assign(r,e)}}this.commit(zt(r,this.topics),t)}setLayer(e,t){let n=this.currentTopic();if(!n||!Gt(n)||t&&!Wt(n,this.state,e))return;let r=Ht(n,this.state,e,t);Object.keys(r).length>0&&this.update(r)}clearLayers(){this.state.layers&&this.state.layers.length>0&&this.update({layers:[]})}startGuide(e={}){let t=this.currentTopic();t&&qt(t,this.state.view)&&(this.state.step>0||(this.state.mode===`lecture`?this.update({...e,stepAsking:!0}):this.update({...e,step:1,stepAsking:!1})))}endGuide(){(this.state.step>0||this.state.stepAsking)&&this.update({step:0,stepAsking:!1})}setTopic(e,t=`ui`){if(e!==this.state.topic){if(e!==null){let t=this.topics.get(e);if(!t||t.status!==`available`)return}this.commit(this.switchTopic(this.state,e),t)}}switchTopic(e,t){e.topic!==null&&this.memory.set(e.topic,{view:e.view,season:e.season,controls:e.controls,layers:e.layers,advanced:e.advanced,step:e.step,stepAsking:e.stepAsking});let n=t===null?void 0:this.memory.get(t),r=Bt(e,t,this.topics,n),i=r.globe;return this.flatOnEnter(e.topic)&&this.globeBeforeFlat!==null&&(i=this.globeBeforeFlat,this.globeBeforeFlat=null),this.flatOnEnter(t)&&(this.globeBeforeFlat=i,i=`flat`),i===r.globe?r:{...r,globe:i}}flatOnEnter(e){return e!==null&&this.topics.get(e)?.engine?.flatOnEnter===!0}snapshotView(){return{state:this.state,memory:new Map(this.memory),globeBeforeFlat:this.globeBeforeFlat}}restoreView(e){this.memory.clear();for(let[t,n]of e.memory)this.memory.set(t,n);this.globeBeforeFlat=e.globeBeforeFlat;let{mode:t,highContrast:n,reduceMotion:r,basemap:i,railPin:a,panelPin:o,sidebarTab:s}=this.state;this.commit(zt({...e.state,mode:t,highContrast:n,reduceMotion:r,basemap:i,railPin:a,panelPin:o,sidebarTab:s},this.topics),`ui`)}setControl(e,t){let n=this.currentTopic();if(!n)return;let r=Kt(n,this.state,e,t);Object.keys(r).length>0&&this.update(r)}setMode(e){e!==this.state.mode&&this.update({mode:e,railPin:null,panelPin:null,stepAsking:!1})}setAdvanced(e){this.update({advanced:e})}nextStep(){let e=this.currentTopic();if(!e)return;let t=this.state,n=Vt(e,t.view,t.advanced).length;t.stepAsking?this.update({step:Math.min(n,t.step+1),stepAsking:!1}):t.step<n&&(t.mode===`lecture`?this.update({stepAsking:!0}):this.update({step:t.step+1}))}previousStep(){let e=this.state;e.stepAsking?this.update({stepAsking:!1}):e.step>0&&this.update({step:e.step-1})}currentTopic(){return this.state.topic===null?void 0:this.topics.get(this.state.topic)}commit(e,t){let n=this.state,r=new Set(Lt(n,e));if(r.size===0)return;this.state=e;let i={state:e,previous:n,changed:r,origin:t};for(let e of[...this.listeners])e(i)}},po=`digital-earth:prefs:v1`;function mo(){try{return typeof localStorage>`u`?null:localStorage}catch{return null}}function ho(e=mo()){try{let t=e?.getItem(po);if(!t)return{};let n=JSON.parse(t);if(typeof n!=`object`||!n)return{};let r=n,i={};(r.mode===`lecture`||r.mode===`explore`)&&(i.mode=r.mode),typeof r.highContrast==`boolean`&&(i.highContrast=r.highContrast),typeof r.reduceMotion==`boolean`&&(i.reduceMotion=r.reduceMotion);let a=Rt(r.placeLabels);return a.length>0&&(i.placeLabels=a),i}catch{return{}}}function go(e,t=mo()){try{t?.setItem(po,JSON.stringify(e))}catch{}}var _o={imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`};function vo(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`,{willReadFrequently:!0})}var yo={async fetchBlob(e){let t=await fetch(e);if(!t.ok)throw Error(`HTTP ${t.status}`);return t.blob()},decode:e=>createImageBitmap(e,_o),async probeFlip(){let e=vo(1,2),t=vo(1,2);if(!e||!t)return!1;e.fillStyle=`#ff0000`,e.fillRect(0,0,1,1),e.fillStyle=`#0000ff`,e.fillRect(0,1,1,1);let n=await new Promise(t=>e.canvas.toBlob(t,`image/png`));if(!n)return!1;let r=await createImageBitmap(n,_o);t.drawImage(r,0,0),r.close();let i=t.getImageData(0,0,1,2).data;return i[2]>200&&i[0]<50&&i[4]>200&&i[6]<50},looksPainted(e){if(e.width===0||e.height===0)return!1;let t=[.01,.35,.65,.99],n=vo(t.length,t.length);if(!n)return!1;t.forEach((r,i)=>t.forEach((t,a)=>{let o=Math.floor(r*(e.width-1)),s=Math.floor(t*(e.height-1));n.drawImage(e,o,s,1,1,i,a,1,1)}));let r=n.getImageData(0,0,t.length,t.length).data;for(let e=3;e<r.length;e+=4)if(r[e]!==255)return!1;return!0}},bo=null;function xo(e){return e===yo&&(typeof createImageBitmap!=`function`||typeof fetch!=`function`)?Promise.resolve(!1):(bo??=e.probeFlip().catch(()=>!1),bo)}async function So(e,t=yo){try{if(!await xo(t))return null;let n=await t.decode(await t.fetchBlob(e));return t.looksPainted(n)?n:(n.close(),null)}catch{return null}}var Co=.62,wo={wash:.7,desat:.5,flatten:.75};function To(e){let t=1-Math.min(1,Math.max(0,e));return{wash:wo.wash*t,desat:wo.desat*t,shadeKeep:1-wo.flatten*t}}function Eo(e){let t=new k(e);t.flipY=!1,t.needsUpdate=!0;let n=()=>e.close();return t.onUpdate=n,t.addEventListener(`dispose`,n),t}function Do(e){return e.image?.width===0}var Oo=8,ko=class extends ve{sources=new Map;currentId=null;previousId=null;fade=null;mix=1;strength=1;strengthTween=null;washColor=`#ffffff`;strengthListeners=new Set;pendingRelease=new Set;shade=null;constructor(e=`basemap`){super(e)}addSource(e,t,n={}){this.sources.get(e)?.texture?.dispose(),this.sources.set(e,{source:t,relief:n.relief??!1,texture:null,loading:null}),this.currentId===e&&this.show(e,{fadeMs:0})}getSourceIds(){return[...this.sources.keys()]}hasSource(e){return this.sources.has(e)}getCurrent(){return this.currentId}isLoaded(e){return this.sources.get(e)?.texture!=null}async preload(e){let t=this.sources.get(e);if(!t)throw Error(`沒有登記這張底圖：${e}`);await this.ensureTexture(t)}release(e){let t=this.sources.get(e);t&&e!==this.currentId&&(this.fade&&e===this.previousId?this.pendingRelease.add(e):(t.texture?.dispose(),t.texture=null))}setHillshade(e){this.shade?.entry.texture?.dispose(),this.shade=e?{source:e,entry:{source:e,relief:!1,texture:null,loading:null}}:null,this.applyWash()}async show(e,t={}){let n=this.sources.get(e);if(!n)throw Error(`沒有登記這張底圖：${e}`);if(await this.ensureTexture(n),this.sources.get(e)!==n)return;if(e===this.currentId&&!this.fade){this.apply();return}let r=t.fadeMs??300;this.previousId=this.currentId,this.currentId=e,this.pendingRelease.delete(e),r>0&&this.previousId&&this.previousId!==e&&this.ctx&&this.visible?(this.fade={start:-1,duration:r},this.mix=0):(this.fade=null,this.mix=1,this.previousId=null,this.flushRelease()),this.apply(),this.applyWash()}getStrength(){return this.strength}setStrength(e,t={}){let n=Math.min(1,Math.max(0,Number.isFinite(e)?e:1)),r=t.fadeMs??250;r>0&&this.ctx&&this.visible&&Math.abs(n-this.strength)>.001?(this.strengthTween={from:this.strength,to:n,start:-1,duration:r},this.ctx.requestRender()):(this.strengthTween=null,this.setStrengthNow(n))}setWashColor(e){this.washColor=e,this.applyWash()}onStrength(e){return this.strengthListeners.add(e),()=>this.strengthListeners.delete(e)}setStrengthNow(e){this.strength=e,this.applyWash();for(let t of this.strengthListeners)t(e)}isRelief(e){return e!==null&&(this.sources.get(e)?.relief??!1)}applyWash(){let e=this.ctx?.surface;if(!e)return;e.setWash(this.washColor,(1-this.strength)*Co);let t=To(this.strength),n=this.isRelief(this.currentId)||this.isRelief(this.previousId),r=null;if(this.shade&&n&&t.shadeKeep<.999){let e=this.shade.entry;e.texture?r=e.texture:e.loading||this.ensureTexture(e,``).then(()=>{this.shade?.entry===e&&this.applyWash()},e=>console.error(e))}e.setRelief({shade:r,shadeKeep:t.shadeKeep,desat:t.desat,wash:t.wash})}ensureTexture(e,t=ae){if(e.texture)return Promise.resolve(e.texture);if(e.loading)return e.loading;let n=e.source;if(typeof n==`string`)return e.loading=So(n).then(e=>e?Eo(e):this.loadImageTexture(n)).then(n=>(this.configure(n,t),e.texture=n,e.loading=null,n),t=>{throw e.loading=null,Error(`底圖影像載入失敗：${n}`,{cause:t})}),e.loading;let r=typeof n==`function`?n():n,i=r instanceof HTMLCanvasElement?new et(r):new k(r);return i.needsUpdate=!0,this.configure(i,t),e.texture=i,Promise.resolve(i)}async loadImageTexture(e){let t=await new j().loadAsync(e),n=t.image;return n&&typeof n.decode==`function`&&await n.decode().catch(()=>void 0),t}restoreTextures(){let e=[...this.sources.values(),...this.shade?[this.shade.entry]:[]].filter(e=>e.texture&&Do(e.texture));if(e.length!==0){for(let t of e)t.texture?.dispose(),t.texture=null;this.apply(),this.applyWash();for(let t of[this.currentId,this.previousId]){let n=t===null?void 0:this.sources.get(t);n&&e.includes(n)&&this.ensureTexture(n).then(()=>{this.apply(),this.ctx?.requestRender()},e=>console.error(e))}}}configure(e,t){e.colorSpace=t,e.wrapS=Qe,e.wrapT=a,e.minFilter=Ee,e.magFilter=we,e.generateMipmaps=!0,e.anisotropy=Math.min(Oo,this.ctx?.surface.maxAnisotropy??1)}flushRelease(){for(let e of this.pendingRelease){let t=this.sources.get(e);t&&e!==this.currentId&&(t.texture?.dispose(),t.texture=null)}this.pendingRelease.clear()}onAttach(){this.apply(),this.applyWash()}onDetach(){this.ctx?.surface.setTextures(null,null,0),this.ctx?.surface.setRelief({shade:null,shadeKeep:1,desat:0,wash:0});for(let e of this.sources.values())e.texture?.dispose(),e.texture=null;this.shade&&(this.shade.entry.texture?.dispose(),this.shade.entry.texture=null),this.fade=null}onVisibilityChange(){this.apply()}apply(){let e=this.ctx;if(!e)return;if(!this.visible){e.surface.setTextures(null,null,0);return}let t=this.currentId?this.sources.get(this.currentId)?.texture??null:null,n=this.previousId?this.sources.get(this.previousId)?.texture??null:null,r=Math.min(Oo,e.surface.maxAnisotropy);t&&t.anisotropy<r&&!Do(t)&&(t.anisotropy=r,t.needsUpdate=!0);let i=this.isRelief(this.currentId);this.fade?e.surface.setTextures(n,t,this.mix,{a:this.isRelief(this.previousId),b:i}):e.surface.setTextures(t,t,0,{a:i,b:i})}onFrame(e){let t=this.strengthTween;if(t){t.start<0&&(t.start=e.time);let n=Math.min(1,(e.time-t.start)/t.duration),r=n*n*(3-2*n);n>=1&&(this.strengthTween=null),this.setStrengthNow(t.from+(t.to-t.from)*r),this.strengthTween&&this.ctx?.requestRender()}let n=this.fade;if(!n)return;n.start<0&&(n.start=e.time);let r=Math.min(1,(e.time-n.start)/n.duration);this.mix=r,r>=1&&(this.fade=null,this.previousId=null,this.flushRelease()),this.apply(),this.fade&&this.ctx?.requestRender()}};function Ao(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=1024,o.height=512;let s=o.getContext(`2d`);if(!s)return;let c=lt().scale(o.width/(2*Math.PI)).translate([o.width/2,o.width/4]).precision(.3),l=ct(c,s);s.beginPath(),l(t),s.strokeStyle=n,s.lineJoin=`round`;let u=o.width/360;for(let e=6;e>=1;e--)s.globalAlpha=.2,s.lineWidth=i*2*u*e/6,s.stroke();if(e.save(),a){let n=ct(lt().scale(r/(2*Math.PI)).translate([r/2,r/4]).precision(.1),e);e.beginPath(),n(t),e.clip()}e.imageSmoothingEnabled=!0,e.imageSmoothingQuality=`high`,e.drawImage(o,0,0,r,r/2),e.restore()}function jo(e,t,n=4096,r=null){let i=document.createElement(`canvas`);i.width=n,i.height=n/2;let a=i.getContext(`2d`);if(!a)throw Error(`無法建立 2D 畫布`);if(a.fillStyle=t.ocean,a.fillRect(0,0,i.width,i.height),e&&t.coastalWater&&Ao(a,e,t.coastalWater,n,2.2,!1),e){let i=lt().scale(n/(2*Math.PI)).translate([n/2,n/4]).precision(.1),o=ct(i,a);a.beginPath(),o(e),a.fillStyle=t.land,a.fill(),t.landShade&&Ao(a,e,t.landShade,n,1.6,!0),t.landEdge&&(a.beginPath(),o(e),a.strokeStyle=t.landEdge,a.lineWidth=Math.max(1,n/2048),a.stroke()),r&&(a.beginPath(),o(r),a.fillStyle=t.lake??t.ocean,a.fill(`evenodd`))}return i}var Mo=e({default:()=>No}),No=new URL(`countries-50m-BphFPm15.json`,import.meta.url).href;function Po(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`climdual`)===`preview`}var Fo=`https://eduforeveryone123.wixsite.com/flippinggeography/post/%E6%95%99%E8%82%B2%E6%9C%83%E8%80%83%E5%9C%B0%E7%90%86%E4%B8%BB%E9%A1%8C%E5%BC%8F%E5%85%A8%E6%94%BB%E7%95%A5-%E5%9C%96%E8%B3%87%E5%88%86%E4%BA%AB`,Io=`zver`,Lo=`zdiff`,Ro=`data`,zo=e=>{if(!Po())return`teach`;let t=e?.[Io];return t===`teach`||t===`data`?t:Ro},Bo=e=>Po()&&e?.zdiff===!0;function Vo(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`climline`)===`preview`}var Ho=[-30,-20,-10,0,10,18,20,25,30],Uo={jan:0,jul:null},Wo={id:`qinhuai`,text:`秦嶺—淮河`,lon:111,lat:34.05,offset:[0,15]},Go=2.5,Ko=[{id:1,label:`−30以下`,color:`#2d1e75`},{id:2,label:`−30～−20`,color:`#4c55b5`},{id:3,label:`−20～−10`,color:`#7c8fdc`},{id:4,label:`−10～0`,color:`#b9b6ec`},{id:5,label:`0～10`,color:`#f7f1d0`},{id:6,label:`10～18`,color:`#fde08d`},{id:7,label:`18～20`,color:`#fdbd5f`},{id:8,label:`20～25`,color:`#f68d45`},{id:9,label:`25～30`,color:`#dc4b2d`},{id:10,label:`30以上`,color:`#a3132a`}];function qo(e){if(!Number.isFinite(e))return 0;let t=1;for(let n of Ho)e>=n&&t++;return t}var Jo={normal:`#f5f0e3`,contrast:`#56534b`};function Yo(e,t){let n=[{color:`#000000`,alpha:0}];for(let r of Ko)n.push(e?t?Jo.contrast:Jo.normal:r.color);return n.push({color:`#000000`,alpha:0}),n}var Xo={jan:`一月`,jul:`七月`},Zo=e=>Xo[e],Qo=e=>e===`jul`?`jul`:`jan`,$o=`平均氣溫圖例`,es=e=>e===`jan`?`等溫線：0°C（粗線）、18°C`:`等溫線：10°C、20°C`,ts=`放大後才畫線`,ns=e=>`1991–2020年${Zo(e)}的平均`,rs=`實際氣溫，沒有換算到海平面：高山、高原比較冷`,is=`南極洲、南美洲西岸一小段：沒有資料，不上色`;function as(){return[...Ko].reverse()}function os(e){let t=(e,t)=>{let n=document.createElement(`p`);return n.className=e,n.textContent=t,n},n=(e,t,n=`p`)=>{let r=document.createElement(n);r.className=e;for(let e of t.match(/[^，：、]+[，：、]?/g)??[t]){let t=document.createElement(`span`);t.className=`nobr`,t.textContent=e,r.appendChild(t)}return r},r=t(`clim-plegend__unit`,`單位：°C（${Zo(e)}平均）`),i=document.createElement(`ul`);i.className=`clim-plegend__list`;for(let e of as()){let t=document.createElement(`li`);t.className=`clim-plegend__row`,t.dataset.temp=String(e.id);let n=document.createElement(`span`);n.className=`clim-legend__sw`,n.style.background=e.color,n.setAttribute(`aria-hidden`,`true`);let r=document.createElement(`span`);r.textContent=e.label,t.append(n,r),i.appendChild(t)}let a=document.createElement(`p`);a.className=`clim-plegend__iso`;let o=document.createElement(`span`);o.className=e===`jan`?`clim-plegend__line is-bold`:`clim-plegend__line`,o.setAttribute(`aria-hidden`,`true`);let s=n(`clim-plegend__isotext`,es(e),`span`);return a.append(o,s),[r,i,a,t(`clim-plegend__note`,ts),t(`clim-plegend__note`,ns(e)),n(`clim-plegend__note`,rs),n(`clim-plegend__note`,is)]}function ss(e,t){let n=e;if(!n||n.version!==1||!Array.isArray(n.levels))throw Error(`等溫線檔格式不符`);if(n.month!==(t===`jan`?1:7))throw Error(`等溫線檔月份不符`);return{version:1,levels:n.levels.map(e=>{if(typeof e.c!=`number`||!Array.isArray(e.lines)||!Array.isArray(e.labels))throw Error(`等溫線檔格式不符`);return{mm:e.c,lines:e.lines,labels:e.labels}})}}function cs(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`nav`)===`preview`||ls(e,!1)}function ls(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`navintl`)===`preview`}function us(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`step3`)===`preview`}function ds(e){if(typeof getComputedStyle!=`function`)return null;for(let t=e.parentElement;t&&t!==document.body&&t!==document.documentElement;t=t.parentElement){let e=getComputedStyle(t).overflowY;if((e===`auto`||e===`scroll`)&&t.scrollHeight>t.clientHeight)return t}return null}function fs(e,t,n,r,i){return i===`start`||t<0?e+t:n>r?e+Math.min(t,n-r):e}function ps(e,t=`start`,n=!1){let r=ds(e);if(!r)return;let i=e.getBoundingClientRect(),a=r.getBoundingClientRect(),o=i.top-a.top-r.clientTop,s=Math.max(0,fs(r.scrollTop,o,o+i.height,r.clientHeight,t));n&&typeof r.scrollTo==`function`?r.scrollTo({top:s,behavior:`smooth`}):r.scrollTop=s}function ms(){let e=()=>{let e=document.documentElement;(window.scrollX!==0||window.scrollY!==0)&&window.scrollTo(0,0),e.scrollTop!==0&&(e.scrollTop=0),document.body.scrollTop!==0&&(document.body.scrollTop=0)};window.addEventListener(`scroll`,e,{passive:!0}),document.addEventListener(`focusin`,()=>requestAnimationFrame(e))}function hs(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`ssta`)===`preview`}var gs=[{k:`conv`,sk:`conv`,at:[[-73,-20],[-77,-8],[-72,-33],[-74.5,-42]],title:`南美洲西岸：秘魯—智利海溝與安地斯山脈`,plates:`納茲卡板塊（隱沒到下方）→ 南美板塊（在上）`,land:`秘魯—智利海溝、安地斯山脈、阿空加瓜山`,text:`海洋的納茲卡板塊向東擠到南美板塊下方（隱沒），形成又深又長的海溝；上方的南美板塊被擠壓抬升，形成安地斯山脈。沿線火山多、地震多。`},{k:`conv`,sk:`conv`,at:[[-75,-48]],title:`南美洲南端西岸`,plates:`南極板塊（隱沒到下方）→ 南美板塊（在上）`,land:`安地斯山脈南段`,text:`這一段是南極板塊擠到南美板塊下方。`},{k:`conv`,sk:`conv`,at:[[-93,14],[-86,11]],title:`中美洲西岸：中美洲海溝`,plates:`科克斯板塊（隱沒到下方）→ 北美板塊、加勒比板塊（在上）`,land:`中美洲海溝、中美洲的火山`,text:`科克斯板塊向東北擠到北美板塊與加勒比板塊下方，形成海溝；中美洲因此火山多、地震多。`},{k:`conv`,sk:`conv`,at:[[-61,15],[-60,11.5]],title:`加勒比海東緣：小安地列斯群島`,plates:`大西洋的海底（隱沒到下方）→ 加勒比板塊（在上）`,land:`小安地列斯群島（屬西印度群島，一串火山島）`,text:`大西洋的海底向西擠到加勒比板塊下方，上方形成一串弧形排列的火山島。`},{k:`conv`,sk:`conv`,at:[[-172,51.5],[-155,56],[178,51]],title:`阿留申群島與阿留申海溝`,plates:`太平洋板塊（隱沒到下方）→ 北美板塊（在上）`,land:`阿留申海溝、阿留申群島（火山島）`,text:`太平洋板塊向西北擠到北美板塊下方，形成海溝與一串弧形的火山島。`},{k:`conv`,sk:`conv`,at:[[-132,54],[-126,46]],title:`北美洲西北岸`,plates:`胡安德富卡板塊（隱沒到下方）→ 北美板塊（在上）`,land:`美國西北部與加拿大溫哥華島的太平洋海岸`,text:`美國西北部到加拿大溫哥華島外海，是胡安德富卡板塊擠到北美板塊下方（隱沒）。再往北到海達群島外海，兩個板塊則是水平錯開（黑色的線）。`},{k:`conv`,sk:`conv`,at:[[143.5,39],[148,44],[155,49],[162,54],[172,52.5]],title:`日本東側到堪察加：日本海溝、千島海溝`,plates:`太平洋板塊（隱沒到下方）→ 日本東北部、千島群島、堪察加（北美板塊的範圍，也有人稱鄂霍次克微板塊）`,land:`日本海溝、千島海溝、千島群島、日本列島的火山`,text:`太平洋板塊向西北擠到日本東北部與千島群島下方（隱沒），形成很深的海溝；日本因此地震多、火山多。`},{k:`conv`,sk:`conv`,at:[[142.5,15],[142,24],[140.5,31]],title:`馬里亞納海溝與馬里亞納群島`,plates:`太平洋板塊（隱沒到下方）→ 菲律賓海板塊（在上）`,land:`馬里亞納海溝（世界最深的海溝，深度超過一萬公尺）、伊豆—小笠原群島`,text:`太平洋板塊向西擠到菲律賓海板塊下方，形成世界最深的海溝。上方是一串火山島。`},{k:`conv`,at:[[127.5,27.5],[131,30]],sk:`tw`,title:`臺灣東北方：琉球海溝與琉球群島`,plates:`菲律賓海板塊（隱沒到下方）→ 歐亞板塊（在上）`,land:`琉球海溝、琉球群島`,text:`菲律賓海板塊向北擠到歐亞板塊下方，形成海溝；琉球群島是上方的島弧。`},{k:`conv`,at:[[121.6,23],[121,20.5]],sk:`tw`,title:`臺灣：歐亞板塊與菲律賓海板塊的交界`,plates:`歐亞板塊 ／ 菲律賓海板塊`,land:`臺灣的山脈、花東縱谷`,text:`臺灣就在歐亞板塊與菲律賓海板塊的交界。兩個板塊互相擠壓，把臺灣的山脈抬高，也讓臺灣地震很多。`},{k:`conv`,sk:`conv`,at:[[126.5,9],[125,5]],title:`菲律賓群島東側：菲律賓海溝`,plates:`菲律賓海板塊（隱沒到下方）→ 菲律賓群島（在上）`,land:`菲律賓海溝、菲律賓的火山`,text:`菲律賓海板塊向西擠到菲律賓群島下方，形成海溝。菲律賓和臺灣一樣，容易發生地震。`},{k:`conv`,sk:`conv`,at:[[100,-6],[112,-10],[94,4],[122,-10]],title:`印尼：蘇門答臘、爪哇南方的海溝`,plates:`印澳板塊（隱沒到下方）→ 歐亞板塊（在上）`,land:`爪哇海溝（巽他海溝）、馬來群島（南洋群島）的火山`,text:`印澳板塊向北擠到歐亞板塊下方，形成海溝；蘇門答臘、爪哇一帶火山很多，也常有大地震。`},{k:`conv`,at:[[96.5,18],[97,23]],title:`緬甸西側`,plates:`印澳板塊 → 歐亞板塊（在上）`,land:`緬甸西部、孟加拉灣東側`,text:`印澳板塊和歐亞板塊在這裡互相擠壓。`},{k:`conv`,sk:`conv`,at:[[136,7.5],[133.5,2.5]],title:`帛琉、雅浦海溝一帶`,plates:`太平洋板塊（隱沒到下方）→ 菲律賓海板塊（在上）`,land:`雅浦海溝、帛琉海溝`,text:`太平洋板塊擠到菲律賓海板塊下方。`},{k:`conv`,at:[[131,.2]],title:`哈馬赫拉到新幾內亞鳥頭半島北方`,plates:`菲律賓海板塊 ／ 歐亞板塊`,land:`哈馬赫拉島北方的海域`,text:`菲律賓海板塊和歐亞板塊在這裡互相擠壓。這一帶還夾著幾個小板塊，情形很複雜。`},{k:`off`,at:[[170,-43.3]],title:`紐西蘭南島：阿爾卑斯斷層`,plates:`太平洋板塊 ↔ 印澳板塊`,land:`南阿爾卑斯山脈`,text:`這裡兩個板塊主要是水平錯開，同時也互相擠壓，把南島抬升成南阿爾卑斯山脈。`},{k:`conv`,at:[[85,28],[76,33],[94,28.5],[70,30]],sk:`coll`,title:`喜馬拉雅山脈與青藏高原`,plates:`印澳板塊 → 歐亞板塊（兩塊大陸相撞）`,land:`喜馬拉雅山脈、青藏高原`,text:`印澳板塊向北推擠歐亞板塊，兩塊大陸相撞，地層被擠高，形成世界最高的喜馬拉雅山脈，北邊的青藏高原也被抬高。`},{k:`conv`,at:[[55,27.5],[48,32],[60,26]],sk:`coll`,title:`伊朗高原西南緣`,plates:`阿拉伯板塊 → 歐亞板塊（西北段兩塊大陸相撞，東南段隱沒）`,land:`札格洛斯山脈、伊朗與巴基斯坦南岸外海的莫克蘭海溝`,text:`阿拉伯板塊向東北推擠歐亞板塊：在伊朗西南側，兩塊大陸相撞，擠出札格洛斯山脈；再往東南到伊朗、巴基斯坦南岸外海，阿拉伯板塊的海底則擠到歐亞板塊下方（隱沒）。這一帶地震很多。`},{k:`conv`,at:[[5,36.5],[15,38],[24,35.5],[33,36]],sk:`coll`,title:`地中海一帶`,plates:`非洲板塊 → 歐亞板塊`,land:`阿爾卑斯山脈、亞特拉斯山脈、義大利的維蘇威火山`,text:`非洲板塊向北擠壓歐亞板塊，形成阿爾卑斯山脈、亞特拉斯山脈等高山；義大利、希臘一帶多火山、多地震。`},{k:`conv`,sk:`conv`,at:[[142,-3],[150,-6],[136,-.6]],title:`新幾內亞北方`,plates:`太平洋板塊（隱沒到下方）→ 印澳板塊（在上）`,land:`新幾內亞北岸外海`,text:`太平洋板塊在這裡擠到印澳板塊下方（隱沒），三角形朝南。`},{k:`conv`,sk:`conv`,at:[[160,-9],[168,-16],[-175,-22],[-177,-30]],title:`索羅門群島到東加一帶`,plates:`西段（索羅門、萬那杜）：印澳板塊（隱沒到下方）→ 太平洋板塊（在上）；東段（東加、克馬德克）：太平洋板塊（隱沒到下方）→ 印澳板塊（在上）`,land:`萬那杜海溝、東加海溝、克馬德克海溝、一串火山島`,text:`這一帶兩段的方向相反：索羅門群島、萬那杜是印澳板塊擠到太平洋板塊下方；東加、克馬德克則是太平洋板塊向西擠到印澳板塊下方。看三角形朝哪一邊就分得出來。`},{k:`conv`,sk:`conv`,at:[[176,-39],[164,-50],[160,-56]],title:`紐西蘭`,plates:`北島東方外海：太平洋板塊（隱沒到下方）→ 印澳板塊（在上）；南端西南外海：印澳板塊（隱沒到下方）→ 太平洋板塊（在上）`,land:`紐西蘭（北島多火山）`,text:`紐西蘭位在太平洋板塊與印澳板塊的交界，兩端方向相反：北島東方外海是太平洋板塊向西擠到北島下方，南島西南端外海則是印澳板塊擠到太平洋板塊下方。北島多火山，也常有地震。`},{k:`conv`,sk:`conv`,at:[[-27,-57],[-26,-60]],title:`南桑威奇群島（蘇格夏板塊東緣）`,plates:`南美板塊的海底（隱沒到下方）→ 蘇格夏板塊（又譯斯科細亞板塊，在上）`,land:`南桑威奇海溝、火山島`,text:`大西洋南部的海底向西擠到蘇格夏板塊下方。`},{k:`div`,sk:`div`,at:[[-29,45],[-20,64],[-12,72]],title:`大西洋中洋脊（北段）`,plates:`北美板塊 ↔ 歐亞板塊`,land:`大西洋中洋脊、冰島`,text:`兩個板塊在這裡互相分開。地底的岩漿往上湧出，冷卻後變成新的海底，堆成大西洋中間一條長長的海底山脈。冰島就是中洋脊露出海面的地方。`},{k:`div`,sk:`div`,at:[[-45,22],[-38,32]],title:`大西洋中洋脊`,plates:`北美板塊 ↔ 非洲板塊`,land:`大西洋中洋脊`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底，大西洋慢慢變寬。`},{k:`div`,sk:`div`,at:[[-14,-20],[-13,-40],[-20,-2]],title:`大西洋中洋脊（南段）`,plates:`南美板塊 ↔ 非洲板塊`,land:`大西洋中洋脊`,text:`南美洲和非洲原本連在一起；這裡一直在張裂，岩漿湧出形成新的海底，大西洋才慢慢變寬。`},{k:`div`,at:[[36,1],[34,-8],[40,9]],sk:`rift`,title:`東非大裂谷`,plates:`非洲板塊內部（還沒有完全裂成兩塊）`,land:`東非大裂谷、東非高原、谷地裡的湖泊`,text:`非洲大陸東部正被拉開，地面陷落成長長的谷地，就是東非大裂谷；旁邊有火山和高原。`},{k:`div`,at:[[38.5,20],[46,12.5],[55,14]],sk:`rift`,title:`紅海與亞丁灣`,plates:`非洲板塊 ↔ 阿拉伯板塊`,land:`紅海、亞丁灣`,text:`阿拉伯板塊和非洲板塊互相分開，中間陷落、海水進來，形成狹長的紅海。`},{k:`div`,sk:`div`,at:[[-112,-20],[-112,-31.8],[-106,-4]],title:`東太平洋的中洋脊`,plates:`太平洋板塊 ↔ 納茲卡板塊`,land:`東太平洋的海底山脈（中洋脊）`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底。`},{k:`div`,sk:`div`,at:[[-104,10]],title:`東太平洋的中洋脊（北段）`,plates:`太平洋板塊 ↔ 科克斯板塊`,land:`東太平洋的海底山脈（中洋脊）`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底。`},{k:`div`,sk:`div`,at:[[-92,1.5]],title:`科克斯板塊與納茲卡板塊之間`,plates:`科克斯板塊 ↔ 納茲卡板塊`,land:`加拉巴哥群島附近的海底`,text:`兩個板塊在這裡互相分開。`},{k:`div`,sk:`div`,at:[[-95,-38],[-80,-44]],title:`納茲卡板塊南緣`,plates:`納茲卡板塊 ↔ 南極板塊`,land:`—`,text:`兩個板塊在這裡互相分開。`},{k:`div`,sk:`div`,at:[[-140,-58],[-170,-63],[-118,-52]],title:`太平洋南部的中洋脊`,plates:`太平洋板塊 ↔ 南極板塊`,land:`—`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底。`},{k:`div`,sk:`div`,at:[[66,-6],[60,6],[68,-20]],title:`印度洋中間的中洋脊`,plates:`非洲板塊 ↔ 印澳板塊`,land:`印度洋的海底山脈（中洋脊）`,text:`兩個板塊在這裡互相分開，岩漿湧出形成新的海底。`},{k:`div`,sk:`div`,at:[[40,-40],[55,-30],[22,-50]],title:`印度洋西南的中洋脊`,plates:`非洲板塊 ↔ 南極板塊`,land:`—`,text:`兩個板塊在這裡互相分開。`},{k:`div`,sk:`div`,at:[[100,-46],[125,-50],[82,-38],[145,-58]],title:`印度洋東南的中洋脊`,plates:`印澳板塊 ↔ 南極板塊`,land:`—`,text:`兩個板塊在這裡互相分開。`},{k:`div`,sk:`div`,at:[[0,-54],[-15,-57]],title:`大西洋南端`,plates:`南美板塊、非洲板塊、南極板塊交會的一帶`,land:`—`,text:`幾個板塊在這裡互相分開。`},{k:`div`,at:[[-110,25],[-108,22]],title:`加利福尼亞灣`,plates:`太平洋板塊 ↔ 北美板塊`,land:`加利福尼亞灣、下加利福尼亞半島`,text:`太平洋板塊和北美板塊在這裡一邊分開、一邊水平錯開，所以張裂（分離）的藍色短線和錯動（轉形）的黑線一段一段交替。`},{k:`conv`,sk:`conv`,at:[[-102,17],[-97,16]],title:`墨西哥西南岸：中美洲海溝北段`,plates:`科克斯板塊（隱沒到下方）→ 北美板塊（在上）`,land:`中美洲海溝、墨西哥南部的山地與火山`,text:`科克斯板塊向東北擠到北美板塊下方（隱沒），在墨西哥南岸外海形成很深的海溝；墨西哥南部因此有高山、火山，也常有地震。`},{k:`off`,at:[[-18,37],[-10,36.5],[-26,38.5]],title:`亞速群島到直布羅陀`,plates:`非洲板塊 ↔ 歐亞板塊`,land:`亞速群島、直布羅陀海峽以西的大西洋海底`,text:`這條交界從大西洋中洋脊上的亞速群島，往東延伸到直布羅陀海峽西方的外海。`},{k:`off`,at:[[-80,18.5],[-70,20],[-88,15.5]],title:`加勒比板塊北緣`,plates:`北美板塊 ↔ 加勒比板塊`,land:`大安地列斯群島北側的海底`,text:``},{k:`off`,at:[[-50,-53.5],[-60,-54.5]],title:`蘇格夏板塊北緣`,plates:`南美板塊 ↔ 蘇格夏板塊（又譯斯科細亞板塊）`,land:`火地島以東的海底`,text:``},{k:`off`,at:[[-121,36],[-117,33]],title:`聖安德里斯斷層（美國加州）`,plates:`太平洋板塊 ↔ 北美板塊`,land:`聖安德里斯斷層`,text:`加州因此常有地震。`},{k:`off`,at:[[35.5,32]],title:`死海一帶`,plates:`非洲板塊 ↔ 阿拉伯板塊`,land:`死海`,text:``},{k:`conv`,at:[[142.6,51.5],[140.5,45.5],[138.3,38.5]],title:`庫頁島到日本中部`,plates:`歐亞板塊 ／ 北美板塊`,land:`庫頁島、日本海東緣、日本本州中部`,text:`歐亞板塊和北美板塊在這裡互相擠壓。`},{k:`off`,at:[[-53,15]],title:`小安地列斯以東到大西洋中洋脊`,plates:`北美板塊 ↔ 南美板塊`,land:`小安地列斯群島東方的大西洋海底`,text:`北美板塊和南美板塊的交界在這一帶不明顯，是一條很寬的地帶。`},{k:`off`,at:[[-65,10.5],[-69.5,12]],title:`加勒比板塊南緣（委內瑞拉北岸）`,plates:`加勒比板塊 ↔ 南美板塊`,land:`委內瑞拉北部沿岸`,text:`加勒比板塊和南美板塊沿著委內瑞拉北部的海岸水平錯開。`},{k:`off`,at:[[-50,-60],[-40,-60],[-60,-59.3],[-27,-60.6]],title:`蘇格夏板塊南緣`,plates:`蘇格夏板塊（又譯斯科細亞板塊） ↔ 南極板塊`,land:`南奧克尼群島北側的海底`,text:`蘇格夏板塊和南極板塊在這裡水平錯開。`},{k:`conv`,sk:`conv`,at:[[-79.3,3.5]],title:`哥倫比亞西岸外海`,plates:`納茲卡板塊（隱沒到下方）→ 南美板塊（在上）`,land:`哥倫比亞、厄瓜多西岸外海的海溝`,text:`納茲卡板塊在哥倫比亞外海向東隱沒到南美板塊下面，1906年這裡發生過規模8.8的大地震。`},{k:`conv`,at:[[-80.3,7.2]],title:`巴拿馬南方外海`,plates:`納茲卡板塊 → 加勒比板塊（在上）`,land:`巴拿馬南方外海`,text:`納茲卡板塊和加勒比板塊在這裡互相擠壓。`},{k:`conv`,at:[[-74,11.5],[-77.3,8.3]],title:`加勒比板塊南緣（哥倫比亞北方）`,plates:`加勒比板塊 → 南美板塊（在上）`,land:`哥倫比亞北方的加勒比海`,text:`加勒比板塊和南美板塊在這裡互相擠壓。`},{k:`conv`,at:[[121.8,19.5]],title:`臺灣南端到呂宋島東側`,plates:`歐亞板塊 ／ 菲律賓海板塊`,land:`巴士海峽、呂宋島東側外海`,text:`這一段從臺灣南端往南，經過巴士海峽到呂宋島東側外海，也是歐亞板塊和菲律賓海板塊的交界。`},{k:`conv`,sk:`conv`,at:[[134.5,32.6],[137.8,34]],title:`日本西南方外海`,plates:`菲律賓海板塊（隱沒到下方）→ 歐亞板塊（在上）`,land:`日本本州、四國、九⁠州南方外海`,text:`菲律賓海板塊在這裡擠到歐亞板塊下方（隱沒）。`},{k:`off`,at:[[-133,53.5],[-137.5,58.3]],title:`北美洲西北岸：海達群島外海`,plates:`太平洋板塊 ↔ 北美板塊`,land:`海達群島西側外海、阿拉斯加東南部沿岸`,text:``}];({...Object.fromEntries(gs.filter(e=>e.sk===`conv`||e.sk===`div`).map(e=>[e.title,e.sk]))});var _s={disabled:{},noTeethOk:{14:`哈馬赫拉到新幾內亞鳥頭半島北方`,18:`地中海一帶`,44:`庫頁島到日本中部`,49:`巴拿馬南方外海`,51:`臺灣南端到呂宋島東側`},segs:{0:30,33:30,48:29,184:31,353:32,528:32,355:32,42:29,218:29,85:24,86:25,88:25,90:25,254:35,256:35,482:34,290:33,292:33,536:26,50:49,414:17,443:16,448:19,563:0,567:48,569:50,16:-1,18:-1,279:-1,284:-1,286:-1,288:-1,461:-1,549:-1,560:-1},boxes:{0:[[-90,-60,-46,5]],1:[[-80,-70,-52.2,-45.75]],2:[[-100,-82.62,5,20]],3:[[-66,-55,9,21]],4:[[-180,-145.55,45,65],[160,180,45,65]],5:[[-131.5,-123,39,52]],6:[[141.6,164.2,34.25,44],[144,164.2,44,60]],7:[[139.4,150,9,34.2]],8:[[120,133,22,31]],9:[[118,122,21.91,26]],10:[[120,130,0,16.2]],11:[[90,121,-15,12]],13:[[133.3,140,5.95,12]],14:[[127.5,132.21,-.5,3.62]],16:[[66.66,100,15,42]],17:[[35,65.1,20,42]],15:[[165,176,-47,-41.5]],19:[[132.15,143.3,-3.2,.5]],20:[[155,180,-40,-5],[-180,-170,-40,-5]],21:[[160,180,-50,-34]],39:[[-30,-8,34,41]],40:[[-95,-60,14,22]],41:[[-75,-25,-56.5,-50]],42:[[-124.45,-114,31.5,40.6]],43:[[30,40,26,36.3]],44:[[137,145,35.05,55]],45:[[-60,-44.5,13,18.5]],46:[[-71.5,-58.5,9.3,13.8]],47:[[-70,-19,-62,-57.25]],48:[[-80,-76,-5,7.2]],49:[[-82.62,-78.02,6.5,7.6]],50:[[-78.05,-70.9,7.07,14]],51:[[120.5,124,16.21,21.89]],52:[[132.5,138.72,30,35.1]],53:[[-141,-130.5,51.4,61]]}},vs=[{n:`歐亞板塊`,at:[88,52],pr:1,big:1},{n:`歐亞板塊`,at:[112,30],pr:3,big:1},{n:`歐亞板塊`,at:[26,52],pr:4,big:1},{n:`太平洋板塊`,at:[-150,8],pr:1,big:1},{n:`太平洋板塊`,at:[168,30],pr:2,big:1},{n:`太平洋板塊`,at:[-128,-32],pr:4,big:1},{n:`北美板塊`,at:[-100,50],pr:1,big:1},{n:`北美板塊`,at:[-55,33],pr:4,big:1},{n:`南美板塊`,at:[-52,-9],pr:1,big:1},{n:`南美板塊`,at:[-32,-30],pr:4,big:1},{n:`非洲板塊`,at:[18,4],pr:1,big:1},{n:`非洲板塊`,at:[2,-32],pr:4,big:1},{n:`印澳板塊`,at:[88,-22],pr:1,big:1},{n:`印澳板塊`,at:[134,-25],pr:2,big:1},{n:`印澳板塊`,at:[78,12],pr:3,big:1},{n:`南極板塊`,at:[60,-74],pr:1,big:1},{n:`南極板塊`,at:[-120,-70],pr:2,big:1},{n:`南極板塊`,at:[140,-75],pr:3,big:1},{n:`菲律賓海板塊`,at:[135,19],pr:1},{n:`納茲卡板塊`,at:[-94,-20],pr:1},{n:`科克斯板塊`,at:[-94.5,7],pr:1},{n:`加勒比板塊`,at:[-72,16.5],pr:1},{n:`阿拉伯板塊`,at:[49.5,20.5],pr:1},{n:`蘇格夏板塊`,at:[-51.5,-57],pr:1}],ys=[{n:`北美板塊`,at:[-99,50],pr:5,big:1},{n:`北美板塊`,at:[-97,50],pr:6,big:1},{n:`北美板塊`,at:[-96,50],pr:7,big:1},{n:`北美板塊`,at:[-93,50],pr:8,big:1},{n:`北美板塊`,at:[-90,49],pr:9,big:1},{n:`北美板塊`,at:[-82,56],pr:10,big:1},{n:`南美板塊`,at:[-51,-9],pr:5,big:1},{n:`南美板塊`,at:[-50,-8],pr:6,big:1},{n:`南美板塊`,at:[-45,-9],pr:7,big:1},{n:`南美板塊`,at:[-45,-20],pr:8,big:1},{n:`非洲板塊`,at:[18,5],pr:5,big:1},{n:`非洲板塊`,at:[18,6],pr:6,big:1},{n:`非洲板塊`,at:[16,6],pr:7,big:1},{n:`非洲板塊`,at:[15,5],pr:8,big:1},{n:`非洲板塊`,at:[15,7],pr:9,big:1},{n:`非洲板塊`,at:[14,7],pr:10,big:1},{n:`非洲板塊`,at:[14,11],pr:11,big:1},{n:`非洲板塊`,at:[13,11],pr:12,big:1},{n:`非洲板塊`,at:[3,9],pr:13,big:1},{n:`非洲板塊`,at:[4,21],pr:14,big:1},{n:`印澳板塊`,at:[89,-22],pr:5,big:1},{n:`印澳板塊`,at:[90,-21],pr:6,big:1},{n:`印澳板塊`,at:[90,-20],pr:7,big:1},{n:`印澳板塊`,at:[93,-21],pr:8,big:1},{n:`印澳板塊`,at:[94,-20],pr:9,big:1},{n:`印澳板塊`,at:[95,-19],pr:10,big:1}],bs={蘇格夏板塊:{full:`蘇格夏板塊（又譯斯科細亞板塊）`}},xs=[{below:1.5,maxPr:1},{below:2.5,maxPr:2}];function Ss(e){let t=xs.find(t=>e<t.below);return vs.filter(e=>!t||e.pr<=t.maxPr)}var Cs=[...new Set(vs.map(e=>e.n))];function ws(e){let t=e;if(!t||!Array.isArray(t.segments)||!Array.isArray(t.arrows))throw Error(`板塊邊界資料格式不對`);let n=t.segments.map(e=>{if(![`conv`,`div`,`trans`].includes(e.t)||!Array.isArray(e.p)||e.p.length<2)throw Error(`板塊邊界第${e.id}段格式不對`);let t=e.side??null;if(t!==`L`&&t!==`R`&&t!==null)throw Error(`板塊邊界第${e.id}段的齒向不對`);return t===e.side?e:{...e,side:t}}),r=Array.isArray(t.arrowInfo)?t.arrowInfo:[];return{version:t.version??1,segments:n,arrows:t.arrows,arrowInfo:r}}function Ts(e){return e.t===`conv`?`conv`:e.t===`trans`?`off`:`div`}var Es=Math.PI/180;function Ds(e,t){let n=Math.cos(t*Es);return[n*Math.cos(e*Es),n*Math.sin(e*Es),Math.sin(t*Es)]}function Os(e,t,n={}){let r=n.disabled??{},i=n.boxes??{},a=n.noTeethOk,o=new Map;for(let e of[`conv`,`div`,`off`]){let n=[];t.forEach((t,i)=>{if(!(t.k!==e||i in r))for(let[e,r]of t.at)n.push(...Ds(e,r),i)}),o.set(e,Float64Array.from(n))}let s=(e,t,n)=>{let r=i[e];return!r||r.some(([e,r,i,a])=>t>=e&&t<=r&&n>=i&&n<=a)},c=Math.cos(13*Es);return e.map(e=>{let t=o.get(Ts(e)),r=new Int16Array(e.p.length).fill(-1);if(e.name)return r;let i=e.id===void 0?void 0:n.segs?.[e.id];if(i!==void 0)return r.fill(i);let l=a!==void 0&&e.t===`conv`&&`side`in e&&e.side===null;for(let n=0;n<e.p.length;n++){let i=e.p[n][0],o=e.p[n][1],u=i*Es,d=o*Es,f=Math.cos(d),p=f*Math.cos(u),m=f*Math.sin(u),h=Math.sin(d),g=c,_=-1;for(let e=0;e<t.length;e+=4){let n=p*t[e]+m*t[e+1]+h*t[e+2];n>g&&s(t[e+3],i,o)&&(!l||t[e+3]in a)&&(g=n,_=t[e+3])}r[n]=_}return r})}function ks(e){return Os(e,gs,_s)}function As(e,t,n){let[r,i,a]=Ds(t[0],t[1]),o=null;if(e.forEach((e,t)=>{e.t===n&&e.p.forEach(([e,n],s)=>{let[c,l,u]=Ds(e,n),d=1-(c*r+l*i+u*a);(!o||d<o.d)&&(o={index:t,vertex:s,d})})}),!o)return null;let s=o;return{index:s.index,vertex:s.vertex}}function js(e,t){return`bnd:${e}:${t}`}function Ms(e){return`plate:${Cs.indexOf(e)}`}function Ns(e){return`schem:${e}`}function Ps(e){if(!e)return null;let t=/^bnd:(\d+):(-1|\d+)$/.exec(e);if(t)return{kind:`bnd`,seg:Number(t[1]),anchor:Number(t[2])};if(t=/^plate:(\d+)$/.exec(e),t){let e=Cs[Number(t[1])];return e?{kind:`plate`,name:e}:null}return t=/^schem:([a-z]+)$/.exec(e),t?{kind:`schem`,key:t[1]}:null}var Fs={new:`#5a3212`,old:`#e05fb0`},Is=`#e05fb0`,Ls={new:.42,old:.38},Rs=`rgba(255,255,255,0.95)`,zs={new:`新褶曲（褶皺）山脈`,old:`古褶曲（褶皺）山脈`},Bs={rocky:{name:`洛磯山脈`,kind:`new`,pref:`RLAB`},andes:{name:`安地斯山脈`,kind:`new`,pref:`RLAB`,at:.55},alps:{name:`阿爾卑斯山脈`,kind:`new`,pref:`ALBR`},atlas:{name:`亞特拉斯山脈`,kind:`new`,pref:`BALR`},caucasus:{name:`高加索山脈`,kind:`new`,pref:`ARBL`},himalaya:{name:`喜馬拉雅山脈`,kind:`new`,pref:`ABRL`},zagros:{name:`札格洛斯山脈`,kind:`new`,pref:`BLRA`},coast:{name:`海岸山脈`,kind:`new`,pref:`LBRA`,cardName:`海岸山脈（北美洲）`,note:`這座山脈在北美洲西岸，和臺灣東部的海岸山脈同名，但不是同一座。`},pyrenees:{name:`庇里牛斯山脈`,kind:`new`,pref:`BALR`},carpathian:{name:`喀爾巴阡山脈`,kind:`new`,pref:`RABL`},hindukush:{name:`興都庫什山脈`,kind:`new`,pref:`ALBR`},appalachian:{name:`阿帕拉契山脈`,kind:`old`,pref:`LRAB`},britain:{name:`本寧山脈`,kind:`old`,pref:`LRAB`},scandinavia:{name:`斯堪地那維亞山脈`,kind:`old`,pref:`LRAB`},ural:{name:`烏拉爾山脈`,kind:`old`,pref:`RLAB`},drakensberg:{name:`龍山山脈`,kind:`old`,pref:`RBAL`,tagline:`龍山山脈是南部非洲高原邊緣的【大斷崖】，岩層受到侵蝕，形成陡峭的山壁。`,note:`這裡把龍山山脈和古褶曲山脈放在一起介紹，但它的成因不同：約1.8億年前噴出的熔岩一層層堆疊，形成超過1,000公尺厚的玄武岩，蓋在砂岩上，後來才受到侵蝕。`,basis:`龍山山脈的岩層與大斷崖依聯合國教科文組織世界遺產中心〈Maloti-Drakensberg Park〉；玄武岩的厚度與年代、斷崖受侵蝕形成，依 Catuneanu 等（2005）、Moore 與 Blenkinsop（2006）、美國地質學會《GSA Today》（2024）。`},"great-dividing":{name:`大分水嶺`,kind:`old`,pref:`LRAB`,tagline:`大分水嶺由澳大利亞東部的高地【抬升】形成，隔開往西、往北流的河川和流向太平洋的河川。`,note:`這裡把大分水嶺和古褶曲山脈放在一起介紹。澳大利亞東部有些岩層，很久以前就被擠壓、彎曲成褶曲；山脈現在的高度，則是很久以後才抬升形成的。`,more:`大分水嶺抬升的時間是古近紀和新近紀。`,basis:`大分水嶺的成因與抬升時間依澳大利亞地球科學局〈The long history of Australian landforms〉；澳大利亞東部岩層褶曲的年代依新南威爾斯州地質調查所〈Statewide tectonics〉。`}},Vs=Object.keys(Bs),Hs=e=>Array.isArray(e)&&e.length===2&&e.every(e=>typeof e==`number`&&Number.isFinite(e));function Us(e){let t=e;if(!t||t.version!==1||!Array.isArray(t.chains)||!Array.isArray(t.cratons))throw Error(`褶曲資料格式不對`);return{version:1,chains:t.chains.map(e=>{if(typeof e?.id!=`string`||typeof e.name!=`string`||e.kind!==`new`&&e.kind!==`old`||!Array.isArray(e.pts)||!e.pts.every(Hs))throw Error(`褶曲資料的山脈格式不對`);return{id:e.id,name:e.name,kind:e.kind,...typeof e.minz==`number`?{minz:e.minz}:{},pts:e.pts.map(e=>[e[0],e[1]])}}),cratons:t.cratons}}function Ws(e,t=.5){let n=[];return e.forEach((r,i)=>{if(i>0){let[a,o]=e[i-1],[s,c]=r,l=Math.max(1,Math.ceil(Math.max(Math.abs(s-a),Math.abs(c-o))/t));for(let e=1;e<l;e++)n.push([a+(s-a)*e/l,o+(c-o)*e/l])}n.push([r[0],r[1]])}),n}var Gs=e=>`fold:${e}`,Ks=e=>`foldl:${e}`;function qs(e){let t=/^fold:([a-z-]+)$/.exec(e??``);return t&&Bs[t[1]]?t[1]:null}function Js(e){let t=/^foldl:([a-z-]+)$/.exec(e??``);return t&&Bs[t[1]]?t[1]:null}function Ys(e,t,n=1){let r=t?e/1.3:e,i=Math.log2(Math.max(1,r)),a=Math.min(9,5.4+1.2*i)*n;return{hw:a,h:a*1.5,w:Math.min(2.6,1.7+.3*i)*n,sp:2*a+7.5*n}}var Xs=(e,t)=>!(e.minz&&t<e.minz);function Zs(e,t,n,r){let i=[];for(let a of e){let e=a.xy.length/2;if(e<2)continue;let o=[0];for(let t=1;t<e;t++)o.push(o[t-1]+Math.hypot(a.xy[2*t]-a.xy[2*t-2],a.xy[2*t+1]-a.xy[2*t-1]));let s=o[e-1],c=s<t.sp*.75?1:Math.round(s/t.sp)+1,l=0;for(let t=0;t<c;t++){let u=c===1?s/2:s*t/(c-1);for(;l<e-2&&o[l+1]<u;)l++;let d=o[l+1]>o[l]?(u-o[l])/(o[l+1]-o[l]):0,f=(e,t,n)=>e[t*l+n]+(e[t*(l+1)+n]-e[t*l+n])*d,p=f(a.xy,2,0),m=f(a.xy,2,1),h=f(a.a,1,0);h>.15&&p>-20&&m>-20&&p<n+20&&m<r+20&&i.push({x:p,y:m,a:h,lon:f(a.ll,2,0),lat:f(a.ll,2,1)})}}return i}function Qs(e,t){return{l:e.x-t.hw-2,t:e.y-t.h*.6-2,r:e.x+t.hw+2,b:e.y+t.h*.45+2}}var $s=(e,t)=>!(e.r<t.l||e.l>t.r||e.b<t.t||e.t>t.b);function ec(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s||1,l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-n-o*l,t-r-s*l)}function tc(e,t,n){let r=Qs(e,t),i=[[e.x,e.y],[r.l+2,r.t+2],[r.r-2,r.t+2],[r.l+2,r.b-2],[r.r-2,r.b-2],[e.x,r.t+2]];for(let r of n){let n=r[4],a=Math.min(r[0],r[2])-n-t.hw,o=Math.max(r[0],r[2])+n+t.hw;if(!(e.x<a||e.x>o)){for(let[e,t]of i)if(ec(e,t,r[0],r[1],r[2],r[3])<n)return!0}}return!1}function nc(e){let t=e=>(Math.round(e*100)/100).toString(),n=-e.h*.6,r=e.h*.4;return{outline:`M${t(-e.hw)} ${t(r)}L0 ${t(n)}L${t(e.hw)} ${t(r)}M0 ${t(n)}L${t(e.hw*.18)} ${t(r)}`,fill:`M0 ${t(n)}L${t(e.hw)} ${t(r)}L${t(e.hw*.18)} ${t(r)}Z`}}function rc(e,t,n,r,i,a,o,s,c){if(e.length===0)return null;let l=Math.min(e.length-1,Math.floor((e.length-1)*a+.5)),u=e.map(e=>e.x),d=e.map(e=>e.y),f=Math.min(...u),p=Math.max(...u),m=Math.min(...d),h=Math.max(...d),g=(f+p)/2,_=(m+h)/2,v=e.map((e,t)=>({i:t,d:Math.abs(t-l)})).sort((e,t)=>e.d-t.d).map(e=>e.i),y=(t,n)=>{let r=0,i=1/0;return e.forEach((e,a)=>{let o=Math.hypot(e.x-t,e.y-n);o<i&&(i=o,r=a)}),r},b={R:v.map(r=>[e[r].x+t.hw+6+n/2,e[r].y,r]).concat([[p+t.hw+6+n/2,_,-1]]),L:v.map(r=>[e[r].x-t.hw-6-n/2,e[r].y,r]).concat([[f-t.hw-6-n/2,_,-1]]),A:[[g,m-t.h*.6-5-r/2,-1],[e[0].x,e[0].y-t.h*.6-5-r/2,0]],B:[[g,h+t.h*.4+5+r/2,-1],[e[e.length-1].x,e[e.length-1].y+t.h*.4+5+r/2,e.length-1]]};for(let e of i)for(let[t,i,a]of b[e]??[]){let e={l:t-n/2,t:i-r/2,r:t+n/2,b:i+r/2};if(!(e.l<2||e.r>s-2||e.t<2||e.b>c-2)&&!o.some(t=>$s(e,t)))return{x:t,y:i,box:e,sym:a>=0?a:y(t,i)}}return null}var ic=e=>e<1.6?12.5:14;function ac(e,t,n){let r=n?ic(t)*1.25:ic(t);return{w:[...e].length*(r+1)+8,h:r*1.25+4}}function oc(e){let t=new Set(Object.values(Bs).map(e=>e.name));return e.filter(e=>e.id.startsWith(`terrain.`)&&t.has(e.name)).map(e=>e.id)}function sc(e){return e.length===0?``:`${e.map(e=>`[data-plt-fold] .de-pn[data-pn="${e}"]`).join(`,
`)} {\n  visibility: hidden !important;\n}\n`}var cc=`新褶曲山脈是年代較近、由板塊互相擠壓把地層推高形成的山脈，例如喜馬拉雅山脈，山勢多半高聳。`,lc=`古褶曲山脈也是板塊互相擠壓形成的，但年代久遠，經過長期侵蝕，山勢多半較低緩。`,uc=lc.replace(`較低緩。`,`較低緩，例如阿帕拉契山脈。`),dc=`地層在造山運動中被擠壓、彎曲成褶曲，隆起形成的山脈叫做褶曲山脈，例如喜馬拉雅山脈、阿爾卑斯山脈。`,fc=cc.replace(`新褶曲山脈`,`【新褶曲山脈】`),pc=lc.replace(`古褶曲山脈`,`【古褶曲山脈】`),mc=dc.replace(`彎曲成褶曲`,`彎曲成【褶曲】`),hc=cc.replace(`新褶曲山脈`,`新褶曲（褶皺）山脈`),gc=`褶曲與陸塊`,_c=[`新褶曲（褶皺）山脈：年代近、多半高聳`,`古褶曲（褶皺）山脈：年代久、多半低緩`];function vc(){return{explore:[{title:gc,tag:`延伸`,conclusion:hc,points:[uc,dc,Vc]}],lecture:[{title:gc,points:[..._c,Gc]}]}}var yc=`山脈符號的位置：在 Natural Earth 的山脈範圍內，沿 NOAA ETOPO 2022 高程算出的主要山脊排列。`,bc=`山脈符號的位置：沿 NOAA ETOPO 2022 高程算出的主要山脊排列；範圍取泰恩河谷到峰區之間高度200公尺以上的地方。`,xc=`名稱依國家教育研究院樂詞網外國地名譯名。`,Sc=`名稱依國家教育研究院樂詞網外國地名譯名（譯名寫「阿爾卑斯山」，本站依綿延分布的山寫「山脈」）。`,Cc=`說明句依教育部《重編國語辭典修訂本》「褶曲山脈」詞條改寫；新、古褶曲山脈的年代與高低依美國國家公園署〈Collisional Mountain Ranges〉與國家地理學會〈Fold Mountain〉。`,wc={atlas:`分類依 Teixell 等（2007）〈Geodinámica de las Cordilleras del Alto y Medio Atlas〉，《Revista de la Sociedad Geológica de España》20。`,coast:`分類依美國地質調查所 Open-File Report 94-21。`,pyrenees:`分類依 Bosch 等（2016）〈Timing of Eocene–Miocene thrust activity in the Western Axial Zone and Chaînons Béarnais (west-central Pyrenees)〉，《Comptes Rendus Geoscience》348。`,carpathian:`分類依 Oszczypko 與 Ślączka（1989）〈The evolution of the Miocene basin in the Polish Outer Carpathians and their foreland〉，《Geologica Carpathica》40。`,hindukush:`分類依美國地質調查所2015年興都庫什地震（規模7.5）事件頁的構造說明。`,zagros:`分類依美國地質調查所〈Seismicity of the Earth 1900–2010, Middle East and Vicinity〉。`,scandinavia:`分類依 Gee 等（2008）〈From the Early Paleozoic Platforms of Baltica and Laurentia to the Caledonide Orogen of Scandinavia and Greenland〉，《Episodes》31。`};function Tc(e,t){let n=Bs[e];if(!n)return null;let r=n.kind===`new`;return{name:n.cardName??n.name,kicker:zs[n.kind],tagline:n.tagline??(r?fc:pc),...n.note?{body:n.note}:{},marked:!0,...t?{anchor:t}:{},extra:{title:`延伸說明`,items:n.more?[mc,n.more]:[mc]},notes:{summary:`資料說明`,lines:[Cc,e===`britain`?bc:yc,...wc[e]?[wc[e]]:[],...n.basis?[n.basis]:[],e===`alps`?Sc:xc]}}}var Ec={color:`rgb(150, 98, 38)`,opacity:.4},Dc={color:`#fff4de`,opacity:.42,width:3},Oc={color:`#5c3a12`,opacity:.92,width:1.3},kc=1.25,Ac={labrador:{name:`拉布拉多高原`,pref:`RLBA`},brazil:{name:`巴西高原`,pref:`RBLA`},arabia:{name:`阿拉伯高原`,pref:`RLBA`},deccan:{name:`德干高原`,pref:`RLBA`},wplateau:{name:`西部高原`,pref:`RLBA`}},jc=Object.keys(Ac),Mc=e=>`crat:${e}`,Nc=e=>`cratl:${e}`;function Pc(e){let t=/^crat:([a-z]+)$/.exec(e??``);return t&&Ac[t[1]]?t[1]:null}function Fc(e){let t=/^cratl:([a-z]+)$/.exec(e??``);return t&&Ac[t[1]]?t[1]:null}function Ic(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function Lc(e,t,n){for(let r of e)for(let e of r.polys){let[i,...a]=e;if(i&&Ic(t,n,i)&&!a.some(e=>Ic(t,n,e)))return r.id}return null}var Rc=e=>e<1.6?12:13.5;function zc(e,t,n){let r=Rc(t)*(n?kc:1);return{w:[...e].length*(r+2)+12,h:r+8}}function Bc(e,t,n,r,i,a,o){let s={R:[e.x+9+t/2,e.y],L:[e.x-9-t/2,e.y],B:[e.x,e.y+9+n/2],A:[e.x,e.y-9-n/2]},c=[[e.x,e.y],...[...r].map(e=>s[e]).filter(Boolean)];for(let[e,r]of c){let s={l:e-t/2,t:r-n/2,r:e+t/2,b:r+n/2};if(!(s.l<2||s.r>a-2||s.t<2||s.b>o-2)&&!i.some(e=>$s(s,e)))return{x:e,y:r,box:s}}return null}var Vc=`古老陸塊的地質古老，其中有些地表平坦，例如德干高原、澳大利亞的西部高原。`,Hc={labrador:`拉布拉多高原一帶是【古老陸塊】，地質古老；東北部有高大崎嶇的山地。`,brazil:`巴西東部與東北部一帶是【古老陸塊】，地質古老。`,arabia:`阿拉伯半島西部一帶是【古老陸塊】，地質古老；西南部有高大崎嶇的山地。`,deccan:`德干高原是【古老陸塊】，地質古老、地表平坦。`,wplateau:`澳大利亞西部有【古老陸塊】，長期受到侵蝕，高原面大多平坦或緩緩起伏。`},Uc=`色塊是古老陸塊的地質範圍，不等於高原的範圍。`,Wc={name:`古老陸塊`,note:`古老陸塊的範圍，不等於高原的範圍`},Gc=`古老陸塊：地質古老，有些地表平坦`,Kc={labrador:`色塊涵蓋整個拉布拉多—魁北克半島，比拉布拉多高原的範圍大。`,brazil:`色塊偏巴西東部與東北部；巴西高原的西半部不在色塊內。`,arabia:`色塊在阿拉伯半島西部，半島中部在色塊東緣；半島東部不在色塊內。`,deccan:`色塊在印度半島南部，北到約北緯21度；納爾默達河以北不在色塊內。`,wplateau:`色塊在澳大利亞西部，東界約在東經127度；西部高原往東延伸到澳大利亞中部，那一帶不在色塊內。`},qc={labrador:[`Grenville Orogeny`,`Hudson Bay Terrane`,`Riviere-Arnauld Terrane`,`Southeast Churchill Province`,`Trans-Hudson Orogen`,`Ashuanipi Metasedimentary Belt`,`North Caribou Terrane`,`English River-Opinaca Metasedimentary Belt`,`Wawa-Abitibi Terrane`,`Quetico-Opatica Metasedimentary Belt`,`Cumberland Batholith-Torngat and Narsajuaq Arcs`,`Makkovik Orogen`,`Nain Province`,`Sugluk Terrane`,`Eastern Wabigoon Terrane`],brazil:[`Saõ Francisco Craton`,`Borborema Province`,`Parnaiba Block`,`Media Coreau Domain`],arabia:[`Asir Terrane`,`Afif Terrane`,`Ar Rayn Terrane`,`Al Madinah Terrane`,`Midyan Terrane`,`Ad Dawadimi Terrane`,`Ha'il Terrane`,`Jeddah Terrane`,`Hulayfah Terrane`],deccan:[`Eastern Dharwar Craton`,`Western Dharwar Craton`,`Chuddapah Basin`,`Closepet Batholith`],wplateau:[`Western Yilgarn Craton`,`Capricorn Orogen`,`Eastern Yilgarn Craton`,`Pilbara Craton`]},Jc=`古老陸塊範圍：改繪自 Hasterok, D. 等（2022）〈New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file〉（Version 1），Zenodo，https://doi.org/10.5281/zenodo.6586972 ，依 CC BY 4.0 授權（https://creativecommons.org/licenses/by/4.0/）使用。本站已選取部分地質區、合併、裁切到陸地範圍（拉布拉多一塊另以魁北克省、紐芬蘭與拉布拉多省的省界為西界與南界）、沿海岸往內縮約5公里並簡化。`,Yc={labrador:`東北部山地依加拿大國家公園署〈Torngat Mountains National Park〉。`,arabia:`西南部山地依美國地質調查所 Open-File Report 87-512。`},Xc={deccan:`名稱依國家教育研究院樂詞網外國地名譯名。`,labrador:`「拉布拉多」依國家教育研究院樂詞網外國地名譯名。`};function Zc(e){let t=Ac[e];return t?{name:t.name,kicker:`古老陸塊`,tagline:Hc[e],body:Uc,marked:!0,extra:{title:`延伸說明`,items:[Kc[e]]},notes:{summary:`資料說明`,lines:[...Yc[e]?[Yc[e]]:[],Jc,`選用的地質區（資料原名）：${qc[e].join(`、`)}。`,...Xc[e]?[Xc[e]]:[]]}}:null}function Qc(){let e=`M6 4l12-2 16 3 14 4-5 6-18 1-14-3z`;return`<path d="${e}" fill="${Ec.color}" fill-opacity="${Ec.opacity}" stroke="${Dc.color}" stroke-opacity="${Dc.opacity}" stroke-width="${Dc.width}" stroke-linejoin="round"/><path d="${e}" fill="none" stroke="${Oc.color}" stroke-opacity="${Oc.opacity}" stroke-width="${Oc.width}" stroke-linejoin="round"/>`}var $c=zs,el={new:`新褶曲山脈`,old:`古褶曲山脈`};function tl(e){let t=Ys(2.4,!1),{outline:n,fill:r}=nc(t);return[14,27,40].map(i=>`<g transform="translate(${i} 11)"><path d="${n}" fill="none" stroke="${Rs}" stroke-width="${(t.w+2.8).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"/><path d="${r}" fill="${Fs[e]}" opacity="${Ls[e]}"/><path d="${n}" fill="none" stroke="${Fs[e]}" stroke-width="${t.w.toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"/></g>`).join(``)}function nl(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`fvolc`)===`preview`}function rl(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`faults`)===`preview`}var il=1264,al=il,ol=847,sl=e=>Math.round(e*10)/10,cl={tl:[53.5,338.5],tr:[821.5,544],br:[821.5,801],bl:[52.5,596.5]},ll={tl:[821.5,544],tr:[1195.5,216.5],br:[1196,462.5],bl:[821.5,801]},ul=254,dl=794,fl=794,pl=26,ml=56,hl=9,gl=220,_l=47*Math.PI/180,vl=75;function yl(e,t){return(n,r)=>{let i=n/t,a=r/ul,o=e.tl[0]+(e.tr[0]-e.tl[0])*i,s=e.tl[1]+(e.tr[1]-e.tl[1])*i,c=e.bl[0]+(e.br[0]-e.bl[0])*i,l=e.bl[1]+(e.br[1]-e.bl[1])*i;return[o+(c-o)*a,s+(l-s)*a]}}function bl(e){let{LW:t,xt:n,map:r}=e,i=e.R||gl,a=e.dip||_l,o=e.tOver||ml,s=n-(e.lead||vl),c=s+i*Math.sin(a),l=pl+i*(1-Math.cos(a)),u=Math.tan(a),d=e=>e<=s?pl:e<=c?pl+i-Math.sqrt(i*i-(e-s)*(e-s)):l+(e-c)*u,f=e=>{if(e<=s)return 0;if(e<=c){let t=e-s;return t/Math.sqrt(i*i-t*t)}return u},p=[];for(let e=-30;e<=s;e+=20)p.push(e);for(let e=s;e<=c;e+=2)p.push(e);let m=c+(394-l)/u;for(let e=c;e<=m;e+=6)p.push(e);p.push(m);let h=p.map(e=>[e,d(e)]),g=e=>p.map(t=>{let n=f(t),r=Math.hypot(1,n);return[t-n/r*e,d(t)+1/r*e]}),_=g(ml),v=g(hl),y=e.tipW||20,b=d(n),x=t=>{let r=pl;if(t<n+y){let e=(t-n)/y;r=b+(pl-b)*(e*e*(3-2*e))}return e.arc&&(r-=e.arc.h*Math.exp(-(((t-e.arc.x)/e.arc.w)**2))),e.trough&&(r+=e.trough.h*Math.exp(-(((t-e.trough.x)/e.trough.w)**2))),r},S=[];for(let e=n;e<=t+30;e+=2)S.push(e);let C=S.map(e=>[e,x(e)]),w=e=>Math.min(pl+o,d(e)),T=S.map(e=>[e,w(e)]),E=S.map(t=>[t,Math.min(x(t)+hl+(e.arc?e.arc.h*.35*Math.exp(-(((t-e.arc.x)/e.arc.w)**2)):0),w(t))]),D=[];for(let e=-30;e<=t+30;e+=2)D.push(e);let ee=e=>e<n?d(e):x(e),O=D.map(e=>[e,ee(e)]),k=e=>e.map((e,t)=>{let n=r(e[0],e[1]);return(t?`L`:`M`)+sl(n[0])+` `+sl(n[1])}).join(``),A=(e,t)=>k(e.concat(t.slice().reverse()))+`Z`,j=e=>k(e);return{slabTop:d,xt:n,xe:c,ye:l,slab:A(h,_),slabCrust:A(h,v),slabEdgeTop:j(h),slabEdgeBot:j(_),slabCrustLine:j(v),over:A(C,T),overCrust:A(C,E),overEdgeTop:j(C),overEdgeBot:j(T.filter(e=>e[1]>=pl+o-.01)),water:k([[-30,-2],[t+30,-2]].concat(O.slice().reverse()))+`Z`,waterFloor:j(O),surf:x,slabMid:(e,t)=>[e,t].map(e=>{let t=c+(e-l)/u,n=u,i=Math.hypot(1,n);return r(t-n/i*ml/2,e+1/i*ml/2)})}}var xl=yl(cl,dl),Sl=e=>(e-cl.tl[0])/(cl.tr[0]-cl.tl[0])*dl,Cl=Sl(500),wl=Sl(600),Tl=bl({LW:dl,xt:Cl,map:xl}),El=yl(ll,fl),Dl={rt:.59,ra:.662},Ol=fl*Dl.rt,kl=fl*Dl.ra,Al=bl({LW:fl,xt:Ol,map:El,R:140,lead:70,dip:45*Math.PI/180,tOver:76,tipW:60,arc:{x:kl,h:13,w:22},trough:{x:fl*.95,h:7,w:16}}),jl=(e,t)=>{let n=(e.tr[0]-e.tl[0])/t,r=(e.tr[1]-e.tl[1])/t,i=(e.bl[0]-e.tl[0])/ul,a=(e.bl[1]-e.tl[1])/ul;return`matrix(${sl(n*1e3)/1e3} ${sl(r*1e3)/1e3} ${sl(i*1e3)/1e3} ${sl(a*1e3)/1e3} ${e.tl[0]} ${e.tl[1]})`},Ml=e=>`M${e.tl}L${e.tr}L${e.br}L${e.bl}Z`,Nl={front:{asth:[`#f5a04f`,`#ef8640`,`#e45a2e`],tan:`#c4b08b`,tanCr:`#a7926b`,grey:`#607581`,greyCr:`#4b5e6b`,water:[`#5592bd`,`#2c5c84`],waterTop:`#a8d2ee`,cone:`#8b8072`,coneLine:`#5e554a`},right:{asth:[`#c97636`,`#b9572a`,`#a2401f`],tan:`#8f8061`,tanCr:`#786a4f`,grey:`#465863`,greyCr:`#394853`,water:[`#2b4e70`,`#1f3b56`],waterTop:`#7fa9c9`,cone:`#6f6656`,coneLine:`#4a4339`}},Pl=`#262b30`;function Fl(e,t,n,r){let i=[];for(let a=0;a<=14;a++){let o=a/14;i.push(e(t+Math.sin(o*9)*1.2*(1-o),n+(r-n)*o))}return i.map((e,t)=>(t?`L`:`M`)+sl(e[0])+` `+sl(e[1])).join(``)}function Il(e,t,n){let r=[];for(let e=0;e<=20;e++){let n=e/20,i=t-30+25*n,a=pl-23*n**1.6;r.push([i,a])}r.push([t-1.5,5.5],[t+1.5,5.5]);for(let e=20;e>=0;e--){let n=e/20,i=t+30-25*n,a=pl-23*n**1.6;r.push([i,a])}r.push([t+30,30],[t-30,30]);let i=r.map((t,n)=>{let r=e(t[0],t[1]);return(n?`L`:`M`)+sl(r[0])+` `+sl(r[1])}).join(``)+`Z`,a=n(t)-4;return{cone:i,magma:Fl(e,t,a,6),blob:e(t,a-5),top:e(t,3)}}function Ll(e,t,n,r,i,a){let o=jl(t,n);return`<defs>
      <clipPath id="clip-${e}"><path d="${Ml(t)}"/></clipPath>
      <linearGradient id="asth-${e}" gradientUnits="userSpaceOnUse" x1="0" y1="82" x2="0" y2="${ul}" gradientTransform="${o}">
        <stop offset="0" stop-color="${i.asth[0]}"/><stop offset=".55" stop-color="${i.asth[1]}"/><stop offset="1" stop-color="${i.asth[2]}"/></linearGradient>
      <linearGradient id="water-${e}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${n}" y2="0" gradientTransform="${o}">
        <stop offset="0" stop-color="${i.water[0]}"/><stop offset="1" stop-color="${i.water[1]}"/></linearGradient>
      <linearGradient id="wshade-${e}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="40" gradientTransform="${o}">
        <stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
    </defs>
    <g clip-path="url(#clip-${e})">
      <path d="${Ml(t)}" fill="url(#asth-${e})"/>
      <path d="${r.slab}" fill="${a.subCol}"/>
      <path d="${r.slabCrust}" fill="${a.subCr}"/>
      <path d="${r.slabCrustLine}" fill="none" stroke="#14181c" stroke-opacity=".35" stroke-width="0.9"/>
      <path d="${r.slabEdgeTop}" fill="none" stroke="${Pl}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="${r.slabEdgeBot}" fill="none" stroke="${Pl}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="${r.over}" fill="${a.overCol}"/>
      <path d="${r.overCrust}" fill="${a.overCr}"/>
      <path d="${r.overEdgeBot}" fill="none" stroke="${Pl}" stroke-width="1.3" stroke-linejoin="round"/>
      ${a.mid||``}
      <path d="${r.water}" fill="url(#water-${e})" opacity=".97"/>
      <path d="${r.water}" fill="url(#wshade-${e})"/>
      <path d="${r.waterFloor}" fill="none" stroke="${Pl}" stroke-width="1.3" stroke-linejoin="round"/>
      ${a.top||``}
    </g>`}var Rl=Il(xl,wl,Tl.slabTop),zl=(e,t)=>`<ellipse cx="${sl(t[0])}" cy="${sl(t[1])}" rx="4.6" ry="6.5" fill="#ff7a22" stroke="#b8321a" stroke-width="1"/>
      <path d="${e}" fill="none" stroke="#b8321a" stroke-width="4.4" stroke-linecap="round"/>
      <path d="${e}" fill="none" stroke="#ff9a2e" stroke-width="2.6" stroke-linecap="round"/>
      <path d="${e}" fill="none" stroke="#ffd27a" stroke-width="0.9" stroke-linecap="round"/>`,Bl=Ll(`front`,cl,dl,Tl,Nl.front,{subCol:Nl.front.tan,subCr:Nl.front.tanCr,overCol:Nl.front.grey,overCr:Nl.front.greyCr,top:`<path d="${Rl.cone}" fill="${Nl.front.cone}" stroke="${Nl.front.coneLine}" stroke-width="1.1" stroke-linejoin="round"/>${zl(Rl.magma,Rl.blob)}`}),Vl=Al.surf(kl),Hl=Fl(El,kl,Al.slabTop(kl)-4,Vl+2),Ul=El(kl,Al.slabTop(kl)-9),Wl=Ll(`right`,ll,fl,Al,Nl.right,{subCol:Nl.right.grey,subCr:Nl.right.greyCr,overCol:Nl.right.tan,overCr:Nl.right.tanCr,top:zl(Hl,Ul)}),Gl=`<path d="M${cl.tl}L${cl.tr}L${ll.tr}" fill="none" stroke="#a9d3ef" stroke-width="1.6" stroke-opacity=".85" stroke-linejoin="round"/>
    <path d="M${cl.tr}L${cl.br}" stroke="#fff" stroke-opacity=".22" stroke-width="1.2"/>`;function Kl(e,t,n,r){let i=e=>cl.tl[1]+(e-cl.tl[0])*(cl.tr[1]-cl.tl[1])/(cl.tr[0]-cl.tl[0]);return`M${e} ${sl(i(e)+n)}L${t} ${sl(i(t)+n)}L${t} ${sl(i(t)+r)}L${e} ${sl(i(e)+r)}Z`}function ql(e){return`<defs>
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
    <!-- 馬尼拉海溝貼島南端那一小段（約 (522–580, 384–428)）：用左邊40像素的淺海蓋掉，讓溝的起點離岸 -->
    <mask id="mManila" maskUnits="userSpaceOnUse" x="490" y="360" width="120" height="100">
      <path d="M540 379L604 385L600 399L566 406L549 432L520 430Z" fill="#fff" filter="url(#soft)"/>
    </mask>
    <image id="fixManila" xlink:href="${e}" x="40" y="0" width="${al}" height="${ol}" mask="url(#mManila)"/>
    <!-- v12c：右緣原圖火山尖與光暈已在底圖裡修掉（新海溝經過這一帶，不能再用往上40像素的仿製蓋） -->
    <mask id="mFrontRes" maskUnits="userSpaceOnUse" x="560" y="440" width="200" height="100">
      <path d="${Kl(586,734,3,-28)}" fill="#fff" filter="url(#soft)"/>
    </mask>
    <image xlink:href="${e}" x="0" y="34" width="${al}" height="${ol}" mask="url(#mFrontRes)"/>`}function Jl(e,t){return t?e.replace(/id="([^"]+)"/g,`id="${t}$1"`).replace(/url\(#([^)]+)\)/g,`url(#${t}$1)`):e}function Yl(e,t){return Jl(`<g id="topfix">${ql(e)}</g><g id="front">${Bl}</g><g id="right">${Wl}</g><g id="edges">${Gl}</g>`,t).replace(/<!--[\s\S]*?-->/g,``)}var Xl=Tl.slabMid(150,225),Zl=Al.slabMid(100,225),Ql=El(735,68).map(sl),$l=[Xl[0].map(sl),Xl[1].map(sl)],eu=[Zl[0].map(sl),Zl[1].map(sl)],tu={conv:{text:`海洋板塊比較重，擠到另一個板塊下方（隱沒），在交界形成很深的海溝；上方的板塊被抬升，出現高山、火山，也常有地震。`,t:`conv`,ex:[{n:`安地斯山脈`,at:[-73,-20]},{n:`日本與馬里亞納海溝`,at:[142.5,18]}]},coll:{text:`兩塊大陸板塊相撞。大陸板塊比較輕，不容易沉入地底深處，兩邊互相推擠，地層被擠得彎曲、隆起，形成又高又大的山脈，例如喜馬拉雅山脈。`,t:`conv`,ex:[{n:`喜馬拉雅山脈`,at:[86,28.5]}]},div:{text:`海底的兩個板塊互相分開，岩漿從中間湧出、冷卻變成新的海底，堆成長長的海底山脈（中洋脊）。`,t:`div`,ex:[{n:`大西洋中洋脊`,at:[-29,40]}]},rift:{text:`大陸被拉開時，中間的地面陷落成長長的谷地（裂谷），谷裡常有湖泊，旁邊有火山，例如東非大裂谷。`,t:`div`,ex:[{n:`東非大裂谷`,at:[36,1]}]},tw:{text:`臺灣位在歐亞板塊與菲律賓海板塊相互碰撞的地方。菲律賓海板塊每年約7～8公分，由東南向西北移動，擠壓歐亞板塊；臺灣東部正位在這場造山運動的最前線，地震很頻繁。臺灣南部是歐亞板塊向東隱沒到菲律賓海板塊之下。（依中央氣象署地震測報中心、美國地質調查所）`,t:`conv`,ex:[{n:`臺灣`,at:[121.5,23.5]}]}},nu={conv:`海洋板塊隱沒`,coll:`兩塊大陸相撞`,div:`海底：中洋脊`,rift:`陸地：裂谷`,tw:`臺灣：歐亞板塊與菲律賓海板塊`},ru={conv:{w:2e3,h:1342,labels:[{t:`海洋板塊`,x:265,y:608,s:{x:430,y:870,to:[290,598]}},{t:`大陸板塊`,x:1385,y:640,s:[1470,350]},{t:`海溝`,x:560,y:440,to:[795,560],s:{x:760,y:80,to:[975,390]}},{t:`火山`,x:1e3,y:470,to:[1150,530]},{t:`岩漿`,x:1330,y:950,to:[1150,925]},{t:`軟流圈`,x:420,y:850}],arrows:[{k:`move`,p:[[400,610],[700,646]]},{k:`move`,p:[[835,725],[1075,985]]},{k:`magma`,p:[[1225,860],[1225,660]]}]},coll:{w:2e3,h:1342,labels:[{t:`大陸板塊`,x:270,y:580,s:[330,330]},{t:`大陸板塊`,x:1330,y:870,s:[1590,470]},{t:`褶曲（褶皺）山脈`,x:1660,y:120,to:[1330,190],s:[1130,96]},{t:`地殼增厚（山根）`,x:330,y:880,to:[760,930]},{t:`軟流圈`,x:1300,y:1060}],arrows:[{k:`move`,p:[[110,690],[420,705]]},{k:`move`,p:[[1530,780],[1200,765]]}]},div:{w:2e3,h:1342,labels:[{t:`中洋脊`,x:1e3,y:85,to:[1235,255],s:!0},{t:`海洋板塊`,x:330,y:665,s:[380,600]},{t:`海洋板塊`,x:1180,y:850,s:[1250,830]},{t:`岩漿上升`,x:520,y:880,to:[738,860]},{t:`新生的海洋地殼`,x:1060,y:740,to:[815,690]},{t:`錯動（轉形）邊界`,x:800,y:300,to:[1060,423]},{t:`軟流圈`,x:1150,y:1010}],arrows:[{k:`move`,p:[[620,500],[300,435]]},{k:`move`,p:[[1150,580],[1480,648]]},{k:`magma`,p:[[810,990],[810,770]]}]},rift:{w:2e3,h:1342,labels:[{t:`裂谷`,x:1420,y:165,to:[1265,340],s:{x:1300,y:115,to:[1262,372]}},{t:`湖泊`,x:1230,y:165,to:[1150,300]},{t:`火山`,x:690,y:555,to:[822,600],s:{x:630,y:505,to:[822,600]}},{t:`斷層`,x:390,y:765,to:[601,740]},{t:`斷層`,x:1160,y:805,to:[949,780]},{t:`大陸地殼`,x:330,y:610},{t:`岩漿上升`,x:1060,y:990,to:[870,930]},{t:`軟流圈`,x:330,y:935}],arrows:[{k:`move`,p:[[480,445],[240,413]]},{k:`move`,p:[[1180,540],[1480,595]]},{k:`magma`,p:[[745,840],[745,680]]}]},tw:{w:il,h:847,lines:[{p:[[552,350],[580,334],[610,318],[640,302],[670,288],[695,276],[712,267]]}],labels:[{t:`板塊交界（花東縱谷）`,x:880,y:112,to:[655,295],s:{x:640,y:56,to:[655,295]}},{t:`歐亞板塊`,x:175,y:428,s:[265,320]},{t:`歐亞板塊`,x:950,y:172},{t:`歐亞板塊`,x:1203,y:548,to:Ql},{t:`菲律賓海板塊`,x:860,y:420,s:{x:1028,y:790,to:[880,420]}},{t:`琉球海溝`,x:952,y:354,to:[990,323]},{t:`與那國島`,x:896,y:246,to:[972,286]},{t:`西表島`,x:1062,y:272,to:[1046,316]},{t:`中央山脈`,x:470,y:192,to:[630,257]},{t:`海岸山脈`,x:818,y:350,to:[686,289]},{t:`每年約7～8公分`,x:770,y:466},{t:`軟流圈`,x:190,y:540}],arrows:[{k:`move`,p:[[742,438],[655,316]]},{k:`move`,p:$l,s:!1},{k:`move`,p:eu,s:!1}]}},iu=[`conv`,`coll`,`div`,`rift`,`tw`],au={conv:`conv.jpg`,coll:`coll.jpg`,div:`div.jpg`,rift:`rift.jpg`,tw:`tw-v12c.webp`};function ou(e,t=`./`){return`${t}data/plates/schem/${au[e]}`}var su={move:[`#ffd54a`,`#3b2a00`],magma:[`#ff4b26`,`#fff4dc`],force:[`#5cc8ff`,`#04263a`],vib:[`#7be58a`,`#06300f`]},cu=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),J=e=>Math.round(e*10)/10;function lu(e){let t=[...new Set(ru[e].labels.map(e=>e.t))].join(`、`);return`${nu[e]}（標註：${t}）`}function uu(e,t){let n=e.w/2e3,r=(t?112:40)*n,i=r/40,a=(t?40:20)*n,o={move:a,magma:(t?34:17)*n,force:a,vib:a},s=(t?7:3)*n,c=e=>[...e].reduce((e,t)=>e+(t.charCodeAt(0)>255?1:.56),0)*r,l=``,u=``,d=``,f=``;for(let r of e.lines??[]){if(t&&r.s===!1)continue;let e=r.p.map((e,t)=>`${t?`L`:`M`}${e[0]} ${e[1]}`).join(``),i=(t?20:9)*n;l+=`<path d="${e}" stroke="rgba(255,255,255,.92)" stroke-width="${J(i+(t?12:6)*n)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${e}" stroke="#d42a2f" stroke-width="${J(i)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}for(let r of e.arrows){if(t&&r.s===!1)continue;let[e,i]=su[r.k],a=o[r.k],s=(t?10:6)*n,c=r.p,[l,d]=c[c.length-1],[f,p]=c[c.length-2],m=Math.hypot(l-f,d-p),h=(l-f)/m,g=(d-p)/m,_=a*2.4,v=a*1.45,y=l-h*_,b=d-g*_,x=[...c.slice(0,-1),[l-h*_*.8,d-g*_*.8]].map((e,t)=>`${t?`L`:`M`}${J(e[0])} ${J(e[1])}`).join(``),S=`${J(l)},${J(d)} ${J(y-g*v)},${J(b+h*v)} ${J(y+g*v)},${J(b-h*v)}`;u+=`<path d="${x}" stroke="${i}" stroke-width="${a+s*2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${S}" fill="${i}" stroke="${i}" stroke-width="${s*2}" stroke-linejoin="round"/><path d="${x}" stroke="${e}" stroke-width="${a}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${S}" fill="${e}"/>`}for(let n of e.labels){let e=n.x,a=n.y,o=n.to??null;if(t){if(!n.s)continue;if(Array.isArray(n.s))[e,a]=n.s,o=null;else if(typeof n.s==`object`){let t=n.s;e=t.x,a=t.y,o=t.to??null}}let l=c(n.t)/2+12*i,u=r*.68;if(o){let t=o[0]-e,n=o[1]-a,r=Math.min(Math.abs(l/(t||1e-6)),Math.abs(u/(n||1e-6))),c=e+t*Math.min(r,1),f=a+n*Math.min(r,1);d+=`<path d="M${J(c)} ${J(f)}L${o[0]} ${o[1]}" stroke="rgba(0,0,0,.8)" stroke-width="${s+4*i}" stroke-linecap="round"/><path d="M${J(c)} ${J(f)}L${o[0]} ${o[1]}" stroke="#fff" stroke-width="${s}" stroke-linecap="round"/><circle cx="${o[0]}" cy="${o[1]}" r="${J(s*2.2)}" fill="#fff" stroke="rgba(0,0,0,.8)" stroke-width="${J(2*i)}"/>`}f+=`<rect x="${J(e-l)}" y="${J(a-u)}" width="${J(l*2)}" height="${J(u*2)}" rx="${J(r*.22)}" fill="rgba(10,10,10,.74)" stroke="rgba(255,255,255,.38)" stroke-width="${J(1.4*i)}"/><text x="${e}" y="${J(a+r*.36)}" font-size="${r}" font-weight="700" text-anchor="middle" fill="${n.k?su[n.k][0]:`#fff`}">${cu(n.t)}</text>`}return`${l}${u}${d}${f}`}var du=`示意圖，非按比例`;function fu(e){let t=e.w/2e3;return`<text class="plates-schem__note" x="${J(e.w-22*t)}" y="${J(e.h-26*t)}" font-size="${J(30*t)}" font-weight="500" text-anchor="end" fill="#fff" fill-opacity=".85" stroke="rgba(0,0,0,.75)" stroke-width="${J(5*t)}" paint-order="stroke" stroke-linejoin="round">${du}</text>`}function pu(e,t,n,r,i=``){return`<svg xmlns:xlink="http://www.w3.org/1999/xlink" class="plates-schem plates-schem--${t}" viewBox="0 0 ${e.w} ${e.h}" role="img" aria-label="${cu(r)}" font-family="Noto Sans TC Variable, Noto Sans TC, Microsoft JhengHei, sans-serif" preserveAspectRatio="xMidYMid meet"><image xlink:href="${cu(n)}" x="0" y="0" width="${e.w}" height="${e.h}"/>${i}${uu(e,t===`small`)}${t===`zoom`?fu(e):``}</svg>`}function mu(e,t,n){let r=n??ou(e),i=e===`tw`?Yl(cu(r),t===`small`?`tws-`:`twz-`):``;return pu(ru[e],t,r,lu(e),i)}var hu=[`fnormal`,`freverse`,`fstrike`],gu=[...hu,`fwaves`],_u=e=>gu.includes(e),vu={fnormal:`正斷層`,freverse:`逆斷層`,fstrike:`平移（橫移）斷層`,fwaves:`地震波：P波與S波`};function yu(e,t=`./`){return`${t}data/plates/schem/${e}.webp`}var bu=(e,t,n)=>({k:e,p:[t,n]}),xu=(e,[t,n],r,i)=>[bu(e,[t,n],[t+r,n+i]),bu(e,[t,n],[t-r,n-i])],Su=e=>e.map(e=>({...e,s:!0})),Cu={w:2e3,h:1333},wu=e=>{let t=(e,t,n)=>({t:e,k:t,x:88+e.length*20,y:n});return[t(`藍色箭頭：${e}`,`force`,80),t(`黃色箭頭：兩側相對移動`,`move`,150)]},Tu={fnormal:[bu(`force`,[500,811],[270,768]),bu(`force`,[1210,945],[1440,988]),bu(`move`,[955,675],[1043,855]),bu(`move`,[899,925],[811,745])],freverse:[bu(`force`,[250,821],[480,864]),bu(`force`,[1450,1047],[1220,1004]),bu(`move`,[1008,784],[864,644]),bu(`move`,[752,758],[896,898])],fstrike:[bu(`force`,[800,280],[1010,311]),bu(`force`,[580,505],[370,474]),bu(`move`,[1370,375],[1590,408]),bu(`move`,[1400,540],[1180,507])],fwaves:[{...bu(`move`,[760,100],[1080,100]),s:!1},...xu(`vib`,[1e3,430],130,0),{...bu(`move`,[760,520],[1080,520]),s:!1},...xu(`vib`,[620,565],0,125)]},Eu={fnormal:[...wu(`受力（拉開）`),{t:`下盤`,x:470,y:640},{t:`上盤`,x:1260,y:770},{t:`斷層面`,x:800,y:1200,to:[1062,1076]}],freverse:[...wu(`受力（擠壓）`),{t:`下盤`,x:470,y:720},{t:`上盤`,x:1230,y:780},{t:`斷層面`,x:900,y:1220,to:[1226,1108]}],fstrike:[...wu(`受力（水平方向相反）`),{t:`斷層面`,x:1780,y:1080,to:[1575,720]},{t:`道路被錯開`,x:1660,y:130,to:[1215,405]}],fwaves:[{t:`P波（縱波）`,x:230,y:100},{t:`波前進的方向`,k:`move`,x:1260,y:100},{t:`振動方向：和前進方向平行`,k:`vib`,x:1460,y:430},{t:`S波（橫波）`,x:230,y:500},{t:`波前進的方向`,k:`move`,x:1260,y:520},{t:`振動方向：和前進方向垂直`,k:`vib`,x:620,y:910}]},Du={fnormal:Su([{t:`受力`,k:`force`,x:230,y:1220},{t:`移動`,k:`move`,x:560,y:1220},{t:`下盤`,x:440,y:560},{t:`上盤`,x:1300,y:760}]),freverse:Su([{t:`受力`,k:`force`,x:230,y:1220},{t:`移動`,k:`move`,x:560,y:1220},{t:`下盤`,x:430,y:650},{t:`上盤`,x:1280,y:780}]),fstrike:Su([{t:`受力`,k:`force`,x:230,y:1240},{t:`移動`,k:`move`,x:560,y:1240},{t:`斷層面`,x:1760,y:1120,to:[1575,720]}]),fwaves:Su([{t:`P波`,x:230,y:100},{t:`振動`,k:`vib`,x:1310,y:430},{t:`S波`,x:230,y:480},{t:`振動`,k:`vib`,x:620,y:900}])};function Ou(e,t){return{...e===`fwaves`?{w:2e3,h:1e3}:Cu,arrows:Tu[e],labels:(t===`small`?Du:Eu)[e]}}var ku={fnormal:`正斷層示意圖：兩側受力拉開，斷層面傾斜，斷層面上方的上盤往下滑，岩層上下錯開。`,freverse:`逆斷層示意圖：兩側受力擠壓，斷層面傾斜，斷層面上方的上盤往上推，岩層上下錯開。`,fstrike:`平移斷層示意圖：斷層面直立，兩側水平錯開，道路和一排樹在斷層兩側錯開，兩側一樣高。`,fwaves:`用彈簧表示地震波：上面的彈簧一段擠、一段鬆，代表P波；下面的彈簧彎成波浪形，代表S波。`};function Au(e,t,n=yu(e)){return pu(Ou(e,t),t,n,ku[e])}var ju=`斷層面傾斜時，斷層面上方的岩層叫做【上盤】，下方的叫做【下盤】。上盤不一定比較高。`,Mu={fnormal:{tagline:`岩層受到【拉開】的力而斷裂，斷層面上方的岩層（上盤）相對【往下】滑。`,body:`例如1983年美國愛達荷州的波拉峰地震。`,extra:[ju,`把岩層拉開的力叫做【張力】。`]},freverse:{tagline:`岩層受到【擠壓】的力而斷裂，斷層面上方的岩層（上盤）相對【往上】推。`,body:`例如1999年（民國88年）的921集集大地震，就是車籠埔斷層錯動。`,extra:[ju,`擠壓岩層的力叫做【壓力】。`],example:`chichi1999`},fstrike:{tagline:`斷層兩側主要沿著斷層面【水平錯開】。`,body:`站在斷層一側看對面，圖中的道路往右錯開，叫做【右移】。1906年梅山地震時錯動的梅山斷層，也是右移斷層。`,extra:[`如果對面往左錯開，叫做【左移】。`,`讓兩側水平錯開的力叫做【水平剪力】。`,`位在兩個板塊交界的平移斷層，叫做【轉形斷層】。`],example:`meishan1906`},fwaves:{tagline:`地震的能量以【地震波】向四面八方傳播。【P波】跑得比S波快，所以先到；【S波】後到，破壞力比P波強。`,fields:[{label:`波怎麼振動`,value:`P波（縱波）的振動方向和波前進的方向【一致】；S波（橫波）的振動方向和波前進的方向【垂直】。`},{label:`地面的感覺`,value:`P波先引起【上下】震動，接著S波引起【水平（左右）】震動。`}],extra:[`離震央很近，或是淺層地震，才會感到明顯的上下震動。深層地震，或是離得遠時，P波的能量已經很微弱，常常感覺不到上下振動。`,`【地震預警】：P波跑得比破壞力強的S波快，偵測到較大的P波時，就能利用這段【時間差】發出警告。`,`P波約每秒6.5公里，靠壓縮與伸張傳導，波的形狀有疏有密；S波約每秒4公里，形狀像海浪。`,`經過地球內部傳播的P波和S波，合稱【體波】。地震波來到地球表面形成的波叫做【表面波】（洛夫波、雷利波），引起的震動週期較長，在P波、S波之後才感受到。`,`洛夫波沿著水平面形成，振動方向和波前進的方向垂直；雷利波在波傳播的垂直面上，沿著橢圓形的軌跡振動。`]}},Nu=(e,t=`看示意圖：${vu[e]}`)=>({id:`schem-${e}`,label:t,patch:{selection:Ns(e)}}),Pu=`波怎麼振動：用彈簧表示，波由左往右前進`,Fu=`地面的感覺：P波先到，上下震動 → S波後到，左右搖晃 → 表面波`;function Iu(){return{name:`地震波：地面的感覺`,kicker:`示意圖`,marked:!0,tagline:`P波先到，引起【上下】震動；S波後到，引起【水平（左右）】震動；最後是【表面波】，震動的週期較長。`,figurePending:Fu}}function Lu(e,t){let n=Mu[e],r=n.example?St.find(e=>e.id===n.example):void 0;return{name:vu[e],kicker:`示意圖`,marked:!0,tagline:n.tagline,...n.body?{body:n.body}:{},...n.fields?{fields:n.fields}:{},figureSvg:Au(e,`small`,t),zoomFigureSvg:Au(e,`zoom`,t),figureAlt:ku[e],zoomable:!0,...e===`fwaves`?{figureNote:Pu,figurePending:Fu,zoomSet:{at:0,cards:()=>[Lu(`fwaves`),Iu()]}}:{zoomSet:{at:hu.indexOf(e),cards:()=>hu.map(e=>Lu(e))}},source:`示意圖，非按比例`,extra:{title:`延伸說明`,items:[...n.extra]},actions:[...r?[{id:`example-${e}`,label:`看例子：${r.name}`,patch:{selection:bt(r.id)}}]:[],...gu.filter(t=>t!==e).map(e=>Nu(e))],notes:{summary:`資料說明`,lines:[`圖：AI 影像生成，文字與箭頭由本站加上；非按比例。`]}}}var Ru=[`【構造性地震】：板塊運動讓地殼變動引起，最普遍，破壞力也最大。`,`【火山地震】：伴隨火山活動發生。`,`【衝擊性地震】：外部強烈撞擊引起，例如大型隕石撞擊地面。`,`【陷落地震】：地下的石灰岩洞穴或礦坑塌陷引起。`,`【誘發地震】：大型水庫蓄水以後，附近的地震常常變多，叫做水庫誘發地震。`];function zu(e){return{...e,title:`延伸說明：地震怎麼發生`,items:[...Ru,...e?.items??[]]}}function Bu(e){return{...e,explore:e.explore.map((e,t)=>t===0?{...e,extra:zu(e.extra)}:e)}}var Vu=(e,t)=>({...e,actions:[...e.actions??[],...t]});function Hu(e){return{...Vu(e,[Nu(`fnormal`,`看示意圖：三種斷層`),Nu(`fwaves`)]),extra:zu(e.extra)}}var Uu=e=>Vu(e,[Nu(`fstrike`)]);function Wu(e){let t=e.sections.filter(e=>e.title===`成因`).flatMap(e=>e.items).join(``),n=hu.filter(e=>t.includes(`【${vu[e]}】`));return n.length===1?n[0]:null}function Gu(e,t){let n=Wu(t);return Vu(e,[n?Nu(n):Nu(`fnormal`,`看示意圖：三種斷層`)])}var Ku=()=>gu.map(e=>({id:Ns(e),name:vu[e],group:`示意圖`})),qu={conv:`conv`,div:`div`,trans:`trans`,move:`move`,names:`names`,quake:`quake`,volcano:`volcano`,rel:`rel`,fold:`fold`,rocks:`rocks`},Ju=`plates-boundary-types`,Yu=[qu.conv,qu.div,qu.trans,qu.names,qu.rel],Xu={conv:`M2 16H22M5 16l3-6 3 6M13 16l3-6 3 6`,div:`M2 13H9V9H15V13H22`,trans:`M2 12H22M4 7.5H13M10.5 5L13 7.5L10.5 10M20 16.5H11M13.5 14L11 16.5L13.5 19`,move:`M4 18L16 9M18 7.5l-7 .6M18 7.5l-2.6 6.4`,rel:`M2 12H10M7 8.5l3.5 3.5L7 15.5M22 12H14M17 8.5L13.5 12l3.5 3.5`,names:`M5 6H19M12 6V19M8 19H16`,quake:`M4 15.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M11.5 8.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M15 17a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0`,volcano:`M2.5 19.5L8.5 8.5L14.5 19.5ZM13.5 19.5L17.5 12.2L21.5 19.5Z`,fold:`M2 19L8 8L12.5 15.5L16 10L22 19M8 8L9 19M16 10L17 19`,rocks:`M3 18L5.5 9.5L12 5L18.5 8.5L21 18ZM5.5 9.5L11 12L18.5 8.5M11 12L10 18`},Zu=1.9,Qu=2.2,$u={conv:`#d42a2f`,div:`#2a5fd6`,trans:`#202020`,halo:`#ffffff`,haloOpacity:.92,move:`#3d4a55`},ed=Ft(Zu,{color:$u.conv,haloColor:$u.halo,haloOpacity:$u.haloOpacity},1.3),td=Ft(Zu,{color:$u.div,haloColor:$u.halo,haloOpacity:$u.haloOpacity}),nd=Ft(Zu,{color:$u.trans,haloColor:$u.halo,haloOpacity:$u.haloOpacity}),rd=`#6f7780`,id=Ft(Zu,{color:rd,haloColor:$u.halo,haloOpacity:$u.haloOpacity});function ad(e,t){return e.segments.filter(e=>t.includes(e.t)).map(e=>({id:`plain-${e.id}`,points:e.p,side:null}))}function od(e,t){return e.segments.filter(e=>e.t===t)}function sd(e){return od(e,`conv`).map(e=>({id:`conv-${e.id}`,points:e.p,side:e.side}))}function cd(e){return od(e,`div`).map(e=>({id:`div-${e.id}`,points:e.p,side:null}))}function ld(e){return od(e,`trans`).map(e=>({id:`trans-${e.id}`,points:e.p,side:null}))}function ud(e,t,n,r){let i=e.segments.findIndex(e=>e.id===n),a=e.segments[i];if(!a)return[];if(r<0)return[a.p.map(([e,t])=>[e,t])];let o=[];return e.segments.forEach((e,n)=>{if(e.t!==a.t)return;let i=t[n];if(!i)return;let s=null;e.p.forEach(([e,t],n)=>{i[n]===r?(s||(s=[],o.push(s)),s.push([e,t])):s=null})}),o.filter(e=>e.length>=2)}function dd(e,t,n,r){let i=e.segments.find(e=>e.id===n);return i?r<0?new Set([n]):new Set(e.segments.filter((e,n)=>e.t===i.t&&t[n]?.includes(r)).map(e=>e.id)):new Set}function fd(e){return Be(e,5,`hl-`)}var pd={casing:{color:`#ffffff`,width:5,opacity:.85,arrowSize:16},line:{color:$u.move,width:2.2,opacity:1,arrowSize:13}};function md(e,t){let n=pd[t];return e.arrows.map(([e,r,i,a],o)=>({id:`move-${t}-${o}`,points:[[e,r],[i,a]],color:n.color,width:n.width,opacity:n.opacity,arrow:`end`,arrowSize:n.arrowSize,maxStepDeg:.5}))}var hd=[`conv`,`div`,`trans`],gd={id:`bounds`,label:`板塊邊界`,group:`板塊`,icon:Xt(`plateBounds`),color:`#e8333a`,hint:`板塊邊界：開著時，地圖左上角可以選要看聚合、張裂、錯動哪幾種`,members:[qu.conv,qu.div,qu.trans]},_d={conv:`聚合`,div:`張裂`,trans:`錯動`},vd={conv:`聚合邊界`,div:`張裂（分離）邊界`,trans:`錯動（轉形）邊界`},yd=e=>`btype:${e}`;function bd(e){let t=/^btype:(conv|div|trans)$/.exec(e??``);return t?t[1]:null}var xd=e=>hd.filter(t=>e.includes(t));function Sd(e,t,n){if(!e.includes(n))return{layers:[...e,n],selection:yd(n)};let r=e.filter(e=>e!==n),i=xd(r);return i.length===1?{layers:r,selection:yd(i[0])}:{layers:r,selection:bd(t)===n?null:t}}var Cd=(e,t)=>({id:`schem-${e}`,label:`看示意圖：${t}`,patch:{selection:Ns(e)}});function wd(e){let t={name:vd[e],kicker:`板塊邊界的類型`,marked:!0,tagline:Bf.tips[hd.indexOf(e)],zoomable:!0,source:gp};if(e===`trans`)return{...t,figureSvg:Au(`fstrike`,`small`),zoomFigureSvg:Au(`fstrike`,`zoom`),figureAlt:ku.fstrike,extra:{title:$f.title,items:[...$f.items]},actions:[Cd(`fstrike`,vu.fstrike)],notes:{summary:Kf,lines:[tp(e),`圖：AI 影像生成，文字與箭頭由本站加上；非按比例。`]}};let n=vp(e);return{...t,body:n.tagline,figureSvg:n.figureSvg,zoomFigureSvg:n.zoomFigureSvg,figureAlt:n.figureAlt,...e===`conv`?{extra:{title:Qf.title,items:[...Qf.items]}}:{},actions:e===`conv`?[Cd(`coll`,nu.coll)]:[Cd(`rift`,nu.rift)],notes:{summary:Kf,lines:[tp(e),...n.notes?.lines??[]]}}}function Td(e,t){let{extra:n,actions:r,notes:i,source:a,...o}=wd(e);return{...o,also:t,photoBelow:!0}}var Ed=()=>hd.map(e=>({id:yd(e),name:vd[e],group:`板塊邊界的類型`}));function Dd(e){let t=hd.map(t=>{let n=Yt(Xu[t],`icon plt-btypes__icon`);return nn({class:`tog`,attrs:{"data-key":`btype-${t}`,"data-btype":t,"aria-label":vd[t],style:`--line:${$u[t]}`},onClick:()=>e(t)},n,[Jt(`span`,{text:_d[t]})])}),n=Jt(`div`,{class:`clim-dual plt-btypes`,attrs:{role:`group`,"aria-label":`要看哪幾種板塊邊界`,"data-role":`btypes`,"data-stage-tool":``}},t);return n.hidden=!0,{el:n,sync(e,r){n.hidden=!r,hd.forEach((n,r)=>{let i=e.includes(n);t[r].setAttribute(`aria-pressed`,i?`true`:`false`),t[r].title=`${i?`不顯示`:`顯示`}${vd[n]}`})}}}var Od=[[`0級`,`人無感覺`,`無特別影響`,`無特別影響`],[`1級`,`人靜止或位於高樓層時可感覺微小搖晃`,`無特別影響`,`無特別影響`],[`2級`,`大多數的人可感到搖晃，睡眠中的人部分會醒來`,`電燈等懸掛物有小搖晃`,`靜止的汽車輕輕搖晃，類似卡車經過，但歷時很短`],[`3級`,`幾乎所有人都感覺搖晃，有的人會有恐懼感`,`房屋震動，碗盤門窗發出聲音，懸掛物搖擺`,`靜止的汽車明顯搖動，電線略有搖晃`],[`4級`,`有相當程度的恐懼感，部分的人會尋求躲避的地方，睡眠中的人幾乎都會驚醒`,`房屋搖晃甚烈，少數未固定物品可能傾倒掉落，少數傢俱移動，可能有輕微災害`,`電線明顯搖晃，少數建築物牆磚可能剝落，小範圍山區可能發生落石，極少數地區電力或自來水可能中斷`],[`5弱`,`大多數人會感到驚嚇恐慌，難以走動`,`部分未固定物品傾倒掉落，少數傢俱可能移動或翻倒，少數門窗可能變形，部分牆壁產生裂痕`,`部分建築物牆磚剝落，部分山區可能發生落石，少數地區電力、自來水、瓦斯或通訊可能中斷`],[`5強`,`幾乎所有人會感到驚嚇恐慌，難以走動`,`大量未固定物品傾倒掉落，傢俱移動或翻倒，部分門窗變形，部分牆壁產生裂痕，極少數耐震較差房屋可能損壞或崩塌`,`部分建築物牆磚剝落，部分山區發生落石，鬆軟土層可能出現噴沙噴泥現象，部分地區電力、自來水、瓦斯或通訊中斷，少數耐震較差磚牆可能損壞或崩塌`],[`6弱`,`搖晃劇烈以致站立困難`,`大量傢俱大幅移動或翻倒，門窗扭曲變形，部分耐震能力較差房屋可能損壞或倒塌`,`部分地面出現裂痕，部分山區可能發生山崩，鬆軟土層出現噴沙噴泥現象，部分地區電力、自來水、瓦斯或通訊中斷`],[`6強`,`搖晃劇烈以致無法站穩`,`大量傢俱大幅移動或翻倒，門窗扭曲變形，部分耐震能力較差房屋可能損壞或倒塌，耐震能力較強房屋亦可能受損`,`部分地面出現裂痕，山區可能發生山崩，鬆軟土層出現噴沙噴泥現象，可能大範圍地區電力、自來水、瓦斯或通訊中斷`],[`7級`,`搖晃劇烈以致無法依意志行動`,`幾乎所有傢俱大幅移動或翻倒，部分耐震較強建築物可能損壞或倒塌`,`山崩地裂，地形地貌亦可能改變，多處鬆軟土層出現噴沙噴泥現象，大範圍地區電力、自來水、瓦斯或通訊中斷，鐵軌彎曲`]],kd=[`focus`,`fault`,`magnitude`,`intensity`],Ad=e=>`qinfo:${e}`;function jd(e){let t=/^qinfo:([a-z]+)$/.exec(e??``)?.[1];return kd.find(e=>e===t)??null}var Md={focus:`震源・震央・震源深度`,fault:`斷層與地震`,magnitude:`規模與震度`,intensity:`震度分級表`},Nd=e=>({id:`qinfo-${e}`,label:`看說明：${Md[e]}`,patch:{selection:Ad(e)}}),Pd=e=>({name:Md[e],kicker:`地震成因`,marked:!0}),Fd=[767,754],Id=[767,343],Ld={w:1536,h:1024,arrows:[],labels:[{t:`震央`,x:880,y:88,to:Id,s:!0},{t:`震源`,x:1040,y:820,to:Fd,s:!0},{t:`震源深度`,x:852,y:548,s:[985,548]},{t:`斷層`,x:365,y:612,to:[628,560],s:!0}]},Rd=`震源、震央、震源深度示意圖：地層方塊的切面上有一條傾斜的斷層，斷層深處的亮點是震源，震源正上方地面上的點是震央，兩點之間的鉛直距離是震源深度。`;function zd(e){let t=`M${Id.join(` `)}L${Fd.join(` `)}`,[n,r]=e?[9,`26 20`]:[5,`16 12`];return`<path d="${t}" stroke="rgba(0,0,0,.7)" stroke-width="${n+6}" stroke-linecap="round"/><path d="${t}" stroke="#fff" stroke-width="${n}" stroke-dasharray="${r}"/>`}function Bd(e,t=`./data/plates/schem/focus.webp`){return pu(Ld,e,t,Rd,zd(e===`small`))}function Vd(e){switch(e){case`focus`:return{...Pd(e),tagline:`地震錯動發生的起始點叫做【震源】，位於地下深處；震源在地表的垂直投影點叫做【震央】。`,figureSvg:Bd(`small`),zoomFigureSvg:Bd(`zoom`),figureAlt:Rd,zoomable:!0,fields:[{label:`震源深度`,value:`地震可能發生在地表以下到700公里深的範圍，依【震源深度】分成四種。一般來說，地震規模相同時，震源深度越【淺】，對地表的破壞力越大。`}],openTable:{title:`震源深度的分類`,head:[`震源深度`,`名稱`],rows:[[`0–30公里`,`極淺地震`],[`30–70公里`,`淺層地震`],[`70–300公里`,`中層地震`],[`300–700公里`,`深層地震`]]},actions:[Nd(`magnitude`)],source:`示意圖，非按比例`,notes:{summary:`資料說明`,lines:[`圖：AI 影像生成，文字與線條由本站加上；非按比例。`]}};case`fault`:return{...Pd(e),tagline:Ru[0],figureSvg:Au(`fnormal`,`small`),zoomFigureSvg:Au(`fnormal`,`zoom`),figureAlt:ku.fnormal,figureNote:`${vu.fnormal}（放大後可以換看三種斷層）`,zoomable:!0,zoomSet:{at:0,cards:()=>hu.map(e=>Lu(e))},fields:hu.map(e=>({label:vu[e],value:Mu[e].tagline})),extra:{title:`延伸說明：地震的其他成因`,items:Ru.slice(1)},actions:hu.map(e=>({id:`schem-${e}`,label:`看示意圖：${vu[e]}`,patch:{selection:Ns(e)}})),source:`示意圖，非按比例`,notes:{summary:`資料說明`,lines:[`圖：AI 影像生成，文字與箭頭由本站加上；非按比例。`]}};case`magnitude`:return{...Pd(e),tagline:`【規模】描述地震的大小，由震源釋放的總能量決定。【震度】表示地面上的人感受到的振動激烈程度，或物體因振動受到的破壞程度。`,fields:[{label:`規模`,value:`同一次地震【只有一個值】，不隨測站或地點改變；沒有單位，寫的時候【不加「級」】。`},{label:`震度`,value:`寫的時候【要加「級」】。`},{label:`寫法`,value:`規模6.5，最大震度4級`}],extra:{title:`延伸說明`,items:[`規模每增加1.0，地震波的最大振幅放大10倍，釋放的總能量約為32倍；規模相差2.0，能量約為1000倍。`]},actions:[Nd(`intensity`),Nd(`focus`)]};case`intensity`:return{...Pd(e),tagline:`震度從0級到7級，5級和6級再各分成【弱】和【強】，一共10級。`,openTable:{title:`各級震度，人的感受`,text:!0,head:[`震度`,`人的感受`],rows:Od.map(([e,t])=>[e,t])},extra:{title:`延伸說明：屋內、屋外的情形`,items:Od.map(([e,,t,n])=>t===n?`【${e}】屋內、屋外：${t}。`:`【${e}】屋內：${t}。屋外：${n}。`)},actions:[Nd(`magnitude`)]}}}function Hd(){let e=(e,t)=>({id:e,selectedId:e,lead:``,name:t,trail:``});return{id:`quake-basics`,title:`地震成因`,chips:!0,items:[e(Ad(`focus`),Md.focus),e(Ad(`fault`),Md.fault),e(Ns(`fwaves`),`地震波（P波、S波）`),e(Ad(`magnitude`),Md.magnitude),e(Ad(`intensity`),Md.intensity)]}}var Ud=()=>kd.map(e=>({id:Ad(e),name:Md[e],group:`地震成因`}));function Wd(e=typeof location>`u`?``:location.search,t=!1){return t||new URLSearchParams(e).get(`interior`)===`preview`}var Gd=new Set([`conv`,`pull`,`push`,`mag`]),Kd={whole:`地球切開的樣子，由外到內是地殼、地函、外地核、內地核。`,top:`把最外層放大：左邊依成分分成地殼與地函，中間依軟硬分成岩石圈與軟流圈。`,conv:`地函對流：熱的地函上升，冷的地函下沉。`,pull:`板塊拉力：沉入地函的海洋板塊把後面的板塊拉過去。`,push:`洋脊推力：板塊受重力影響，由高的中洋脊往兩側推。`,mag:`地球磁場：外地核的液態金屬流動產生磁場，磁力線由南邊出來、從北邊進去。`};function qd(e,t=`./`){return e===`top`||e===`pull`?ou(`conv`,t):e===`push`?ou(`div`,t):`${t}img/interior/earth-layers.webp`}var Jd={whole:[0,0,2334,1556],top:[-320,60,2320,1200],conv:[0,0,2334,1556],pull:[0,60,2e3,1200],push:[0,60,2e3,1200],mag:[-484,-231,3300,2020]},Yd={x:1166,y:779,r:748},Xd={crust:[717,711],mantle:[691,683],outer:[409,398],inner:[136,137]},Zd={move:su.move,force:su.force,hot:[`#ff4b26`,`#fff4dc`],cold:[`#2f6bff`,`#ffffff`],flow:[`#ffffff`,`#7a2c00`]},Qd={hot:`#ff9a80`,cold:`#9dbdff`,move:Zd.move[0],force:Zd.force[0]},$d=`#7fd1c4`,ef=`#ffd84d`,tf=`#8fd8ff`,Y=e=>Math.round(e*10)/10,X=(e,t)=>[Y(Yd.x+e*Math.cos(t*Math.PI/180)),Y(Yd.y-e*Math.sin(t*Math.PI/180))],nf={whole:[],top:[],conv:[{k:`hot`,p:[X(432,45),X(530,45),X(640,45)],w:20},{k:`move`,p:[X(655,40),X(660,28),X(655,15)],w:16},{k:`move`,p:[X(655,50),X(655,62),X(648,75)],w:16},{k:`cold`,p:[X(645,8),X(540,8),X(440,8)],w:20},{k:`cold`,p:[X(635,82),X(530,82),X(430,82)],w:20},{k:`move`,p:[X(440,14),X(440,26),X(440,38)],w:12},{k:`move`,p:[X(432,76),X(434,64),X(434,52)],w:12}],pull:[{k:`move`,p:[[250,598],[430,615],[610,640]],w:18},{k:`force`,p:[[850,735],[1015,893],[1180,1058]],w:26}],push:[{k:`force`,p:[[655,692],[520,694],[385,684]],w:18},{k:`force`,p:[[868,738],[1e3,785],[1130,832]],w:18}],mag:[{k:`flow`,p:[X(330,68),X(345,48),X(330,24)],w:14},{k:`flow`,p:[X(215,14),X(205,42),X(222,70)],w:14}]},rf=9.2,af=uf(1.95,1).map(([e,t])=>[Y(e),Y(t)])[24],of={whole:[{t:`地殼`,x:2130,y:330,to:[1723,335],card:`crust`},{t:`地函（固態）`,x:2130,y:560,to:[1690,560],card:`mantle`},{t:`外地核（液態）`,x:2110,y:1010,to:[1475,700],card:`outer`},{t:`內地核（固態）`,x:2110,y:1200,to:[1240,740],card:`inner`}],top:[{t:`地殼`,x:-140,y:470,to:[100,559],c:$d,card:`crust`},{t:`地函`,x:-140,y:790,to:[100,790],c:$d,card:`mantle`},{t:`岩石圈＝板塊（堅硬）`,x:420,y:400,to:[516,640],c:ef,card:`litho`},{t:`軟流圈（固態、較軟）`,x:480,y:900,to:[516,800],c:ef,card:`litho`},{t:`大陸板塊`,x:1385,y:690}],conv:[{t:`熱的慢慢上升`,x:2110,y:300,to:X(520,45),c:Qd.hot},{t:`冷的慢慢下沉`,x:2110,y:1010,to:[1700,725],c:Qd.cold},{t:`地函（固態）`,x:1420,y:1240,to:[1420,985],card:`mantle`}],pull:[{t:`板塊拉力`,x:720,y:1010,to:[985,880],c:Qd.force},{t:`後面的板塊跟著被拉過去`,x:430,y:430,to:[430,600],c:Qd.move},{t:`又冷又重的海洋板塊往下沉`,x:1590,y:1060,to:[1262,1062]},{t:`海溝`,x:1010,y:430,to:[800,585]}],push:[{t:`洋脊推力`,x:420,y:850,to:[500,694],c:Qd.force},{t:`洋脊推力`,x:1090,y:980,to:[1010,790],c:Qd.force},{t:`中洋脊（比兩側海底高）`,x:820,y:130,to:[1235,255]}],mag:[{t:`自轉軸`,x:900,y:-150},{t:`地磁北極（S）`,x:1590,y:-150,to:[1289,20],c:ef},{t:`地磁南極（N）`,x:720,y:1700,to:[1043,1538],c:ef},{t:`外地核：液態的鐵和鎳在流動`,x:2230,y:1290,to:[1470,650],card:`outer`},{t:`磁力線`,x:2470,y:300,to:af,c:tf}]},sf={whole:[{t:`地殼`,x:2100,y:260,to:[1723,335]},{t:`地函`,x:2100,y:560,to:[1690,560]},{t:`外地核`,x:2090,y:1e3,to:[1475,700]},{t:`內地核`,x:2090,y:1290,to:[1240,740]}],top:[{t:`地殼`,x:-156,y:470,to:[96,559],c:$d},{t:`地函`,x:-156,y:800,to:[96,790],c:$d},{t:`岩石圈`,x:470,y:380,to:[510,640],c:ef},{t:`軟流圈`,x:800,y:960,to:[516,870],c:ef}],conv:[{t:`上升`,x:2100,y:300,to:X(520,45),c:Qd.hot},{t:`下沉`,x:2100,y:1010,to:[1700,725],c:Qd.cold}],pull:[{t:`板塊拉力`,x:560,y:1e3,to:[960,860],c:Qd.force},{t:`海溝`,x:1e3,y:380,to:[800,585]}],push:[{t:`洋脊推力`,x:420,y:900,to:[500,694],c:Qd.force},{t:`洋脊推力`,x:1090,y:1030,to:[1010,790],c:Qd.force},{t:`中洋脊`,x:860,y:150,to:[1235,255]}],mag:[{t:`地磁北極（S）`,x:2080,y:-90,to:[1289,20],c:ef},{t:`地磁南極（N）`,x:260,y:1640,to:[1043,1538],c:ef},{t:`外地核`,x:2400,y:1250,to:[1470,650]}]},cf={whole:[44,126],top:[44,122],conv:[44,126],pull:[44,108],push:[44,108],mag:[58,170]},lf={whole:[`示意圖：地殼實際薄很多，這裡加厚才看得到`,2300,1520,32],top:[`示意圖，非按比例`,1970,1235,32],conv:[`箭頭為示意：實際流動更慢、更複雜`,2300,1520,32],pull:[`示意圖，非按比例`,1970,1235,32],push:[`示意圖，非按比例`,1970,1235,32],mag:[`示意圖：軸的傾斜方向與流動路線為示意，真實的磁場更不規則`,2790,1765,44]};function uf(e,t,n=40){let r=rf*Math.PI/180,i=[Math.sin(r),-Math.cos(r)],a=[Math.cos(r),Math.sin(r)],o=Math.asin(Math.sqrt(1/e)),s=[];for(let r=0;r<=n;r++){let c=Math.PI-o+(2*o-Math.PI)*r/n,l=e*Yd.r*Math.sin(c)**2;s.push([Yd.x+l*(Math.cos(c)*i[0]+t*Math.sin(c)*a[0]),Yd.y+l*(Math.cos(c)*i[1]+t*Math.sin(c)*a[1])])}return s}var df=[1.22,1.5,1.95,3.2];function ff(e){let t=`M${Y(e[0][0])} ${Y(e[0][1])}`;for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],a=e[n-1]??r,o=e[n+2]??i;t+=`C${Y(r[0]+(i[0]-a[0])/6)} ${Y(r[1]+(i[1]-a[1])/6)} ${Y(i[0]-(o[0]-r[0])/6)} ${Y(i[1]-(o[1]-r[1])/6)} ${Y(i[0])} ${Y(i[1])}`}return t}function pf(e,t){let[n,r]=Zd[e.k],i=e.w*(t?1.7:1),a=e.p,[o,s]=a[a.length-1],[c,l]=a[a.length-2],u=Math.hypot(o-c,s-l),d=(o-c)/u,f=(s-l)/u,p=i*2.4,m=i*1.45,h=o-d*p,g=s-f*p,_=i*.3,v=ff([...a.slice(0,-1),[o-d*p*.8,s-f*p*.8]]),y=`${Y(o)},${Y(s)} ${Y(h-f*m)},${Y(g+d*m)} ${Y(h+f*m)},${Y(g-d*m)}`;return`<path d="${v}" stroke="${r}" stroke-width="${Y(i+_*2)}" fill="none" stroke-linecap="round"/><polygon points="${y}" fill="${r}" stroke="${r}" stroke-width="${Y(_*2)}" stroke-linejoin="round"/><path d="${v}" stroke="${n}" stroke-width="${Y(i)}" fill="none" stroke-linecap="round"/>`+(t?``:`<path class="plt-int__run" style="--run:${-i*12}" d="${v}" stroke="${r}" stroke-opacity=".55" stroke-width="${Y(i*.35)}" stroke-dasharray="${i} ${i*2}" fill="none"/>`)+`<polygon points="${y}" fill="${n}"/>`}function mf(e,t){return[[...e].reduce((e,t)=>e+(t.charCodeAt(0)>255?1:.56),0)*t/2+t*.32,t*.7]}function hf(e,t){let[n,r]=mf(e.t,t),i=t/44,a=``;if(e.to){let t=e.to[0]-e.x,o=e.to[1]-e.y,s=Math.min(Math.abs(n/(t||1e-6)),Math.abs(r/(o||1e-6)),1),c=`M${Y(e.x+t*s)} ${Y(e.y+o*s)}L${e.to[0]} ${e.to[1]}`;a=`<path d="${c}" stroke="#000" stroke-opacity=".8" stroke-width="${Y(8*i)}" stroke-linecap="round"/><path d="${c}" stroke="#fff" stroke-width="${Y(3.5*i)}" stroke-linecap="round"/><circle cx="${e.to[0]}" cy="${e.to[1]}" r="${Y(8*i)}" fill="#fff" stroke="#000" stroke-width="${Y(2*i)}"/>`}let o=`<rect x="${Y(e.x-n)}" y="${Y(e.y-r)}" width="${Y(n*2)}" height="${Y(r*2)}" rx="${Y(t*.22)}" fill="#0a0a0a" fill-opacity=".8" stroke="${e.c??`#ffffff`}" stroke-opacity="${e.c?1:.45}" stroke-width="${Y((e.c?3:1.6)*i)}"/><text x="${e.x}" y="${Y(e.y+t*.36)}" font-size="${t}" font-weight="700" text-anchor="middle" fill="${e.c??`#fff`}">${e.t}</text>`;return a+(e.card?`<g class="plt-int__hot" data-card="${e.card}" role="button" tabindex="0" aria-label="${e.t}">${o}</g>`:o)}var gf=(e,t,n,r,i,a,o=500)=>`<text x="${t}" y="${n}" font-size="${r}" font-weight="${o}" text-anchor="${a}" fill="${i}" stroke="#000" stroke-width="6" paint-order="stroke" stroke-linejoin="round">${e}</text>`,_f=(e,t,n,r,i)=>{let a=`M${e+18} ${t}H${e}V${n}H${e+18}`;return`<path d="${a}" fill="none" stroke="#000" stroke-width="${13*i}"/><path d="${a}" fill="none" stroke="${r}" stroke-width="${6*i}"/>`};function vf(e,t){let{x:n,y:r}=Yd,i=Xd[e],a=t?Xd[t]:null;return`<path class="plt-int__zone" data-card="${e}" d="${`M${n+i[0]} ${r}A${i[0]} ${i[1]} 0 0 0 ${n} ${r-i[1]}`}${a?`L${n} ${r-a[1]}A${a[0]} ${a[1]} 0 0 1 ${n+a[0]} ${r}Z`:`L${n} ${r}Z`}" fill="#fff" fill-opacity="0"/>`}function yf(e){let t=e?1.8:1,n=``;for(let r of e?df.filter((e,t)=>t!==1):df)for(let i of[1,-1]){let a=uf(r,i),o=ff(a);n+=`<path d="${o}" fill="none" stroke="${tf}" stroke-width="${6*t}"/>`,e||(n+=`<path class="plt-int__run" d="${o}" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="26 110"/>`);let s=r>3?12:20,c=a[s],l=a[s+1],u=Math.atan2(l[1]-c[1],l[0]-c[0])*180/Math.PI;n+=`<path d="M22 0L-20 -20L-20 20Z" fill="${tf}" stroke="#000" stroke-width="3" transform="translate(${Y(c[0])} ${Y(c[1])}) rotate(${Y(u)}) scale(${t})"/>`}let r=rf*Math.PI/180,i=(e,n,r)=>{let i=`M${Y(Yd.x+e[0]*n)} ${Y(Yd.y+e[1]*n)}L${Y(Yd.x+e[0]*950)} ${Y(Yd.y+e[1]*950)}`;return`<path d="${i}" stroke="#000" stroke-width="${14*t}"/><path d="${i}" stroke="${r}" stroke-width="${6*t}" stroke-dasharray="26 16"/>`},a=[Math.sin(r),-Math.cos(r)];return e||(n+=i([0,-1],0,`#ffffff`)+i([0,1],Yd.r,`#ffffff`)),n+i(a,0,ef)+i([-a[0],-a[1]],Yd.r,ef)}function bf(e,t,n=qd(e)){let r=t===`small`,[i,a,o,s]=Jd[e],c=e===`whole`||e===`conv`||e===`mag`,l=cf[e][+!!r],u=``,d=nf[e].map(e=>pf(e,r)).join(``);if(e===`whole`&&!r&&(d=vf(`crust`,`mantle`)+vf(`mantle`,`outer`)+vf(`outer`,`inner`)+vf(`inner`,null)),e===`mag`&&(d=yf(r)+d),e===`top`){u=`<rect x="${i}" y="${a}" width="330" height="${s}" fill="#3f4c5f"/>`;let e=r?2:1;d=_f(104,549,570,$d,e)+_f(104,574,998,$d,e)+_f(520,592,692,ef,e)+_f(520,700,1044,ef,e)+(r?``:gf(`看成分分`,-140,390,42,$d,`middle`,700)+gf(`看軟硬分`,420,322,42,ef,`middle`,700))}let[f,p,m,h]=lf[e];return`<svg xmlns:xlink="http://www.w3.org/1999/xlink" class="plates-schem plates-schem--${t} plt-int" viewBox="${i} ${a} ${o} ${s}" role="${r?`img`:`group`}" aria-label="${Kd[e]}" font-family="Noto Sans TC Variable, Noto Sans TC, Microsoft JhengHei, sans-serif" preserveAspectRatio="xMidYMid meet">`+(e===`mag`?`<rect x="${i}" y="${a}" width="${o}" height="${s}" fill="#000"/>`:``)+u+`<image xlink:href="${n}" x="0" y="0" width="${c?2334:2e3}" height="${c?1556:1342}"/>`+d+(r?sf:of)[e].map(e=>hf(e,l)).join(``)+(r?``:gf(f,p,m,h,`#ece8df`,`end`))+`</svg>`}var xf={crust:{title:`地殼`,main:`地球最外層的岩石，【又薄又硬】。海底的地殼約5～7公里厚，陸地的地殼平均約40公里厚。`,extra:[`高大山脈底下的地殼特別厚，最厚可達70公里以上。`,`同樣大小的岩石，海洋地殼的比較重（密度比較大），大陸地殼的比較輕（密度比較小）。海洋板塊整塊又冷又重（密度比較大），和大陸板塊互相擠壓時，通常是它沉到下面。`,`地殼是板塊最上面的一層；板塊還包含它下面一段堅硬的地函。`]},mantle:{title:`地函`,main:`從地殼底下到約2900公里深，是這四層裡【最厚】的一層，占體積八成以上。地函是【固體】的岩石，又熱又受到很大的壓力，會極慢地流動。`,extra:[`鋼鐵受熱、受壓會變軟變形，地函的岩石也一樣，只是流動得非常慢，感覺不出來。`,`岩漿是深處的岩石在特定條件下局部熔化形成的，例如熱的地函往上升、壓力變小的時候。`]},outer:{title:`外地核`,main:`深度約2900～5150公里，主要是【液態】的鐵和鎳。地球的磁場主要在這裡產生。`,extra:[`這裡的溫度高達好幾千度，鐵和鎳熔化成液體。地殼、地函、外地核、內地核這四層裡，整層都是液體的是外地核。`]},inner:{title:`內地核`,main:`地球的最中心，半徑約1220公里，主要是【固態】的鐵和鎳。`,extra:[`內地核也非常熱，但是中心的【壓力極大】，讓鐵和鎳維持固體。`,`地球慢慢冷卻，外地核底部的鐵一點一點凝固，內地核就慢慢長大。`]},litho:{title:`岩石圈與軟流圈`,main:`地殼和地函最上面一段，合成堅硬的【岩石圈】；岩石圈裂成好幾塊，每一塊就是一個【板塊】。它下面比較軟、會慢慢流動的一層是【軟流圈】。`,extra:[`地殼、地函、地核是看【成分】分的；岩石圈、軟流圈是看【軟硬】分的。兩種分法看的是同一個地球。`,`岩石圈平均約100公里厚，各地差很多，有些海底比較薄，古老的大陸比較厚。`,`軟流圈是地函的一部分，也是固體，只是溫度高、比較軟，板塊就在它上面慢慢移動。`]},why:{title:`板塊為什麼會動`,main:`地球內部很熱，熱的地函慢慢上升、冷的慢慢下沉，形成【地函對流】，是板塊移動的重要原因之一。沉下去的海洋板塊，也會把後面的板塊拉過去。`,extra:[`【板塊拉力】：又冷又重的海洋板塊沉進地函，把後面的板塊一起拉過去。多數科學家認為這是最主要的力。板塊往下沉，也是地函對流的一部分。`,`【洋脊推力】：中洋脊比兩側的海底高，板塊受到重力影響，由高處往兩側推。這個力比板塊拉力小。`,`地函為什麼這麼熱？一部分是地球形成時留下的熱，一部分是岩石裡的放射性元素不斷放出的熱。`]},mag:{title:`地球的磁場從哪裡來`,main:`外地核裡【液態的鐵和鎳】不停流動，產生電流，電流再產生磁場。地球像一個大磁鐵，來源是這些流動的金屬。`,extra:[`地磁北極（S）在北極附近，它是地球磁場的S極，會吸引指北針的N極，所以指北針指向北方。`,`地磁的兩極和地理的南北極不在同一點，位置每年都在變，北邊的磁極曾測到一年移動約55公里。在臺灣，指北針大約偏西5度，這個角度叫【磁偏角】。`,`地球磁場的南北極曾經對調很多次，叫【地磁反轉】，最近一次在約78萬年前。`,`地球磁場像盾牌，能擋開大部分太陽吹來的帶電粒子，和大氣層一起保護地球上的生物。`]},wave:{title:`怎麼知道地球內部的樣子`,main:`人類還到不了地球深處，科學家靠【地震波】來推論：地震波穿過不同的層，速度和方向會改變。`,extra:[`地震波裡的S波不能通過液體。大地震發生後，離震央很遠的地方收不到直接傳來的S波，表示中間的外地核是液體。`,`P波可以通過液體，但是進入外地核時會變慢、轉彎。`,`地震波從地殼進到地函時，速度會突然變快，這個交界叫做【莫氏不連續面】。`]}};Object.keys(xf);var Sf=[{title:`地球裡面有幾層`,views:[{id:`whole`,label:`整顆地球`,card:`crust`},{id:`top`,label:`放大最外層`,card:`litho`}],cards:[`crust`,`mantle`,`outer`,`inner`,`litho`,`wave`]},{title:`板塊為什麼會動`,views:[{id:`conv`,label:`地函對流`,card:`why`},{id:`pull`,label:`板塊拉力`,card:`why`},{id:`push`,label:`洋脊推力`,card:`why`}],cards:[`why`,`litho`]},{title:`地磁從哪裡來`,views:[{id:`mag`,label:`地球的磁場`,card:`mag`}],cards:[`mag`,`outer`]}],Cf={icrust:{card:`crust`,view:`whole`},imantle:{card:`mantle`,view:`whole`},iouter:{card:`outer`,view:`whole`},iinner:{card:`inner`,view:`whole`},ilitho:{card:`litho`,view:`top`},iwave:{card:`wave`,view:`whole`},iwhy:{card:`why`,view:`conv`},ipull:{card:`why`,view:`pull`},ipush:{card:`why`,view:`push`},imag:{card:`mag`,view:`mag`}},wf=Object.keys(Cf),Tf=e=>Object.hasOwn(Cf,e);function Ef(e){return e===`ipull`?`板塊拉力`:e===`ipush`?`洋脊推力`:xf[Cf[e].card].title}var Df=e=>Sf.findIndex(t=>t.views.some(t=>t.id===e)),Of=[`icrust`,`iwhy`,`imag`],kf=(e,t=Ef(e))=>({id:`interior-${e}`,label:t,patch:{selection:Ns(e)}}),Af=(e,t)=>({id:`schem-${e}`,label:`看示意圖：${t}`,patch:{selection:Ns(e)}});function jf(e){return e===`iwave`?rl()?[Af(`fwaves`,vu.fwaves)]:[]:e===`ipull`?[Af(`conv`,nu.conv)]:e===`ipush`?[Af(`div`,nu.div)]:[]}function Mf(e,t){let{card:n,view:r}=Cf[e],i=xf[n],a=Df(r),o=Sf[a],s=wf.filter(t=>t!==e&&(o.views.some(e=>e.id===Cf[t].view)||o.cards.includes(Cf[t].card))),c=t??qd(r);return{name:i.title,kicker:`地球內部`,marked:!0,flags:[`未親核`],tagline:i.main,figureSvg:bf(r,`small`,c),zoomFigureSvg:bf(r,`zoom`,c),figureAlt:Kd[r],zoomable:!0,zoomGuide:{steps:Sf,view:r,card:n,figure:e=>({svg:bf(e,`zoom`),alt:Kd[e],moving:Gd.has(e)}),cardOf:e=>Mf(wf.find(t=>Cf[t].card===e))},...r===`whole`?{figureNote:`示意圖：地殼實際薄很多，這裡加厚才看得到`}:{},source:`示意圖，非按比例`,extra:{title:`延伸說明`,items:[...i.extra]},actions:jf(e),actionGroups:[...s.length>0?[{title:`這一步的其他說明`,actions:s.map(e=>e===`iwhy`?kf(e,`地函對流`):kf(e))}]:[],{title:`三個步驟`,actions:Sf.map((e,t)=>({...kf(Of[t],`${t+1} ${e.title}`),id:`interior-step-${t+1}`,pressed:t===a}))}],notes:{summary:`資料說明`,lines:[`圖：AI 影像生成，文字與箭頭由本站加上；非按比例。`]}}}var Nf={fwaves:[`iwave`,`地震波怎麼告訴我們地球內部的樣子`],conv:[`ipull`,`板塊為什麼會動：板塊拉力`],div:[`ipush`,`板塊為什麼會動：洋脊推力`]};function Pf(e,t){let n=Nf[e];return n?{...t,actions:[...t.actions??[],kf(...n)]}:t}function Ff(){return{id:`interior`,title:`地球內部`,unit:`步`,items:Sf.map((e,t)=>({id:Ns(Of[t]),selectedId:Ns(Of[t]),lead:`第${t+1}步`,name:e.title,trail:``}))}}var If=()=>wf.map(e=>({id:Ns(e),name:Ef(e),group:`示意圖`})),Lf=[[`板塊名稱：國家教育研究院樂詞網`],[`板塊名稱：國家教育研究院樂詞網`],[`板塊名稱：國家教育研究院樂詞網`],[`板塊名稱：國家教育研究院樂詞網`],[`板塊名稱：國家教育研究院樂詞網`],[`板塊名稱：國家教育研究院樂詞網`],[`USGS 2011-07-10日本本州外海地震 Tectonic Summary；齒向參考中央氣象署地震百問51〈何謂板塊運動？〉世界板塊圖與數位科普網〈漂浮的大地—板塊運動〉七大板塊分布圖（皆朝西北）`],[`板塊名稱：國家教育研究院樂詞網`],[`中央氣象署地震百問56`],[`中央氣象署〈地震百問〉56〈臺灣何以東部地區地震最多?〉（花東縱谷與海岸山脈是兩板塊的縫合帶）；中央氣象署〈臺灣地區地震活動特性探討〉`],[],[`板塊名稱與「馬來群島」：國家教育研究院樂詞網`],[`USGS〈Seismicity of the Earth 1900–2010, Himalaya and Vicinity〉`],[`USGS〈Seismicity of the Earth 1900–2012, Philippine Sea Plate and Vicinity〉；齒向參考中央氣象署地震百問51世界板塊圖與數位科普網七大板塊分布圖（菲律賓海板塊東緣南段齒朝西）`],[`美國地質調查所（2019年哈馬赫拉一帶規模7.1地震的構造摘要）；Bird（2003）`],[`美國地質調查所（澳洲板塊東緣地震圖、2009年峽灣地震摘要）`],[`板塊名稱：國家教育研究院樂詞網`],[],[`板塊名稱：國家教育研究院樂詞網`],[],[`美國地質調查所（萬那杜、東加、克馬德克地震摘要；新幾內亞一帶地震圖）`],[`美國地質調查所（澳洲板塊東緣地震圖、2009年峽灣地震摘要）`],[],[`板塊名稱：國家教育研究院樂詞網`],[],[`板塊名稱：國家教育研究院樂詞網`],[],[],[`板塊名稱：國家教育研究院樂詞網`],[`板塊名稱：國家教育研究院樂詞網`],[`板塊名稱：國家教育研究院樂詞網`],[`板塊名稱：國家教育研究院樂詞網`],[`板塊名稱：國家教育研究院樂詞網`],[],[],[],[],[],[`美國地質調查所〈Seismicity of the Earth 1900–2010, Mexico〉`],[],[`板塊名稱：國家教育研究院樂詞網`],[],[`臺大科教中心高瞻計畫〈板塊構造學說〉：錯動型板塊交界以聖安德里斯斷層為例`],[`美國地質調查所〈Seismicity of the Earth 1900–2010, Middle East and Vicinity〉`],[],[],[`板塊名稱：國家教育研究院樂詞網；美國地質調查所（加勒比一帶地震圖）`],[],[`美國地質調查所〈Seismotectonics of the Caribbean Region and Vicinity〉`],[],[`板塊名稱：國家教育研究院樂詞網`],[`位置參考中央氣象署〈地震百問〉51附的世界板塊圖（只參考圖上的界線位置，不採用文字說明）`],[],[`美國地質調查所（英屬哥倫比亞外海地震圖）`]],Rf={蘇格夏板塊:`國家教育研究院樂詞網（高中以下地球科學名詞）Scotia Plate＝蘇格夏板塊`},zf=`板塊的交界`,Bf={lead:`地球表面分成好幾塊大板塊，它們很慢很慢地移動。板塊交界的地方，常有地震、火山和高山。`,tips:[`紅線＝【聚合邊界】：兩個板塊互相擠壓。三角形的尖端指向誰，誰就在上面。`,`藍線＝【張裂（分離）邊界】：兩個板塊互相分開。`,`黑線＝【錯動（轉形）邊界】：兩個板塊水平錯開。線旁的一對箭頭＝兩側錯開的方向。`,`放大地圖後，交界兩側會出現金黃色的短箭頭：相向＝靠近、相背＝分開（示意）。`,`點地圖上任何一段邊界，這裡會說明。`]},Vf=[`紅線＝聚合：尖端指向誰，誰就在上面`,`藍線＝張裂（分離）：兩個板塊互相分開`,`黑線＝錯動（轉形）：兩個板塊水平錯開`],Hf=`灰色箭頭＝板塊【大致往哪個方向移動】；點一支箭頭，可以看它每年移動幾公分。`;function Uf(e){let t=(e?.layers??[]).includes(qu.move)?[...Bf.tips.slice(0,-1),Hf,Bf.tips.at(-1)]:Bf.tips;return{explore:[{title:zf,conclusion:Bf.lead,points:t}],lecture:[{title:zf,points:Vf}]}}function Wf(e){return`板塊與地震・${zf}`}var Gf=`板塊邊界：Hasterok\xA0等\xA02022⁠（CC\xA0BY\xA04.0）、PB2002⁠（Bird\xA02003）、臺灣一帶依中央氣象署`,Kf=`資料說明`;function qf(e){return e.replace(/^依據：/,``)}function Jf(e){let t=e.filter(e=>e.length>0);return t.length>0?{summary:Kf,lines:t}:void 0}var Yf={conv:`聚合邊界—擠壓`,div:`張裂（分離）邊界—分開`,trans:`錯動（轉形）邊界—錯開`},Xf=Yf.trans,Zf={conv:`兩個板塊互相【擠壓】。三角形的【尖端指向誰，誰就在上面】。`,convNoTeeth:`兩個板塊互相【擠壓】。這一段沒有畫三角形，看不出哪一個板塊在上面。`,off:`這一段是兩側板塊【水平錯開】的地方。線旁的一對箭頭＝兩側錯開的方向；比較短的段要放大才看得到箭頭。`,offNoSense:`這裡是兩個板塊的【交界】，兩側怎麼移動還沒有定論，所以不畫箭頭。`,div:`兩個板塊【互相分開】。地底的岩漿往上湧出、冷卻，變成新的地殼；在海底形成長長的海底山脈（中洋脊），在陸地上則形成裂谷。`},Qf={title:`延伸說明`,items:[`聚合邊界有兩種情形，圖上都畫成紅線。`,`【隱沒】：一塊板塊沉到另一塊板塊下面，通常是比較重的海洋板塊沉下去。交界常有很深的海溝，旁邊常有火山。`,`【碰撞】：兩塊大陸板塊互相推擠。大陸板塊比較輕，不容易沉入地底深處，地層被擠高，隆起成高山，例如喜馬拉雅山脈。`]},$f={title:`延伸說明`,items:[`這種兩側板塊水平錯開的邊界，叫做錯動（轉形）邊界；邊界上的斷層叫做轉形斷層。`]},ep={"PB2002+Hasterok2022":`位置：北緯20.63度以南依 PB2002 板塊邊界模型（Bird 2003，ODC-BY 1.0），以北依 Hasterok 等2022（CC BY 4.0）`};function tp(e){return`邊界類型：${e===`conv`?`聚合邊界`:e===`trans`?`錯動（轉形）邊界`:`張裂（分離）邊界`}，板塊構造學說依相對運動分的三類邊界之一（課綱 EIa-Vc-2）。`}var np={馬尼拉海溝:{plates:`歐亞板塊（隱沒到下方）→ 菲律賓海板塊（在上）`,land:`呂宋島西側外海、南海東緣`,lead:`歐亞板塊在南海這一側，沿著馬尼拉海溝隱沒到菲律賓海板塊下方。三角形的尖端指向菲律賓海板塊，所以菲律賓海板塊在上面。`,basis:`中央氣象署〈臺灣地區地震活動特性探討〉`}},rp={EU:`歐亞板塊`,PA:`太平洋板塊`,NA:`北美板塊`,SA:`南美板塊`,AF:`非洲板塊`,AU:`印澳板塊`,AN:`南極板塊`,PS:`菲律賓海板塊`,NZ:`納茲卡板塊`,CO:`科克斯板塊`,CA:`加勒比板塊`,AR:`阿拉伯板塊`,SC:`蘇格夏板塊`,JF:`胡安德富卡板塊`};function ip(e){let t=e.overTb?rp[e.overTb]:void 0,n=e.downTb?rp[e.downTb]:void 0;return!t||!n?null:e.side?e.sub===`sub`?`${n}（隱沒到下方）→ ${t}（在上）`:`${n} → ${t}（在上）`:`${n} ／ ${t}`}var ap={16:[`SA`,`AN`],18:[`SA`,`AN`],284:[`AR`,`AU`],286:[`AR`,`AU`],288:[`AR`,`AU`],461:[`AF`,`EU`],549:[`AR`,`EU`]},op={};function sp(e){return e.includes(`→`)?e.replace(/（隱沒到下方）|（在上）/g,``).replace(/\s*→\s*/g,` ／ `):e}var cp={6:`小安地列斯以東：權威原文說是很寬、不明顯的交界帶，「左移」查不到依據（V5 8b）`,16:`南桑威奇群島以南（南美—南極）：原和蘇格夏南緣一起列；蘇格夏南緣中段 USGS 說左移、西端有來源說右移，來源之間有爭議（V5 8d）`,18:`南桑威奇群島以南（同上）`,420:`蘇格夏南緣（同上，西端）`,422:`蘇格夏南緣（同上）`,557:`蘇格夏南緣（同上）`,558:`蘇格夏南緣（同上）`,559:`蘇格夏南緣（同上）`,571:`蘇格夏南緣（同上，西端）`};function lp(e,t,n=!1){let r=up(e,t);if(!n)return r;let i=Nt({t:e.t,side:e.side,...e.sense?{sense:e.sense}:{}},t),a=Dt(i);return{...r,fields:[...r.fields??[],{label:wt,value:At(i)}],...a?{notes:{summary:Kf,lines:[...r.notes?.lines??[],a]}}:{}}}function up(e,t){e.name&&(t=-1);let n=t>=0?gs[t]??null:null,r=e.t===`trans`,i=e.name?np[e.name]:void 0,a;a=e.t===`conv`?e.side?Zf.conv:Zf.convNoTeeth:e.t===`trans`?e.sense?Zf.off:Zf.offNoSense:n?.text?``:Zf.div,i&&(a=i.lead);let o=e.name?e.name:n?n.title:e.t===`conv`?`聚合邊界`:e.t===`div`?`張裂（分離）邊界`:`錯動（轉形）邊界`,s=n?.text??``,c=e.src?ep[e.src]:void 0,l=[tp(e.t),c?`${c}${i?`；隱沒方向：${i.basis}`:``}。`:``],u=n?Lf[t]??[]:[],d=e.id!==void 0&&e.id in cp?null:e.sense===`dex`?Ct:e.sense===`sin`?Mt:null,f=[];n?.sk&&f.push({id:`schem-${n.sk}`,label:`看示意圖：${nu[n.sk]}`,patch:{selection:Ns(n.sk)}});let p=e.id!==void 0&&e.id in op,m=!n&&e.id!==void 0?ap[e.id]:void 0,h=m?m.map(e=>rp[e]).join(` ↔ `):e.t===`conv`&&!i&&!n?ip(p?{...e,side:null}:e):e.t===`div`&&!i&&!n?ip({...e,side:null}):null,g=e.t===`conv`?{title:Qf.title,items:[...Qf.items]}:r&&!i?{title:$f.title,items:[...$f.items,...d?[d]:[]]}:null;return{name:o,marked:!0,...n&&!i&&fp[n.title]?{alias:fp[n.title]}:{},kicker:n?.k===`off`?Xf:Yf[e.t],tagline:a||s||o,...a&&s?{body:s}:{},fields:[{label:`兩側板塊`,value:i?i.plates:n?e.t===`conv`&&!e.side?sp(n.plates):n.plates:h??`—`},{label:`附近地形`,value:i?i.land:n?n.land:`—`}],...g?{extra:g}:{},...f.length>0?{actions:f}:{},notes:Jf([...l.map(qf),...u])}}var dp={北美板塊:`也稱北美洲板塊`,南美板塊:`也稱南美洲板塊`},fp={"聖安德里斯斷層（美國加州）":`或譯聖安地列斯斷層`};function pp(e){if(!Cs.includes(e))return null;let t=bs[e],n=dp[e];return{name:t?t.full:e,...n?{alias:n}:{},kicker:`板塊`,tagline:`這一塊叫「${e}」。地圖上的板塊名稱放在板塊大致中央；點邊界可以看兩側板塊怎麼互動。`,...t?{notes:Jf([`名稱依據：${Rf[e]??``}`])}:{}}}var mp={conv:`示意圖，非按比例・AI 生成，標註為本站加上`,coll:`示意圖，非按比例・AI 生成，標註為本站加上`,div:`示意圖，非按比例・AI 生成，標註為本站加上`,rift:`示意圖，非按比例・AI 生成，標註為本站加上`,tw:`示意圖，非按比例・上表面為 AI 生成圖經修圖，切面為重繪`};function hp(e,t){return`ex:${e}:${t}`}var gp=`示意圖，非按比例`;function _p(e){let t=/（依([^（）]+)）$/.exec(e);return t?[e.slice(0,t.index),t[1]]:[e,``]}function vp(e,t){let n=t?.(e),[r,i]=_p(tu[e].text),a=mp[e].replace(/^示意圖，非按比例・/,``);return{name:nu[e],kicker:`示意圖`,tagline:r,figureSvg:mu(e,`small`,n),zoomFigureSvg:mu(e,`zoom`,n),figureAlt:lu(e),zoomable:!0,actions:tu[e].ex.map((t,n)=>({id:`example-${e}-${n}`,label:`看例子：${t.n}`,patch:{selection:hp(e,n)}})),source:gp,notes:Jf([`圖：${a.replace(`AI 生成，標註為本站加上`,`AI 影像生成，文字與箭頭由本站加上`)}；非按比例。`,...i?[`說明依${i}。`]:[]])}}function yp(e){return`area:${e}`}function bp(e){return`pname:${Cs.indexOf(e)}`}function xp(){return[...Cs.map(e=>({id:bp(e),name:e,group:`板塊`})),...gs.flatMap((e,t)=>t in(_s.disabled??{})?[]:[{id:yp(t),name:e.title,group:`邊界的例子`}]),...iu.map(e=>({id:Ns(e),name:nu[e],group:`示意圖`})),...rl()?[...Ed(),...Ku(),...Ud()]:[],...Wd()?If():[],...yt(),...nl()?Ot():[],...Vs.map(e=>({id:Ks(e),name:Bs[e].cardName??Bs[e].name,group:`褶曲與陸塊`})),...jc.map(e=>({id:Nc(e),name:Ac[e].name,group:`褶曲與陸塊`}))]}function Sp(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`rocks`)===`preview`}function Cp(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`huline`)===`preview`}function wp(e=typeof location>`u`?``:location.search){let t=new URLSearchParams(e).get(`hum4`);return t===`pop`||t===`pop50`||t===`minerals`?t:null}var Tp=(e,t,n)=>{let r=new URLSearchParams(e).get(t);return n.find(e=>e===r)??n[0]},Ep=()=>typeof location>`u`?``:location.search,Dp=(e=Ep())=>Tp(e,`popcolor`,[`b`,`a`,`c`]),Op=(e=Ep())=>Tp(e,`minicon`,[`b`,`a`]),kp=(e=wp(),t=!0)=>t||e===`pop`||e===`pop50`,Ap=(e=wp(),t=!0)=>t||e===`minerals`;function jp(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`mapclub`)===`preview`}function Mp(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`pyramid`)===`preview`}function Np(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`religion`)===`preview`}function Pp(e=typeof location>`u`?``:location.search,t=!0){let n=new URLSearchParams(e);return n.get(`cnnet`)===`preview`||t&&n.get(`cnview`)!==`off`}function Fp(e=typeof location>`u`?``:location.search,t=!0){return t||new URLSearchParams(e).get(`xlink`)===`preview`}var Ip=[[`aswan-high-dam`,`亞斯文高壩`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/aswan-high-dam-85992/`],`Wikidata`,`https://www.wikidata.org/wiki/Q38891`],[`kariba-dam`,`卡里巴水壩`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/the-decline-of-lake-kariba-87485/`],`Wikidata`,`https://www.wikidata.org/wiki/Q1367609`],[`renaissance-dam`,`復興大壩`,`美國地質調查所、美國太空總署、Wikidata`,[`https://eros.usgs.gov/earthshots/grand-ethiopian-renaissance-dam-ethiopia`,`https://science.nasa.gov/earth/earth-observatory/a-grand-new-dam-on-the-nile-149691/`],`Wikidata`,`https://www.wikidata.org/wiki/Q1542454`],[`grand-coulee-dam`,`大古力水壩`,`美國墾務局、Wikidata`,[`https://www.usbr.gov/pn/grandcoulee/pubs/factsheet.pdf`,`https://www.usbr.gov/pn/grandcoulee/history/index.html`],`Wikidata`,`https://www.wikidata.org/wiki/Q930391`],[`oosterschelde-barrier`,`東斯海爾德擋潮閘`,`荷蘭基礎建設與水資源管理部水利總局、Wikidata`,[`https://www.rijkswaterstaat.nl/en/projects/iconic-structures/eastern-scheldt-barrier`],`Wikidata`,`https://www.wikidata.org/wiki/Q1893089`],[`thames-barrier`,`泰晤士河防洪閘`,`英國環境署、Wikidata`,[`https://www.gov.uk/guidance/the-thames-barrier`],`Wikidata`,`https://www.wikidata.org/wiki/Q948363`],[`tarbela-dam`,`塔貝拉水壩`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/tarbela-dam-pakistan-5539/`],`Wikidata`,`https://www.wikidata.org/wiki/Q1551258`],[`rance-tidal`,`朗斯潮汐發電廠`,`法國電力公司、Wikidata`,[`https://www.edf.fr/sites/groupe/files/2024-12/memoguide-la-rance-en.pdf`],`Wikidata`,`https://www.wikidata.org/wiki/Q1515445`],[`angel-falls`,`安赫爾瀑布`,`美國太空總署噴射推進實驗室、美國太空總署、Wikidata`,[`https://www.jpl.nasa.gov/images/pia03396-guiana-highlands-shaded-relief-and-colored-height/`,`https://science.nasa.gov/earth/earth-observatory/venezuelas-flat-topped-mountains-148520/`],`Wikidata`,`https://www.wikidata.org/wiki/Q80299`],[`nile-delta`,`尼羅河三角洲`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/the-nile-deltas-disappearing-farmland-149183/`,`https://science.nasa.gov/earth/earth-observatory/nile-river-delta-at-night-46820/`],`Wikidata`,`https://www.wikidata.org/wiki/Q179528`],[`ganges-delta`,`恆河三角洲`,`Edmonds 等（2020）《Nature Communications》、美國太空總署、Wikidata`,[`https://pmc.ncbi.nlm.nih.gov/articles/PMC7525510/`,`https://science.nasa.gov/earth/earth-observatory/ganges-river-delta-2491`],`Wikidata`,`https://www.wikidata.org/wiki/Q1163759`],[`mississippi-delta`,`密西西比河三角洲`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/winter-transforms-the-mississippi-river-delta-154838/`],`Wikidata`,`https://www.wikidata.org/wiki/Q1528035`],[`mekong-delta`,`湄公河三角洲`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/flooding-on-the-mekong-river-13982/`],`Wikidata`,`https://www.wikidata.org/wiki/Q1052867`],[`danube-delta`,`多瑙河三角洲`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/588`],`聯合國教科文組織世界遺產中心`,`https://whc.unesco.org/en/list/588`],[`okavango-delta`,`奧卡凡哥三角洲`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1432`],`聯合國教科文組織世界遺產中心`,`https://whc.unesco.org/en/list/1432`],[`amazon-mouth`,`亞馬孫河口`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/mouth-of-the-amazon-1161`],`Wikidata`,`https://www.wikidata.org/wiki/Q10264912`],[`rhine-valley`,`萊因河谷`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1066`],`聯合國教科文組織世界遺產中心`,`https://whc.unesco.org/en/list/1066`],[`pantanal`,`潘塔納爾濕地`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/999`],`聯合國教科文組織世界遺產中心`,`https://whc.unesco.org/en/list/999`],[`lake-chad`,`查德湖`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/the-ups-and-downs-of-lake-chad-91291/`],`Wikidata`,`https://www.wikidata.org/wiki/Q125309`],[`great-artesian-basin`,`大自流盆地`,`澳大利亞昆士蘭州政府、Wikidata`,[`https://wetlandinfo.detsi.qld.gov.au/wetlands/ecology/processes-systems/water/catchment-stories/gab/`],`Wikidata`,`https://www.wikidata.org/wiki/Q656985`],[`bay-of-fundy`,`芬迪灣`,`美國國家海洋暨大氣總署、Wikidata`,[`https://oceanservice.noaa.gov/facts/highesttide.html`],`Wikidata`,`https://www.wikidata.org/wiki/Q181857`],[`dujiangyan`,`都江堰`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1001`],`聯合國教科文組織世界遺產中心`,`https://whc.unesco.org/en/list/1001`],[`wadden-sea`,`瓦登海`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1314`],`聯合國教科文組織世界遺產中心`,`https://whc.unesco.org/en/list/1314`],[`atacama`,`阿他加馬沙漠`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/rare-snowfall-in-the-atacama-desert-154562/`],`Wikidata`,`https://www.wikidata.org/wiki/Q47141`],[`uyuni`,`烏尤尼鹽沼`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/lithium-harvesting-at-salar-de-uyuni-144976/`],`Wikidata`,`https://www.wikidata.org/wiki/Q76122`],[`perito-moreno`,`佩里托莫雷諾冰河`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/perito-moreno-glacier-argentina-78754/`],`Wikidata`,`https://www.wikidata.org/wiki/Q367943`],[`ilulissat`,`伊盧利薩特冰峽灣`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1149`],`聯合國教科文組織世界遺產中心`,`https://whc.unesco.org/en/list/1149`],[`skocjan-caves`,`什科茨揚溶洞`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/390`],`聯合國教科文組織世界遺產中心`,`https://whc.unesco.org/en/list/390`],[`thar-desert`,`塔爾沙漠`,`美國太空總署、美國地質調查所、Wikidata`,[`https://science.nasa.gov/photojournal/thar-desert/`,`https://pubs.usgs.gov/gip/deserts/types/index.html`],`Wikidata`,`https://www.wikidata.org/wiki/Q172691`],[`rub-al-khali`,`魯卜哈利沙漠`,`美國太空總署、Wikidata`,[`https://science.nasa.gov/earth/earth-observatory/ar-rub-al-khali-sand-sea-arabian-peninsula-50744/`],`Wikidata`,`https://www.wikidata.org/wiki/Q229269`],[`death-valley`,`死亡谷`,`美國國家公園署、Wikidata`,[`https://www.nps.gov/places/badwater-basin.htm`],`Wikidata`,`https://www.wikidata.org/wiki/Q799720`],[`good-hope`,`好望角`,`美國太空總署、美國太空總署噴射推進實驗室、Wikidata`,[`https://eol.jsc.nasa.gov/Collections/EarthObservatory/articles/TheCapeofGoodHope.htm`,`https://www.jpl.nasa.gov/images/pia04961-cape-town-south-africa-perspective-view-landsat-image-over-srtm-elevation/`],`Wikidata`,`https://www.wikidata.org/wiki/Q4092`]],Lp=[`尼加拉瀑布`,`維多利亞瀑布`,`伊瓜蘇瀑布`,`胡佛水壩`,`伊泰普水壩`,`須德海大堤（阿夫斯魯迪克）`,`新萬金防潮堤`,`南水北調中線取水口（陶岔）`,`琵琶湖`,`三峽大壩`,`烏魯魯`,`米佛峽灣`,`蓋朗厄爾峽灣`,`少女峰與阿萊奇冰河`,`巨人堤道`,`下龍灣`,`桂林灕江`,`卡帕多奇亞`,`辛格韋德利`,`大峽谷`],Rp=[`projection`,`timezone`,`circulation`,`enso`,`terrain`,`climate`,`plates`,`human`,`nav`];function zp(e,t){let n=e=>{if(e===`base`)return-1;let t=Rp.indexOf(e);return t<0?Rp.length:t};return[...e].sort((e,r)=>n(t(e))-n(t(r)))}var Bp=[[`great-wall`,`長城（八達嶺段）`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/438`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D438`],[`terracotta-army`,`秦始皇陵兵馬俑`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/441`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D441`],[`beijing-palace`,`北京故宮（紫禁城）`,`聯合國教科文組織世界遺產中心、故宮博物院`,[`https://whc.unesco.org/en/list/439`,`https://www.dpm.org.cn/explore/building/236465.html`,`https://www.dpm.org.cn/about/about_view.html`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D439`],[`yinxu`,`殷墟`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1114`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1114`],[`guilin-lijiang`,`桂林灕江`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1248`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1248`],[`huangshan`,`黃山`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/547`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D547`],[`taishan`,`泰山`,`中國國家文物局、聯合國教科文組織世界遺產中心`,[`http://www.ncha.gov.cn/art/2024/8/8/art_2791_190667.html`,`https://whc.unesco.org/en/list/437`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D437`],[`hzmb`,`港珠澳大橋`,`香港特別行政區政府港珠澳大橋網站、廣東省委港澳辦、香港特別行政區政府海事處`,[`https://www.hzmb.gov.hk/tc/index.html`,`https://www.gdhmo.gov.cn/kjjcssjs/content/post_54515.html`],`香港特別行政區政府海事處`,`https://www.mardep.gov.hk/filemanager/tc/share/notices/pdf/mdn17166c.pdf`],[`yellowstone`,`黃石國家公園`,`美國國家公園署、美國地質調查所`,[`https://www.nps.gov/yell/learn/historyculture/index.htm`,`https://www.nps.gov/yell/learn/nature/volcano.htm`,`https://www.nps.gov/yell/learn/nature/hydrothermal-features.htm`],`美國地質調查所`,`https://carto.nationalmap.gov/arcgis/rest/services/geonames/MapServer/7/query?f=json&outSR=4326&outFields=*&where=gaz_id%3D1592386`],[`yosemite`,`優勝美地國家公園`,`美國國家公園署、聯合國教科文組織世界遺產中心`,[`https://www.nps.gov/yose/learn/nature/geology.htm`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D308`],[`hawaii-volcanoes`,`夏威夷火山國家公園（基拉韋亞火山）`,`美國國家公園署、美國地質調查所`,[`https://www.nps.gov/havo/learn/nature/volcanoes.htm`,`https://www.nps.gov/havo/index.htm`],`美國地質調查所`,`https://volcanoes.usgs.gov/hans-public/notice/DOI-USGS-HVO-2026-12-22T17:47:08+00:00`],[`niagara-falls`,`尼加拉瀑布`,`美國紐約州尼加拉瀑布州立公園、美國地質調查所`,[`https://www.niagarafallsstatepark.com/park-information/amazing-niagara-facts/`],`美國地質調查所`,`https://carto.nationalmap.gov/arcgis/rest/services/geonames/MapServer/7/query?f=json&outSR=4326&outFields=*&where=gaz_id%3D958544`],[`statue-of-liberty`,`自由女神像`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/307`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D307`],[`independence-hall`,`費城獨立廳`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/78`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D78`],[`hoover-dam`,`胡佛水壩`,`美國墾務局`,[`https://www.usbr.gov/projects/index.php?id=122`,`https://www.usbr.gov/lc/hooverdam/faqs/damfaqs.html`],`美國墾務局`,`https://www.usbr.gov/projects/index.php?id=122`],[`golden-gate`,`金門大橋`,`金門大橋官方網站、美國國家航空暨太空總署`,[`https://www.goldengate.org/bridge/history-research/bridge-construction/opening-fiesta-week/`,`https://www.goldengate.org/bridge/history-research/statistics-data/design-construction-stats/`],`美國國家航空暨太空總署`,`https://science.gsfc.nasa.gov/attic/eclipse2017.gsfc.nasa.gov/working-geographic-coordinates.html`],[`kennedy-space-center`,`甘迺迪太空中心`,`美國國家航空暨太空總署、美國國家公園署`,[`https://www.nasa.gov/centers-and-facilities/kennedy/`,`https://www.nps.gov/articles/john-f-kennedy-space-center.htm`],`美國國家航空暨太空總署`,`https://www.jpl.nasa.gov/images/pia01918-john-f-kennedy-space-center/`],[`himeji-castle`,`姬路城`,`姬路市、聯合國教科文組織世界遺產中心、日本國土地理院`,[`https://www.city.himeji.lg.jp/castle/0000007750.html`,`https://whc.unesco.org/en/list/661`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%A7%AB%E8%B7%AF%E5%9F%8E`],[`kiyomizu-dera`,`京都清水寺`,`聯合國教科文組織世界遺產中心、清水寺、日本國土地理院`,[`https://whc.unesco.org/en/list/688`,`https://www.kiyomizudera.or.jp/history.php`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%B8%85%E6%B0%B4%E5%AF%BA`],[`todaiji`,`奈良東大寺`,`聯合國教科文組織世界遺產中心、奈良縣立圖書情報館、東大寺、日本國土地理院`,[`https://whc.unesco.org/en/list/870`,`https://www.library.pref.nara.jp/sites/default/files/2024-11/zuroku_shomu.pdf`,`https://www.todaiji.or.jp/history/`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%A4%A7%E4%BB%8F%E6%AE%BF`],[`genbaku-dome`,`廣島和平紀念碑`,`聯合國教科文組織世界遺產中心、廣島市、日本國土地理院`,[`https://whc.unesco.org/en/list/775`,`https://www.city.hiroshima.lg.jp/english/peace/1029920/1009857.html`,`https://www.city.hiroshima.lg.jp/atomicbomb-peace/fukko/1021101/1026919/1020911.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%8E%9F%E7%88%86%E3%83%89%E3%83%BC%E3%83%A0`],[`itsukushima`,`嚴島神社`,`聯合國教科文組織世界遺產中心、嚴島神社、日本國土地理院`,[`https://whc.unesco.org/en/list/776`,`https://www.itsukushimajinja.jp/jp/history.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%8E%B3%E5%B3%B6%E7%A5%9E%E7%A4%BE`],[`shirakawa-go`,`合掌村`,`聯合國教科文組織世界遺產中心、日本國土地理院`,[`https://whc.unesco.org/en/list/734`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E8%8D%BB%E7%94%BA%E5%90%88%E6%8E%8C%E9%80%A0%E3%82%8A%E9%9B%86%E8%90%BD`],[`lake-biwa`,`琵琶湖`,`滋賀縣、日本國土地理院`,[`https://www.pref.shiga.lg.jp/ippan/kankyoshizen/biwako/gaiyou.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E7%90%B5%E7%90%B6%E6%B9%96`],[`seikan-tunnel`,`青函隧道`,`北海道旅客鐵道株式會社、日本國土地理院`,[`https://www.jrhokkaido.co.jp/network/seikan/02.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E9%9D%92%E5%87%BD%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB`],[`akashi-bridge`,`明石海峽大橋`,`本州四國連絡高速道路株式會社、日本國土地理院`,[`https://www.jb-honshi.co.jp/bridgeworld/bridge.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%98%8E%E7%9F%B3%E6%B5%B7%E5%B3%A1%E5%A4%A7%E6%A9%8B`],[`kansai-airport`,`關西國際機場`,`大阪府、日本國土交通省、日本國土地理院`,[`https://www.pref.osaka.lg.jp/o020060/kutai/kuusen/kankuu_gaiyou.html`,`https://www.mlit.go.jp/hakusyo/transport/heisei10/index2091/1020914.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E9%96%A2%E8%A5%BF%E5%9B%BD%E9%9A%9B%E7%A9%BA%E6%B8%AF`],[`gyeongju`,`慶州歷史遺址`,`聯合國教科文組織世界遺產中心、維基數據`,[`https://whc.unesco.org/en/list/976`],`維基數據`,`https://www.wikidata.org/wiki/Q17278215`],[`bulguksa-seokguram`,`佛國寺與石窟庵`,`聯合國教科文組織世界遺產中心、美國大都會藝術博物館、維基數據`,[`https://whc.unesco.org/en/list/736`,`https://www.metmuseum.org/essays/korean-buddhist-sculpture-5th-9th-century`],`維基數據`,`https://www.wikidata.org/wiki/Q488758`],[`changdeokgung`,`昌德宮`,`南韓國家遺產廳、聯合國教科文組織世界遺產中心、維基數據`,[`https://royal.khs.go.kr/ENG/contents/E102010000.do`,`https://whc.unesco.org/en/list/816`],`維基數據`,`https://www.wikidata.org/wiki/Q12618615`],[`hwaseong`,`水原華城`,`聯合國教科文組織世界遺產中心、維基數據`,[`https://whc.unesco.org/en/list/817`],`維基數據`,`https://www.wikidata.org/wiki/Q482423`],[`haeinsa`,`海印寺藏經板殿`,`聯合國教科文組織世界遺產中心、維基數據`,[`https://whc.unesco.org/en/list/737`],`維基數據`,`https://www.wikidata.org/wiki/Q490798`],[`hallasan`,`漢拏山`,`南韓國家地圖集（國土地理資訊院）、維基數據`,[`https://nationalatlas.ngii.go.kr/pages/page_3781.php`],`維基數據`,`https://www.wikidata.org/wiki/Q18657526`],[`seongsan`,`城山日出峰`,`聯合國教科文組織世界遺產中心、維基數據`,[`https://whc.unesco.org/en/list/1264`],`維基數據`,`https://www.wikidata.org/wiki/Q122225`],[`incheon-airport`,`仁川國際機場`,`仁川機場公司、維基數據`,[`https://www.airport.kr/co_en/4382/subview.do`],`維基數據`,`https://www.wikidata.org/wiki/Q20932`],[`angkor-wat`,`吳哥窟`,`柬埔寨吳哥遺址管理機關（APSARA）、聯合國教科文組織世界遺產中心、維基數據`,[`https://apsaraauthority.gov.kh/angkor-wat/`,`https://whc.unesco.org/en/list/668`],`維基數據`,`https://www.wikidata.org/wiki/Q43473`],[`borobudur`,`婆羅浮屠`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/592`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D592`],[`ha-long-bay`,`下龍灣`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/672`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D672`],[`melaka`,`麻六甲`,`聯合國教科文組織世界遺產中心、維基數據`,[`https://whc.unesco.org/en/list/1223`],`維基數據`,`https://www.wikidata.org/wiki/Q1954873`],[`taj-mahal`,`泰姬瑪哈陵`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/252`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D252`],[`moenjodaro`,`摩亨佐達羅`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/138`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D138`],[`sundarbans`,`孫德爾本斯`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/798`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D798`],[`petra`,`佩特拉`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/326`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D326`],[`persepolis`,`波斯波利斯`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/114`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D114`],[`babylon`,`巴比倫`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/278`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D278`],[`cappadocia`,`卡帕多奇亞`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/357`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D357`],[`samarkand`,`撒馬爾罕`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/603`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D603`],[`giza-pyramids`,`吉薩金字塔`,`埃及觀光與文物部、聯合國教科文組織世界遺產中心`,[`https://egymonuments.gov.eg/archaeological-sites/giza-plateau/`,`https://egymonuments.gov.eg/monuments/the-great-pyramid/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D86`],[`abu-simbel`,`阿布辛貝神殿`,`埃及觀光與文物部、聯合國教科文組織世界遺產中心`,[`https://egymonuments.gov.eg/archaeological-sites/abu-simbel/`,`https://whc.unesco.org/en/activities/172/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D88`],[`victoria-falls`,`維多利亞瀑布`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/509`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D509`],[`serengeti`,`塞倫蓋蒂國家公園`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/156`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D156`],[`goree`,`戈雷島`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/26`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D26`],[`chichen-itza`,`奇琴伊察`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/483`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D483`],[`machu-picchu`,`馬丘比丘`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/274`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D274`],[`galapagos`,`加拉巴哥群島`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/1`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1`],[`iguazu-falls`,`伊瓜蘇瀑布`,`聯合國教科文組織世界遺產中心、阿根廷國家地理院（IGN）內陸水體點圖層`,[`https://whc.unesco.org/en/list/303`],`阿根廷國家地理院（IGN）內陸水體點圖層`,`https://wms.ign.gob.ar/geoserver/ows?service=WFS&version=2.0.0&request=GetFeature&count=60&outputFormat=application/json&srsName=EPSG:4326&typeNames=ign:puntos_de_aguas_continentales_BH180&bbox=-54.50,-25.75,-54.38,-25.62,EPSG:4326`],[`itaipu-dam`,`伊泰普水壩`,`伊泰普水力發電廠官網、維基數據`,[`https://www.itaipu.gov.br/sala-de-imprensa/perguntas-frequentes`],`維基數據`,`https://www.wikidata.org/wiki/Q244169`],[`easter-island`,`復活節島`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/715`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D715`],[`banff`,`班夫國家公園`,`加拿大公園管理局、聯合國教科文組織世界遺產中心、加拿大地名資料庫`,[`https://parks.canada.ca/lhn-nhs/ab/caveandbasin/culture/heritage-legacy`,`https://whc.unesco.org/en/list/304`],`加拿大地名資料庫`,`https://geogratis.gc.ca/services/geoname/en/geonames.json?q=Banff&num=12`],[`old-quebec`,`魁北克舊城`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/300`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D300`],[`rideau-canal`,`麗都運河`,`聯合國教科文組織世界遺產中心、加拿大地名資料庫`,[`https://whc.unesco.org/en/list/1221`],`加拿大地名資料庫`,`https://geogratis.gc.ca/services/geoname/en/geonames.json?q=Rideau%20Canal&num=8`],[`uluru`,`烏魯魯`,`澳大利亞國家公園署、維基數據`,[`https://uluru.gov.au/discover/highlights/uluru/`,`https://uluru.gov.au/discover/nature/geology/`,`https://uluru.gov.au/discover/culture/uluru-climb-closure/`],`維基數據`,`https://www.wikidata.org/wiki/Q33910`],[`sydney-opera-house`,`雪梨歌劇院`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/166`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D166`],[`milford-sound`,`米佛峽灣`,`聯合國教科文組織世界遺產中心、紐西蘭保育部、國際地質科學聯合會地質遺產網站、紐西蘭地名資料庫`,[`https://whc.unesco.org/en/list/551`,`https://www.doc.govt.nz/parks-and-recreation/places-to-go/fiordland/places/fiordland-national-park/`,`https://iugs-geoheritage.org/geoheritage_sites/fjords-and-towering-sea-cliffs-of-fiordland/`],`紐西蘭地名資料庫`,`https://gazetteer.linz.govt.nz/places?id=7367`],[`tongariro`,`東加里羅國家公園`,`紐西蘭保育部、聯合國教科文組織世界遺產中心、紐西蘭地質災害監測網（GeoNet）`,[`https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/tongariro-national-park/`,`https://whc.unesco.org/en/list/421`],`紐西蘭地質災害監測網（GeoNet）`,`https://api.geonet.org.nz/volcano/val`],[`jungfrau-aletsch`,`少女峰與阿萊奇冰河`,`少女峰鐵道、聯合國教科文組織世界遺產中心、瑞士聯邦地形測量局`,[`https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/`,`https://whc.unesco.org/en/list/1037`],`瑞士聯邦地形測量局`,`https://api3.geo.admin.ch/rest/services/api/SearchServer?searchText=Grosser%20Aletschgletscher&type=locations&origins=gazetteer&sr=4326&limit=4`],[`geirangerfjord`,`蓋朗厄爾峽灣`,`挪威大百科全書、聯合國教科文組織世界遺產中心、挪威測繪局`,[`https://snl.no/Geirangerfjorden`,`https://whc.unesco.org/en/list/1195`],`挪威測繪局`,`https://ws.geonorge.no/stedsnavn/v1/navn?sok=Geirangerfjorden&treffPerSide=3&utkoordsys=4258`],[`thingvellir`,`辛格韋德利`,`辛格韋德利國家公園、聯合國教科文組織世界遺產中心、冰島測繪機關`,[`https://www.thingvellir.is/en/education/nature/tectonic-movements`,`https://whc.unesco.org/en/list/1152`],`冰島測繪機關`,`https://gis.lmi.is/geoserver/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=IS_50V:ornefni_linur&outputFormat=application/json&srsName=EPSG:4326&bbox=64.2595,-21.1229,64.2600,-21.1225,urn:ogc:def:crs:EPSG::4326`],[`etna`,`埃特納火山`,`聯合國教科文組織世界遺產中心、美國國家海洋暨大氣總署`,[`https://whc.unesco.org/en/list/1427`],`美國國家海洋暨大氣總署`,`https://www.ngdc.noaa.gov/hazel/hazard-service/api/v1/volcanolocs?country=Italy`],[`santorini`,`聖托里尼島`,`美國國家航空暨太空總署、美國國家海洋暨大氣總署`,[`https://science.nasa.gov/earth/earth-observatory/santorinis-hidden-worlds-154523/`],`美國國家海洋暨大氣總署`,`https://www.ngdc.noaa.gov/hazel/hazard-service/api/v1/volcanolocs?country=Greece`],[`giants-causeway`,`巨人堤道`,`聯合國教科文組織世界遺產中心、英國國民信託`,[`https://whc.unesco.org/en/list/369`,`https://www.nationaltrust.org.uk/visit/northern-ireland/giants-causeway/history-of-giants-causeway`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D369`],[`acropolis`,`雅典衛城`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/404`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D404`],[`colosseum`,`羅馬競技場`,`義大利《Treccani》百科全書、聯合國教科文組織世界遺產中心`,[`https://www.treccani.it/enciclopedia/colosseo_(Enciclopedia-Italiana)/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D91`],[`pompeii`,`龐貝古城`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/829`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D829`],[`florence`,`佛羅倫斯（聖母百花大教堂）`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/174`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D174`],[`pisa`,`比薩斜塔`,`比薩大教堂管理處、聯合國教科文組織世界遺產中心`,[`https://www.opapisa.it/en/square-of-miracles/tower/`,`https://whc.unesco.org/en/list/395`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D395`],[`versailles`,`凡爾賽宮`,`凡爾賽宮、聯合國教科文組織世界遺產中心`,[`https://en.chateauversailles.fr/discover/estate/palace`,`https://en.chateauversailles.fr/discover/estate/palace/hall-mirrors`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D83`],[`cologne-cathedral`,`科隆大教堂`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/292`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D292`],[`stonehenge`,`巨石陣`,`英格蘭遺產、聯合國教科文組織世界遺產中心`,[`https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D373`],[`westminster`,`西敏宮（大笨鐘）`,`聯合國教科文組織世界遺產中心、英國國會、英格蘭歷史建築登錄`,[`https://whc.unesco.org/en/list/426`,`https://www.parliament.uk/about/living-heritage/building/palace/big-ben/facts-figures/`],`英格蘭歷史建築登錄`,`https://services-eu1.arcgis.com/ZOdPfBS3aqqDYPUQ/arcgis/rest/services/National_Heritage_List_for_England_NHLE_v02_VIEW/FeatureServer/0/query?where=ListEntry%3D1226284&outFields=ListEntry,Name,Grade,NGR&outSR=4326&f=json`],[`auschwitz`,`奧斯威辛－比克瑙集中營遺址`,`聯合國教科文組織世界遺產中心、奧斯威辛－比克瑙紀念館`,[`https://whc.unesco.org/en/list/31`,`https://www.auschwitz.org/en/history/auschwitz-and-shoah/the-number-of-victims/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D31`],[`kremlin`,`克里姆林宮與紅場`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/545`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D545`],[`alhambra`,`阿爾罕布拉宮`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/314`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D314`],[`sagrada-familia`,`聖家堂`,`聖家堂、聯合國教科文組織世界遺產中心`,[`https://sagradafamilia.org/en/history-of-the-temple`,`https://whc.unesco.org/en/list/320`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D320`],[`eiffel-tower`,`艾菲爾鐵塔`,`艾菲爾鐵塔、法國國家地理研究院`,[`https://www.toureiffel.paris/en/the-monument/history`,`https://www.toureiffel.paris/en/the-monument/key-figures`],`法國國家地理研究院`,`https://data.geopf.fr/geocodage/search?q=tour%20eiffel%20paris&index=poi&limit=3`],[`iron-bridge`,`鐵橋（鐵橋谷）`,`英格蘭遺產、聯合國教科文組織世界遺產中心、英格蘭歷史建築登錄`,[`https://www.english-heritage.org.uk/visit/places/iron-bridge/history/`,`https://whc.unesco.org/en/list/371`],`英格蘭歷史建築登錄`,`https://services-eu1.arcgis.com/ZOdPfBS3aqqDYPUQ/arcgis/rest/services/National_Heritage_List_for_England_NHLE_v02_VIEW/FeatureServer/0/query?where=ListEntry%3D1038659&outFields=ListEntry,Name,Grade,NGR&outSR=4326&f=json`],[`kinderdijk`,`小孩堤防風車群`,`聯合國教科文組織世界遺產中心`,[`https://whc.unesco.org/en/list/818`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D818`],[`afsluitdijk`,`須德海大堤（阿夫斯魯迪克）`,`荷蘭國家水利署、荷蘭地籍局`,[`https://www.rijkswaterstaat.nl/water/waterbeheer/bescherming-tegen-het-water/100-jaar-zuiderzeewet`,`https://www.rijkswaterstaat.nl/en/projects/iconic-structures/the-afsluitdijk`],`荷蘭地籍局`,`https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?q=Breezanddijk&rows=3&fl=weergavenaam,centroide_ll,type`],[`channel-tunnel`,`英法海底隧道`,`英國土木工程師學會、法國國家地理研究院`,[`https://www.ice.org.uk/what-is-civil-engineering/infrastructure-projects/the-channel-tunnel`],`法國國家地理研究院`,`https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:troncon_de_voie_ferree&OUTPUTFORMAT=application/json&COUNT=1000&SRSNAME=EPSG:4326&BBOX=50.9,1.2,51.15,1.80,urn:ogc:def:crs:EPSG::4326`],[`mecca`,`麥加`,`沙烏地阿拉伯外交部、美國國會圖書館、世界衛生組織東地中海區域辦事處、維基數據`,[`https://www.mofa.gov.sa/en/ksa/Pages/default.aspx`,`https://blogs.loc.gov/international-collections/2022/07/the-hajj-to-mecca/`,`https://www.emro.who.int/emhj-volume-25-2019/volume-25-issue-10/health-issues-in-the-hajj-pilgrimage-a-literature-review.html`],`維基數據`,`https://www.wikidata.org/wiki/Q428858`],[`mogao`,`敦煌莫高窟`,`聯合國教科文組織世界遺產中心、OpenStreetMap 貢獻者`,[`https://whc.unesco.org/en/list/440/`],`OpenStreetMap 貢獻者`,`https://www.openstreetmap.org/way/1308425685`],[`jiuzhaigou`,`九寨溝`,`聯合國教科文組織世界遺產中心、九寨溝景區官方網站`,[`https://whc.unesco.org/en/list/637/`,`https://www.jiuzhai.com/about/jiuzhai-valley`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D637`],[`taocha`,`南水北調中線取水口（陶岔）`,`中國水利部南水北調司、中國新聞網（引述南水北調中線公司）、OpenStreetMap 貢獻者`,[`http://nsbd.mwr.gov.cn/zx/zj/qmts11/yw/202512/t20251215_2095201.html`,`https://www.chinanews.com.cn/sh/shipin/cns-d/2022/10-14/news940368.shtml`,`https://www.chinanews.com.cn/sh/shipin/cns-d/2022/10-13/news940223.shtml`],`OpenStreetMap 貢獻者`,`https://www.openstreetmap.org/way/962485377`],[`mount-rushmore`,`拉什莫爾山`,`美國國家公園署、美國最高法院判決（United States v. Sioux Nation of Indians，1980年；康乃爾大學法律資訊研究所收錄）`,[`https://www.nps.gov/articles/000/mount-rushmore-national-memorial-501080.htm`,`https://www.nps.gov/moru/learn/kidsyouth/student-guide.htm`,`https://www.nps.gov/moru/learn/kidsyouth/how-big-are-the-heads.htm`,`https://www.law.cornell.edu/supremecourt/text/448/371`],`美國國家公園署`,`https://www.nps.gov/moru/planyourvisit/gps.htm`],[`yakushima`,`屋久島`,`聯合國教科文組織世界遺產中心、日本環境省、日本國土地理院`,[`https://whc.unesco.org/en/list/662/`,`https://www.env.go.jp/park/yakushima/ywhcc/common/data/np/syokubutunohouko.pdf`,`https://www.env.go.jp/park/yakushima/ywhcc/wh/toroku.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%B1%8B%E4%B9%85%E5%B3%B6`],[`horyuji`,`法隆寺`,`法隆寺官方網站、聯合國教科文組織世界遺產中心`,[`https://www.horyuji.or.jp/sp/cht/garan/`,`https://whc.unesco.org/en/list/660/`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D660`],[`seto-ohashi`,`瀨戶大橋`,`日本本州四國連絡高速道路公司、日本國土地理院`,[`https://www.jb-honshi.co.jp/customer_index/guide/route-guide/use_d.html`,`https://www.jb-honshi.co.jp/seto-ohashi/shoukai/rekishi4.html`,`https://www.jb-honshi.co.jp/corp_index/company/integrated_report/pdf/integrated_report2026-c.pdf`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E5%B2%A9%E9%BB%92%E5%B3%B6%E6%A9%8B`],[`kurobe-dam`,`黑部水壩`,`日本文化廳、日本國土地理院`,[`https://www.bunka.go.jp/kindai/kenzoubutsu/research_doboku/denryoku/hatudensho/p007/index.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E9%BB%92%E9%83%A8%E3%83%80%E3%83%A0`],[`gyeongbokgung`,`景福宮`,`南韓國家遺產廳宮陵遺蹟本部、韓國民族文化大百科、維基數據`,[`https://royal.khs.go.kr/ROYAL/contents/R101010000.do`,`https://encykorea.aks.ac.kr/Article/E0061926`],`維基數據`,`https://www.wikidata.org/wiki/Q10855678`],[`incheon-bridge`,`仁川大橋`,`南韓仁川廣域市政府、南韓〈船舶交通管制規定〉附表一`,[`https://www.incheon.go.kr/goodmorning/GOOD010301/view?nttNo=2035960`,`https://www.incheon.go.kr/goodmorning/GOOD010301/view?nttNo=1982092&curPage=&srchKey=&srchWord=&srchCategoryCode=&srchPblicteIssnoCode=`],`南韓〈船舶交通管制規定〉附表一`,`https://www.law.go.kr/LSW//flDownload.do?flSeq=169768433`],[`saemangeum`,`新萬金防潮堤`,`南韓新萬金開發廳、南韓〈船舶交通管制規定〉附表一`,[`https://www.saemangeum.go.kr/sda/sub.do?key=2009074419299`,`https://www.saemangeum.go.kr/sda/sub.do?key=2009074386157`,`https://www.saemangeum.go.kr/sda/content.do?key=2010083568318`],`南韓〈船舶交通管制規定〉附表一`,`https://www.law.go.kr/LSW//flDownload.do?flSeq=169768433`],[`seoraksan`,`雪嶽山`,`韓國民族文化大百科、南韓國立公園公團、OpenStreetMap 貢獻者`,[`https://encykorea.aks.ac.kr/Article/E0029053`,`https://encykorea.aks.ac.kr/Article/E0029054`,`https://seorak.knps.or.kr/front/portal/visit/visitCourseMain.do?parkId=120400&menuNo=7020093`],`OpenStreetMap 貢獻者`,`https://www.openstreetmap.org/node/5739515162`],[`soyang-dam`,`昭陽江水壩`,`韓國民族文化大百科、南韓江原特別自治道春川市政府、OpenStreetMap 貢獻者`,[`https://encykorea.aks.ac.kr/Article/E0030190`,`https://encykorea.aks.ac.kr/Article/E0030195`,`https://bomnae.chuncheon.go.kr/contentView?contentNo=2022&no=400`],`OpenStreetMap 貢獻者`,`https://www.openstreetmap.org/way/583787488`],[`three-gorges-dam`,`三峽大壩`,`美國太空總署噴射推進實驗室、美國地質調查局、美國國家地理學會`,[`https://photojournal.jpl.nasa.gov/catalog/PIA15655`,`https://www.usgs.gov/water-science-school/science/three-gorges-dam-worlds-largest-hydroelectric-plant`,`https://education.nationalgeographic.org/resource/understanding-rivers/`],`美國太空總署噴射推進實驗室`,`https://photojournal.jpl.nasa.gov/catalog/PIA15655`],[`toya`,`洞爺湖`,`日本國土交通省觀光廳、北海道觀光機構、日本國土地理院`,[`https://www.mlit.go.jp/tagengo-db/H30-00063.html`,`https://www.visit-hokkaido.jp/tw/spot/detail_10050.html`],`日本國土地理院`,`https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%B4%9E%E7%88%BA%E6%B9%96`],[`shiretoko`,`知床半島`,`聯合國教科文組織世界遺產中心、維基數據`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1193`],`維基數據`,`https://www.wikidata.org/wiki/Q739391`],[`tomioka-silk-mill`,`富岡製絲廠`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1449`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1449`],[`liangzhu`,`良渚古城遺址`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1592`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1592`],[`fujian-tulou`,`福建土樓（高北土樓群）`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1113`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1113`],[`honghe-hani`,`紅河哈尼梯田`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1111`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1111`],[`wulingyuan`,`武陵源`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D640`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D640`],[`jongmyo`,`宗廟`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D738`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D738`],[`ganghwa-dolmen`,`江華支石墓`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D977`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D977`],[`cordillera-terraces`,`菲律賓科迪勒拉山水稻梯田`,`聯合國教科文組織世界遺產中心、維基數據`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D722`],`維基數據`,`https://www.wikidata.org/wiki/Q826551`],[`lumbini`,`藍毗尼`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D666`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D666`],[`teotihuacan`,`特奧蒂瓦坎`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D414`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D414`],[`nasca-lines`,`納斯卡線`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D700`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D700`],[`great-zimbabwe`,`大辛巴威遺址`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D364`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D364`],[`timbuktu`,`廷布克圖`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D119`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D119`],[`prague-old-town`,`布拉格舊城與查理大橋`,`聯合國教科文組織世界遺產中心、維基數據`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D616`],`維基數據`,`https://www.wikidata.org/wiki/Q204871`],[`tower-of-london`,`倫敦塔`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D488`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D488`],[`everglades`,`大沼澤地國家公園`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D76`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D76`],[`notre-dame`,`巴黎聖母院`,`法國旅遊發展署、維基數據`,[`https://www.france.fr/fr/article/notre-dame-de-paris-en-10-dates-marquantes/`],`維基數據`,`https://www.wikidata.org/wiki/Q2981`],[`mesa-verde`,`梅薩維德國家公園`,`聯合國教科文組織世界遺產中心`,[`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D27`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D27`],[`badain-jaran`,`巴丹吉林沙漠`,`中國國家林業和草原局、聯合國教科文組織世界遺產中心`,[`https://www.forestry.gov.cn/c/www/xtq/593082.jhtml`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1638`],`聯合國教科文組織世界遺產中心`,`https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records?limit=1&where=id_no%3D1638`]],Vp=`富士山.白朗峰.吉力馬札羅山.珠穆朗瑪峰.阿空加瓜山.馬特洪峰.大峽谷.大堡礁.貝加爾湖.死海.的的喀喀湖.西湖.蘇伊士運河.巴拿馬運河.基爾運河.伊利運河.青海湖.鄱陽湖.洞庭湖.羅布泊.裏海.鹹海.維多利亞湖.坦干依喀湖.五大湖.蘇必略湖.密西根湖.休倫湖.伊利湖.安大略湖.亞斯文高壩.卡里巴水壩.復興大壩.大古力水壩.東斯海爾德擋潮閘.泰晤士河防洪閘.塔貝拉水壩.朗斯潮汐發電廠.安赫爾瀑布.尼羅河三角洲.恆河三角洲.密西西比河三角洲.湄公河三角洲.多瑙河三角洲.奧卡凡哥三角洲.亞馬孫河口.萊因河谷.潘塔納爾濕地.查德湖.芬迪灣.都江堰.瓦登海.阿他加馬沙漠.烏尤尼鹽沼.佩里托莫雷諾冰河.伊盧利薩特冰峽灣.什科茨揚溶洞.塔爾沙漠.魯卜哈利沙漠.死亡谷.好望角.櫻島.阿蘇山.雲仙岳.大屯火山群.長白山.皮納圖博火山.塔阿爾火山.馬榮火山.克拉卡托火山.麥拉匹火山.坦博拉火山.維蘇威火山.艾雅法拉火山.茂納羅亞火山.聖海倫斯火山.培雷火山.內瓦多德魯伊斯火山.哥多伯西火山.尼拉貢戈火山.洪加東加－洪加哈派火山.雪山隧道.八卦山隧道.高屏溪斜張橋.金門大橋（金門）.澎湖跨海大橋.淡江大橋.西螺大橋.關渡大橋.南方澳大橋.八堡圳.臺北101.高雄85大樓.臺中歌劇院.故宮博物院.故宮南院.國父紀念館.中正紀念堂.衛武營.蘭陽博物館.鵝鑾鼻燈塔.紅毛城.鹿港龍山寺.太平雲梯.蓮池潭.北回地標公園.和平島地質公園.二沙灣砲臺.總統府.臺北龍山寺.小油坑.野柳地質公園.三貂角燈塔.石門水庫.大溪老街.竹塹城迎曦門.金廣福公館.內灣.勝興車站.龍騰斷橋.高美濕地.霧峰林家.彰化扇形車庫.八卦山大佛.臺灣地理中心碑.日月潭.集集車站.北港朝天宮.檜意森活村.阿里山國家森林遊樂區.奮起湖.安平古堡.赤崁樓.臺南孔廟.打狗英國領事館.田寮月世界.恆春古城.小琉球.龜山島.蘇澳冷泉.太魯閣峽谷.清水斷崖.卑南遺址公園.三仙台.澎湖天后宮.雙心石滬.莒光樓.東引島燈塔.玉山`.split(`.`),Hp=[{id:`gov-central`,title:`各國中央政府機關`,orgs:`中國一帶一路網（中國經濟信息社、國家信息中心主辦）,中國商務部駐青島特派員辦事處,中國國家鐵路局,中國駐印度大使館,中國駐尼泊爾大使館,黃河水利委員會河南黃河河務局,俄羅斯北方海路管理局,加拿大國家首都委員會,加拿大環境及氣候變遷部,南非總統府,南韓文化體育觀光部海外文化弘報院（Korea.net）,印尼國家警察新聞網,印尼審計委員會（法規資料庫）,土耳其發展圖書館（工業與科技部）,埃及國家新聞總署,巴林交通及電信部,巴西國會,巴西聯邦參議院,帛琉共和國政府,新加坡國家公園局,新加坡海事及港務管理局,日本內閣府地方創生推進事務局,日本內閣府（防災）,日本國土交通省,日本國土交通省中部地方整備局,日本國土交通省中部地方整備局港灣空港部,日本國土交通省北海道開發局,日本國際協力機構,日本氣象廳,日本神戶稅關,日本總務省,日本貿易振興機構,日本農林水產省,教廷,比利時外交部,比利時聯邦政府,法國高等教育與研究部,泰國政府民眾聯絡廳（Thailand.go.th）,澳大利亞國家首都管理局,澳大利亞氣象局,澳大利亞準備銀行檔案,科威特埃米爾宮廷,Struttura di missione per gli anniversari di interesse nazionale,義大利國家法規入口網,義大利環境保護與研究院,中華民國外交部,芬蘭外交部（thisisFINLAND）,英國地名常設委員會,菲律賓王城區管理局,越南政府電子報,越南駐美國大使館,阿拉伯聯合大公國外交部,阿拉伯聯合大公國政府入口網,阿根廷政府,馬來西亞外交部,馬來西亞投資發展局`.split(`,`),hosts:58,cities:58},{id:`gov-local`,title:`地方政府（州、省、市）`,orgs:`三亞市人民政府.上海市人民政府.上海市商務委員會（口岸服務）.上海市文化和旅遊局.中國人民政治協商會議開封市委員會.保山市人民政府.包頭市人民政府.南京市人民政府.南京市文化和旅遊局.哈爾濱市人民政府.喀什地區行政公署.喀什市人民政府.四川省人民政府.大連市旅順口區人民政府.天津市人民政府.天津市發展和改革委員會.天津市規劃和自然資源局.廣州市人民政府.廣東省人民政府.張掖市人民政府.成都市發展和改革委員會.成都市統計局.拉薩市外事辦公室.昆明市人民政府.杭州市人民政府.武漢市交通運輸局.武漢市人民政府.汕尾市人民政府.洛陽市人民政府.海南省人民政府.海口市人民政府.深圳市人民政府.瀋陽市人民政府.烏魯木齊市人民政府.福州市人民政府.蘭州市人民政府.蘭州市地方志辦公室.西安市人民政府.西藏自治區交通運輸廳.遼寧省人民政府.鄭州市人民政府.酒泉市人民政府.重慶市人民政府.重慶市國有資產監督管理委員會.開封市人民政府.青島市人民政府臺灣事務辦公室、港澳事務辦公室.青海省人民政府.青海省人民政府新聞辦公室.騰衝市人民政府.黑河市人民政府.黑龍江省人民政府.黑龍江省氣象局.莫斯科市政府（「認識莫斯科」）.多倫多市政府.開普敦市政府.仁川廣域市政府.首爾特別市政府.北雅加達市政府.雅加達省政府.孟買市縣政府.邦加羅爾市區縣政府.墨西哥市政府.維也納市政府.德古西加巴市政府（中央區市政廳）.桑托斯市政府.聖保羅市政府.慕尼黑市政府.柏林市政府.奧斯陸市政府.京都市政府.仙台市政府.兵庫縣政府.函館市政府.千歲市政府.千葉市政府.名古屋市政府.和歌山市政府.大阪市政府.大阪府政府.宇都宮市政府.富士登山官方網站（日本環境省、山梨縣、靜岡縣）.富山市政府.小樽市政府.岡山市政府.川越市政府.廣島市政府.廣島縣政府.新潟市政府.新潟縣政府.札幌市政府.東京都政府.東京都環境局.橫濱市政府.熊本市政府.神奈川縣政府.神戶市政府.福岡市政府.福島市政府.秋田市政府.稚內市政府.輕井澤町政府.那霸市政府.金澤市政府.長崎市政府.長崎市政府（長崎和平與原爆）.長野市政府.青森市政府.青森縣政府.靜岡市政府.靜岡縣政府.高松市政府.鹿兒島市政府.鹿兒島縣政府.聖地牙哥市政府.利雅德市政府.北領地政府.北領地政府（地名登記冊）.北領地警察、消防與緊急服務局.西澳州政府.達爾文市議會.澳門特別行政區政府新聞局.伯恩市政府.卡亞俄大區衛生局.奧克蘭議會（Knowledge Auckland）.威靈頓市議會.休士頓市政府.佛羅里達州議會經濟與人口研究辦公室.加州財政部.夏威夷州商業、經濟發展及觀光部.奧蘭多市政府.底特律市政府.德州審計長辦公室.德拉瓦河流域委員會.波士頓市政府.洛杉磯郡審計官辦公室.洛杉磯郡政府.紐約市政府.芝加哥市政府.華盛頓特區就業服務局.華盛頓特區首席財務官辦公室稅收分析處.賓夕法尼亞州政府.阿拉斯加州自然資源部.倫巴底大區環境保護局.威尼托大區政府.奈洛比市郡政府.臺北市政府工務局水利工程處.臺北市政府（臺北市資料大平臺）.赫爾辛基市政府.倫敦市法團.大倫敦政府.阿迪斯阿貝巴市長辦公室.巴塞隆納市政府.馬德里自治區政府.峴港市政府.胡志明市貿易投資促進中心.阿布達比酋長國政府.香港特別行政區政府.香港特別行政區政府新聞公報.安邦再也市議會`.split(`.`),hosts:165,cities:118},{id:`statistics`,title:`各國統計機關`,orgs:[`上海市統計局`,`中國國家統計局`,`天津市統計局`,`昆明市統計局`,`蘭州市統計局`,`鄭州市統計局`,`加拿大統計局（加拿大年鑑典藏）`,`匈牙利中央統計局`,`布魯塞爾統計與分析研究所`,`澳大利亞統計局`,`澳門特別行政區政府統計暨普查局`,`秘魯國家統計與資訊局`,`阿拉斯加州勞工及勞動力發展部`,`加泰隆尼亞統計局`],hosts:14,cities:14},{id:`us-federal`,title:`美國聯邦機關`,orgs:[`美國商務部國際貿易署`,`美國國務院歷史學家辦公室`,`美國國務院（2001–2009年網站存檔）`,`美國國家氣象局`,`美國國家海洋暨大氣總署國家環境資訊中心`,`美國國家海洋暨大氣總署應變與復原辦公室`,`美國國家海洋暨大氣總署海岸測量處`,`美國國家環境保護局（2021年網站存檔）`,`美國國家航空暨太空總署詹森太空中心`,`美國國家颶風中心`,`美國國會圖書館`,`美國國防語言學院外語中心`,`美國地質調查所`,`美國普查局`,`美國聯邦航空總署`,`舊金山聯邦準備銀行`,`芝加哥聯邦準備銀行`],hosts:20,cities:41},{id:`intl-orgs`,title:`聯合國與國際組織`,orgs:[`加勒比開發銀行`,`歐洲聯盟`,`經濟合作暨發展組織`,`聯合國`,`聯合國亞洲及太平洋經濟社會委員會`,`聯合國人類居住規劃署`,`聯合國糧食及農業組織`,`聯合國統計司`],hosts:8,cities:9},{id:`heritage`,title:`博物館、圖書館、檔案館與文化資產機關`,orgs:`故宮博物院（北京）.俄羅斯葉爾欽總統圖書館.加拿大公園管理局.加拿大歷史博物館.布達佩斯市檔案館.南韓國家記錄院.德里檔案館.美泉宮集團（哈布斯堡的世界）.宏都拉斯人類學與歷史研究所歷史研究文獻中心.柏林圍牆基金會.新加坡國家文物局（Roots）.名古屋城綜合事務所（名古屋市政府）.廣島和平文化中心.日本國立公文書館.日本國立國會圖書館.日本文化廳（文化遺產線上）.長崎市政府（出島）.智利國家圖書館（智利記憶）.法國國家圖書館.波蘭歷史博物館.華沙起義博物館.泰國文化部藝術廳.Museum of Perth.北領地圖書館與檔案館.南澳州立圖書館.南澳歷史信託.斯德哥爾摩史料庫（斯德哥爾摩市政府）.斯德哥爾摩市檔案館.瑞士國家博物館.紐西蘭文化遺產局.Orange County Regional History Center.加州州立圖書館.底特律歷史學會.德州歷史委員會.紐約市地標保護委員會.鹿特丹市檔案館`.split(`.`),hosts:36,cities:34},{id:`academic`,title:`百科與學術機構`,orgs:`《地理學報》（中國地理學會）.南開大學.廣州大學.東南大學.《丹麥國家百科》.《烏克蘭百科全書》（加拿大烏克蘭研究所）.英屬哥倫比亞大學《BC Studies》.Gauteng City-Region Observatory.南非歷史線上.普利托利亞大學.自由邦大學.《韓國民族文化大百科》（韓國學中央研究院）.仁荷大學.南韓科學技術資訊研究院（KoreaScience）.南韓統一研究院.韓國學中央研究院.首爾大學統一與和平研究院.印度教育傳播聯盟.Gulf Labour Markets, Migration and Population (GLMM).土耳其科學院.安卡拉大學.維也納大學.巴西農牧研究公司.聖保羅大學期刊.Hydria Virtual Museum（MIO）.《奧斯陸城市百科》.《挪威大百科》.專修大學.新潟國際情報大學.日本科學技術振興機構（J-STAGE 學術期刊平臺）.神戶大學附屬圖書館.福井縣立大學地域經濟研究所.《沙烏地百科》（沙烏地阿拉伯媒體部）.華沙大學.朱拉隆功大學文學院地理學系.《墨爾本百科》（墨爾本大學）.羅伊研究所.華特・伯利・格里芬學會.瑞典皇家理工學院.紐西蘭工程師學會.SAGE 出版社.《伊朗百科全書》.《運輸系統地理學》（Jean-Paul Rodrigue）.伊利諾大學.伊利諾自然史調查所（伊利諾大學）.休士頓社區學院圖書館.佛羅里達國際大學.凱斯西儲大學.堪薩斯大學（Terra Brasilis 計畫）.夏威夷大學出版社.夏威夷大學馬諾阿分校.帝博大學.彼得森國際經濟研究所.美國國會研究處報告（EveryCRSReport 收錄）.蓋提研究所（地理名稱索引典 TGN）.邁阿密大學圖書館.米蘭理工大學（2019年單光子研討會網站）.倫敦大學學院.劍橋大學出版社.劍橋大學蒙古與內亞研究中心.曼徹斯特大學.英國土木工程師學會.荷蘭歷史正典.哈羅馬亞大學《East African Journal of Sciences》.納瓦拉大學.西班牙塞萬提斯學院（塞萬提斯虛擬中心）.布宜諾斯艾利斯大學精確與自然科學學院`.split(`.`),hosts:67,cities:101},{id:`tourism`,title:`官方觀光機構`,orgs:[`仁川廣域市政府（仁川觀光網）`,`德里觀光暨運輸發展公司`,`基多觀光局（Quito Turismo）`,`尼泊爾旅遊局`,`慕尼黑啤酒節官方網站`,`布拉格市觀光局`,`Visit Rabat（拉巴特地區觀光網）`,`摩洛哥國家旅遊局`,`京都市觀光協會`,`日本國家旅遊局`,`札幌雪祭執行委員會`,`華沙旅遊局`,`北領地旅遊局`,`瑞典旅遊局`,`蘇黎世旅遊局`,`秘魯出口暨觀光推廣委員會`,`紐西蘭旅遊局`,`赫爾辛基官方觀光網（MyHelsinki）`,`Visit Ethiopia（衣索比亞觀光網）`,`馬德里市官方觀光網`,`峴港市觀光推廣中心`,`阿布達比文化暨觀光局`,`布宜諾斯艾利斯市政府（官方觀光網）`,`砂拉越旅遊局`,`馬來西亞旅遊促進局`],hosts:25,cities:25},{id:`transport`,title:`港口、機場、鐵路等公營事業`,orgs:[`渥太華水電公司`,`五大湖聖羅倫斯海道（加、美海道管理機構）`,`法蘭克福機場集團`,`本州四國連絡高速道路株式會社`,`西日本旅客鐵道公司（JR 西日本）`,`澳亞鐵路公司`,`維多利亞州港務局`,`奧克蘭港公司`,`夏威夷州交通部機場處`,`西雅圖港務局`,`赫爾辛基港公司`,`鹿特丹港務局`,`杜拜環球港務集團`,`Penang Port Commission`],hosts:14,cities:14},{id:`media-others`,title:`新聞媒體、企業與其他機構`,orgs:`人民日報社（《中國城市報》）,新浪財經,新華社（新華網）,俄羅斯《議會報》,半島電視臺,卡達通訊社,印尼安塔拉通訊社,世界帆船總會,世界港口永續計畫（國際港埠協會）,宏都拉斯國家電視臺,德國公共廣播 Planet Wissen（WDR、SWR、ARD alpha）,法蘭克福展覽公司,法蘭克福書展,法蘭克福證券交易所（德意志交易所集團）,布拉格之春國際音樂節,三菱重工業,日本網（公益財團法人日本網）,馬自達汽車公司,沙烏地通訊社,澳大利亞能源資源公司,諾貝爾獎官方網站,瑞士資訊（瑞士廣播公司）,EBSCO 資訊服務公司,Encyclopedia.com,Greater Houston Partnership,LacusCurtius（Bill Thayer 個人網站，寄存於芝加哥大學）,台灣積體電路製造公司,LuatVietnam 法規資料庫,《西貢解放報》,越南《人民代表報》,檳城研究院《檳城月刊》,馬來西亞《星報》,Olympedia（奧運史料庫）`.split(`,`),hosts:34,cities:36}],Up=`${dt}（學名：${mt}，plate carrée）`,Wp={reference:`繪製參考`,data:`數據來源`},Gp=[`reference`,`data`],Kp={label:`十二年國民基本教育課程綱要 社會領域（國家教育研究院）`,url:`https://www.naer.edu.tw/upload/1/16/doc/819/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-社會領域.pdf`},qp={label:`NOAA JetStream〈Global Atmospheric Circulations〉`,url:`https://www.noaa.gov/jetstream/global-circulations`},Jp={label:`美國氣象學會 Glossary of Meteorology〈Hadley cell〉`,url:`https://glossary.ametsoc.org/wiki/hadley-cell/`},Yp={label:`美國氣象學會 Glossary of Meteorology〈intertropical convergence zone〉`,url:`https://glossary.ametsoc.org/wiki/intertropical-convergence-zone/`},Xp={label:`美國氣象學會 Glossary of Meteorology〈monsoon〉`,url:`https://glossary.ametsoc.org/wiki/monsoon/`},Zp={text:`西非季風與哈麥丹風：夏季南半球的東南信風越過赤道後轉成西南季風，吹進西非帶來雨季；冬季吹來自撒哈拉沙漠的乾燥東北風（哈麥丹風），西非進入乾季。譯名「哈麥丹風」依國家教育研究院樂詞網。地圖上的西非季風箭頭依 NCEP／NCAR 再分析的平均風繪製（見「大氣環流與洋流」一節的「季風箭頭」）。`,refs:[{label:`美國氣象學會 Glossary of Meteorology〈harmattan〉`,url:`https://glossary.ametsoc.org/wiki/Harmattan`},{label:`Encyclopaedia Britannica〈West African monsoon〉`,url:`https://www.britannica.com/science/West-African-monsoon`},{label:`國家教育研究院樂詞網`,url:`https://terms.naer.edu.tw/`}]},Qp={label:`中央氣象署聖嬰專區〈ENSO 簡介〉`,url:`https://climate.cwa.gov.tw/ENSO?subpage=Intro`},$p={label:`美國氣象局公告 PNS 26-05：2026年2月1日起改用 Relative Oceanic Niño Index`,url:`https://www.weather.gov/media/notification/pdf_2026/pns26-05_Relative_ONI.pdf`},em={label:`中央氣象署地震測報中心〈地震百問〉51附的世界板塊圖（只參考圖）`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/52`},tm={label:`中央氣象署地震測報中心〈地震百問〉56.臺灣何以東部地區地震最多?`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/57`},nm={label:`美國國家公園署〈Inner Earth Model〉`,url:`https://www.nps.gov/subjects/geology/plate-tectonics-inner-earth-model.htm`},rm={label:`中央氣象署地震測報中心〈地震百問〉14.何謂淺層地震、深層地震?`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/14`},im=`https://data.gov.tw/license`,am=`此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：${im}`;function Z(e){return`政府資料開放授權條款第1版：${e}。${am}`}var om=[{id:`ogdl`,title:`政府開放資料`,text:`下面標示「政府資料開放授權條款第1版」的資料，各條的授權欄寫出提供機關、年份與資料名稱。${am}`,links:[{label:`政府資料開放授權條款－第1版`,url:im}]},{id:`odbl`,title:`OpenStreetMap 衍生資料`,text:`下列資料檔是由 OpenStreetMap 資料製作的衍生資料庫，依 Open Database License 1.0（https://opendatacommons.org/licenses/odbl/1-0/）提供，不適用本站其他內容的授權：data/rivers/huaihe-osm.json、data/rivers/mekong-source-osm.json、data/rivers/st-lawrence-osm.json、data/rivers/region-rivers-osm.json、data/timezone/zones-4096.rle、data/timezone/manifest.json、data/human/cn-net.json。另外，data/world/landmarks.json 只有四處座標（敦煌莫高窟、南水北調中線取水口（陶岔）、雪嶽山、昭陽江水壩）取自 OpenStreetMap，data/taiwan/ports.json 只有四處座標（基隆港、臺北港、布袋港、澎湖港）、data/taiwan/card-places.json 只有基隆港一處，都依同一授權提供。地圖資料 © OpenStreetMap contributors。`,links:[{label:`Open Database License 1.0`,url:`https://opendatacommons.org/licenses/odbl/1-0/`},{label:`© OpenStreetMap contributors`,url:`https://www.openstreetmap.org/copyright`}]}],sm=`https://ittforeducation.github.io/digital-earth/`,cm={label:`CC BY-NC-ND 4.0 授權摘要（中文）`,url:`https://creativecommons.org/licenses/by-nc-nd/4.0/deed.zh-hant`},lm=`ittforeducation@gmail.com`,um={title:`本站內容的授權`,lead:`數位地球儀由 BRO老師 製作，網站內容與程式碼採用創用 CC 姓名標示─非商業性─禁止改作4.0國際（CC BY-NC-ND 4.0）授權。`,items:[{label:`可以`,text:`上課使用；原樣截圖，或站上「匯出圖片」存下的圖，放進講義、學習單、校內考卷、簡報。請註明「數位地球儀（BRO老師）」並附上本站網址${`（${sm}）`}。`},{label:`另外同意`,text:`教學用途（非商業）可以在截圖上加註箭頭、圈選、編號或文字後發給學生，請保留畫面左下的出處小字。「匯出圖片」存下的圖也一樣，請保留圖下方的出處。`},{label:`不可以`,text:`拿去賣，或用在收費課程、出版品；把畫面或程式改過之後再公開分享。`},{text:`商業使用或其他用途，請來信 ${lm}，或私訊 FB 粉專。`},{text:`地圖上用到的第三方資料照各自的授權，不適用上面的條件，詳見下面每一條的「授權」欄。其中氣候分區改作自 Beck 等（2023）的資料，依 CC BY 4.0 提供；火山資料只限教育、非商業用途；OpenStreetMap 的資料檔依 ODbL 1.0 提供；長江、黃河、恆河、亞馬孫河的流域範圍依 HydroSHEDS 授權，不得單獨取用、散布。`},{text:`字型與程式庫的授權全文見頁尾「程式」一節。`}],links:[cm,{label:lm,url:`mailto:${lm}`},{label:`FB 粉專`,url:`https://www.facebook.com/share/1FYaBrJNcX/`}]},dm={"moa-nature-reserve-9933":`農業部林業及自然保育署 2026 自然保留區（自然保留區1152版）`,"moa-wildlife-refuge-25540":`農業部林業及自然保育署 2026 野生動物保護區（陸域野生動物保護區1141版、野生動物保護區1112版）`,"moa-wildlife-habitat-9932":`農業部林業及自然保育署 2026 野生動物重要棲息環境（陸域野生動物重要棲息環境1151版、野生動物重要棲息環境1112版）`,"oca-dolphin-habitat-157562":`海洋委員會海洋保育署 2026 中華白海豚野生動物重要棲息環境之圖資（2026年12月取用）`,"moa-nature-protected-24914":`農業部林業及自然保育署 2026 自然保護區（自然保護區1151版）`,"moa-forest-cadastre-172388":`農業部林業及自然保育署 2026 國有林事業區林班地籍圖（1147版）`,"nps-national-parks-174421":`內政部國家公園署 2026 國家公園地理資訊圖層彙整（各園區範圍圖、計畫圖或分區圖，2026年12月取用）`},fm=e=>Z(dm[e]??``),pm=`同一處的各分區合併成一個範圍，界線簡化（容許依大小約2～60公尺），以原圖為準；小卡的面積用公告面積，依農業部林業及自然保育署各保護區頁的「面積」欄（https://www.forest.gov.tw/0007950 起各頁）。`,mm=[{id:`moa-nature-reserve-9933`,kind:`data`,name:`自然保留區（政府資料開放平臺資料集9933；自然保留區1152版）`,provider:`農業部林業及自然保育署`,license:fm(`moa-nature-reserve-9933`),processing:`「自然保護區域」方塊的自然保留區22處：${pm}澎湖南海玄武岩自然保留區的界線檔裡，東吉嶼、西吉嶼兩塊和島的位置對不上（東吉嶼整片往南南東錯開約0.5公里、西吉嶼約一半落在海上；頭巾、鐵砧兩塊位置正確），本站不畫這兩塊，改在兩座島的中心（依內政部國土測繪中心縣市界的島形）標出島名，小卡面積用公告面積（173.5772公頃）；等官方界線更新後再畫。`,url:`https://data.gov.tw/dataset/9933`},{id:`moa-wildlife-refuge-25540`,kind:`data`,name:`野生動物保護區（政府資料開放平臺資料集25540；陸域野生動物保護區1141版，海洋委員會主管的5處取同資料集1112版）`,provider:`農業部林業及自然保育署`,license:fm(`moa-wildlife-refuge-25540`),processing:`「自然保護區域」方塊的野生動物保護區21處：${pm}棉花嶼花瓶嶼野生動物保護區的界線檔只有島，海域部分依公告文字（低潮線向海延伸棉花嶼500公尺、花瓶嶼200公尺）由島形往外推出近似範圍；年份依林業及自然保育署各保護區頁所附的公告文件更正。`,url:`https://data.gov.tw/dataset/25540`},{id:`moa-wildlife-habitat-9932`,kind:`data`,name:`野生動物重要棲息環境（政府資料開放平臺資料集9932；陸域野生動物重要棲息環境1151版，海洋委員會主管的5處取同資料集1112版）`,provider:`農業部林業及自然保育署`,license:fm(`moa-wildlife-habitat-9932`),processing:`「自然保護區域」方塊的野生動物重要棲息環境38處（中華白海豚見下一條）：${pm}棉花嶼、花瓶嶼兩處的海域部分同上一條，依公告文字往外推出近似範圍；桃園觀新藻礁生態系的界線暫用同名野生動物保護區的界線（公告只有範圍圖，沒有座標）。`,url:`https://data.gov.tw/dataset/9932`},{id:`oca-dolphin-habitat-157562`,kind:`data`,name:`中華白海豚野生動物重要棲息環境之圖資（政府資料開放平臺資料集157562）`,provider:`海洋委員會海洋保育署`,license:fm(`oca-dolphin-habitat-157562`),processing:`「自然保護區域」方塊的中華白海豚野生動物重要棲息環境：${pm}`,url:`https://data.gov.tw/dataset/157562`},{id:`moa-nature-protected-24914`,kind:`data`,name:`自然保護區（政府資料開放平臺資料集24914；自然保護區1151版）`,provider:`農業部林業及自然保育署`,license:fm(`moa-nature-protected-24914`),processing:`「自然保護區域」方塊的自然保護區5處（pakaSan賽夏自然保護區見下一條）：${pm}`,url:`https://data.gov.tw/dataset/24914`},{id:`moa-forest-cadastre-172388`,kind:`data`,name:`國有林事業區林班地籍圖（政府資料開放平臺資料集172388；1147版）`,provider:`農業部林業及自然保育署`,license:fm(`moa-forest-cadastre-172388`),processing:`「自然保護區域」方塊的 pakaSan賽夏自然保護區：2026年9月才公告設置，上一條的界線檔還沒有這一處，所以依設置公告附件所列的128筆地號，從地籍圖取出各筆土地合併成範圍。其中4筆公告只劃入一部分，本站畫整筆。${pm}說明文字依農業部林業及自然保育署的保護區介紹頁（https://www.forest.gov.tw/0010903）與設置公告（https://www.forest.gov.tw/0004548/0079135）。`,url:`https://data.gov.tw/dataset/172388`},{id:`nps-national-parks-174421`,kind:`data`,name:`國家公園地理資訊圖層彙整（政府資料開放平臺資料集174421；各園區範圍圖、計畫圖或分區圖）`,provider:`內政部國家公園署`,license:fm(`nps-national-parks-174421`),processing:`「自然保護區域」方塊的國家公園9處與國家自然公園1處：各園區的分區合併成一個範圍（含海域），界線簡化約60公尺，面積由簡化後的界線計算，以原圖為準。`,url:`https://data.gov.tw/dataset/174421`}],hm=[[`kenting`,`內政部國家公園署〈國家(自然)公園景點介紹：墾丁國家公園〉`,`內政部國家公園署`,`https://www.nps.gov.tw/ch/tgos/parkintro/%E5%A2%BE%E4%B8%81%E5%9C%8B%E5%AE%B6%E5%85%AC%E5%9C%92?label=markers`],[`yushan`,`玉山國家公園管理處網站〈關於我們〉`,`內政部國家公園署玉山國家公園管理處`,`https://www.ysnp.gov.tw/StaticPage/AboutUs`],[`yangmingshan`,`陽明山國家公園管理處網站〈園區簡介〉`,`內政部國家公園署陽明山國家公園管理處`,`https://www.ymsnp.gov.tw/ch/sglarticle/park-introduction`],[`taroko`,`太魯閣國家公園管理處網站〈太魯閣峽谷今昔〉〈園區概述〉`,`內政部國家公園署太魯閣國家公園管理處`,`https://www.taroko.gov.tw/ch/sglarticle/taroko-gorge-past-and-present`],[`shei-pa`,`雪霸國家公園管理處網站〈認識雪霸〉`,`內政部國家公園署雪霸國家公園管理處`,`https://www.spnp.gov.tw/ch/titlelist/about-shei-pa?tab=135`],[`kinmen`,`金門國家公園管理處網站〈管理處簡介〉〈認識金門〉`,`內政部國家公園署金門國家公園管理處`,`https://www.kmnp.gov.tw/ch/titlelist/office-introduction`],[`dongsha`,`東沙環礁國家公園網站〈簡介〉`,`海洋委員會海洋國家公園管理處`,`https://dongsha.marine.gov.tw/zh_tw/about/intro`],[`taijiang`,`台江國家公園管理處網站〈成立沿革〉`,`內政部國家公園署台江國家公園管理處`,`https://www.tjnp.gov.tw/ch/sglarticle/establishment-history`],[`south-penghu`,`澎湖南方四島國家公園網站〈簡介〉`,`海洋委員會海洋國家公園管理處`,`https://southpenghu.marine.gov.tw/zh_tw/about/intro`],[`shoushan`,`內政部國家公園署〈國家(自然)公園景點介紹：壽山國家自然公園〉`,`內政部國家公園署`,`https://www.nps.gov.tw/ch/tgos/parkintro/%E5%A3%BD%E5%B1%B1%E5%9C%8B%E5%AE%B6%E8%87%AA%E7%84%B6%E5%85%AC%E5%9C%92?label=markers&id=43`]].map(([e,t,n,r])=>({id:`park-site-${e}`,kind:`reference`,name:t,provider:n,license:`使用條件見原網站`,processing:`「自然保護區域」方塊的國家（自然）公園小卡：特色與延伸說明依此頁內容改寫，數字照原頁。`,url:r})),gm={id:`ey-national-parks-intro`,kind:`reference`,name:`行政院國情簡介〈國家公園簡介〉`,provider:`行政院`,license:`使用條件見原網站`,processing:`國家（自然）公園小卡的成立年（民國年換算成西元）。`,url:`https://www.ey.gov.tw/state/4447F4A951A1EC45/dc08391a-c57c-4cf7-af9a-cc0d9e4ebb1c`},Q=`只取事實，文字由本站改寫，圖文不複製；使用條件見原網站`,_m=[[`islands`,`鄉鎮市區界線（TWD97 經緯度）（澎湖六座島的標記點）`,`內政部國土測繪中心`,`內政部國土測繪中心 2025 鄉鎮市區界線（TWD97 經緯度）1140318版`,`澎湖縣卡與澎湖南方四島國家公園、台江國家公園卡的標記點：虎井嶼、東吉嶼、西吉嶼、東嶼坪嶼、西嶼坪嶼、鐵砧，取界線裡各島的面積重心（本站計算）。`,`https://data.gov.tw/dataset/7441`],[`stations`,`臺鐵車站、高鐵車站（標記點）`,`內政部國土測繪中心`,`內政部國土測繪中心 2026 臺鐵車站1151110版；內政部國土測繪中心 2021 高鐵車站1101208版`,`嘉義市卡的嘉義車站（阿里山林業鐵路起點）、新竹縣卡的高鐵新竹站（高鐵車站是資料集73225）。`,`https://data.gov.tw/dataset/73226`],[`edu`,`查詢文教設施（政府資料開放平臺資料集139251）`,`內政部國土測繪中心`,`內政部國土測繪中心 2026 查詢文教設施（2026年12月24日查詢）`,`新竹市卡的標記點：科學園區以園區內的科學園區探索館、陽明交通大學以光復校區、清華大學以校本部的設施點為代表。`,`https://data.gov.tw/dataset/139251`],[`bus`,`查詢工商設施（政府資料開放平臺資料集139249）`,`內政部國土測繪中心`,`內政部國土測繪中心 2026 查詢工商設施（2026年12月24日查詢）`,`新竹市卡的工業技術研究院（中興院區）。`,`https://data.gov.tw/dataset/139249`],[`industrial-park`,`園管局各產業園區範圍圖（政府資料開放平臺資料集25598）`,`經濟部產業園區管理局`,`經濟部產業園區管理局 2026 園管局各產業園區範圍圖`,`雲林縣卡的離島式基礎工業區：取「雲林離島式基礎產業園區」範圍的面積重心（本站計算）。`,`https://data.gov.tw/dataset/25598`],[`tad`,`景點 - 觀光資訊資料庫（政府資料開放平臺資料集7777）`,`交通部觀光署`,`交通部觀光署 2026 景點 - 觀光資訊資料庫（2026年12月24日版）`,`臺南市卡的七股潟湖、花蓮縣卡與太魯閣國家公園卡的太魯閣峽谷（以九曲洞為代表點）、太魯閣國家公園卡的清水斷崖。只取經緯度。`,`https://data.gov.tw/dataset/7777`],[`ports`,`〈港口資訊〉的港口位置`,`臺灣港務股份有限公司`,`臺灣港務股份有限公司 2026 〈港口資訊〉`,`高雄市卡的高雄港（第一港口），度分秒換算成度。基隆市卡的基隆港和「港口」圖層用同一點，取自 OpenStreetMap（© OpenStreetMap contributors，ODbL 1.0）。`,`https://www.twport.com.tw/business/PortInfo?a=512`],[`luermen`,`地名資訊服務網：地名「鹿耳門天后宮」「赤崁樓」「古寧頭戰史館」「八通關古道」「東海大學」「北回歸線標誌」`,`內政部`,`內政部 2026 地名資訊服務網`,`台江國家公園卡的鹿耳門（以鹿耳門天后宮為代表點）、臺南市卡的赤崁樓、金門縣卡與金門國家公園卡的古寧頭（以古寧頭戰史館為代表點）、玉山國家公園卡的八通關古道（取園區內的一點）、臺中市卡的東海大學、嘉義縣卡的北回歸線標誌。`,`https://gn.moi.gov.tw/GeoNames/geoNameSearch`],[`heritage`,`文資局古蹟（政府資料開放平臺資料集6246）`,`文化部文化資產局`,`文化部文化資產局 2026 文資局古蹟`,`臺南市卡的安平古堡：取國定古蹟「熱蘭遮堡遺構」的點。`,`https://data.gov.tw/dataset/6246`]].map(([e,t,n,r,i,a])=>({id:`tw-points-${e}`,kind:`data`,name:t,provider:n,license:Z(r),processing:i,url:a})),vm=[[`tw-point-cck`,`《臺北飛航情報區飛航指南》RCMQ AD 2.2（臺中／清泉崗的機場參考點）`,`交通部民用航空局`,Q,`臺中市卡的標記點：清泉崗機場的位置，度分秒換算成度。`,`https://ais.caa.gov.tw/eaip/AIRAC%20AIP%20AMDT%2006-26_2026_12_24/index.html`],[`tw-zeelandia`,`國家文化資產網：國定古蹟「熱蘭遮堡遺構」`,`文化部文化資產局`,Q,`臺南市卡：安平古堡的國定古蹟名稱。`,`https://nchdb.boch.gov.tw/assets/overview/monument/20230901000001`],[`tw-county-ntpc-rivers`,`新北市市管河川一覽表`,`新北市政府水利局`,Q,`新北市卡：雙溪與北海岸的溪流直接出海。`,`https://www.wrs.ntpc.gov.tw/uploaddowndoc?file=govdata/202404231046160.pdf&filedisplay=%E6%96%B0%E5%8C%97%E5%B8%82%E5%B8%82%E7%AE%A1%E6%B2%B3%E5%B7%9D%E4%B8%80%E8%A6%BD%E8%A1%A8(%E8%B5%B7%E8%A8%96%E9%BB%9E).pdf&flag=doc`],[`tw-county-taitung`,`縣府網站：臺東縣的地理位置`,`臺東縣政府`,Q,`臺東縣卡：海岸線長度。`,`https://www.taitung.gov.tw/cp.aspx?n=13346`],[`tw-county-babao`,`八堡圳`,`農業部農田水利署`,Q,`彰化縣卡：八堡圳灌溉的範圍。`,`https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=449&p=1&listid=109`],[`tw-county-hakka`,`110年全國客家人口暨語言基礎資料調查研究報告（2022年5月）`,`客家委員會`,Q,`新竹縣、苗栗縣、桃園市、花蓮縣、新竹市卡：客家人口比例與名次。依《客家基本法》的定義（具有客家血緣或客家淵源，且自我認同為客家人），以戶籍所在縣市計算，是抽樣調查的推估值，本站四捨五入到整數。`,`https://www.hakka.gov.tw/File/Attach/37585/File_96737.pdf`],[`tw-park-kenting-tad`,`臺灣觀光資訊網：墾丁國家公園`,`交通部觀光署`,Q,`墾丁國家公園小卡：位置、三面臨海、熱帶性氣候。`,`https://www.taiwan.net.tw/m1.aspx?sNo=0001122&id=421`],[`tw-park-kenting-limestone`,`《地景保育通訊》第51期〈恆春半島生態旅遊與社區參與保育考察〉（林怡廷，2020年12月）`,`農業部林業及自然保育署`,Q,`墾丁國家公園小卡、鵝鑾鼻卡：恆春半島的珊瑚礁石灰岩、石灰岩洞與抬升的珊瑚礁。`,`https://landscape.forest.gov.tw/File/Periodicals/AD-EC-ED-1F-55-2B-0F-11-0A-E3-B9-AE-AB-7B-70-46.pdf`],[`tw-park-kenting-cwa`,`花蓮氣象站介紹、氣候月平均（氣溫）`,`交通部中央氣象署`,Q,`墾丁國家公園小卡：瑞穗以南屬熱帶氣候；恆春最冷月均溫21.1°C（1991～2020年，網址：https://www.cwa.gov.tw/V8/C/C/Statistics/MonthlyMean/MOD/Taiwan_tx.html ）。`,`https://www.cwa.gov.tw/V8/C/A/organ/46699.html`],[`tw-park-kenting-moi`,`內政部新聞〈「親親墾丁珊瑚海」活動首登高雄〉`,`內政部`,Q,`墾丁國家公園小卡：黑潮流經與珊瑚礁生態。`,`https://www.moi.gov.tw/News_Content.aspx?n=4&s=327145`],[`tw-park-luoshan`,`南區氣象服務網〈恆春風小子〉`,`交通部中央氣象署`,Q,`墾丁國家公園小卡：落山風的成因。`,`https://south.cwa.gov.tw/inner/eOxa1573529542SKMI`],[`tw-fish-fae`,`食農教育資訊整合平臺〈宜蘭縣蘇澳鎮鯖魚〉、澎湖〈康氏馬加鰆〉（土魠魚）`,`農業部`,Q,`宜蘭縣卡：黑潮帶來的洄游魚與南方澳；澎湖縣卡：冬天南下的土魠魚。`,`https://fae.moa.gov.tw/map/food_item.php?type=AS02&id=185&local_id=186`],[`tw-fish-tad`,`臺灣觀光資訊網：東部海岸賞鯨豚`,`交通部觀光署`,Q,`花蓮縣卡：黑潮帶來洄游魚類、鯨豚聚集，石梯漁港是賞鯨地點之一。`,`https://www.taiwan.net.tw/m1.aspx?sNo=0042277`],[`tw-fish-oca`,`新聞稿（2023年6月28日）：臺灣東部海域的鯨豚`,`海洋委員會海洋保育署`,Q,`花蓮縣卡：黑潮帶來魚群，適合鯨豚覓食；花蓮海域常見的海豚種類。`,`https://www.oca.gov.tw/ch/home.jsp?id=14&parentpath=0,2&mcustomize=news_view.jsp&dataserno=202306280002`],[`tw-fish-oac-kids`,`兒童網：各海域常見的鯨豚`,`海洋委員會`,Q,`宜蘭縣卡：宜蘭海域以飛旋海豚為主。`,`https://event.oac.gov.tw/kids/home.jsp?id=69&parentpath=0%2C6`],[`tw-fish-taitung`,`縣府新聞（2021年4月27日）：蘭嶼飛魚季`,`臺東縣政府`,Q,`臺東縣卡：飛魚隨黑潮洄游到蘭嶼海域，飛魚季開始。`,`https://www.taitung.gov.tw/News_Content.aspx?n=13370&s=99740`],[`tw-fish-fa`,`〈東海岸旗魚季〉〈屏東黑鮪魚文化觀光季〉`,`農業部漁業署`,Q,`臺東縣卡：秋冬隨黑潮洄游的旗魚與新港漁港；屏東縣卡：東港的黑鮪魚（網址：https://www.moa.gov.tw/ws.php?id=2504732 ）。`,`https://www.moa.gov.tw/ws.php?id=2505780`],[`tw-fish-tfrin`,`電子報〈談近年太平洋黑鮪的產卵場研究〉`,`農業部水產試驗所`,Q,`屏東縣卡：黑鮪魚4到6月在臺灣東部等海域產卵。`,`https://www.tfrin.gov.tw/theme_data.php?theme=epaper_data&sub_theme=E&id=283`],[`tw-fish-kmweb`,`農業知識入口網所載《大自然》148期〈澎湖海草床現況〉`,`農業部（農業知識入口網）`,Q,`澎湖縣卡：夏季的暖水、冬季中國沿岸流帶來的冷水，與匯集的海洋生物。`,`https://kmweb.moa.gov.tw/subject/subject.php?id=64740`]].map(([e,t,n,r,i,a])=>({id:e,kind:`reference`,name:t,provider:n,license:r,processing:i,url:a})),ym=[{id:`transverse-mercator`,kind:`reference`,name:`橫麥卡托投影與 UTM：性質、正反算公式、分帶`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395，第8節 Transverse Mercator Projection，頁48–64`,license:`—（數學方法；美國政府出版品）`,processing:`地圖用球體公式，中央經線東經121度，只畫到離中央經線82度。讀座標用橢球體公式；先由畫面量出一個像素對應幾公尺，座標再進位到不小於它的100、1,000或10,000公尺。UTM 第51帶畫東經120～126度、南緯80度到北緯84度；二度分帶的色帶南北範圍畫成和它相同，只表示寬度。`,url:`https://doi.org/10.3133/pp1395`},{id:`tw-survey-rules`,kind:`reference`,name:`《基本測量實施規則》第6條（二度分帶的中央經線、原點與尺度比）`,provider:`內政部；全國法規資料庫`,license:`—（法規條文）`,processing:`臺灣本島用東經121度，澎湖、金門、馬祖用東經119度；中央經線尺度比0.9999，橫座標加250,000公尺。`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060096`},{id:`tw-datum-terms`,kind:`reference`,name:`常用測繪名詞（大地基準、TWD67、TWD97、二度分帶）`,provider:`內政部國土測繪中心`,license:`—（只引用事實）`,processing:`說明卡的大地基準說明。`,url:`https://www.nlsc.gov.tw/News_toggle2.aspx?n=1538&sms=9699`},{id:`wgs84-datum`,kind:`reference`,name:`WGS84`,provider:`NOAA National Geodetic Survey〈Datums and Reference Frames〉`,license:`—（只引用事實）`,processing:`說明卡與讀座標小框的 WGS84 說明。`,url:`https://geodesy.noaa.gov/datums/`},{id:`twd67-97-params`,kind:`reference`,name:`〈大地坐標轉換程式〉（TWD67 與 TWD97 二度分帶的四參數換算式）`,provider:`國立成功大學水工試驗所`,license:`—（只引用公式與係數）`,processing:`讀座標小框選 TWD67時用這組式子換算；原頁註明只適用臺灣本島、最大誤差約2公尺，所以離島不換算。`,url:`http://gis.thl.ncku.edu.tw/coordtrans/coordtrans.aspx`},{id:`twd67-97-check`,kind:`reference`,name:`〈以 e-GNSS 即時動態定位系統及坐標轉換方式精進臺灣省國有林班地複丈作業之研究〉（民國106年）`,provider:`內政部國土測繪中心自行研究報告，表2-6-1～2-6-5`,license:`—（只引用事實）`,processing:`用表中同時有 TWD67座標與 TWD97 實測座標的點，驗算上一筆的換算式。`,url:`https://ws.moi.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvT2xkRmlsZV9OTFNDL3VwbG9hZGZpbGUvQlI3Mjk5OTMucGRm&n=QlI3Mjk5OTMucGRm&icon=..pdf`},{id:`twd97-wgs84`,kind:`reference`,name:`TWD97 to WGS 84 (1)（EPSG:3830）`,provider:`IOGP，EPSG Geodetic Parameter Dataset`,license:`—（只引用事實）`,processing:`讀座標時，TWD97 與 WGS84 用同一組經緯度；兩者相差約1公尺以內，比讀數的進位小得多。`,url:`https://epsg.org/transformation_3830/TWD97-to-WGS-84-1.html`},{id:`twd97-2010`,kind:`reference`,name:`〈臺灣大地基準之一九九七坐標系統2010年成果〉`,provider:`林文勇、劉至忠、劉正倫；內政部國土測繪中心`,license:`—（只引用事實）`,processing:`說明卡：TWD97[2010] 與原本 TWD97 的座標差（表4、表5）。`,url:`https://ws.moi.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvT2xkRmlsZV9OTFNDL3VwbG9hZGZpbGUvNDg0ODQ5Ny5wZGY%3D&n=NDg0ODQ5Ny5wZGY%3D&icon=..pdf`},{id:`twd97-2020`,kind:`reference`,name:`〈基本測量2020年成果說明〉`,provider:`內政部國土測繪中心`,license:`—（只引用事實）`,processing:`說明卡：TWD97[2010]、TWD97[2020] 的公告與座標系統定義。`,url:`https://ws.moi.gov.tw/001/Upload/OldFile_NLSC/up_page/file/%E6%8E%A7%E5%88%B6%E6%B8%AC%E9%87%8F%E8%AA%B2/%E5%9F%BA%E6%9C%AC%E6%B8%AC%E9%87%8F2020%E5%B9%B4%E6%88%90%E6%9E%9C%E8%AA%AA%E6%98%8E.pdf`},{id:`tw-coordinate-history`,kind:`reference`,name:`Coordinate System（臺灣的四種座標系統）`,provider:`內政部國土測繪中心英文網站`,license:`—（只引用事實）`,processing:`說明卡：地籍座標系統、陸地測量系統、1970年（民國59年）的「臺灣省三角點成果表」；TWD67 的橢球參數。`,url:`https://www.nlsc.gov.tw/en/cp.aspx?n=2122`},{id:`tw-triangulation-origin`,kind:`reference`,name:`〈日治時期大正年間台灣三角點(連絡)測量成果表簡介〉`,provider:`中央研究院人社中心地理資訊科學研究專題中心`,license:`—（只引用事實）`,processing:`說明卡：地籍三角點的原點在臺中公園，陸地測量部的原點在埔里虎子山。`,url:`https://gis.rchss.sinica.edu.tw/mapclub_20221207/`}],bm={id:`glim-rocks`,kind:`data`,name:`Global Lithological Map Database v1.0 (gridded to 0.5° spatial resolution)（全球岩性圖，0.5度網格）`,provider:`Hartmann, Jens; Moosdorf, Nils (2012), PANGAEA, https://doi.org/10.1594/PANGAEA.788537 ；Supplement to: Hartmann, J; Moosdorf, N (2012): The new global lithological map database GLiM: A representation of rock properties at the Earth surface. Geochemistry, Geophysics, Geosystems, 13, Q12004, https://doi.org/10.1029/2012GC004370`,license:`CC BY 3.0（https://creativecommons.org/licenses/by/3.0/ ）`,processing:`本站把原資料的16類歸併成火成岩（深成岩、火山岩與火山碎屑岩）、沉積岩、變質岩、鬆散沉積物、冰原與冰河，水體與無資料的地方不上色；海岸補格後依本站海岸線裁切。資料格子約55公里，交界經過平滑，只能看大範圍分布；放大後臺灣改用地質調查及礦業管理中心的地層資料，金門不用這份資料上色。`,url:`https://doi.org/10.1594/PANGAEA.788537`},xm={id:`tw-rocks`,kind:`data`,name:`二十五萬分之一地層（臺灣本島、澎湖與鄰近島嶼）、五萬分之一地層（金門）`,provider:`經濟部地質調查及礦業管理中心「地質雲」`,license:Z(`經濟部地質調查及礦業管理中心 2026 二十五萬分之一地層、五萬分之一地層（地質雲，2026年12月25日下載；原資料未寫年份）`)+`（地質雲適用該中心的政府網站資料開放宣告，網站資料採這項授權；同名圖資在政府資料開放平臺資料集6695也標示這項授權）`,processing:`本站依岩性把地層歸併成火成岩、沉積岩、變質岩、鬆散沉積物，非原機關分類；再轉成每格0.0025度（約270公尺）的網格，界線位置誤差最多約半格。含火山碎屑岩的地層（例如海岸山脈的都巒山層）歸火成岩；雪山山脈與中央山脈的硬頁岩、板岩，以及雪山山脈的大桶山層，屬輕度變質，歸變質岩。金門的紅土礫石層由河道堆積的紅土與礫石組成；說明書沒有寫膠結程度，本站推定歸鬆散沉積物，局部有鐵質結核或半固結的部分。澳底層、夾在大桶山層與廬山層裡的火山岩，現有資料無法確定類別，列為未分類，畫斜線；水體與沒有資料的地方不上色。馬祖沒有這份地層資料，十個島（南竿、北竿、大坵、小坵、高登、亮島、東莒、西莒、東引、西引）依文獻描述整島歸火成岩，不是地質圖；島形取自內政部國土測繪中心的縣市界，其他小島不上色。地形的引導任務另用其中七處台地（林口、桃園、大肚、八卦、后里、恆春西、舞鶴）的「紅土臺地堆積」範圍判斷點到的地方是不是台地，界線簡化約50公尺，不畫在圖上。`,url:`https://www.geologycloud.tw/geohome/DataService/swagger/api`},Sm={text:`臺灣的海岸類型：依國中地理的分類，把本島海岸分成岬灣海岸、沙岸、斷層海岸、珊瑚礁海岸四類（108課綱社會領域地Ab-Ⅳ-1 地形與海岸的分類）。各段的起訖依政府機關的敘述；三貂角到頭城一段，本站依東北角及宜蘭海岸國家風景區管理處、內政部與宜蘭縣政府的敘述歸為斷層海岸，水利署的統計則把石城以南到蘇澳都列為沙岸；頭城的分界，各份敘述寫北港口、外澳或烏石港，相距不到2公里，本站取外澳海岸；恆春半島東側的起點，本站依國立海洋生物博物館的敘述取旭海，內政部的敘述寫到九棚。同一段海岸實際上常混有不同的地形，分色只表示主要的類型。`,refs:[Kp]},Cm=[{id:`coast-types-line`,kind:`data`,name:`臺灣本島的海岸線（「海岸類型」圖層的線）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 2025 直轄市、縣市界線（TWD97 經緯度）1140318版`),processing:`本站由直轄市、縣市界線取出本島的海岸線（容許約5公尺的簡化），依六個分界點（淡水河口、三貂角、頭城、蘇澳、旭海、楓港）切成六段，各段依類型上色。離島不上色。`,url:`https://data.gov.tw/dataset/7441`},{id:`coast-types-necoast`,kind:`reference`,name:`東北角及宜蘭海岸國家風景區觀光資訊網〈地質〉`,provider:`交通部觀光署東北角及宜蘭海岸國家風景區管理處`,license:Q,processing:`「海岸類型」圖層：三貂角以北、三貂角到頭城、頭城到蘇澳三段海岸的敘述。`,url:`https://www.necoast-nsa.gov.tw/Articles.aspx?a=109&l=1`},{id:`coast-types-nmmba`,kind:`reference`,name:`〈海岸水域生態環境〉珊瑚礁海岸`,provider:`國立海洋生物博物館`,license:Q,processing:`「海岸類型」圖層：珊瑚礁海岸主要分布在楓港到旭海之間。`,url:`https://www.nmmba.gov.tw/cp.aspx?n=5efaf2d5eb3360fd&s=B5AA7A1B1368C356`},{id:`coast-types-lym`,kind:`reference`,name:`蘭陽博物館電子報第20期〈宜蘭多樣的海岸地形與特殊地理景觀〉`,provider:`宜蘭縣立蘭陽博物館`,license:Q,processing:`「海岸類型」圖層：斷層海岸名稱的由來（岩岸有斷層經過，海岸線平直），以及離水海岸的定義。`,url:`https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/fdeb53bf-0f5b-11ea-8482-2760f1289ae7/`},{id:`coast-types-forest`,kind:`reference`,name:`臺灣地景保育網《地景保育通訊》：西南海岸的地形特色、恆春半島與小琉球的地景`,provider:`農業部林業及自然保育署`,license:Q,processing:`「海岸類型」圖層：西部海岸屬於離水海岸、恆春的珊瑚礁海岸以裙礁為主（第二份網址：https://landscape.forest.gov.tw/Front/LandscapeNews/communication/Periodicals.aspx?id=7KShBTi6PLM=&Cn=36&Sn=282 ）。`,url:`https://landscape.forest.gov.tw/Front/LandscapeNews/communication/Periodicals.aspx?id=7KShBTi6PLM=&Cn=40&Sn=315`},{id:`coast-types-kmweb`,kind:`reference`,name:`農業知識入口網珊瑚礁主題館〈珊瑚礁的型態〉`,provider:`農業部`,license:Q,processing:`「海岸類型」圖層：裙礁的定義。`,url:`https://kmweb.moa.gov.tw/subject/subject.php?id=29882`},{id:`coast-types-nlma`,kind:`reference`,name:`《整體海岸管理計畫第一次通盤檢討（草案）》（2021年1月）與《永續海岸推動實施服務團及海岸環境風貌評選總結報告書》第三章`,provider:`內政部（國土管理署網站）`,license:Q,processing:`「海岸類型」圖層：淡水河口到三貂角、三貂角到頭城、頭城到北方澳、北方澳以南、二仁溪口到楓港、恆春半島各段海岸的類型，頭城分界點（外澳海岸）的坐標，以及說明卡的清水斷崖、福隆與九棚沙丘（第二份網址：https://www.nlma.gov.tw/uploads/files/b2573f83558840aa9e4ba9023fec5bdc.pdf ）。`,url:`https://www.nlma.gov.tw/uploads/files/9d30feafb695abc9d4ff2a017f05da21.pdf`},{id:`coast-types-eland`,kind:`reference`,name:`〈宜蘭好山水〉`,provider:`宜蘭縣政府`,license:Q,processing:`「海岸類型」圖層：宜蘭沖積海岸的起訖（頭城烏石港到北方澳）與泥沙的來源。`,url:`https://www.e-land.gov.tw/cp.aspx?n=14744`},{id:`coast-types-ilan-plan`,kind:`reference`,name:`《宜蘭縣二級海岸防護計畫（核定本）》（2022年3月）`,provider:`宜蘭縣政府`,license:Q,processing:`「海岸類型」圖層：頭城以北為斷層海岸、頭城到北方澳為沖積海岸，以及外澳以北多屬岩岸。`,url:`https://www.nlma.gov.tw/uploads/files/ce5703e287a03d67b7c344cb4e80e1c1.pdf`}],wm={text:`中國地勢的三級階梯：各級的高度（平均4,000公尺以上、大多在1,000～2,000公尺、大多在500公尺以下）和分界山脈，依中國政府網〈地形〉的說明（第一、二級以崑崙、阿爾金、祁連、橫斷山脈的北緣與東緣為界，第二、三級以大興安嶺、太行、伏牛、巫山、雪峰山的東麓為界）；名稱「第一級、第二級、第三級階梯」也照同一份說明的分級。`,refs:[Kp,{label:`中國政府網〈地形〉（來源：中華人民共和國年鑑）`,url:`https://www.gov.cn/guoqing/2005-09/13/content_2582624.htm`}]},Tm={id:`noaa-oisst-ssta`,kind:`data`,name:`海溫距平：2013年11月（正常年的例子）、2026年11月（聖嬰的例子）、2010年11月（反聖嬰的例子）、2020年11月（反聖嬰的另一個例子）（「海溫距平」圖層；相對1991–2020年同月平均）`,provider:`NOAA/NCEI 1/4 Degree Daily OISST Version 2.1，NOAA PSL 整理的月平均與長期平均；data provided by the NOAA PSL, Boulder, Colorado, USA, from their website at https://psl.noaa.gov`,license:`公眾領域（NOAA PSL 網站聲明；請致謝 NOAA PSL）`,processing:`本站用四個年月各自的平均海溫減去1991–2020年11月平均，由0.25度簡化成1度格網並分成9級上色；疑似海冰的範圍依海溫推估，蓋成灰色，五大湖與裏海不上色。不是 NOAA 官方產品，不代表 NOAA 認可本站。年份依 NOAA 氣候預報中心的海洋聖嬰指標（ONI）季別表挑選：2010年與2020年秋冬都列為反聖嬰，2013年各季都不屬於聖嬰或反聖嬰。引用文獻：Huang, B., et al., 2021: Improvements of the Daily Optimum Interpolation Sea Surface Temperature (DOISST) Version 2.1. J. Climate, 34, 2923-2939. doi:10.1175/JCLI-D-20-0166.1`,url:`https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.highres.html`},Em={id:`china-steps`,kind:`data`,name:`中國地勢三級階梯分區（「地勢階梯」圖層的範圍與界線）`,provider:`本站計算；高程：NOAA NCEI ETOPO 2022；國界：Natural Earth 1:50m`,license:`ETOPO 2022：CC0 1.0；Natural Earth：公眾領域`,processing:`本站把高程平滑後，沿上述山脈找坡度最大的地方連成兩條界線，再用界線把陸地範圍切成三級。階梯之間其實是一段過渡的山坡，線的位置是示意，換一種平滑程度通常會差幾公里到三十公里，少數地方更多。雪峰山以南沒有文字依據的一段，沿雲貴高原東南側的邊坡延伸到國界。範圍不含臺灣，國界畫法和本站其他地圖相同。`,url:`https://doi.org/10.25921/fd45-gt74`},Dm={text:`氣候分區圖有兩個版本。「教學慣例」版依翻轉地理教室〈世界氣候分區圖〉繪製，經原作者同意授權使用，中國的部分依同一作者的〈中國氣候與傳統農牧〉圖；原圖沒有畫的小島依鄰近陸地推定，其中7處明顯不合理的改依氣候資料：法羅群島、法蘭士約瑟夫地東部、揚馬延島、加拿大北端的一小塊、北馬利安納群島、呂宋島旁的兩小塊、復活節島。「依氣候資料」版以 Beck 等（2023）的分類為底，16類的對照與畫圖規則見上兩段，並經過簡化；沿海的窄帶容易在簡化時併進內陸的類型，面積4,000平方公里以上的一律照資料補回，例如克羅埃西亞的達爾馬提亞海岸為溫帶地中海型；另外，簡化時併掉的幾處照資料補回：佛羅里達半島最南端為熱帶雨林與熱帶莽原，智利聖地牙哥一帶為草原，中國關中平原西安一帶為草原，奧地利維也納一帶為溫帶海洋性，日本本州的日本海沿岸新潟、秋田一帶為副熱帶季風；並對照測站資料補回十小塊：日本河口湖一帶為溫帶季風，菲律賓杜馬蓋地、馬斯巴特為熱帶季風，德國哈茨山、倫山到圖林根森林、施瓦本山與匈牙利巴科尼山為溫帶大陸性，波士尼亞圖茲拉一帶為溫帶海洋性，義大利福賈、泰爾莫利一帶為草原，克里米亞南部山地為溫帶大陸性；黑海東岸（索契到喬治亞西部）與土耳其北岸照未簡化的資料補回夏雨型暖溫帶。引導任務用的是「依氣候資料」版。兩版類型不同的地方約占陸地的28%，可以在圖上按「比較差異」查看。`,refs:[{label:`翻轉地理教室（世界氣候分區圖）`,url:Fo}]},Om={text:`中國氣候界線：高地氣候依地勢高低判讀，沒有固定的溫度門檻；圖上的七月均溫20°C線是用來表示中國的高原、高山夏天也很涼的參考線。最冷月0°C與秦嶺—淮河一線分溫帶與副熱帶季風，年降水量500、250毫米分出乾燥氣候與沙漠、草原。500、250毫米和美國地質調查所引用的 Meigs（1953）相同：年降水量250～500毫米是半乾燥地區，不到250毫米是乾燥地區。秦嶺—淮河一線大致和年降水量750毫米的等雨量線重疊。中國的政府與氣象資料、學術文獻多用800、400、200毫米等降水量線劃分乾濕地區，其中800毫米線也當作南方和北方的分界；鄭景雲等（2010）的氣候區劃以乾燥度為主、雨量為輔，半乾旱地區的年降水量上限是400～500毫米、下限是200～250毫米。這些和本站採用的門檻不完全相同。北回歸線當作副熱帶與熱帶季風的大致分界，是教學上的用法；同一份區劃把熱帶的北界畫在更南的雷州半島附近。`,refs:[Kp,{label:`美國地質調查所（USGS）〈What Is a Desert?〉（引用 Meigs，1953）`,url:`https://pubs.usgs.gov/gip/deserts/what/`},{label:`鄭景雲、尹雲鶴、李炳元（2010）〈中國氣候區劃新方案〉，《地理學報》65(1)，3–12`,url:`https://www.geog.com.cn/CN/PDF/10.11821/xb201001002`},{label:`中國氣象報〈天氣圖上的那些「線」〉（中國氣象局網站）`,url:`https://www.cma.gov.cn/2011xwzx/2011xqxxw/2011xqxyw/202110/t20211030_4071967.html`},{label:`〈基於植被動態的黃土高原生態地理分區〉（2015），《地理研究》34(9)`,url:`https://www.dlyj.ac.cn/article/2015/1000-0585/1000-0585-34-9-1643.shtml`},{label:`〈氣候〉（來源：中國政府網）`,url:`https://big5.locpg.gov.cn/gate/big5/www.locpg.gov.cn/zggq/2014-01/04/c_125956314.htm`}]},km={id:`china-climate-lines`,kind:`data`,name:`中國氣候界線（「氣候界線」圖層）`,provider:`本站計算；年降水量：GPCC；平均氣溫：GHCN_CAMS（NOAA PSL）；高程：NOAA NCEI ETOPO 2022；國界：Natural Earth 1:50m；淮河：© OpenStreetMap contributors`,license:`GPCC：CC BY 4.0；GHCN_CAMS：無使用限制（請求顯名）；ETOPO 2022：CC0 1.0；Natural Earth：公眾領域；淮河河道：ODbL 1.0（另成一檔）`,processing:`等值線取本站「年降水量」「平均氣溫」圖層同一份線（1991–2020年平均），只留中國範圍內最長的一段，高山與盆地的零星小圈、東北山地的七月20°C線沒有畫。秦嶺段沿高程資料的山脊定線，接到淮河源頭；淮河畫到洪澤湖為止。一月18°C線在中國範圍內沒有可畫的一段，所以沒有畫（海南島的格網一月均溫都在18°C以上）。線的位置是示意，換年代或換資料都會移動。範圍不含臺灣。`,url:`https://doi.org/10.5676/DWD_GPCC/CLIM_M_V2022_025`},Am={text:`三角點的定義、三角測量的作業方法、相鄰點須互相通視，以及依精度分等級，依《基本測量實施規則》與內政部國土測繪中心的說明；各等級的精度依該規則附表二〈以三角測量方法實施一、二等基本控制測量之精度規範〉。`,refs:[{label:`內政部《基本測量實施規則》`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060096`},{label:`附表二〈以三角測量方法實施一、二等基本控制測量之精度規範〉`,url:`https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000234209&lan=C`},{label:`內政部國土測繪中心〈基本控制點介紹〉`,url:`https://www.nlsc.gov.tw/cp.aspx?n=1540`},{label:`內政部國土測繪中心〈各類測量標〉`,url:`https://www.nlsc.gov.tw/News_toggle2.aspx?n=1541&sms=9700`}]},jm={id:`moi-triangulation-1st`,kind:`data`,name:`臺灣地區一等三角點（「三角點」圖層）`,provider:`內政部地政司`,license:Z(`內政部地政司 2026 臺灣地區一等三角點`),processing:`本站把1967臺灣大地基準（TWD67）的經緯度換算成TWD97（臺灣本島用〈大地坐標轉換程式〉的四參數式，誤差約2公尺；離島沒有查到權威參數，借用 EPSG:15487 的平移量，誤差約10公尺），取到小數四位。檔案裡缺字的點名，能由地名或站上山名確認的才補。點和點能不能互相看到，由20公尺數值地形模型計算：兩端離地1.6公尺，含地球曲率與大氣折射，不含樹木與建築；不是測量紀錄。`,url:`https://data.gov.tw/dataset/26479`},Mm={text:`臺灣周邊島嶼的成因：依國中地理的分類，分成火山島、珊瑚礁島、大陸島三類（108課綱社會領域地Ab-Ⅳ-1 地形與海岸的分類）。各島的歸類再與政府機關、博物館和地質調查的敘述核對。同一座島或同一群島可能不只一種岩石或成因，分色只表示主要的類型。`,refs:[Kp]},Nm=[{id:`island-types-points`,kind:`data`,name:`臺灣周邊島嶼的位置與縮圖的形狀（「島嶼成因」圖層）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 2025 直轄市、縣市界線（TWD97 經緯度）1140318版`),processing:`本站由直轄市、縣市界線與鄉鎮市區界線取出各島的位置（名稱放置點或外框中心）；縮圖直接畫界線裡的島，外框加粗，各縮圖的比例不同。`,url:`https://data.gov.tw/dataset/7441`},...[[`nlma`,`《整體海岸管理計畫第一次通盤檢討（草案）》（2021年1月）與《永續海岸推動實施服務團及海岸環境風貌評選總結報告書》第三章`,`內政部（國土管理署網站）`,`龜山島、綠島、蘭嶼、琉球嶼的成因，以及說明卡裡綠島和蘭嶼的珊瑚礁（第二份網址：https://www.nlma.gov.tw/uploads/files/b2573f83558840aa9e4ba9023fec5bdc.pdf ）。`,`https://www.nlma.gov.tw/uploads/files/9d30feafb695abc9d4ff2a017f05da21.pdf`],[`necoast`,`東北角及宜蘭海岸國家風景區觀光資訊網〈地質〉`,`交通部觀光署東北角及宜蘭海岸國家風景區管理處`,`龜山島是火山島、仍有火山活動。`,`https://www.necoast-nsa.gov.tw/Articles.aspx?a=109&l=1`],[`nmns-penghu`,`〈澎湖低平火山口地質地形自然景觀登錄〉，《館訊》第272期`,`國立自然科學博物館（莊文星）`,`澎湖群島除花嶼外由玄武岩構成。`,`https://libknowledge.nmns.edu.tw/nmns/lib/PDF/99/272/a-5.pdf`],[`north`,`〈彭佳嶼、棉花嶼、花瓶嶼及基隆嶼之地質與地形資源〉摘要，《國家公園學報》19(4)，46–64（2009）`,`何恭算、王士偉、戴昌鳳`,`北方四座島嶼的火山地形與岩石。`,`https://tpl.ncl.edu.tw/NclService/JournalContentDetail?SysId=A10013495`],[`nmmst`,`〈基隆嶼〉的成因說明`,`國立海洋科技博物館`,`基隆嶼：岩漿在接近地表處冷卻，後來露出海面的說法。`,`https://mscloud.nmmst.gov.tw/chhtml/opencontenttab.aspx?tdid=126`],[`gsmma`,`104年度業務成果發表會手冊（北方三島、烏坵地區）與《五萬分之一臺灣地質圖說明書 金門地區》`,`經濟部中央地質調查所（今地質調查及礦業管理中心）`,`彭佳嶼、棉花嶼、花瓶嶼的火山活動，烏坵與金門的岩石（第二份網址：https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=%2F2011%2F20110273%2F0001.pdf ）。`,`https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=%2F2016%2F201616581%2Ff1592533009640.pdf`],[`mofa`,`〈釣魚臺列嶼是中華民國的固有領土〉`,`中華民國外交部（維基文庫轉載）`,`釣魚臺列嶼的地質敘述。`,`https://zh.wikisource.org/wiki/%E9%87%A3%E9%AD%9A%E8%87%BA%E5%88%97%E5%B6%BC%E6%98%AF%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9C%8B%E7%9A%84%E5%9B%BA%E6%9C%89%E9%A0%98%E5%9C%9F`],[`lym`,`蘭陽博物館電子報第163期（釣魚臺列嶼的地質）`,`宜蘭縣立蘭陽博物館`,`釣魚臺列嶼各島的岩石。`,`https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/b09ec000-e822-11ee-a1c3-2760f1289ae7/`],[`landscape`,`自然地景資訊〈琉球嶼〉`,`農業部林業及自然保育署`,`琉球嶼的泥岩、石灰岩與地殼抬升。`,`https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=19`],[`cga`,`〈東沙群島〉`,`海洋委員會海巡署`,`東沙島的珊瑚礁與珊瑚沙。`,`https://www.cga.gov.tw/GipOpen/wSite/public/Attachment/f1259488338492.pdf`],[`nmns-taiping`,`〈重返太平島〉`,`國立自然科學博物館（宮守業）`,`太平島的珊瑚礁基底。`,`https://epub.nmns.edu.tw/i377-1/`],[`forest-matsu`,`〈馬祖地質公園〉`,`農業部林業及自然保育署`,`馬祖列島原與大陸相連、冰河期結束後被海水分隔，以及花岡岩。`,`https://www.forest.gov.tw/0010007`],[`natgeo`,`教育資源百科〈Island〉`,`National Geographic Society（國家地理學會）`,`大陸島的定義：位在大陸棚上，冰河期海面較低時曾經和大陸連在一起。`,`https://education.nationalgeographic.org/resource/island/`]].map(([e,t,n,r,i])=>({id:`island-types-${e}`,kind:`reference`,name:t,provider:n,license:Q,processing:`「島嶼成因」圖層：${r}`,url:i}))],Pm=[[`nmns`,`館訊（民國101年9月，第六版：臺灣的五座山脈）`,`國立自然科學博物館`,`中央山脈（約340公里）、玉山山脈（約110公里）、海岸山脈（約150公里）的長度。`,`https://libknowledge.nmns.edu.tw/nmns/lib/PDF/101/298/6.pdf`],[`cwa-guanshan`,`氣象資訊網：關山的說明`,`交通部中央氣象署`,`關山的位置，以及它是中央山脈在大水窟以南最高的山。`,`https://www.cwa.gov.tw/V8/C/L/Mountain/MOD/Detail/D070_Detail.html`],[`moa-daylily`,`〈夏賞金針花〉`,`農業部`,`六十石山說明卡：三處高山金針產地。`,`https://www.moa.gov.tw/ws.php?id=2503327`]].map(([e,t,n,r,i])=>({id:`tw-relief-card-${e}`,kind:`reference`,name:t,provider:n,license:Q,processing:`「地形與水文・臺灣」的說明卡：${r}`,url:i})),Fm=[[`wra-rivers`,`水利署與各河川分署的河川介紹頁、〈中央管及跨省市河川基本資料〉表`,`經濟部水利署`,`頭前溪、後龍溪、大安溪、烏溪（大肚溪）、北港溪、八掌溪、曾文溪、二仁溪、四重溪、蘭陽溪、和平溪、花蓮溪、秀姑巒溪、卑南溪、鳳山溪、中港溪、朴子溪、急水溪、鹽水溪、阿公店溪、東港溪、林邊溪、荖濃溪、新店溪、基隆河、知本溪的源頭、流向、支流與長度；長度以基本資料表與各河川頁為準。荖濃溪另參考水利署電子報。`,`https://www.wra.gov.tw/cp.aspx?n=3164`],[`wra-reservoirs`,`〈主要水庫簡介〉各水庫頁、水利署電子報與水庫運用要點`,`經濟部水利署`,`翡翠、石門、寶山、永和山、鯉魚潭、德基、霧社、成功、蘭潭、仁義潭、白河、曾文、烏山頭、南化、牡丹、新山、阿公店水庫的位置、水源與用途；士林攔河堰與德基水庫另參考水利署電子報，蘭潭水庫、鳳山水庫另依〈仁義潭及蘭潭水庫串聯運用要點〉〈鳳山水庫運用要點〉。`,`https://www.wra.gov.tw/News_Content.aspx?n=3254&s=19383`],[`wra-weirs`,`北區、中區、南區水資源分署的攔河堰介紹頁，集集攔河堰網站〈水源運用〉`,`經濟部水利署北區、中區、南區水資源分署`,`鳶山堰、青潭堰、高屏溪攔河堰、集集攔河堰的位置與用途。`,`https://web.wra.gov.tw/jiji/News.aspx?n=8802&sms=13345`],[`cwa-south`,`南區氣象服務網〈不再擺尾的青暝蛇〉`,`交通部中央氣象署`,`曾文溪是臺灣第四長的河。`,`https://south.cwa.gov.tw/inner/Imav1671422223ktAY`],[`takao`,`《TAKAO 樂高雄》〈順流而下 發現二仁溪〉〈老地方新魅力 澄清湖的前世今生〉`,`高雄市政府`,`二仁溪源頭的山區、澄清湖的湖面大小（第二份網址：https://takao.kcg.gov.tw/article/2107 ）。`,`https://takao.kcg.gov.tw/article/1995`],[`archives`,`〈湖光山色：從工業走向觀光的澄清湖〉`,`國家發展委員會檔案管理局`,`澄清湖的位置與供水。`,`https://www.archives.gov.tw/tw/arctw/69-1946.html`],[`forest`,`臺灣地景保育網〈太麻里扇洲〉、台灣山林悠遊網〈里龍山步道〉`,`農業部林業及自然保育署`,`太麻里溪的源頭與長度；四重溪源頭在中央山脈南端（第二份網址：https://recreation.forest.gov.tw/Trail/RT?tr_id=133 ）。`,`https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=245`],[`dbnsa`,`〈潟湖〉`,`交通部觀光署大鵬灣國家風景區管理處`,`大鵬灣的面積、出海口與跨海大橋。`,`https://www.dbnsa.gov.tw/attraction/AttractionPage?a=215`],[`lym`,`蘭陽博物館電子報第30期〈細說冬山河親水公園的生成〉`,`宜蘭縣立蘭陽博物館`,`冬山河的源頭、淹水與整治。`,`https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/58498bea-ab8b-11ea-94d3-2760f1289ae7/`],[`twc`,`第一區管理處〈重要水利設施〉、第七區管理處〈澎湖營運所〉`,`台灣自來水公司`,`新山水庫、成功水庫的供水地區（第二份網址：https://www.water.gov.tw/dist7/Contents?nodeId=8759 ）。`,`https://www.water.gov.tw/dist1/Contents?nodeId=8693`],[`moenv`,`環境部新聞專區〈環保署沈署長世宏關心嘉義地區飲用水水源水質〉`,`環境部`,`蘭潭水庫、仁義潭水庫的水源。`,`https://enews.moenv.gov.tw/Page/3B3C62C78849F32F/95150a20-ee15-4470-9b8c-1674db6a059f`]].map(([e,t,n,r,i])=>({id:`tw-water-card-${e}`,kind:`reference`,name:t,provider:n,license:Q,processing:`「地形與水文・臺灣」的河川、湖潭、水庫說明卡：${r}`,url:i})),Im=[{id:`tw-waisanding-point`,kind:`data`,name:`鄉鎮市區界線（TWD97 經緯度）（外傘頂洲的名稱點與行政歸屬）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 2025 鄉鎮市區界線（TWD97 經緯度）1140318版`),processing:`名稱點取界線裡雲林縣口湖鄉沙洲島塊內的一點；沙洲會漂移，位置是約略值，本站沒有另外畫沙洲的外框。`,url:`https://data.gov.tw/dataset/7441`},...[[`lin`,`林宗儀〈台灣西南海岸沙洲變遷與海岸災害〉，《臺灣文獻》第60卷第4期，頁153起`,`國史館臺灣文獻館`,`沿岸流、波浪越洗與沙洲往南、往本島漂移的原因，以及沙源減少。`,`https://ws.th.gov.tw/002/TH/tjpdf20241015/var/www/html/new_site/05publish/03publishquery/02journal/tj/401060406.pdf`],[`satellite`,`彭新雅、曾國欣、錢樺、陳彥杕（2019）〈運用多時期衛星影像探討外傘頂洲變遷〉，《國土測繪與空間資訊》第7卷第2期，頁103–119`,`《國土測繪與空間資訊》`,`泥沙來源、往本島移動與面積減少。`,`http://www.mporg.tw/files/WaisandingSandbar.pdf`],[`wra`,`水利署電子報〈嘉義沿海之天然屏障-外傘頂洲〉、〈防止外傘頂洲沙灘流失整體防護計畫〉`,`經濟部水利署`,`臺灣最大沙洲、「移動的國土」、天然屏障與突堤試辦工程。其他網址：https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=7906&n=30173 。`,`https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=3464&n=0`],[`swcoast`,`〈外傘頂洲沙灘〉`,`交通部觀光署雲嘉南濱海國家風景區管理處`,`沙洲內側的潟湖與牡蠣養殖。`,`https://www.swcoast-nsa.gov.tw/zh-tw/attraction/details/309`]].map(([e,t,n,r,i])=>({id:`tw-waisanding-${e}`,kind:`reference`,name:t,provider:n,license:Q,processing:`外傘頂洲說明卡：${r}`,url:i}))],Lm=[[`wra`,`河川介紹頁、水利名詞、水利署電子報與新聞稿`,`經濟部水利署與各河川分署、中區水資源分署`,`虎尾溪、新武呂溪、鹿野溪、和平北溪、南湖溪、龜重溪、牛稠溪、南勢溪、三峽溪、北勢溪、景美溪、清水溪、郡大溪、東埔蚋溪、水里溪、南港溪、北港溪（烏溪支流）、樂樂溪、豐坪溪、富源溪、木瓜溪、馬鞍溪、萬里溪、壽豐溪、羅東溪、上坪溪、油羅溪、旗山溪、隘寮溪、楠梓仙溪、濁口溪、許縣溪。其他網址：https://www.wra.gov.tw/epaper/Article_Detail.aspx?n=30173&sms=9942&s=1247 、https://www.wra.gov.tw/wra08/News_Content.aspx?n=14210&s=163210 、https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=1832&n=30173 、https://www.wra.gov.tw/wra03/cp.aspx?n=10468 、https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=2523&n=30173 、https://www.wra.gov.tw/epaper/Article_Detail.aspx?n=30173&sms=9942&s=8211 、https://www.wra.gov.tw/wra10/cp.aspx?n=32495 、https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=30 、https://www.wra.gov.tw/wra10/cp.aspx?n=32476 、https://www.wra.gov.tw/wra10/cp.aspx?n=32499 、https://www.wra.gov.tw/wra04/News_Content.aspx?n=11068&s=235366 、https://www.wra.gov.tw/wracb/cp.aspx?n=41545 、https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=3407&n=30177 、https://www.wra.gov.tw/wra04/News_Content.aspx?n=11068&s=89396 、https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=1771 、https://www.wra.gov.tw/wra03/cp.aspx?n=10469 、https://www.wra.gov.tw/wra05/cp.aspx?n=11448 、https://www.wra.gov.tw/wra09/cp.aspx?n=14740 、https://www.wra.gov.tw/wra09/cp.aspx?n=14737 、https://www.wra.gov.tw/wra09/cp.aspx?n=14739 、https://www.wra.gov.tw/wra09/cp.aspx?n=14731 、https://www.wra.gov.tw/wra09/cp.aspx?n=14729 、https://www.wra.gov.tw/wra09/cp.aspx?n=14733 、https://www.wra.gov.tw/wra09/cp.aspx?n=14730 、https://www.wra.gov.tw/wra09/cp.aspx?n=14732 、https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=136 、https://www.wra.gov.tw/wra02/cp.aspx?n=9956 、https://www.wra.gov.tw/wra07/cp.aspx?n=12494 、https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=8365&n=30173 、https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=140 。`,`https://www.wra.gov.tw/cp.aspx?n=3495`],[`gsmma`,`土石資源系統〈中區河川〉〈南區河川〉`,`經濟部地質調查及礦業管理中心`,`虎尾溪、三疊溪、六重溪、牛稠溪、南港溪、貓羅溪、大里溪、北港溪（烏溪支流）、旗山溪、楠梓仙溪。其他網址：https://sr1.gsmma.gov.tw/amis/KNOW_NEW/RIVERDATA/RIVERDATA_2 。`,`https://sr1.gsmma.gov.tw/amis/KNOW_NEW/RIVERDATA/RIVERDATA_3`],[`forest`,`臺灣地景保育網〈八通關〉、台灣山林悠遊網〈奧萬大國家森林遊樂區〉`,`農業部林業及自然保育署`,`陳有蘭溪、萬大溪。其他網址：https://recreation.forest.gov.tw/Forest/RA?typ_id=0400001 。`,`https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=169`],[`ysnp`,`〈水文〉`,`內政部國家公園署玉山國家公園管理處`,`陳有蘭溪、郡大溪、楠梓仙溪。`,`https://www.ysnp.gov.tw/StaticPage/Hydrology`],[`sunmoonlake`,`〈明潭發電廠〉`,`交通部觀光署日月潭國家風景區管理處`,`水里溪。`,`https://www.sunmoonlake.gov.tw/attractions/Attractions?A=20&Id=15&R=10008110&P=1`],[`moa`,`〈台南縣左鎮休閒農漁園區－極地荒野 妝點新貌〉`,`農業部`,`菜寮溪。`,`https://www.moa.gov.tw/ws.php?id=4454`],[`tainan`,`〈臺南左鎮化石園區〉、〈許縣溪〉`,`臺南市政府文化局、臺南市新化區公所`,`菜寮溪、許縣溪。其他網址：https://web.tainan.gov.tw/sinhua/News_Content.aspx?n=5890&s=65128 。`,`https://culture.tainan.gov.tw/theme/content/index?Parser=1%2C51%2C368%2C367`],[`ilan`,`河川介紹頁、蘭陽博物館電子報第87期〈宜蘭河〉`,`宜蘭縣政府環境保護局、宜蘭縣立蘭陽博物館`,`和平北溪、羅東溪、宜蘭河。其他網址：https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/98da9eea-def5-11eb-92da-2760f1289ae7/ 。`,`https://works.ilepb.gov.tw/01001_W_01/p3_1_1.html`],[`cyepb`,`〈水質淨化區：三疊溪明華濕地生態園區(一期)〉`,`嘉義縣環境保護局`,`三疊溪。`,`https://cyepb.cyhg.gov.tw/cp.aspx?n=15F99BDCA5F9F595&s=7070EF5370C12626`],[`haiduan`,`鄉境介紹頁`,`臺東縣海端鄉公所`,`新武呂溪。`,`https://www.haiduau.gov.tw/home/index.php/about/surroundings`],[`beishi`,`新北市雙溪區公所〈地理生態〉、翡翠水庫環境學習中心`,`新北市雙溪區公所、臺北翡翠水庫管理局`,`北勢溪。其他網址：https://feitsui-elc.gov.taipei/News_Content.aspx?n=08E534E892DD2533&sms=18B8BA5B27477151&s=1E2CE3AD3971147B 。`,`https://www.shuangxi.ntpc.gov.tw/home.jsp?id=69aaea7a71818a80`]].map(([e,t,n,r,i])=>({id:`tw-trib-card-${e}`,kind:`reference`,name:t,provider:n,license:Q,processing:`「地形與水文・臺灣」的支流說明卡：${r}`,url:i})),Rm=[[`class`,`水庫一覽表（2022年（民國111年）11月11日經授水字第11120215730號公告）`,`經濟部`,`水庫22處、攔河堰型水庫7處的分類。`,`https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg028216/ch04/type3/gov31/num9/Eg.pdf`],[`law`,`《水利法施行細則》第5條、《水庫蓄水範圍使用管理辦法》第3條、《農田水利法》第3條與第16條`,`法務部全國法規資料庫`,`總表的「水庫」「攔河堰型水庫」「水圳」（法規：https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0110011 、https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=M0100016 ）。`,`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0110002`],[`terms`,`水利署名詞頁：壩、堰；調整池；池埤；人工湖；攔河堰；攔砂壩；滯（蓄）洪池；離槽水庫；八堡圳；桃園大圳`,`經濟部水利署`,`總表各類的定義、樣子、用途與例子（調整池：https://www.wra.gov.tw/cp.aspx?n=3707 ；池埤：https://www.wra.gov.tw/cp.aspx?n=3708 ；人工湖：https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=1009 ；攔砂壩：https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=1023 ；滯（蓄）洪池：https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=1687 ）。`,`https://www.wra.gov.tw/cp.aspx?n=3709`],[`ponds`,`桃園管理處灌區埤塘發展史、嘉南大圳`,`農業部農田水利署`,`總表的「埤塘」「水圳」（嘉南大圳：https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=422&p=1&listid=109 ）。`,`https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=479&p=1&listid=109`],[`sabo`,`臺灣櫻花鉤吻鮭野生動物保護區`,`農業部林業及自然保育署`,`總表的攔砂壩例子：七家灣溪一帶，有些已經拆除。`,`https://www.forest.gov.tw/0007996`],[`reservoirs`,`寶山第二水庫；〈主要水庫簡介〉明德水庫、石岡壩；阿公店水庫`,`經濟部水利署、經濟部水利署南區水資源分署`,`四處的說明卡（明德：https://www.wra.gov.tw/News_Content.aspx?n=3254&s=19374 ；石岡壩：https://www.wra.gov.tw/News_Content.aspx?n=3254&s=19376 ；阿公店：https://www.wra.gov.tw/wrasb/cp.aspx?n=31314 ）。`,`https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=1102`],[`niaozuitan`,`鳥嘴潭人工湖計畫、烏溪鳥嘴潭人工湖竣工新聞`,`經濟部水利署中區水資源分署、行政院`,`鳥嘴潭人工湖的說明卡（新聞：https://www.ey.gov.tw/Page/9277F759E41CCD91/93a27f28-04a5-4ac6-b765-e647473a0dfc ）；位置由臺灣通用電子地圖讀出，取最大一池的中央。`,`https://web.wra.gov.tw/niaozueitan/cp.aspx?n=8887`],[`zhongzhuang`,`中庄調整池`,`經濟部水利署`,`中庄調整池的說明卡（新聞：https://www.wra.gov.tw/NewsAll_Content.aspx?n=6272&s=59192 ）；位置取〈水庫蓄水範圍〉水面的形心。`,`https://www.wra.gov.tw/NewsRiverNoun_Content.aspx?n=25142&s=1826`],[`dachaozhou`,`大潮州人工湖（大潮州地下水補注湖）`,`經濟部地質調查及礦業管理中心、經濟部水利署南區水資源分署`,`大潮州人工湖的說明卡（工程名稱，以及湖區與地下水位站的分布圖：https://www.wra.gov.tw/wrasb/cp.aspx?n=31384 ）；位置由臺灣通用電子地圖讀出。`,`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=205908&ctNode=1407&mp=6`],[`yuanlinyuan`,`圓林園滯洪池`,`彰化縣政府、總統府`,`圓林園滯洪池的說明卡（總統府：https://www.president.gov.tw/News/23487 ）；位置由臺灣通用電子地圖讀出。`,`https://water.chcg.gov.tw/03bulletin/bulletin02_con.aspx?bull_id=265903`],[`emap`,`臺灣通用電子地圖`,`內政部國土測繪中心`,`鳥嘴潭人工湖、大潮州人工湖、圓林園滯洪池的位置：讀圖值，誤差約數十到數百公尺。`,`https://maps.nlsc.gov.tw/`]].map(([e,t,n,r,i])=>({id:`tw-waterworks-${e}`,kind:`reference`,name:t,provider:n,license:Q,processing:`「地形與水文・臺灣」的「水利設施」：${r}`,url:i})),zm=e=>cs()?` 「航行模擬」：${e}`:``,Bm=e=>Qt()?` 「視野」：${e}`:``,Vm={id:`card-images-ai`,kind:`reference`,name:`說明卡的實景示意圖（圖說標「AI 生成示意圖」）`,provider:`本網站製作`,license:`本網站製作`,processing:`實景示意圖為 AI 生成，非實地照片。國家、氣候、地形、火山、地標景點與臺灣地標的說明卡都用這種圖，呈現當地的地形、氣候與人文特徵；景物的位置、大小與細節是示意，不代表實際樣貌。`,url:``},Hm={id:`caa-aip-airports`,kind:`data`,name:`《臺北飛航情報區飛航指南》AD 1.3、AD 2.2、AD 2.12（17座機場的名稱、座標與跑道）`,provider:`交通部民用航空局`,license:Q,processing:`「航行模擬」：取機場參考點的座標，和一條主跑道（最長的）的編號、真方位、長度、兩端座標，度分秒換算成度。不可用於飛航。`,url:`https://ais.caa.gov.tw/eaip/AIRAC%20AIP%20AMDT%2006-26_2026_12_24/index.html`},Um={id:`caa-aip-airways`,kind:`data`,name:`《臺北飛航情報區飛航指南》ENR 3.1、ENR 3.3 與各機場 AD 2 的離場、到場圖（國內線的航路與航點）`,provider:`交通部民用航空局`,license:Q,processing:`「航行模擬」：取 A1、W2、W4、W6、B591 航路的航點座標與順序，以及 C14、C16、C29 小型航空器目視走廊的中心線，度分秒換算成度。機場接哪一條航路依離場圖、到場圖；要接兩條航路的航線，民航局沒有逐條公布，由本站依航路圖接起來。機場和航路之間以直線表示；跑道的位置與方向依同一份指南的機場資料；起飛後、降落前轉彎的路線是示意，不是公布的離場、到場程序，往哪一頭起降也沒有考慮風向；轉彎處修圓；飛行高度是示意。不可用於飛航。`,url:`https://ais.caa.gov.tw/eaip/AIRAC%20AIP%20AMDT%2006-26_2026_12_24/index.html`},Wm={id:`caa-domestic-schedule`,kind:`data`,name:`國內定期航線月份班表（2026年12月）`,provider:`交通部民用航空局`,license:Z(`交通部民用航空局 2026 國內定期航線月份班表（2026年12月）`),processing:`「航行模擬」：只取哪兩座機場之間有定期航班，用來決定哪些起訖沿公布的航路飛；沒有定期航班或查不到固定航路的，改畫兩地之間最短的路線。`,url:`https://data.gov.tw/dataset/6066`},Gm=()=>gt()||cs(),Km={id:`esa-worldcover-s2`,kind:`data`,name:`ESA WorldCover Sentinel-2 RGBNIR median composite 2021（2021年衛星影像中位數合成，原始10公尺）`,provider:`ESA WorldCover consortium（VITO 等）；影像來自歐盟 Copernicus 計畫的 Sentinel-2 衛星`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）。© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium。這份影像不在本教具的 CC BY-NC-ND 授權範圍內`,processing:`「地形與水文」與「人文環境特色」臺灣區域圖的「衛星」底圖。本站做了改作：裁切到臺灣本島與鄰近島嶼（東經120～122.05度、北緯21.85～25.35度），縮成約60與120公尺一格；澎湖、金門、烏坵、馬祖、彭佳嶼等北方三島、釣魚臺列嶼約60公尺一格，東沙島約20公尺、太平島約10公尺一格；「地形與水文」臺灣區域圖的外圍（福建沿岸、八重山群島、巴丹群島）約300公尺一格；調整亮度與色彩，海面填成單一顏色；畫面上另疊一層淡淡的山體陰影。「航行模擬」也用這份影像：貼在臺灣本島與附近小島的地形上，依坡度加上明暗；低地的水面改畫成海面顏色。引用：影像 https://doi.org/10.71570/79k4-x482 ；資料產品 Zanaga, D. 等（2022）ESA WorldCover 10 m 2021 v200，https://doi.org/10.5281/zenodo.7254221 。`,url:`https://doi.org/10.71570/79k4-x482`},qm={id:`nasa-bmng-global`,kind:`data`,name:`全球衛星影像：Blue Marble: Next Generation（2004年7月，陸地加陰影）`,provider:`美國國家航空暨太空總署（NASA）地球觀測站（NASA Earth Observatory）`,license:`美國聯邦政府作品（NASA 影像在美國一般不受著作權保護）；標示 NASA Earth Observatory。這份影像不在本教具的 CC BY-NC-ND 授權範圍內。NASA 未認可、未背書本專案`,processing:`立體地球與平面世界地圖的「衛星」底圖。陸地陰影是原始檔的後製效果；本站另調亮海洋與大湖、修補北極海與180度經線的接縫，並縮成8192×4096與4096×2048。「人文環境特色」中國、日本、南韓區域圖的全區底圖也用這份影像，約0.7至1.4公里一格。海陸判定用 ETOPO 2022 與 Natural Earth。影像製作：Reto Stöckli，NASA Goddard Space Flight Center。`,url:`https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/`},Jm={id:`esa-worldcover-s2-human`,kind:`data`,name:`ESA WorldCover Sentinel-2 RGBNIR median composite 2021（人文環境特色：中國、日本、南韓區域圖）`,provider:Km.provider,license:Km.license,processing:`「人文環境特色」中國、日本、南韓區域圖拉近後的「衛星」底圖。本站做了改作：裁切、縮成約222公尺（中國、臺灣）與148公尺（日本、朝鮮半島）一格，調整亮度與色彩，讓大範圍的色調和全球衛星底圖一致；海面、沒有影像的地方與其他鄰國用 NASA Blue Marble（2004年7月）。影像是2021年的，之後的變化看不到。`,url:Km.url},Ym={id:`esa-worldcover-s2-intl`,kind:`data`,name:`ESA WorldCover Sentinel-2 RGBNIR median composite 2021（45座國外機場周邊）`,provider:Km.provider,license:Km.license,processing:`「航行模擬」國際線：目的地機場周邊約60公里見方的地面影像。本站做了改作：裁切、縮成約37.5公尺一格、調整亮度與色彩（阿布達比、杜拜的沙漠太亮，另外調暗）；沒有影像的海面補上海的顏色，陸地上沒有影像的小洞由四周的顏色補上。影像是2021年的，之後擴建的跑道與航廈看不到。`,url:Km.url},Xm={id:`esa-worldcover-s2-navimg`,kind:`data`,name:`ESA WorldCover Sentinel-2 RGBNIR median composite 2021（航行模擬：機場近區、沿途陸地與著名地形）`,provider:Km.provider,license:Km.license,processing:`「航行模擬」：62座機場近區、日本、南韓、中國、港澳的沿途陸地，以及富士山等著名地形。本站做了改作：裁切、縮成約9至148公尺一格、調整亮度與色彩，海面填成單一顏色，沒有資料的小範圍由四周顏色補上。影像是2021年的，之後的變化看不到`,url:Km.url},Zm={id:`nasa-bmng-navimg`,kind:`data`,name:`Blue Marble: Next Generation（2004年7月、8月；航行模擬：遠程航線沿途陸地）`,provider:qm.provider,license:qm.license,processing:`「航行模擬」飛往歐洲、北美洲、中東的航線沿途陸地，約463公尺一格。本站做了裁切與調色，部分地區7月的雪、雲改用8月影像，海面填成單一顏色。湖面等變化大的地方（例如鹹海）是2004年的樣子`,url:qm.url},Qm={id:`intl-airports`,kind:`data`,name:`國外機場的位置（32座）：各國航空資料彙編與官方文件`,provider:`南韓國土交通部、香港民航處、荷蘭 LVNL、英國 NATS、德國 DFS、捷克 ŘLP ČR、奧地利 Austro Control、法國民航局（SIA）、土耳其 DHMİ、美國聯邦航空總署（FAA）、阿拉伯聯合大公國民航總局（GCAA）的航空資料；日本氣象廳、國土交通省；米蘭機場公司`,license:`—（只取機場位置的座標數字）`,processing:`「航行模擬」國際線：取機場的位置，度分秒換算成度。南韓3座、香港、阿姆斯特丹、倫敦、法蘭克福、慕尼黑、布拉格、維也納、巴黎、伊斯坦堡、美國10座、杜拜、阿布達比用航空資料；日本7座與米蘭用其他官方文件，部分沒有寫明是機場基準點。航線畫成大圓，沒有照真正的航路；飛行高度是示意。不可用於飛航。`,url:`https://nfdc.faa.gov/webContent/28DaySub/extra/24_Dec_2026_APT_CSV.zip`},$m={id:`intl-airports-icao`,kind:`data`,name:`國外機場的位置（13座）：Aeronautical Information Services Provided by States（Doc 7383，第102版，2014年6月）`,provider:`國際民航組織（ICAO）`,license:`—（只取機場位置的座標數字）`,processing:`「航行模擬」國際線：北京首都、上海浦東、上海虹橋、廣州、深圳、成都雙流、重慶、杭州、南京、武漢、廈門、澳門、羅馬13座機場的基準點，度分秒換算成度。這份資料由各國提供，是2014年的版本；之後增建跑道的機場，基準點有沒有移動沒有查到。不可用於飛航。`,url:`https://www.icao.int/sites/default/files/APAC/Meetings/2023/2023%20AAITF18/Flimsies/Flimsy-01-Doc7383-Aeronautical-Information-Services-Provided-by-States.pdf`},eh={id:`intl-runways`,kind:`data`,name:`國外機場的跑道（45座）：各國航空資料與 OurAirports 開放資料`,provider:`南韓國土交通部、香港民航處、英國 NATS、捷克 ŘLP ČR、奧地利 Austro Control、法國民航局（SIA）、土耳其 DHMİ、美國聯邦航空總署（FAA）、阿拉伯聯合大公國民航總局（GCAA）的航空資料；OurAirports；日本國土交通省、北海道開發局、沖繩縣；澳門國際機場、米蘭機場公司`,license:`OurAirports 是公有領域；其他各機關 —（只取跑道的方位、長度與座標數字）`,processing:`「航行模擬」國際線：每座機場取一條主跑道（最長的）的編號、真方位、長度與兩端座標。南韓3座、香港、倫敦、布拉格、維也納、巴黎、伊斯坦堡、美國10座、杜拜、阿布達比共21座用各國航空資料；其餘24座用 OurAirports，方位由兩端座標計算，沒有逐座和官方資料核對，其中名古屋中部的方位、東京羽田、札幌、沖繩、澳門、米蘭的長度另由日本的機關與機場公司的公開文件核對。起飛後、降落前轉彎的路線是示意。不可用於飛航。`,url:`https://ourairports.com/data/`},th=`Schiavina, Marcello; Freire, Sergio; Alessandra Carioli; MacManus, Kytt (2023): GHS-POP R2023A - GHS population grid multitemporal (1975-2030). European Commission, Joint Research Centre (JRC) [Dataset] doi: 10.2905/2FF68A52-5B5B-4A22-8F40-C41DA8332CFE PID: http://data.europa.eu/89h/2ff68a52-5b5b-4a22-8f40-c41da8332cfe`,nh={id:`ghs-pop-dots`,kind:`data`,name:`GHS-POP R2023A，2020年，30角秒（「人口分布」圖層的點）`,provider:`European Commission, Joint Research Centre（JRC）`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ；依據：https://registry.opendata.aws/ghs-pop/ ）`,processing:`本站把原資料彙總成0.25度格的人數，再換成點：每一點代表固定人數（見圖例），點數依各地人數分配，在格內的陸地上隨機散開，只表示大致位置。原資料是模型分配的估計，不是逐地普查。引用：${th}`,url:`https://doi.org/10.2905/2FF68A52-5B5B-4A22-8F40-C41DA8332CFE`},rh={id:`usgs-deposits-layer`,kind:`data`,name:`Major mineral deposits of the world（Open-File Report 2005-1294）（「礦產分布」圖層）`,provider:`U.S. Geological Survey；Schulz, K.J., and Briskey, J.A.（2005）`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`本站取鐵、銅、鋁、金、銀五種，依原資料列出的第一個礦種歸類；倍率小時依位置減少點數，拉近後畫出更多；兩個礦床在畫面上靠得太近時只畫一個。各國資料詳略不同，點的多寡不代表蘊藏量或產量；沒有點的地方也不代表沒有礦。名稱照原資料，部分加上中文名；所在國家照原資料，並和本站的國界比對，落在別國或海上的不用。另外拿掉21筆：離正確地點約70公里以上、位置明顯有誤的18筆（鐵3、銅4、鋁2、金8、銀1），其實是煉鋁廠的2筆（迦納 Tema、埃及 Nag Hammadi），和另一筆重複的1筆（美國 Robinson）；核對時參考 USGS MRDS 與 GeoNames 的地名，沒有採用它們的座標。`,url:`https://mrdata.usgs.gov/major-deposits/`},ih={id:`usgs-critical-minerals`,kind:`data`,name:`Global Distribution of Selected Mines, Deposits, and Districts of Critical Minerals（2017）（「礦產分布」圖層的稀土）`,provider:`U.S. Geological Survey；Labay, K. 等（2017）`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`本站取原資料標為稀土元素的點，不含一處加工廠；倍率小時依位置減少點數。這是重要礦床的選錄，不是全部的稀土礦。名稱照原資料，部分加上中文名。`,url:`https://doi.org/10.5066/F7GH9GQR`},ah={id:`usgs-petroleum-provinces`,kind:`data`,name:`Ranking of the World's Oil and Gas Provinces by Known Petroleum Volumes（Open-File Report 97-463）、Geologic Provinces of the World, 2000 World Petroleum Assessment（「礦產分布」圖層的石油、天然氣）`,provider:`U.S. Geological Survey；Klett, T.R. 等（1997）；Osmonson, L.M. 等（2000）`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`本站取已知石油10億桶以上、已知天然氣10兆立方英尺（約2,800億立方公尺）以上的地質省。已知數量包含已開採的產量與剩餘蘊藏量，美國陸上的資料到1992年、美國聯邦海域到1994年、加拿大到1993年、其他國家到1996年第二季。標記放在地質省範圍內離邊界最遠的位置，代表整個範圍，不是單一油氣田；倍率小時優先畫數量大的。名稱照原資料，部分加上中文名；所在國家與海域由本站把範圍和國界疊起來判斷，只列占面積較大的。範圍資料：https://doi.org/10.5066/P9RMSU2R 。`,url:`https://pubs.usgs.gov/of/1997/ofr-97-463/`},oh={id:`climate-trace-coal`,kind:`data`,name:`Climate TRACE Emissions Inventory v5.10.0，煤礦的位置與估計產量（「礦產分布」圖層的煤）`,provider:`Climate TRACE；Global Energy Monitor`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ；依據：https://climatetrace.org/terms ）`,processing:`本站取2025年估計產量合計500萬公噸以上的煤礦；拿掉4處：位置明顯有誤的 Jellinbah 與 Rawhide、產量明顯有誤的 Gol Banu、和另一筆重複的 Mine No. 1（美國伊利諾州）；倍率小時優先畫產量大的。產量是估計值，不是各礦場申報的數字。名稱照原資料，部分加上中文名。引用：Lewis, C., Tate, R.D., Mei, D.L. and Piscopo, P. (2025). Fuel Operations sector: Coal Mining Emissions Methodology. WattTime and Global Energy Monitor, USA, Climate TRACE Emissions Inventory. https://climatetrace.org [Accessed 2026-12-27]`,url:`https://climatetrace.org/data`},sh={id:`usgs-uranium-mines`,kind:`data`,name:`Rare Earth Element Occurrence Database of the Tien Shan Region, Central Asia（2017）、Compilation of Geospatial Data (GIS) for the Mineral Industries of Africa、Compilation of Geospatial Data (GIS) for the Mineral Industries and Related Infrastructure of the People's Republic of China（2023）（「礦產分布」圖層的鈾）`,provider:`U.S. Geological Survey；Mihalasky, M.J. 等（2017）；Neustaedter, E.R. 等（2023）`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`哈薩克（一部分）、烏茲別克、納米比亞、尼日、馬拉威、中國的鈾礦場。本站只取鈾列在第一位、寫明開採中或曾經開採的，不取探勘點；不含南非金礦的副產鈾，也不含中國一處位置存疑的（Quinglong）；撫州的礦場原本標在市區，改用同一份資料裡相山礦田三處礦床的平均位置，是概略的。三份資料分別整理到2016年、2018年、2019年前後，不代表現在的營運情形；許多位置原資料註明沒有核對過。倍率小時依位置減少點數。名稱照原資料，部分加上中文名。其他資料：https://doi.org/10.5066/P97EQWXP 、 https://doi.org/10.5066/P9HK2K8I 。`,url:`https://doi.org/10.5066/F7TM7913`},ch={id:`ga-uranium-mines`,kind:`data`,name:`Mineral Deposits（OZMIN；「礦產分布」圖層的鈾，澳大利亞）`,provider:`Geoscience Australia`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）。© Commonwealth of Australia (Geoscience Australia)`,processing:`本站取鈾列在第一位、營運中或曾經開採的礦場；狀態存疑的一處（Kintyre）和從來沒有生產過的一處（Ben Lomond；依昆士蘭州政府2016年的聲明）不用，以銅、金為主的奧林匹克壩等礦不列入鈾。倍率小時依位置減少點數。名稱照原資料。`,url:`https://services.ga.gov.au/gis/earthresource/wfs?service=WFS&request=GetCapabilities`},lh={id:`nrcan-uranium-mines`,kind:`data`,name:`Critical Minerals Advanced Projects, Mines and Processing Facilities in Canada（「礦產分布」圖層的鈾，加拿大）`,provider:`Natural Resources Canada`,license:`Open Government Licence – Canada 2.0（https://open.canada.ca/en/open-government-licence-canada ）。Contains information licensed under the Open Government Licence – Canada.`,processing:`本站只取礦場圖層的4處鈾礦，不取探勘計畫與加工廠。名稱照原資料。加拿大政府未認可、未背書本站。`,url:`https://open.canada.ca/data/en/dataset/22b2db8a-dc12-47f2-9737-99d3da921751`},uh={id:`wikidata-uranium-mines`,kind:`data`,name:`鈾礦場的位置（「礦產分布」圖層的鈾，補哈薩克南部）`,provider:`Wikidata`,license:`CC0 1.0（https://creativecommons.org/publicdomain/zero/1.0/ ）`,processing:`補哈薩克南部4處（Inkai、South Inkai、Tortkuduk、Kharasan）；位置和其他地圖差太多的不用。`,url:`https://www.wikidata.org/wiki/Wikidata:Licensing`},dh={id:`geonames-uranium-mines`,kind:`data`,name:`鈾礦場的概略位置（「礦產分布」圖層的鈾，補俄羅斯、中國）`,provider:`GeoNames；國際原子能總署（IAEA）UDEPO；俄羅斯國家原子能公司（Rosatom）；中國鈾業股份有限公司`,license:`GeoNames：CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）；其他各份 —（只引用事實）`,processing:`補俄羅斯5處（Priargunsky、Dalmatovskoye、Khokhlovskoye、Beshtau、Byk）、中國1處（張麻井）。官方文件寫出礦場離哪個村鎮多遠、在哪個方位，或礦床的名稱，本站對到 GeoNames 的地點再推算；位置是概略的，誤差約3到10公里，不是官方公布的座標。IAEA 未認可、未背書本站。其他資料：https://infcis.iaea.org/UTHDEPO 、 https://www.report.rosatom.ru/ 。`,url:`https://www.geonames.org/`},fh={text:`黑河—騰衝線（胡煥庸線）：胡煥庸1935年〈中國人口之分布〉提出，由黑龍江的璦琿（在今黑河市）到雲南的騰衝連成一線，把人口分布分成東南、西北兩部分。說明卡的比例依戚偉、劉盛和、趙美風（2015）以2010年人口普查計算的結果取整數：東南側面積43.41%、人口93.68%，西北側面積56.59%、人口6.32%，範圍是中國大陸，不含香港、澳門。同一團隊以2020年普查、改用地級行政區劃分兩側，人口比是93.50比6.50。課程對應：國中地理地Ba-Ⅳ-2 傳統維生方式與人口分布。`,refs:[Kp,{label:`胡煥庸〈中國人口之分布——附統計表與密度圖〉，《地理學報》2(2)，1935`,url:`https://doi.org/10.11821/xb193502002`},{label:`戚偉、劉盛和、趙美風〈「胡煥庸線」的穩定性及其兩側人口集疏模式差異〉，《地理學報》70(4)，2015`,url:`https://doi.org/10.11821/dlxb201504004`},{label:`戚偉、劉盛和、劉振〈基於「七普」的「胡煥庸線」兩側人口集疏新態勢及影響因素〉，《地理學報》77(12)，2022`,url:`https://doi.org/10.11821/dlxb202212006`}]},ph={id:`heihe-tengchong-line`,kind:`data`,name:`黑河、騰衝的城市座標（「黑河騰衝線」圖層）`,provider:`Natural Earth（城市點）`,license:`公眾領域（Public Domain）`,processing:`本站把兩座城市沿地球表面最短的路線（大圓）連成一線。在平面地圖上會有一點彎，和在平面地圖上直接拉的直線最多差兩百多公里。`,url:`https://www.naturalearthdata.com/`},mh={text:`中國區域圖（「地點」選「中國」）的海岸線、國界與省級行政區界和地球用同一份 Natural Earth 資料，國界照實際控制線的畫法，沒有另外加線；日本、南韓的12條河另取自 OpenStreetMap。城市點、地標景點、黑河—騰衝線、河川、人口分布、老年人口與宗教也和地球上的相同；地標景點只列這個國家的。日本、南韓的區域圖相同。「地形」底圖由 NOAA ETOPO 2022 的高程格網上色，和地形河川主題同一份；「衛星」是地球用的那一張影像，拉近後會模糊。鄰國蓋一層淡紗，海維持素面的顏色。`},hh={text:`中國的鐵路與公路：高速公路的名稱、編號與沿線城市依《國家公路網規劃》（2022），高速鐵路通道的名稱與沿線城市依《中長期鐵路網規劃》（2016）。京藏高速公路格爾木到那曲，2025年5月的報導寫還沒有建成，到2026年底沒有查到新的消息；榮烏高速公路文登到威海雙島灣，2026年1月山東省交通運輸廳答覆還在施工，到2026年底沒有查到通車的消息；瀋海高速公路大連到煙臺、徐聞到海口，和蘭海高速公路徐聞到海口隔著海；這些地方圖上不連線。高速鐵路只畫已經通車的路段，還沒有通車的依2025年到2026年的報導，2026年12月28日逐段重查，並和 OpenStreetMap 2026年12月的施工標記對照。廣澳高速公路依規劃通往澳門的口岸，OpenStreetMap 標為這條公路的路段到珠海洪灣為止，圖上也畫到這裡。京臺高速公路畫到實際通車的福建平潭。「地點」選「中國」時才有這75條。「只看主線」收起15條支線：規劃裡用「包括」「另一支線」「同時通過」或括號帶出的路段，和高速公路的並行線。`,refs:[{label:`中國交通運輸部《國家公路網規劃》，2022`,url:`https://xxgk.mot.gov.cn/2020/jigou/zhghs/202207/P020260320377810629838.pdf`},{label:`中國國家鐵路局《中長期鐵路網規劃》，2016`,url:`https://www.nra.gov.cn/jglz/fgzd/gfwj/zt/qt/202104/t20210401_134942.shtml`},{label:`中國國家鐵路局：京九鐵路`,url:`https://www.nra.gov.cn/tlfc/tpsy/202601/t20260121_350446.shtml`},{label:`中國國家鐵路局：青藏鐵路`,url:`https://www.nra.gov.cn/tlfc/tpsy/202204/t20220405_292987.shtml`},{label:`中國國家鐵路局：成昆鐵路`,url:`https://www.nra.gov.cn/tlfc/tpsy/202212/t20221228_339384.shtml`},{label:`武漢市人民政府：武漢長江大橋與京廣鐵路`,url:`https://www.wuhan.gov.cn/sy/whyw/202610/t20261016_2862046.shtml`},{label:`湖南省人民政府：滬昆鐵路`,url:`https://www.hunan.gov.cn/hnyw/sy/hnyw1/201908/t20190827_10015542.html`},{label:`新華社：渝廈高鐵各段通車情形，2026`,url:`https://www.news.cn/20260724/bd067d3c531d4f47997163d21525386e/c.html`},{label:`中國國家鐵路局：渝廈高鐵重慶東至黔江段通車，2025`,url:`https://www.nra.gov.cn/xwzx/xwxx/xwlb/202506/t20250627_349122.shtml`},{label:`四川日報報業集團川觀新聞：高速鐵路在建路段，2026`,url:`https://cbgc.scol.com.cn/news/7303151`},{label:`山東省交通運輸廳：榮烏高速公路文登至雙島灣段`,url:`https://jtt.shandong.gov.cn/jact/front/mailpubdetail.do?transactId=733285&sysid=55`},{label:`央廣網：京臺高速公路平潭段通車，2020`,url:`https://m.cnr.cn/news/20201230/t20201230_525378903.html`},{label:`新華網：京藏高速公路格爾木至那曲段，2025`,url:`https://www.news.cn/politics/20250526/c18e25850b654887a38316e4fa8c941f/c.html`}]},gh={id:`osm-cn-net`,kind:`data`,name:`中國的鐵路與公路：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,provider:`OpenStreetMap contributors`,license:`Open Database License 1.0（ODbL）`,processing:`取75條路線（13條鐵路、25條高速鐵路、37條高速公路），2026年12月25日擷取（部分取自 Geofabrik 2026年12月24日的中國區檔），接成單線並簡化（最多約0.6公里）；5公里以內的小缺口補直線，還沒有通車與隔海的路段不補。逐條檢查起訖、斷口與沿線城市的距離。衍生資料檔：data/human/cn-net.json。`,url:`https://www.openstreetmap.org/copyright`},_h={id:`cn-net-cards`,kind:`data`,name:`中國的鐵路與公路：說明卡的路線、里程與通車年`,provider:`中國交通運輸部、交通運輸部珠江航務管理局、山東海事局、中國國家鐵路局、中國國家鐵路集團、國務院國有資產監督管理委員會、北京市人民政府、武漢市人民政府、石家莊市交通運輸局、湖南省人民政府、湖南省交通運輸廳、山東省交通運輸廳、廣東省交通運輸廳、廣東省人民政府國有資產監督管理委員會、福建省發展和改革委員會、貴州省能源局、達州市人民政府、新華社（新華網）、人民日報、人民網、湖南日報、央廣網、央視網、中國新聞網、中國日報網、科技日報、川觀新聞、澎湃新聞、新浪網、鳳凰網、揚子晚報、深圳新聞網`,providerSummary:`政府機關、鐵路營運機構與新聞媒體，共32個`,license:Q,processing:`路線、沿線城市與通道名稱依《國家公路網規劃》與《中長期鐵路網規劃》，其他依上面學理依據列出的網頁與下列各頁；通車年、里程與設計時速先用主管機關、營運機構的網頁，查不到的依新聞報導。鐵路：京哈（http://wap.china-railway.com.cn/tlwh/tlbwg/tlwbcg/202108/t20210809_116398.html ）；京滬，南京長江大橋通車以前的輪渡（http://wap.china-railway.com.cn/xwzx/mtjj/cctv/cnr/201908/t20190801_95229.html ）；隴海（http://wap.china-railway.com.cn/tlwh/tlbwg/tllwjhsh/201812/t20181228_91905.html 、貫穿東中西部 https://nyj.guizhou.gov.cn/xwzx/xydt/201901/t20190115_28705840.html ）；蘭新（通車年 https://www.nra.gov.cn/tlfc/tpsy/202204/t20220405_292968.shtml 、河西走廊 https://m.thepaper.cn/newsDetail_forward_21103088 ）；南昌—福州（https://fgw.fj.gov.cn/zfxxgkzl/zfxxgkml/ghjh/201711/P020180317569835347987.pdf ）；丹東—大連（http://m.news.cntv.cn/2015/12/17/ARTI1450309538182684.shtml ）；蘭渝鐵路（http://news.cnr.cn/native/gd/20170929/t20170929_523971072.shtml ）；渝貴鐵路（https://news.sina.cn/gn/2018-01-25/detail-ifyqyesy1124557.d.html 、https://www.chinanews.com/sh/2018/01-25/8432535.shtml 、兩條通道共線 https://m.thepaper.cn/newsDetail_forward_28578631 、https://cbgc.scol.com.cn/news/7623100 ）；廣州—珠海（https://news.sina.cn/sa/2012-12-31/detail-ikmxzfmk1687473.d.html 、設計時速 https://gzw.gd.gov.cn/gkmlpt/content/4/4661/post_4661448.html ）。高速鐵路：京滬高鐵（和青藏鐵路的里程 http://www.china-railway.com.cn/xwzx/ywsl/201909/t20190917_96208.html ）；通道貫通情形（http://wap.china-railway.com.cn/xwzx/zhxw/202603/t20260312_154284.html ）；徐州—連雲港（https://www.xinhuanet.com/2021-02/08/c_1127079821.htm ）；滬昆（https://www.xinhuanet.com/nzzt/02/ ）；京港與沿江通道（https://cn.chinadaily.com.cn/a/202612/17/WS6b23e588e4b0e14252fd22a8.html 、https://www.stdaily.com/web/gdxw/2026-12/18/content_632367.html ）；宜賓—昆明還沒有通車（http://wap.sasac.gov.cn/n16582853/n16582893/c36101372/content.html ）；其他還沒有通車的路段（天津—宿遷 https://www.sd.chinanews.com.cn/2/2026/0731/103266.html 、揚州—南通 https://www.yzwb.net/news/jiangsu/202609/t20260903_389116.html 、北京—雄安 https://www.stdaily.com/web/gdxw/2026-09/25/content_588083.html 、宜昌—常德 https://m.voc.com.cn/xhn/news/202603/31840865.html 、邵陽—永州 https://www.stdaily.com/web/gdxw/2026-12/16/content_631240.html 、安康—重慶 https://finance.people.com.cn/BIG5/n1/2026/1224/c1004-40857430.html 、延安—榆林 https://www.stdaily.com/web/gdxw/2026-08/18/content_565868.html 、合浦—湛江 https://www.news.cn/photo/20260515/62bcb96c5c1247dd86ae364a5cf25e14/c.html 、蘭州—合作 https://www.news.cn/local/20261117/3323376bb8e0461dbea5324c2a7679ab/c.html 、西寧—黃勝關 https://finance.sina.cn/2026-06-10/detail-iniaxqxn2696308.d.html?vt=4 、萬州—遂寧 https://www.news.cn/photo/20261001/fb9b11cfd62a444886d28c89e05da5ee/c.html 、長沙—贛州 https://m.voc.com.cn/xhn/news/202611/34391633.html ）；太原—綏德（https://feng.ifeng.com/c/8ykIWGsHoZd ）；遂寧—成都（http://www.dazhou.gov.cn/news-show-122115.html ）；渝廈（全長 https://paper.people.com.cn/rmrb/pc/content/202506/29/content_30083055.html 、龍巖—漳州段 http://fgw.fujian.gov.cn/ztzl/tljsbgs/fjstlfzqk/fjtlfzgk/202401/t20240118_6382963.htm ）。高速公路：京滬（http://news.sina.com.cn/c/159916.html ）；廣澳（https://td.gd.gov.cn/attachment/0/473/473975/3667864.pdf ）；京昆（https://www.chinanews.com/sh/2015/12-22/7683150.shtml 、http://jtj.sjz.gov.cn/columns/a1fe00ab-1888-4985-a06d-e062c7aacf76/201512/23/9644ea14-deaf-41db-bb8d-68f3bfcc3b8c.html ）；京新（https://www.beijing.gov.cn/ywdt/zybwdt/202107/t20210702_2427522.html ）；瀋海的渡輪（大連—煙臺 https://www.sd.msa.gov.cn/art/2025/6/3/art_1443_1822653.html 、徐聞—海口 https://zjhy.mot.gov.cn/yaowendt/zhuhangdt/202201/t20220106_3635198.html ）；寧洛（https://finance.sina.com.cn/g/20060930/19112961056.shtml ）；杭瑞（https://jtt.hunan.gov.cn/jtt/xxgk/zdlyxxgk/aqyj/aqcz/201802/t20180202_4939100.html 、http://www.sasac.gov.cn/n2588025/n2588119/c8562645/content.html ）；呼北（https://www.hunan.gov.cn/hnszf/hnyw/zwdt/202611/t20261101_34092452.html ）；滬昆（http://paper.people.com.cn/rmrbwap/html/2021-10/13/nw.D110000renmrb_20211013_1-18.htm ）；銀百（https://news.ifeng.com/c/8pN1ZQiqWWW 、https://www.yzwb.net/news/txs/202512/t20251225_304092.html ）；銀昆（https://www.sznews.com/news/content/2024-08/17/content_31154690_0.htm ）。`,url:`https://www.nra.gov.cn/jglz/fgzd/gfwj/zt/qt/202104/t20210401_134942.shtml`},vh={text:`人口金字塔：三階段年齡（幼年0–14歲、青壯年15–64歲、老年65歲以上）與扶養比（每100名青壯年人口所需扶養的幼年與老年人口數）依國家發展委員會的名詞定義。老年人口比例超過7%、14%、20%依序稱為高齡化社會、高齡社會、超高齡社會，依國家發展委員會刊載的說明；臺灣跨過各門檻的年份由本站依內政部戶政司的年底人口算出。臺灣2026年起是國家發展委員會的人口推估，不是實際統計：推估從年底戶籍人口出發，依假設的生育、死亡與遷移逐年推算，低、中、高推估的差別在假設的生育率。低金字塔型、高金字塔型、彈頭型是國中地理的用語；本站查到的國中教材只描述出生率、死亡率與發展程度，沒有數字標準，「同類型的國家」清單由本站自訂條件分類：先算0–9歲人口除以20–59歲平均每10歲的人口（底寬比），2以上列為低金字塔型；1以上、不到2，而且老年人口不到7%列為高金字塔型；不到1，而且老年人口占7%以上列為彈頭型，其中底寬比不到0.75的加註「底部內縮」，只看形狀，不另外加老年人口的條件；其餘不歸類。每國取兩個代表年份，至少相隔20年：較近的是1990年以後歸得進這三型的最近一年；較早的取低金字塔型（沒有就取高金字塔型）裡形狀最典型的一年，兩型都沒有的國家取底寬比最大的一年。典型程度也由本站自訂，看離分類條件多遠、輪廓是否平順、男女是否均衡。15–64歲男性是女性1.5倍以上的國家（2023年有卡達、阿拉伯聯合大公國、阿曼、巴林、馬爾地夫、沙烏地阿拉伯、科威特），形狀受外來工作人口影響，不列入清單；1.5倍也由本站自訂。老化指數是每100名幼年人口相對的老年人口數，依國家發展委員會的名詞定義。課程對應：國中地理地Ad-Ⅳ-2 臺灣的人口組成。`,refs:[Kp,{label:`國家發展委員會〈人口推估名詞定義：三階段年齡〉`,url:`https://pop-proj.ndc.gov.tw/Custom_Detail_Search.aspx?n=39&t=1`},{label:`國家發展委員會〈人口推估名詞定義：扶養比〉`,url:`https://pop-proj.ndc.gov.tw/Custom_Detail_Search.aspx?n=40&t=2`},{label:`樓玉梅〈由重新劃分年齡界限看我國人口老化〉，國家發展委員會`,url:`https://ws.ndc.gov.tw/001/administrator/10/relfile/0/15590/c6f3ed62-72b5-4d3b-9f19-6e3092bfe8ca.pdf`},{label:`衛生福利部社會及家庭署：老人保護與高齡社會說明（臺灣65歲以上人口2018年3月突破14%）`,url:`https://topics.mohw.gov.tw/SS/cp-4534-48127-204.html`},{label:`美國人口資料局（PRB）〈Lesson Plans on Human Population and Demographic Studies〉（高金字塔型的形狀描述）`,url:`https://www.prb.org/resources/human-population/`},{label:`世界銀行〈粗死亡率〉〈粗出生率〉（低金字塔型國家的死亡率變化）`,url:`https://data.worldbank.org/indicator/SP.DYN.CDRT.IN`},{label:`行政院主計總處〈人口金字塔〉（臺灣「金字塔型」「燈籠型」「倒金鐘型態」的說法；「縮減型」一詞）`,url:`https://ws.dgbas.gov.tw/Download.ashx?u=LzAwMS9VcGxvYWQvNDYzL3JlbGZpbGUvMTEwMjQvMjMwNzQ2L%2BS6uuWPo%2BmHkeWtl%2BWhlC5wZGY%3D&n=5Lq65Y%2Bj6YeR5a2X5aGULnBkZg%3D%3D&icon=.pdf`}]},yh=[{id:`un-wpp-2024`,kind:`data`,name:`World Population Prospects 2024, Online Edition（「人口金字塔」圖層的各國資料）`,provider:`United Nations, Department of Economic and Social Affairs, Population Division（2024）`,license:`CC BY 3.0 IGO（https://creativecommons.org/licenses/by/3.0/igo/ ）。Copyright © 2024 by United Nations`,processing:`本站有加工：只取1950至2020年每5年與2023年（7月1日人口，聯合國的估計值）、五歲一組、分性別的人數，合併欄位，換算成占總人口的百分比，並計算三段年齡的比例與扶養比。數字可能和各國自己公布的統計不同。聯合國沒有為本站背書。`,url:`https://population.un.org/wpp/`},{id:`ris-population-age`,kind:`data`,name:`年底人口按性別及年齡（「人口金字塔」圖層的臺灣資料）`,provider:`內政部戶政司`,license:Z(`內政部戶政司2026年底人口按性別及年齡（民國35年至114年）`),processing:`本站取1970年（民國59年）以後各年的年底戶籍人口，換算成占總人口的百分比，並計算三段年齡的比例與扶養比。1971年（民國60年）以前的資料不含金門縣及連江縣；各年的最高年齡組不同，依原資料標示。`,url:`https://www.ris.gov.tw/app/portal/346`},{id:`ndc-population-projection`,kind:`data`,name:`人口推計（「人口金字塔」圖層的臺灣未來人口，2026年至2075年）`,provider:`國家發展委員會`,license:Z(`國家發展委員會 2026 人口推計（2026年至2075年）`),processing:`本站取低、中、高三種推估的年底戶籍人口，把單一年齡併成五歲一組，換算成占總人口的百分比，並計算三段年齡的比例與扶養比；型態也由本站依上面的條件分類。`,url:`https://data.gov.tw/dataset/6101`}],bh={id:`ris-county-age`,kind:`data`,name:`各縣市人口年齡結構重要指標（「老年人口」圖層的臺灣各縣市資料）`,provider:`內政部戶政司`,license:Z(`內政部戶政司 2026 各縣市人口年齡結構重要指標（民國114年12月）`),processing:`本站取2025年（民國114年）12月底22縣市的戶籍登記總人口與65歲以上人口，比例由本站相除算出，再依22縣市的數值分成五級上色。`,url:`https://www.ris.gov.tw/app/portal/346`},xh={text:`「老年人口」統計地圖：把各國2023年65歲以上的人口分成五級上色。等距分級把最小值到最大值平分成一樣寬的範圍；等量（分位數）分級讓每一級的筆數盡量相同；自然斷點分級找出讓同一級內差異合計最小的分法（Fisher–Jenks 演算法）。比例由本站用65歲以上人口除以總人口算出，資料和「人口金字塔」圖層相同：臺灣是內政部戶政司的年底戶籍人口，其他是聯合國估計的7月1日人口。本站的人口資料沒有單獨收錄的地區塗灰色，不列入分級；教廷只有幾百人，也不列入。「地點」選「臺灣」時改用22縣市2025年（民國114年）底的戶籍人口，分級方法相同，但級距依縣市的數值重算，顏色不能和全球的圖直接比較。「幼年和老年」把0–14歲與65歲以上占總人口的比例各分三級，兩兩組合成九種顏色（雙變量面量圖），顏色由本站自訂。`,refs:[{label:`中央研究院人社中心地理資訊科學研究專題中心〈生成式 AI 如何翻轉 GIS 教學方式？從範例地圖反推操作歷程〉`,url:`https://gis.rchss.sinica.edu.tw/mapclub_20261205/`},{label:`Essentials of Geographic Information Systems，6.3〈Data Classification〉`,url:`https://saylordotorg.github.io/text_essentials-of-geographic-information-systems/s10-03-data-classification.html`},{label:`Esri〈Data classification methods〉`,url:`https://doc.esri.com/en/arcgis-pro/latest/help/mapping/layer-properties/data-classification-methods.html`},{label:`The Pennsylvania State University，GEOG 486〈Multivariate Choropleths〉`,url:`https://courses.ems.psu.edu/geog486/node/900`}]},Sh={text:`「宗教」圖層：各國依人數最多的一類上色，有兩種算法。「有宗教信仰的人」以表明有信仰的人為基數，扣掉沒有宗教信仰與未表態的人；「全部的人」以全國人口為基數，沒有宗教信仰也算一類。兩種算法盡量用同一份資料；全國的比例改用其他來源、或原文把「其他」和「無宗教」合併寫的，有信仰的人那一邊只寫最多的是哪一種，不寫比例。「基督宗教」合計天主教、基督新教、東正教等教派；「民間信仰與道教」合為一類、和「佛教」分開，由本站自訂：行政院國情簡介寫臺灣的佛教、道教與民間信仰彼此融合，新加坡統計局的「道教」也包含華人傳統信仰；非洲、美洲等地的傳統信仰不算在這一類，日本的神道也不算。「其他」「未表態」與原文合併寫的項目不參與比較。沒有可靠資料，或不同來源對哪一類最多結論相反的，塗「資料不足」；日本的信徒數由宗教團體申報、同一人可能重複計算，只比有信仰的人時塗「神道和佛教並存」。兩個國家的資料也有分歧，仍然上色並在說明卡寫出兩種結果：日本依皮尤研究中心的2020年估計與2024年調查塗「沒有宗教信仰」，只有2023年東亞調查是佛教徒略多（46％，沒有宗教信仰42％）；中國有信仰的人依2018、2021年中國綜合社會調查塗「佛教」，《世界概況》則估計民間信仰較多。巴林官方沒有公布伊斯蘭教各派人數，不標教派；尼泊爾也有藏傳佛教，但全國以印度教徒最多，塗「印度教」。教派以國家為單位，依美國中央情報局《世界概況》、美國國務院報告、皮尤研究中心或下面各項統計對各國主要教派的說明，只在來源寫明或比例分得出來時才分；科威特、卡達、沙烏地阿拉伯的教派資料只算本國人。佛教分上座部（別稱小乘）、大乘、藏傳三大派，依皮尤研究中心的說明，不丹、蒙古屬藏傳佛教；美國國務院的報告把這兩國寫成大乘佛教，是把藏傳算進大乘的分法（不丹見 https://1997-2001.state.gov/global/human_rights/irf/irf_rpt/irf_bhutan.html ）。中國的佛教徒大多屬漢傳佛教（大乘），圖以國家為單位，西藏等藏傳佛教地區沒有分開畫。「大乘佛教」依國家教育研究院高中以下地理學名詞；該表把 Theravada Buddhism 譯為「小乘佛教」，但「小乘」帶有貶義，世界佛教徒的國際組織1950年成立時已決議改用 Theravāda（上座部），所以本站以「上座部佛教」為主，「小乘佛教」只註記為別稱。臺灣佛教以漢傳（大乘）為主流，依中央研究院社會學研究所《台灣社會學》與《中華佛學學報》的論文。說明卡的比例取到半成；第二大的一類占兩成以上才並列，前兩類相差不到10個百分點寫「人數接近」，這兩個條件由本站自訂。各國資料的年份與調查方式不同，不能直接比較。法國、荷蘭的數字不套用到海外部分。課程對應：國中歷史歷Nb-Ⅳ-1 至歷Nb-Ⅳ-3（佛教、基督教、伊斯蘭教的起源與發展）。`,refs:[Kp,{label:`國家教育研究院樂詞網〈小乘佛教〉`,url:`https://terms.naer.edu.tw/search/?query_term=小乘&query_field=title&query_op=&match_type=phrase`},{label:`漢堡大學 Anālayo，談「Theravāda」名稱由來的論文（1950年決議不用 Hīnayāna）`,url:`https://www.buddhismuskunde.uni-hamburg.de/pdf/5-personen/analayo/nametheravada.pdf`},{label:`陳家倫〈南傳佛教在台灣的發展與影響：全球化的分析觀點〉，《台灣社會學》，中央研究院社會學研究所`,url:`https://www.ios.sinica.edu.tw/upload/completetext/20240621155924.pdf`},{label:`藍吉富〈臺灣佛教之歷史發展的宏觀式考察〉，《中華佛學學報》第12期`,url:`https://buddhism.lib.ntu.edu.tw/FULLTEXT/JR-BJ001/bj089709.htm`},{label:`教育部《重編國語辭典修訂本》〈上座部佛教〉`,url:`https://dict.revised.moe.edu.tw/dictView.jsp?ID=132151`}]},Ch=[{id:`religion-cia`,kind:`data`,name:`The World Factbook — Religions（「宗教」圖層的各國比例）`,provider:`Central Intelligence Agency（美國中央情報局）；2026年2月停刊，用停刊前的版本（網際網路檔案館2026-01-28存檔，本站2026-12-23取得）；原網頁已經不在，不附連結`,license:`公眾領域（Public Domain）`,processing:`本站把同一大類的細項相加，再比較哪一類最多；資料年份多在2005至2024年，少數國家的原文沒有標年份。和較新或較直接的統計不同時，改用下面各筆。薩摩亞（美）、安道爾、南蘇丹的原文標2020年，主要數字和皮尤研究中心的2010年估計相同，本站當作2010年的資料。`,url:``},{id:`religion-state`,kind:`data`,name:`2023 Report on International Religious Freedom（俄羅斯、巴拿馬、越南、德國、象牙海岸、烏茲別克等國的比例，以及各國主要教派；貝南的核對）`,provider:`U.S. Department of State（美國國務院）`,license:Q,processing:`報告轉引各國普查、政府統計或民意調查；本站只取各國的宗教人口比例、主要教派與信仰並存的說明。玻利維亞的教派依報告引用的美國政府數字，不是玻利維亞政府的統計。不丹的教派另用2000年的報告（https://1997-2001.state.gov/global/human_rights/irf/irf_rpt/irf_bhutan.html ）；比例仍依《世界概況》。`,url:`https://www.state.gov/reports/2023-report-on-international-religious-freedom/`},{id:`religion-census`,kind:`data`,name:`各國普查與官方調查（瑞士、南非、紐西蘭、英國、印度、巴西、匈牙利、捷克、愛沙尼亞、法國、阿爾巴尼亞、科索沃、蒙特內哥羅、模里西斯、波札那、賽普勒斯、紐埃、格陵蘭、澤西島、古拉索、聖馬丁、喬治亞、安地卡及巴布達、芬蘭、荷蘭、西班牙、奧地利、摩爾多瓦、東帝汶、瑞典、挪威、安哥拉、波蘭、迦納、馬拉威、辛巴威、盧安達、巴布亞紐幾內亞、賴比瑞亞、巴勒斯坦、愛爾蘭、克羅埃西亞、拉脫維亞、北馬其頓、巴林、千里達、索羅門群島、蓋亞那、萬那杜、聖多美普林西比、聖露西亞、吉里巴斯、格瑞那達、東加、聖文森及格瑞那丁、曼島、開曼群島、多米尼克、百慕達、法羅群島、馬紹爾群島、帛琉、庫克群島、諾魯、聖赫勒拿、蒙特塞拉特、幾內亞比索、秘魯（核對）；盧森堡、希臘、斯洛維尼亞、比利時、法羅群島、薩爾瓦多的教派）`,provider:`瑞士聯邦統計局、南非統計局、紐西蘭統計局、英國國家統計局、印度新聞局、巴西政府新聞社、匈牙利中央統計局、捷克統計局、愛沙尼亞統計局、法國國家統計與經濟研究所、阿爾巴尼亞統計局、科索沃統計局、蒙特內哥羅統計局、模里西斯統計局、波札那統計局、賽普勒斯統計局、紐埃統計局、格陵蘭統計局、澤西島政府、荷蘭中央統計局、喬治亞統計局、安地卡及巴布達統計局、芬蘭統計局、西班牙社會學研究中心、奧地利統計局、摩爾多瓦國家統計局、東帝汶國家統計局、瑞典教會、挪威統計局、安哥拉國家統計局、波蘭中央統計局、迦納統計局、馬拉威國家統計局、辛巴威統計局、盧安達國家統計局、巴布亞紐幾內亞國家統計局、賴比瑞亞統計與地理資訊局、巴勒斯坦中央統計局、愛爾蘭中央統計局、克羅埃西亞統計局、拉脫維亞司法部、拉脫維亞中央統計局、北馬其頓國家統計局、巴林資訊與電子化政府局、千里達及托巴哥中央統計局、索羅門群島國家統計局、蓋亞那統計局、萬那杜國家統計局、聖多美普林西比國家統計局、聖露西亞中央統計局、吉里巴斯國家統計局、格瑞那達中央統計局、東加統計局、聖文森及格瑞那丁統計局、曼島政府、開曼群島經濟統計局、多米尼克中央統計局、百慕達統計局、法羅群島統計局、馬紹爾群島經濟政策規劃與統計辦公室、帛琉規劃與統計辦公室、庫克群島統計局、諾魯統計局、聖赫勒拿政府、蒙特塞拉特統計局、秘魯國家統計與資訊局、幾內亞比索國家統計局、歐盟執委會、《法羅群島誌》（Trap Føroyar）、中美洲大學民意研究所（Iudop）`,license:Q,processing:`用較新的普查數字取代或核對上面的資料：https://statistik.admin.ch/de/asset/37067057 （瑞士2025年結構調查，15歲以上）、https://www.stats.govt.nz/information-releases/2023-census-population-dwelling-and-housing-highlights/ 、https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/religion/bulletins/religionenglandandwales/census2021 、https://www.pib.gov.in/newsite/printrelease.aspx?relid=126326&reg=48&lang=2 、https://agenciagov.ebc.com.br/noticias/202506/censo-2022-catolicos-seguem-em-queda-evangelicos-e-sem-religiao-crescem-no-pais 、https://www.ksh.hu/press_release_26_09_2023 、https://scitani.gov.cz/religious-beliefs 、https://www.stat.ee/en/news/population-census-proportion-people-religious-affiliation-remains-stable-orthodox-christianity-still-most-widespread 、https://www.insee.fr/fr/statistiques/6793308 、https://www.instat.gov.al/media/14303/cens-2023.pdf 、https://askapi.rks-gov.net/Custom/5f6ee57f-f5e1-4cac-86d4-6e68447a0f91.pdf （科索沃2024年普查）、https://monstat.org/uploads/files/popis%202021/saopstenja/SAOPSTENJE_Popis%20stanovnistva%202023%20II_ENG.pdf （蒙特內哥羅2023年普查）、https://statsmauritius.govmu.org/Documents/Census_and_Surveys/Census2022/HPC_TR_Vol2_Demography_Yr22.pdf （模里西斯2022年普查）、https://www.statsbots.org.bw/sites/default/files/census_documents/Botswana%20Population%20%26%20Housing%20Census%202022%20Analytical%20Report%20Volume%201-Demographic%20and%20Social%20Characteristics%2CRegistration%2C%20Youth%20and%20Elderly%2CEducation.pdf （波札那2022年普查，只算12歲以上、有回答的人；年齡依普查問卷 https://international.ipums.org/international/resources/census_forms/africa/bw2022ef_botswana_enumeration_form.en.pdf ）、https://www.geostat.ge/media/22759/Census_release_ENG_2016.pdf （喬治亞2014年普查，東正教與亞美尼亞使徒教會分開計算）、https://statistics.gov.ag/wp-content/uploads/2017/10/Census-2011-Book-of-Statistical-Tables-I.pdf （安地卡及巴布達2011年普查表5.10，由本站把各教會相加）、https://niuestatistics.nu/download/35/census/2793/2022-niue-census-of-population-and-housing-report.pdf （紐埃2022年普查）、https://www.cbs.nl/en-gb/longread/diversen/2025/the-dutch-caribbean-15-years-after-the-dissolution-of-the-netherlands-antilles/3-population （古拉索2023年、荷屬聖馬丁2022年）、https://bank.stat.gl/api/v1/en/Greenland/BE/BE01/BE0120/BEXKIRK.px （格陵蘭2026年丹麥國教會的登記會員，不是自認的信仰）、https://www.gov.je/SiteCollectionDocuments/Government%20and%20administration/Opinions%20and%20Lifestyle%20Survey%202023%20Report.pdf （澤西島2023年成年人抽樣調查，不是普查）、https://toolbox.finland.fi/wp-content/uploads/sites/2/2023/06/finland-in-figures-2023.pdf （芬蘭2022年，只算宗教團體登記的會員）、https://www.cbs.nl/nl-nl/nieuws/2026/11/alleen-in-limburg-rekent-de-meerderheid-zich-nog-tot-een-geloof （荷蘭2025年，15歲以上的抽樣調查）、https://www.cis.es/documents/d/guest/es3530creencias_a （西班牙2025年11月調查第18題，18歲以上的抽樣調查）、https://www.statistik.at/fileadmin/pages/439/neu_Religionszugehoerigkeit_2021__Privathaushalte.ods （奧地利2021年，私人住戶人口的抽樣調查，自願回答）、https://statistica.gov.md/files/files/ComPresa/Recensamant/2024/Ro/Anexa_Caracteristici_Etnoculturale_RPL2024.xlsx （摩爾多瓦2024年普查表5.26，由本站把各教派相加）、https://inetl-ip.gov.tl/wp-content/uploads/2023/05/Final-Main-Report_TLPHC-Census_18052023-1.pdf （東帝汶2022年普查，3歲以上）、瑞典2025年由瑞典教會統計，只算這個教會登記的會員，見 https://www.svenskakyrkan.se/filer/1374643/Medlemmar%20i%20Svenska%20kyrkan%201972-2025.pdf?id=3016165 、https://www.ssb.no/en/kultur-og-fritid/religion-og-livssyn/statistikk/den-norske-kirke 與 https://www.ssb.no/en/kultur-og-fritid/religion-og-livssyn/statistikk/trus-og-livssynssamfunn-utanfor-den-norske-kyrkja （挪威2025年底與2026年初登記的會員，不是自認的信仰；由本站把挪威教會和其他基督宗教團體相加，再換算比例）、https://ine.gov.ao/Arquivos/arquivosCarregados/Carregados/Publicacao_638996687409619846.pdf （安哥拉2024年普查，2歲以上）、https://stat.gov.pl/download/gfx/portalinformacyjny/pl/defaultaktualnosci/6536/10/1/1/przynaleznosc_wyznaniowa_-_dane_nsp_2021_dla_kraju_i_jednostek_podzialu_terytorialnego_1.xlsx （波蘭2021年普查，沒有回答的約兩成也算在全部的人裡）、https://census2021.statsghana.gov.gh/gssmain/fileUpload/reportthemelist/2021%20PHC%20General%20Report%20Vol%203C_Background%20Characteristics_181121.pdf （迦納2021年普查）、https://malawi.unfpa.org/sites/default/files/resource-pdf/2018%20Malawi%20Population%20and%20Housing%20Census%20Main%20Report%20%281%29.pdf （馬拉威2018年普查）、https://zimstat.co.zw/wp-content/uploads/Census/Zimbabwe_2022_PHC_Gender_thematic_FINAL_DRAFT_Jan_25.pdf （辛巴威2022年普查；使徒教派是非洲獨立教會，不標教派）、https://statistics.gov.rw/sites/default/files/documents/2025-02/RPHC5_MainIndicatorsReport_Final.pdf （盧安達2022年普查）、https://png-data.sprep.org/resource/10429/download/file （巴布亞紐幾內亞2011年普查，只算本國公民）、https://www.lisgis.gov.lr/uploads/publications/liberia-census-2022-final-results.pdf （賴比瑞亞2022年普查）、https://www.pcbs.gov.ps/Downloads/book2425.pdf （巴勒斯坦2017年普查最終結果，只算巴勒斯坦人）、https://ws.cso.ie/public/api.restful/PxStat.Data.Cube_API.ReadDataset/F5070/CSV/1.0/en （愛爾蘭2022年普查）、https://podaci.dzs.hr/media/v0ajvwgi/popis_2021-stanovnistvo_po_gradovima_opcinama.xlsx （克羅埃西亞2021年普查）、https://tm.gov.lv/lv/media/29203/download?attachment= （拉脫維亞2025年教會申報的會員，不是自認的信仰）、https://www.csp.gov.lv/en/article/latvia-has-population-1845-million-0 （拉脫維亞2026年年初人口；比例由本站用會員人數除以人口算出）、https://www.stat.gov.mk/publikacii/2022/POPIS_DZS_web_EN.pdf （北馬其頓2021年普查）、巴林2020年普查（含外籍人口）見 https://www.data.gov.bh/api/explore/v2.1/catalog/datasets/population-by-religion-nationality-and-sex-census-2020/records?limit=20 、https://prod.redatam.org/redtto/census/TT2011/TT2011_demog_report.pdf （千里達2011年普查）、https://solomons.gov.sb/wp-content/uploads/2023/09/Solomon-Islands-2019-Census-Report-Vol-2_Basic-Tables_Operations.pdf （索羅門群島2019年普查）、https://statisticsguyana.gov.gy/wp-content/uploads/2019/10/Final_2012_Census_Compendium2.pdf （蓋亞那2012年普查）、https://vnso.gov.vu/images/Public_Documents/Census_Surveys/Census/2020/2020_Vanuatu_National_Population_and_Housing_Census_-_Analytical_report_Volume_2.pdf （萬那杜2020年普查，只算私人住戶）、https://www.ine.st/phocadownload/userupload/Documentos/Recenseamentos/2024/Resultado_VRGPH%202024.pdf （聖多美普林西比2024年普查，沒有回答的約三成也算在全部的人裡）、https://stats.gov.lc/wp-content/uploads/2024/08/StLucia-Provisional-Census-Report2022-Release-2Rev-2.5.pdf （聖露西亞2022年普查暫定結果）、https://nso.gov.ki/download/146/2020-census/1965/file （吉里巴斯2020年普查）、https://stats.gov.gd/wp-content/uploads/2025/04/2021-National-Housing-Population-Census-Results-Latest-PRELIMINARY.pdf （格瑞那達2021年普查初步結果）、https://tongastats.gov.to/download/272/census-report-and-factsheet/7647/census-report-vol1-2021.pdf （東加2021年普查，只算私人住戶）、https://stats.gov.vc/wp-content/uploads/2026/03/St.-Vincent-and-the-Grenadines-Population-and-Housing-Census-Report-2023.pdf （聖文森及格瑞那丁2023年普查）、https://www.gov.im/media/documents/cabinet-office/statistics-isle-of-man/2021-01-27-census-report-part-i-final-2.pdf （曼島2021年普查；報告的比例只算有回答的人，本站把沒有回答的人也算進去）、https://eso.ky/storage/page_docums/uploadFilePdf/685/The%20Cayman%20Islands%27%202021%20Census%20of%20Population%20and%20Housing%20Report%20-%20July%202022.pdf （開曼群島2021年普查）、https://statistics.caricom.org/wp-content/uploads/2026/01/DominicaCensus-Tables-2011-2.pdf （多米尼克2011年普查，加勒比共同體統計處收錄）、https://www.gov.bm/files/media-library/20260413/aff9aedb-census-2010---revised.pdf （百慕達2010年普查）、https://hagstova.fo/en/population/census-2011/religion （法羅群島2011年普查，只算15歲以上、有回答的人；教派依《法羅群島誌》，全部人口約八成是福音路德教會的會員，見 https://trap.fo/en/culture/religion-og-trossamfund-pa-faeroerne/ ）、https://rmieppso.org/download/8/census-surveys/1236/rmi-2021-census-table-report.pdf （馬紹爾群島2021年普查）、https://www.palaugov.pw/wp-content/uploads/2022/09/2020-Census-of-Population-and-Housing.pdf （帛琉2020年普查）、https://stats.gov.ck/download/83/census-2021/1497/2021-census-report-with-tables-and-questionnaire.pdf （庫克群島2021年普查）、https://stats.gov.nr/download/49/2021/359/nauru-2021-population-and-housing-census-analytical-report.pdf （諾魯2021年普查）、https://www.sainthelena.gov.sh/documents/census-2021-main-report/ （聖赫勒拿2021年普查，不含亞森欣島與崔斯坦庫涅）、http://www.gov.ms/wp-content/uploads/2019/06/FINAL-REPORT-KEY-FINDINGS-CENSUS-LABOUR-FORCE-SURVEY-2018-.pdf （蒙特塞拉特2018年勞動力普查）、https://www.stat-guinebissau.com/Menu_principal/IV_RGPH/rgph1/caracteristicas_socio_cultural.pdf （幾內亞比索2009年普查表3，只算本國國民，沒有回答的約一成五也算在全部的人裡）、歐洲晴雨計特別調查第535號（2023年，15歲以上；只用來判斷盧森堡、希臘、斯洛維尼亞、比利時以哪個教派為主）見 https://europa.eu/eurobarometer/api/deliverable/download/file?deliverableId=88635 、https://uca.edu.sv/iudop/wp-content/uploads/2026/06/Informe-No.180.pdf （中美洲大學2026年民意調查第14頁，18歲以上；只用來說明薩爾瓦多的天主教徒和基督新教徒人數接近）、https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1539/libro.pdf （秘魯2017年普查，只問12歲以上的人；只用來核對，比例仍依《世界概況》）。賽普勒斯的人數取自下面的聯合國資料庫，未答的說明見 https://cystatdb.cystat.gov.cy/ 。英國的數字只含英格蘭與威爾斯。南非用2022年普查統計公報 P0301.4 表2.10。`,url:`https://www.gov.za/sites/default/files/P03014_Census_2022_Statistical_Release.pdf`},{id:`religion-unstat`,kind:`data`,name:`Demographic Statistics Database — Population by religion（多哥、史瓦帝尼、貝里斯、巴哈馬、列支敦斯登、賽普勒斯、烏干達、智利、伊朗、尼日、菲律賓、愛沙尼亞、墨西哥、葡萄牙、塞爾維亞、斯洛伐克、亞美尼亞、羅馬尼亞的比例；巴拉圭、斐濟的教派；維德角、波札那的核對）`,provider:`UNdata（United Nations Statistics Division，聯合國統計司《人口年鑑》資料庫）`,license:Q,processing:`取各國普查各宗教的人數，本站把同一大類相加後換算比例。智利、維德角、愛沙尼亞、葡萄牙的普查只問15歲以上的人，沒有問到的人不算。巴拉圭2002年、斐濟2007年的普查較舊，只用來判斷以哪個教派為主。墨西哥、葡萄牙、塞爾維亞、斯洛伐克、羅馬尼亞的比例，沒有回答的人也算在全部的人裡。`,url:`https://data.un.org/Data.aspx?d=POP&f=tableCode%3A28`},{id:`religion-dhs`,kind:`data`,name:`Demographic and Health Surveys（喀麥隆、馬達加斯加、蒲隆地、查德的比例；衣索比亞、甘比亞、幾內亞、馬利、奈及利亞、塞內加爾、獅子山、剛果民主共和國、賴索托、加彭的核對）`,provider:`The DHS Program（人口與健康調查計畫）與各國統計機關`,license:Q,processing:`喀麥隆、馬達加斯加、蒲隆地、查德的比例由本站把報告裡女性、男性各宗教的人數相加換算。其餘十國的比例取自《世界概況》，原始調查就是這一項，本站用報告核對比例與年齡。各國都只算15～49歲的人。各國報告：https://dhsprogram.com/pubs/pdf/FR328/FR328.pdf （衣索比亞2016年）、https://dhsprogram.com/pubs/pdf/FR369/FR369.pdf （甘比亞2019～2020年）、https://dhsprogram.com/pubs/pdf/FR353/FR353.pdf （幾內亞2018年）、https://dhsprogram.com/pubs/pdf/FR358/FR358.pdf （馬利2018年）、https://dhsprogram.com/pubs/pdf/FR359/FR359.pdf （奈及利亞2018年）、https://dhsprogram.com/pubs/pdf/FR368/FR368.pdf （塞內加爾2019年）、https://dhsprogram.com/pubs/pdf/FR365/FR365.pdf （獅子山2019年）、https://dhsprogram.com/pubs/pdf/FR360/FR360.pdf （喀麥隆2018年）、https://dhsprogram.com/pubs/pdf/FR300/FR300.pdf （剛果民主共和國2013～2014年）、https://dhsprogram.com/pubs/pdf/FR335/FR335.pdf （蒲隆地2016～2017年）、https://dhsprogram.com/pubs/pdf/FR376/FR376.pdf （馬達加斯加2021年）、https://dhsprogram.com/pubs/pdf/FR309/FR309.pdf （賴索托2014年）、https://dhsprogram.com/pubs/pdf/FR371/FR371.pdf （加彭2019～2021年）、https://dhsprogram.com/pubs/pdf/FR317/FR317.pdf （查德2014～2015年）。`,url:`https://dhsprogram.com/`},{id:`religion-tscs`,kind:`data`,name:`臺灣社會變遷基本調查第八期第四次調查計畫執行報告（2023年宗教組；臺灣的比例）`,provider:`中央研究院社會學研究所`,license:Q,processing:`取附錄四第24題「請問您目前的宗教信仰是？」的次數：樣本1,726人，民間信仰522、佛教368、道教336、沒有宗教信仰318；調查對象是18歲以上、常住臺灣（不含金門縣、連江縣）的人，次數沒有加權。2020年第八期第一次調查（問卷一第12題，1,855人）最多的類別相同，本站採較新、以宗教為主題的這一次。本站把民間信仰與道教相加，並扣掉沒有宗教信仰與不知道的人，算出有信仰的人裡的比例。說明卡關於信仰混合的說明，另依行政院國情簡介〈臺灣的民間信仰〉（https://www.ey.gov.tw/state/D00B53C98CD4F08F/ebdc93b1-e9df-4bf4-8bfe-c6374a0f811f ）與下面的皮尤研究中心東亞調查。`,url:`https://www2.ios.sinica.edu.tw/sc/cht/download-tscs23.pdf`},{id:`religion-singstat`,kind:`data`,name:`General Household Survey 2025（新加坡的比例）`,provider:`Singapore Department of Statistics（新加坡統計局）`,license:Q,processing:`取15歲以上居民的宗教比例；「道教」含華人傳統信仰，列在「民間信仰與道教」。`,url:`https://www.singstat.gov.sg/files/f4de6805-761b-422f-baf0-cf8ac892cd68.pdf`},{id:`religion-pew`,kind:`data`,name:`Religious Landscape Study 2023–24；How the Global Religious Landscape Changed From 2010 to 2020；The Global Religious Landscape（2010年估計）；Religion and Spirituality in East Asian Societies（美國、烏拉圭、香港、北馬利安納群島、古巴、納米比亞、土庫曼、茅利塔尼亞、卡達、敘利亞、土耳其、斐濟、盧森堡、白俄羅斯、希臘、薩爾瓦多、巴拉圭、斯洛維尼亞、比利時、玻利維亞、坦尚尼亞、伊拉克、赤道幾內亞、葛摩、美屬維京群島、馬爾他、利比亞、阿曼、葉門、關島、新喀里多尼亞、特克斯與凱科斯群島、瓦利斯和富圖納、聖皮埃與密克隆的比例；科威特、臺灣、中國、日本、越南、澳門的核對）`,provider:`Pew Research Center（皮尤研究中心）`,license:Q,processing:`引用《How the Global Religious Landscape Changed From 2010 to 2020》（2025年6月）附錄 B 的2020年估計：27個國家和地區的比例取自這張表，每處只取人數最多的前兩大類（「全部的人」和「有宗教信仰的人」兩種算法各取兩類），沒有轉載整張表。另有4處的比例取自2010年各國估計。日本另對照2024年春季調查（https://www.pewresearch.org/wp-content/uploads/sites/20/2025/03/PR_2025.03.26_international-religious-switching_report.pdf 、https://www.pewresearch.org/wp-content/uploads/sites/20/2025/09/PR_2025.09.04_religious-nones-around-the-world_report.pdf ）；古巴、納米比亞、土庫曼、茅利塔尼亞、卡達、敘利亞、土耳其、斐濟、盧森堡、白俄羅斯、希臘、薩爾瓦多、巴拉圭、斯洛維尼亞、比利時、玻利維亞、坦尚尼亞、伊拉克、赤道幾內亞、葛摩、美屬維京群島、馬爾他、利比亞、阿曼、葉門、關島、新喀里多尼亞就是上面說的27處，有信仰的人由本站扣掉沒有宗教信仰的人換算；科威特依同一張表，把《世界概況》的「其他與未註明」算成有信仰的人；澳門也對照了這張表（https://www.pewresearch.org/wp-content/uploads/sites/20/2025/06/PR_2025.06.09_global-religious-change_report.pdf ），澳門只用來判斷不同資料的結論是否一致；分類與文字由本站負責，和皮尤研究中心的立場無關。香港的比例與臺灣拜媽祖的比例取自東亞調查（https://www.pewresearch.org/wp-content/uploads/sites/20/2024/06/PR_2024.06.17_religion-in-east-asia_report.pdf ）。北馬利安納群島、特克斯與凱科斯群島、瓦利斯和富圖納、聖皮埃與密克隆的比例，與安道爾沒有宗教信仰的比例，取自2010年各國估計（https://assets.pewresearch.org/wp-content/uploads/sites/11/2014/01/global-religion-full.pdf 、https://www.pewresearch.org/religion/2011/12/19/table-christian-population-as-percentages-of-total-population-by-country/ ）。中國的佛教、道教與民間信仰另見 https://www.pewresearch.org/religion/2023/08/30/buddhism/ 、https://www.pewresearch.org/religion/2023/08/30/confucianism-taoism-and-chinese-folk-religions/ 。佛教三大派的分布另見 https://www.pewresearch.org/religion/2012/12/18/global-religious-landscape-buddhist/ 、https://www.pewresearch.org/short-reads/2023/09/21/6-facts-about-buddhism-in-china/ 。敘利亞、土耳其、巴勒斯坦的伊斯蘭教以遜尼派為主，依2009年各國什葉派比例的估計（https://www.pewresearch.org/wp-content/uploads/sites/20/2009/10/Muslimpopulation-1.pdf ）。另見 https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ 、https://www.pewresearch.org/religion/2025/06/09/religiously-unaffiliated-population-change/ 。`,url:`https://www.pewresearch.org/religion/2025/02/26/religious-landscape-study-executive-summary/`},{id:`religion-faith`,kind:`data`,name:`宗教知識+（宗教說明卡的起源、教義與做法）`,provider:`內政部全國宗教資訊網`,license:`依內政部網站資料開放宣告使用，註明出處`,processing:`文字由本站改寫，分開寫「教義的說法」「信徒的做法」和「國家的法律」。信徒的分布與教派另依皮尤研究中心（基督宗教教派 https://www.pewresearch.org/religion/2011/12/19/global-christianity-traditions/ 、什葉派 https://www.pewresearch.org/wp-content/uploads/sites/7/2009/10/Shiarange.pdf 、印度 https://www.pewresearch.org/religion/2021/06/29/religion-in-india-tolerance-and-segregation/ ）；伯利恆、藍毘尼、菩提伽耶、恆河沐浴依聯合國教科文組織（https://whc.unesco.org/en/list/1433/ 、https://whc.unesco.org/en/list/666/ 、https://whc.unesco.org/en/list/1056/ 、https://ich.unesco.org/en/RL/kumbh-mela-01258 ）；道教依哥倫比亞大學（https://afe.easia.columbia.edu/cosmos/ort/daoism.htm ）；猶太教依華盛頓大學（https://jewishstudies.washington.edu/who-are-jews-jewish-history-origins-antisemitism/ ）；遜尼派與什葉派的由來依北卡羅來納大學格林斯伯勒分校（https://home.uncg.edu/~jwjones/islamicworld/readings/SunniShiaSplit.html ）；神道與佛教的起源依神社本廳（https://www.jinjahoncho.or.jp/en/ ）、亞洲協會（https://asiasociety.org/education/shinto 、https://asiasociety.org/education/origins-buddhism ）。`,url:`https://religion.moi.gov.tw/Knowledge/Index?ci=2`},{id:`religion-events`,kind:`data`,name:`宗教說明卡的「國家的法律」與「相關事件與各國規定」`,provider:`聯合國、國際法院、聯合國教科文組織、前南斯拉夫問題國際刑事法庭、各國憲法條文、美國國務院、英國政府與英國國家檔案館、法國最高行政法院、大學研究單位`,license:Q,processing:`只取時間、地點、當事各方、經過與結果，文字由本站改寫，不代表本站對事件的立場；人數都是來源的估計。各國憲法（柬埔寨、馬來西亞、希臘、法國、印度、日本、土耳其）用 Constitute Project 的英譯條文（https://www.constituteproject.org/ ）。伊斯蘭教國家的服裝與飲食法律：https://www.state.gov/reports/2023-report-on-international-religious-freedom/iran/ 、https://www.state.gov/reports/2023-report-on-international-religious-freedom/indonesia/ ；耶路撒冷：https://whc.unesco.org/en/list/148/ 、https://www.un.org/unispal/history/ 、https://www.un.org/unispal/document/auto-insert-187506 ；印度與巴基斯坦分治：https://www.nationalarchives.gov.uk/education/teaching-resources/partition-of-british-india/ ；北愛爾蘭：https://www.gov.uk/government/publications/the-belfast-agreement 、https://cain.ulster.ac.uk/othelem/incorepaper.htm ；波士尼亞與赫塞哥維納：https://www.icty.org/en/about/what-former-yugoslavia/conflicts 、https://www.icty.org/en/sid/8434 （2004年上訴庭判決摘要）、https://www.icj-cij.org/case/91 、https://documents.un.org/doc/undoc/gen/n24/152/96/pdf/n2415296.pdf （聯合國大會第78/282號決議）、https://www.state.gov/reports/2023-report-on-international-religious-freedom/bosnia-and-herzegovina/ ；羅興亞人：https://unric.org/en/icj-myanmar-rohingya-genocide-ruling/ 、https://documents.un.org/doc/undoc/gen/g18/274/54/pdf/g1827454.pdf 、https://www.icj-cij.org/case/178 ；伊朗與沙烏地阿拉伯：https://www.pewresearch.org/wp-content/uploads/sites/7/2009/10/Shiarange.pdf 、https://www.state.gov/reports/2023-report-on-international-religious-freedom/saudi-arabia/ 、https://news.un.org/en/story/2016/01/519312-un-chief-calls-iran-saudi-arabia-avoid-further-exacerbating-tensions-after 、https://peacemaker.un.org/sites/default/files/document/files/2024/05/joint20trilateral20statement20by20the20peoples20republic20of20china20the20kingdom20of20saudi20arabia.pdf ；伊朗的服裝規定：https://www.state.gov/reports/2023-report-on-international-religious-freedom/iran/ 、https://documents.un.org/doc/undoc/gen/g24/008/67/pdf/g2400867.pdf ；法國的學校服裝規定：https://www.conseil-etat.fr/actualites/laicite-l-interdiction-du-port-de-tenues-de-type-abaya-a-l-ecole-est-conforme-a-la-loi 、https://www.state.gov/reports/2023-report-on-international-religious-freedom/france/ ；印度種姓：https://www.pewresearch.org/religion/2021/06/29/religion-in-india-tolerance-and-segregation/ ；巴米揚大佛：https://whc.unesco.org/en/list/208/ ；斯里蘭卡：https://www.state.gov/reports/2023-report-on-international-religious-freedom/sri-lanka/ 、https://news.un.org/en/story/2025/08/1165647 、https://www.peaceagreements.org/conflict/49/ ；黎巴嫩：https://www.state.gov/reports/2023-report-on-international-religious-freedom/lebanon/ 、https://peaceaccords.nd.edu/accord/taif-accord 。`,url:`https://www.un.org/`},{id:`religion-moi`,kind:`data`,name:`寺廟登記概況、教會（堂）登記概況（臺灣說明卡，民國114年底）`,provider:`內政部統計處（內政統計查詢網）`,license:`依內政部網站資料開放宣告使用，註明出處`,processing:`只寫哪一類登記的寺廟、教堂最多；座數不是信仰人口，本站沒有換算成比例。`,url:`https://statis.moi.gov.tw/micst/webMain.aspx?sys=100&funid=defjsp`}],wh={text:`臺灣的鐵路、公路、捷運輕軌：路線與車站位置取自內政部國土測繪中心的開放資料，由本站重新繪製。捷運、輕軌、纜車各線的顏色參考各營運單位公布的路線色，由本站取相近的顏色，不是官方色碼；其他線的顏色與所有線型是本站自訂。沒有畫出的路線不代表不存在：快速公路以外的省道，只收台63線、台74甲線，以及台76、台82、台84、台86線中不屬快速公路的一段；其他一般省道與部分興建中的路線沒有收。台61線在新竹的鳳山溪橋到浸水橋之間現為台15線，沒有畫。台61線南端的曾文溪橋還在施工，也沒有畫。快速公路的範圍依交通部公路局公布的行駛路段與速限統計表；台76線縣道148號到埔鹽交流道的一段在2026年（民國115年）11月通車，表上還沒有列，依國土測繪中心的資料畫成快速公路。各營運機關的官方路線圖或車站頁面請看下列連結。`,refs:[{label:`臺鐵〈車站與周邊資訊〉`,url:`https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/goTH41`},{label:`台灣高鐵〈車站資訊〉`,url:`https://www.thsrc.com.tw/ArticleContent/2f940836-cedc-41ef-8e28-c2336ac8fe68`},{label:`交通部高速公路局〈國道地圖〉`,url:`https://www.freeway.gov.tw/Publish.aspx?cnid=181`},{label:`交通部高速公路局〈路網示意圖〉`,url:`https://www.freeway.gov.tw/way_net.aspx?cnid=476`},{label:`交通部公路局`,url:`https://www.thb.gov.tw/`},{label:`交通部公路局〈省道快速公路行駛路段範圍表〉`,url:`https://www.thb.gov.tw/News_ExpresswaySection.aspx?n=151&sms=13790`},{label:`交通部公路局〈通車情形與速限統計表〉`,url:`https://www.thb.gov.tw/News_ExpresswaySpeedLimit.aspx?n=165&sms=13790`},{label:`臺北捷運〈路網圖、各站資訊及時刻表〉`,url:`https://www.metro.taipei/cp.aspx?n=73B51F32ED23C5E1`},{label:`新北捷運〈路線圖〉`,url:`https://www.ntmetro.com.tw/basic/?node=10070`},{label:`桃園捷運〈路網圖〉`,url:`https://www.tymetro.com.tw/tymetro-new/tw/_pages/travel-guide/road02.php`},{label:`臺中捷運〈路網圖〉`,url:`https://www.tmrt.com.tw/metro-life/map`},{label:`高雄捷運〈路線圖〉`,url:`https://www.krtc.com.tw/Guide/guide_map`},{label:`高雄輕軌〈路線圖〉`,url:`https://www.krtc.com.tw/KLRT/guide_map`},{label:`貓空纜車〈路線與系統〉`,url:`https://www.gondola.taipei/cp.aspx?n=8FE9610BDDB5332A`}]},Th=[[`rail`,`臺灣鐵路`,`2026`,`1151110版`,73220,`「鐵路」圖層的臺鐵幹線、支線、臨港貨運線與舊山線，以及阿里山林業鐵路的阿里山線、神木線、祝山線（眠月線沒有畫）。側線與機廠線沒有畫；起訖點之間取成一條線，再簡化約60公尺（阿里山林業鐵路約20公尺）。`],[`rail-station`,`臺鐵車站`,`2026`,`1151110版`,73226,`「鐵路」圖層的臺鐵與阿里山林業鐵路車站位置與站名。`],[`hsr`,`高速鐵路`,`2024`,`1130417版`,73221,`「鐵路」圖層的高鐵路線，簡化約60公尺。`],[`hsr-station`,`高鐵車站`,`2021`,`1101208版`,73225,`「鐵路」圖層的高鐵車站位置與站名。`],[`road`,`國道及省道(含快速公路以上等級)道路中線`,`2026`,`1151110版`,73232,`「公路」圖層：只取國道、快速公路，台63線、台74甲線，以及台76、台82、台84、台86線中不屬快速公路的一段（用一般省道的線型），加上資料中連接彼此的交流道連絡段（其他省道沒有畫），兩個方向的車道畫成一條線，簡化約60公尺。`],[`mrt`,`捷運`,`2026`,`1151110版`,73222,`「捷運輕軌」圖層的捷運路線與貓空纜車，簡化約20公尺；資料標為興建中的路線畫成虛線。`],[`mrt-station`,`捷運車站`,`2026`,`1151110版`,73233,`「捷運輕軌」圖層的捷運與貓空纜車車站位置與站名；臺中捷運「高鐵臺中站」依臺中捷運公司的現行站名更正（原檔「臺中高鐵站」）。`],[`lrt`,`輕軌捷運`,`2026`,`1150409版`,73229,`「捷運輕軌」圖層的淡海、安坑、高雄輕軌路線，簡化約20公尺。`],[`lrt-station`,`輕軌捷運車站`,`2022`,`1110415版`,73230,`「捷運輕軌」圖層的輕軌車站位置與站名；高雄輕軌 C15、C26、C27、C31、C37 五站的站名依高雄捷運公司的現行站名表更正（https://www.krtc.com.tw/KLRT/guide_map ）。`]],Eh=Th.map(([e,t,n,r,i,a])=>({id:`nlsc-transport-${e}`,kind:`data`,name:`${t}（政府資料開放平臺資料集 ${i}）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 ${n} ${t} ${r}`),processing:a,url:`https://data.gov.tw/dataset/${i}`})),Dh={text:`臺灣的機場與港口：國際商港、國內商港依商港法第3條區分，漁港依漁港法，工業專用港是產業園區專用的港埠，不屬於商港。機場以民航局〈機場分佈圖〉名稱裡有沒有「國際」分成兩類；飛航指南只把桃園、高雄列為國際機場，兩種分法不同。沒有畫出的漁港不代表不存在。`,refs:[{label:`商港法`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0080001`},{label:`漁港法`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=M0050010`},{label:`工業專用港的定義（產業園區相關法規）`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0030104`},{label:`產業創新條例第十章`,url:`https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0040051`},{label:`交通部民用航空局〈機場分佈圖〉`,url:`https://www.caa.gov.tw/Article.aspx?a=982&lang=1`},{label:`行政院國情簡介：國際商港與國內商港名單`,url:`https://www.ey.gov.tw/state/A44E5E33CDA7E738/f71d5650-83bc-4b76-908d-e1fd89d72c72`}]},Oh=Q,kh=[[`caa-stat`,`民航統計年報（民國114年）`,`交通部民用航空局`,Oh,`機場說明卡的旅客人次、航空貨物、排名與定期航線；比例與概數由本站計算。`,`https://www.caa.gov.tw/FileAtt.ashx?lang=1&id=40832`],[`twport`,`〈港口資訊〉各港介紹、沿革與民國114年營運統計`,`臺灣港務股份有限公司`,Z(`臺灣港務股份有限公司 2026 〈港口資訊〉各港介紹與統計`),`「港口」圖層高雄港（取第一港口）、臺中港、蘇澳港、花蓮港、安平港的位置，度分秒換算成度；說明卡的沿革與功能。貨物裝卸量（https://www.twport.com.tw/statistics/ChartCargo?a=130 ）以計費噸相加，貨櫃裝卸量（https://www.twport.com.tw/statistics/ChartContainer?a=132 ）、旅客人次（https://www.twport.com.tw/statistics/ChartPassenger?a=129 ）取各港的年度統計，占比、名次與概數由本站計算。布袋港、澎湖港的旅客人次取自高雄港務分公司（https://kh.twport.com.tw/statistics/ChartPassenger?a=2948 、https://kh.twport.com.tw/statistics/ChartPassenger?a=2954 ），蘇澳港的地形取自基隆港務分公司的簡介（https://kl.twport.com.tw/about/Articles?a=3716 ）。連結是高雄港那一頁，其他港由同一個目錄進入。`,`https://www.twport.com.tw/business/Articles?a=114`],[`tdx`,`運輸資料流通服務平臺（TDX）：航空定期時刻表`,`交通部`,Q,`機場說明卡的現行定期航線，以及恆春機場目前沒有定期航班；依2026年12月29日的班表核對。`,`https://tdx.transportdata.tw/`],[`kma`,`固定航班時刻表`,`交通部民用航空局金門航空站`,Oh,`金門與澎湖之間的班機很少。`,`https://www.kma.gov.tw/FlyInfo/FixedDetails.aspx?menuid=7&id=21`],[`mpb`,`小三通客船船班`,`交通部航港局`,Q,`金門港往來廈門、馬祖港往來琅岐與黃岐的客船。`,`https://www.motcmpb.gov.tw/PassengerShip?siteId=1&nodeId=610`],[`lym-suao`,`電子報20期：宜蘭多樣的海岸地形`,`宜蘭縣立蘭陽博物館`,Q,`蘇澳港、南方澳漁港的說明卡：蘇澳灣與北方澳、南方澳的海岬。`,`https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/fdeb53bf-0f5b-11ea-8482-2760f1289ae7/`],[`kcg-qianzhen`,`前鎮漁港的都市計畫書`,`高雄市政府都市發展局`,Q,`前鎮漁港所在的行政區。`,`https://urban-web.kcg.gov.tw/KDA/web_upload/KDA05/KDA0501/20220224150901-7.pdf`],[`pthg-xinyuan`,`鹽埔漁港的介紹`,`屏東縣新園鄉公所`,Q,`東港鹽埔漁港所在的行政區。`,`https://www.pthg.gov.tw/townsyt/cp.aspx?n=BF66DDD5C261EAA4`],[`moa-qianzhen`,`前鎮漁港的介紹`,`農業部`,Q,`前鎮漁港的說明卡：規模與遠洋漁業（農業部年報：https://www.moa.gov.tw/sp_ws.php?id=2517533 ）。`,`https://www.moa.gov.tw/ws.php?id=2506556`],[`moa-fishport`,`台灣地區漁港位置圖`,`農業部`,Z(`農業部 2026 台灣地區漁港位置圖`),`前鎮、南方澳、東港鹽埔、八斗子、梧棲、新港漁港的位置與類別（第一類、第二類），座標取小數四位。`,`https://data.moa.gov.tw/open_search.aspx?id=B28`],[`fa-stat`,`民國114年（2025）漁業統計年報`,`農業部漁業署`,Q,`東港、新港魚市場的交易量，概數由本站計算。`,`https://www.fa.gov.tw/view.php?theme=FS_AR&subtheme=&id=31`],[`fa-badouzi`,`台灣地區漁港基本資料（2012年版）：八斗子漁港`,`農業部漁業署`,Q,`八斗子漁港的規模、開放使用年與興建原因。檔案放在基隆市政府網站。`,`https://www.klcg.gov.tw/wSite/public/Attachment/009/f1638786827859.pdf`],[`moa-badouzi`,`八斗子漁港的介紹`,`農業部`,Q,`八斗子漁港的漁場、鎖管與碧砂港區（農業知識入口網：https://kmweb.moa.gov.tw/theme_data.php?theme=news&sub_theme=agri_life&id=55091 ）。`,`https://www.moa.gov.tw/ws.php?id=2501606`],[`moa-nanfangao`,`食農教育資訊整合平臺：鯖魚`,`農業部`,Q,`南方澳漁港的說明卡：黑潮、洄游魚類與鯖魚的集散。`,`https://fae.moa.gov.tw/map/food_item.php?type=AS02&id=185&local_id=186`],[`moa-wuqi`,`魅力漁港系列報導之3：梧棲漁港`,`農業部`,Q,`梧棲漁港的主要漁獲與烏魚季。`,`https://www.moa.gov.tw/ws.php?id=2445700`],[`qingshui-wuqi`,`梧棲漁港介紹`,`臺中市清水區公所`,Q,`梧棲漁港的所在行政區、防波堤與通航年。`,`https://www.qingshui.taichung.gov.tw/1178058/post`],[`moa-xingang`,`趣遊全臺經典魅力漁港`,`農業部`,Q,`新港漁港的規模、完工年、黑潮與旗魚。`,`https://www.moa.gov.tw/ws.php?id=2447080`],[`bip-mailiao`,`麥寮工業專用港管理小組：專用目的、管理體制`,`經濟部產業園區管理局`,Q,`麥寮工業專用港的填海造地（https://www.bip.gov.tw/mlharb/CP/5951 ）、服務對象，以及工業專用港和商港的差別（https://www.bip.gov.tw/mlharb/CP/5954 ）。`,`https://www.bip.gov.tw/mlharb/CP/5953`],[`bip-heping`,`和平工業專用港管理小組：設置沿革`,`經濟部產業園區管理局`,Q,`和平工業專用港的指定年與服務對象；位置取交通路線圖上的港池中央（https://www.bip.gov.tw/hpharb/CP/3916 ）、碼頭種類與迴轉水域（https://www.bip.gov.tw/hpharb/CP/3915 ）。`,`https://www.bip.gov.tw/hpharb/CP/3914`]],Ah=(e=>{if(!Pt())return e;let t=new Map(kh.map(e=>[e[0],e])),n=new Set(e.map(e=>e[0]));return[...e.filter(e=>e[0]!==`cga`).map(e=>t.get(e[0])??e),...kh.filter(e=>!n.has(e[0]))]})([[`aip`,`《臺北飛航情報區飛航指南》AD 2.2（17座機場的座標）`,`交通部民用航空局`,Q,`「機場」圖層的位置：取機場參考點，度分秒換算成度；花蓮、嘉義、金門、北竿、恆春、臺中的說明卡也取所在行政區等事實。`,`https://ais.caa.gov.tw/eaip/AIRAC%20AIP%20AMDT%2006-26_2026_12_24/index.html`],[`caa-stat`,`民航統計年報（民國114年）`,`交通部民用航空局`,Oh,`機場說明卡的旅客人次、排名與定期航線；比例與概數由本站計算。`,`https://www.caa.gov.tw/FileAtt.ashx?lang=1&id=40832`],[`caa-map`,`〈機場分佈圖〉`,`交通部民用航空局`,Oh,`機場的名稱，以及哪些機場是軍民合用。`,`https://www.caa.gov.tw/Article.aspx?a=982&lang=1`],[`caa-taichung`,`臺中航空站：機場沿革`,`交通部民用航空局臺中航空站`,Oh,`臺中的機場由水湳搬到清泉崗的年份與航線。`,`https://www.tca.gov.tw/index.php?code=list&ids=23`],[`caa-tainan`,`臺南航空站：機場介紹`,`交通部民用航空局臺南航空站`,Oh,`臺南機場的航線與軍民合用。`,`https://www.tna.gov.tw/StaticPage/AboutUs01`],[`caa-penghu`,`澎湖航空站`,`交通部民用航空局澎湖航空站`,Oh,`澎湖對外交通主要依靠空運。`,`https://www.mkport.gov.tw/DefPage/index.aspx?MenuID=7A216129C10C7C62`],[`caa-ludao`,`臺東航空站：綠島機場、蘭嶼機場`,`交通部民用航空局臺東航空站`,Oh,`綠島、蘭嶼機場的興建年份與跑道長度（蘭嶼：https://www.tta.gov.tw/Lanyu/StaticPage/AirportInfo ）。`,`https://www.tta.gov.tw/Green/StaticPage/AirportInfo`],[`ey-airport`,`國情簡介：機場`,`行政院`,Oh,`桃園機場的啟用年與規模。`,`https://www.ey.gov.tw/state/A44E5E33CDA7E738/ae15995e-7800-47de-85c8-abc833ae7535`],[`ey-port`,`國情簡介：港口`,`行政院`,Oh,`馬祖、金門往來中國的客船航線。`,`https://www.ey.gov.tw/state/A44E5E33CDA7E738/f71d5650-83bc-4b76-908d-e1fd89d72c72`],[`twport`,`〈港口資訊〉各港介紹、沿革與民國114年營運統計`,`臺灣港務股份有限公司`,Z(`臺灣港務股份有限公司 2026 〈港口資訊〉各港介紹與統計`),`「港口」圖層高雄港（取第一港口）、臺中港、蘇澳港、花蓮港、安平港的位置，度分秒換算成度；說明卡的沿革與裝卸量、旅客人次，比例與概數由本站計算。布袋港客船的季節變化取自高雄港務分公司的每月旅客人數（https://kh.twport.com.tw/statistics/ChartPassenger?a=2948 ），蘇澳港的地形取自基隆港務分公司的簡介（https://kl.twport.com.tw/about/Articles?a=3716 ）。連結是高雄港那一頁，其他港由同一個目錄進入。`,`https://www.twport.com.tw/business/Articles?a=114`],[`osm`,`基隆港、臺北港、布袋港、澎湖港的位置：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,`OpenStreetMap contributors`,`Open Database License 1.0（ODbL）`,`基隆港（way 368232103）、臺北港（way 377918740）、布袋港（node 2423110536）、澎湖港的馬公商港（node 8613288235）：各取一點，座標取小數四位，2026年12月30日擷取。資料檔：data/taiwan/ports.json。`,`https://www.openstreetmap.org/copyright`],[`khm`,`大高雄歷史常設展－海港`,`高雄市立歷史博物館`,Oh,`高雄港原本是潟湖，經過築港和擴建成為商港。`,`https://www.khm.org.tw/tw/exhibition/permanentexhibitions/detail/38`],[`kinmen`,`金門港介紹`,`金門縣港務處`,Oh,`金門港的位置（取料羅港區）與說明卡。`,`https://harbor.kinmen.gov.tw/cp.aspx?n=64A591A21A146440`],[`navy`,`航船布告（民國114年第116號、112年第79號）`,`中華民國海軍`,Oh,`馬祖港的位置取福澳港外的燈浮，麥寮工業專用港取港區疊標（https://navy.mnd.gov.tw/Files/Other/23-79%28%E6%B0%91%29.pdf ），都不是碼頭中心。不可用於航海。`,`https://navy.mnd.gov.tw/Files/Others/25-116%28%E6%B0%91%29.pdf`],[`cga`,`安檢所名冊（北部、南部）`,`海洋委員會海巡署`,Oh,`南方澳漁港、東港鹽埔漁港的位置取安檢所，是岸上建物，不是港區中心（南部：https://www.cga.gov.tw/GipOpen/wSite/public/Attachment/f2026072304.pdf ）。`,`https://www.cga.gov.tw/GipOpen/wSite/public/Attachment/f2026072302.pdf`],[`moa-fishport`,`台灣地區漁港位置圖`,`農業部`,Z(`農業部 2026 台灣地區漁港位置圖`),`前鎮漁港的位置，取小數四位。`,`https://data.moa.gov.tw/open_search.aspx?id=B28`],[`moa-qianzhen`,`前鎮漁港的介紹`,`農業部`,Q,`前鎮漁港的說明卡：建港年、規模與遠洋漁業（農業部年報：https://www.moa.gov.tw/sp_ws.php?id=2517533 ）。`,`https://www.moa.gov.tw/ws.php?id=2506556`],[`moa-donggang`,`東港的鮪魚與黑鮪魚`,`農業部`,Q,`東港鹽埔漁港的說明卡。`,`https://www.moa.gov.tw/ws.php?id=2504732`],[`customs-mailiao`,`麥寮工業專用港簡介`,`財政部關務署臺中關`,Oh,`麥寮工業專用港的說明卡。`,`https://web.customs.gov.tw/taichung/singlehtml/286`]]).map(([e,t,n,r,i,a])=>({id:`tw-port-${e}`,kind:`data`,name:t,provider:n,license:r,processing:i,url:a})),$=Q,jh=[[`road`,`國道及省道(含快速公路以上等級)道路中線（隧道與橋梁的線段）`,`內政部國土測繪中心`,Z(`內政部國土測繪中心 2026 國道及省道(含快速公路以上等級)道路中線1151110版`),`雪山、八卦山、觀音、草埔森永、中寮隧道與淡江大橋、關渡大橋：依橋隧名稱欄選出線段，雙孔、雙向只留一條，簡化約10公尺，符號放在沿線中點；關渡大橋只取主橋一段，不含引道與匝道；高屏溪斜張橋取國道3號跨縣市界的位置。`,`https://data.gov.tw/dataset/73232`],[`ressub`,`水庫蓄水範圍（抽蓄電廠的下池）`,`經濟部水利署`,Z(`經濟部水利署 2024 水庫蓄水範圍（建置日期20240617）`),`大觀二廠的位置取明湖下池蓄水範圍的南端岸邊，在地面廠區旁；地下廠房不在這裡。`,`https://data.gov.tw/dataset/13795`],[`kinmen-piers`,`金門大橋工程橋墩座標`,`交通部高速公路局`,Z(`交通部高速公路局 2023 金門大橋工程橋墩座標`),`金門大橋的位置：取靠烈嶼一側的一座橋墩，不是橋的中點。`,`https://data.gov.tw/dataset/139926`],[`navy-wind`,`航船布告（民國108年第62號）`,`海軍大氣海洋局`,$,`海洋示範風場的位置：22座風機座標的平均。不可用於航海。`,`https://navy.mnd.gov.tw/Files/Others/19-62(%E6%B0%91).pdf`],[`moenv`,`台中發電廠減量計畫的廠址座標`,`台灣電力股份有限公司（刊於環境部網站）`,$,`臺中發電廠的位置。`,`https://ghgregistry.moenv.gov.tw/upload/method/TM003_%E6%87%89%E7%94%A8%E7%AF%84%E4%BE%8B.pdf`],[`freeway`,`雪山隧道、高屏溪斜張橋與隧道安全報告`,`交通部高速公路局`,$,`說明卡的所在地、長度與通車年（斜張橋：https://www.freeway.gov.tw/Publish.aspx?cnid=3007&p=8918 、https://www.freeway.gov.tw/Southernarchives/publish.aspx?NID=3332&P=12895 ；八卦山隧道長度取自民國106年委託報告）。`,`https://www.freeway.gov.tw/Publish.aspx?cnid=610&p=119`],[`thb`,`八卦山隧道、蘇花改、觀音隧道、淡江大橋`,`交通部公路局`,$,`說明卡的地質、路線與隧道數（蘇花改：https://thbu4.thb.gov.tw/cp.aspx?n=5214 ；淡江大橋：https://www.thb.gov.tw/News_Content_Table.aspx?n=7839&s=297069 ；觀音隧道：https://www.thb.gov.tw/News_Content_table.aspx?n=87&s=51457 ）。`,`https://history.thb.gov.tw/tw/cp-1086-5799-6debb-3.html`],[`ly`,`坍方都在舊蘇花　蘇花改通車6年未中斷`,`立法院`,$,`觀音隧道說明卡：舊蘇花公路坍方中斷的情形。`,`https://www.ly.gov.tw/Pages/Detail.aspx?nodeid=54301&pid=240517`],[`168`,`草埔長隧道通車`,`交通部168交通安全入口網`,$,`草埔森永隧道的長度與通車年。`,`https://168.motc.gov.tw/theme/news/post/2001021515144`],[`moea-wind`,`風力發電單一服務窗口〈離岸／陸域〉`,`經濟部能源署`,$,`海洋示範風場、海能、彰芳暨西島、中能、允能風場的座數、裝置容量與完工年；台電離岸風電一期、大彰化風場的座數與完工年。`,`https://ea01.moeaea.gov.tw/d0107/Dynamo`],[`miaoli-wind`,`新聞〈竹南外海海洋風場完工 我國離岸風場里程碑〉`,`苗栗縣政府`,$,`海洋示範風場的位置，以及它是國內第一座離岸風場。`,`https://www.miaoli.gov.tw/economic_development/News_Content.aspx?n=1028&s=261599`],[`thb-tai76`,`行旅台灣〈台76線〉`,`交通部公路局`,$,`八卦山隧道的長度。`,`https://drivetaiwan.thb.gov.tw/tw/cp-2-70-0348d-1.html`],[`kinmen`,`新聞稿〈金門大橋通車效益斐然〉`,`交通部`,$,`金門大橋的長度、通車年與對居民的影響（計畫緣起：https://www.freeway.gov.tw/SEO/Publish.aspx?cnid=3744&p=9827 ）。`,`https://www.motc.gov.tw/ch/app/data/view?module=news&id=14&serno=71b002e0-3f4b-49ab-9f31-c92ca0183537`],[`tad`,`西螺大橋、澎湖跨海大橋、臺北101與地標景點`,`交通部觀光署`,$,`各處的位置與部分說明（臺北101：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=7927 ；澎湖跨海大橋：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=658 ；國父紀念館：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=2889 ；中正紀念堂：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=73 ；太平雲梯：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00238 ；蓮池潭：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=2149 ；衛武營：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00057 ；高雄85大樓：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=9328 ；臺中歌劇院：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00235 ；紅毛城：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=2129 ；蘭陽博物館：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00569 ；鹿港龍山寺：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=2156 ；北回歸線標誌：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=8969 ；故宮博物院：https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=74 ；故宮南院：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=A12-00234 ）。`,`https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=9493`],[`ia`,`八堡圳`,`農業部農田水利署`,$,`圳道起點的位置、開鑿經過與完工年（基本資訊：https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=14 ）。`,`https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=449&p=3&listid=109`],[`ey-taichung`,`〈台中電廠二期燃氣攸關「增氣減煤」　台電將配合環境部　力拚早日無煤〉`,`行政院`,$,`臺中發電廠燃煤1、2號機開始拆除的時間。`,`https://www.ey.gov.tw/Page/88F151FFCE5C741E/a7102e05-cd9f-49a4-8522-c343b3349972`],[`taipower-mingtan`,`台電綠網〈明潭發電廠〉`,`台灣電力股份有限公司`,$,`明潭發電廠所在的鄉與村。`,`https://service.taipower.com.tw/greennet/ecofriendly/education/location/91`],[`taipower`,`台中電廠`,`台灣電力股份有限公司`,$,`臺中發電廠的燃料、機組與裝置容量。`,`https://www.taipower.com.tw/2289/2558/2387/10649/`],[`wra-epaper`,`水利署電子報：抽蓄發電`,`經濟部水利署`,$,`大觀二廠、明潭發電廠的抽蓄發電說明。`,`https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=2008&n=30173`],[`smlnsa-power`,`明潭發電廠、水力發電`,`交通部觀光署日月潭國家風景區管理處`,$,`明潭發電廠、大觀二廠以日月潭為上池（水力發電：https://www.sunmoonlake.gov.tw/guides/ArticlesText?a=35 ）。`,`https://www.sunmoonlake.gov.tw/Attractions/Attractions?a=20&id=15`],[`tra-budget107`,`107年度附屬單位預算`,`交通部臺灣鐵路管理局`,$,`新觀音隧道是北迴鐵路最長的隧道（車站地址見車站基本資料：https://ods.railway.gov.tw/tra-ods-web/ods/download/dataResource/0518b833e8964d53bfea3f7691aea0ee ）。`,`https://tip.railway.gov.tw/tra-tip-web/tip/file/8915b6f4-c477-4c80-9dac-09b836ee6ca3`],[`jge-guanyin`,`Wang, T.T. & Huang, T.H. (2011). Journal of GeoEngineering, 6(3)`,`大地工程學會期刊`,$,`新觀音隧道的長度，以及它是雙軌鐵路隧道。`,`https://yo-1.ct.ntust.edu.tw/jge/files/articlefiles/v6i3201201061715197332.pdf`],[`thb-suhua-water`,`水文地質模式檢測及區域水資源環境影響分析年度分析評估報告（107年度）`,`交通部公路局`,$,`北迴鐵路新觀音隧道與蘇花改觀音隧道是兩條不同的隧道。`,`https://ws.thb.gov.tw/001/Upload/OldFile_suhua/upload/file/20200227164101908.pdf`],[`sipa`,`新竹科學園區：園區簡介`,`國家科學及技術委員會新竹科學園區管理局`,$,`新竹科學園區的說明；位置同縣市卡的標記點。`,`https://www.sipa.gov.tw/home.jsp?serno=201001210039&mserno=201001210037&menudata=ChineseMenu&contlink=content/introduction_2_1.jsp&level3=Y&serno3=201002010007`],[`fpg`,`六輕故事`,`台塑企業`,$,`六輕的說明；位置同縣市卡的離島式基礎工業區標記點。`,`http://mailiao.fpg.com.tw/j2pk/page/aboutus.do`],[`taipei101`,`臺北101的高度與風阻尼球`,`臺北市政府財政局、台北金融大樓股份有限公司`,$,`臺北101的說明（風阻尼球：https://www.taipei-101.com.tw/tw/observatory/feature/damper ）。`,`https://land.dof.gov.taipei/cp.aspx?n=F2C9F6EA2A053B01`],[`thb-penghu`,`澎湖跨海大橋建構概況`,`交通部公路局南區養護工程分局`,$,`澎湖跨海大橋的原橋、改建與長度。`,`https://thbu3.thb.gov.tw/cp.aspx?n=4811`],[`yatsen`,`國立國父紀念館：沿革`,`國立國父紀念館`,$,`國父紀念館的落成年、設計者與館內設施。`,`https://www.yatsen.gov.tw/cp.aspx?n=6494`],[`cksmh`,`國立中正紀念堂：園區介紹`,`國立中正紀念堂管理處`,$,`中正紀念堂的落成年、設計者、高度與園區建築。`,`https://www.cksmh.gov.tw/cp.aspx?n=5882`],[`alinsa`,`太平雲梯`,`交通部觀光署阿里山國家風景區管理處`,$,`太平雲梯的位置、長度與海拔。`,`https://www.ali-nsa.net/zh-tw/attractions/detail/263`],[`weiwuying`,`關於衛武營`,`國家表演藝術中心衛武營國家藝術文化中心`,$,`衛武營的位置與建築外形。`,`https://www.npac-weiwuying.org/about`],[`opera`,`臺中國家歌劇院：建築設計、開幕新聞`,`國家表演藝術中心臺中國家歌劇院、臺中市政府`,$,`臺中歌劇院的曲牆與開幕年（開幕新聞：https://www.taichung.gov.tw/984971/post ）。`,`https://www.npac-ntt.org/about/architecture/design`],[`mpb`,`燈塔資訊：鵝鑾鼻燈塔`,`交通部航港局`,$,`鵝鑾鼻燈塔的位置與說明。不可用於航海。`,`https://www.motcmpb.gov.tw/Lighthouse/Detail/eda2df84-8e3b-45d2-b65a-9fc70f6f32ee?SiteId=1&NodeId=50091`],[`lym`,`蘭陽博物館：建築景觀、常見問答`,`宜蘭縣立蘭陽博物館`,$,`蘭陽博物館的建築與開館年（常見問答：https://www.lym.gov.tw/ch/audience-service/faq/ ）。`,`https://www.lym.gov.tw/ch/about/architectural/`],[`tshs`,`紅毛城`,`新北市立淡水古蹟博物館`,$,`紅毛城的重建年代與用途（歷史沿革：https://www.tshs.ntpc.gov.tw/xmdoc/cont?xsmsid=0K268371586810113165&sid=0K268556877794449499 ）。`,`https://www.tshs.ntpc.gov.tw/xmdoc/cont?xsmsid=0G245655848901208901&sid=0I092411356795852419`],[`boch`,`國家文化資產網：鹿港龍山寺`,`文化部文化資產局`,$,`鹿港龍山寺的古蹟級別、遷建年代與戲臺藻井。`,`https://nchdb.boch.gov.tw/city/CWH/assets/overview/monument/19831228000005`],[`tour-open`,`觀光多媒體開放資料：北回地標公園（頁名是北回歸線標誌公園及北回二館太空教育館）、八五大樓`,`嘉義縣文化觀光局、高雄市政府觀光局`,Z(`嘉義縣文化觀光局 2026 北回歸線標誌公園及北回二館太空教育館；高雄市政府觀光局 2020 八五大樓`),`北回地標公園的位置與說明；高雄85大樓的樓層數與完工年（https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_397000000a_001052 ）。`,`https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_376500000a_000065`],[`rail`,`臺灣鐵路（新觀音隧道的線段）`,`內政部國土測繪中心`,Z(`內政部國土測繪中心 2026 臺灣鐵路1151110版`),`新觀音隧道：依橋隧名稱欄選出北迴線的線段，簡化約10公尺，符號放在沿線中點。`,`https://data.gov.tw/dataset/73220`],[`gn`,`地名資訊服務網`,`內政部`,$,`過港隧道、前鎮科技產業園區（原高雄加工出口區）、中國鋼鐵的位置。`,`https://gn.moi.gov.tw/GeoNames/geoNameSearch`],[`nlsc-emap`,`臺灣通用電子地圖`,`內政部國土測繪中心`,$,`石岡壩、明潭發電廠（地面廠區，地下廠房不在這裡）、大潭發電廠、中科臺中園區、南科臺南園區、圓林園滯洪池的位置：由圖上標註讀出，誤差約數十到數百公尺。大潮州人工湖：圖上沒有名稱，依水利署南區水資源分署的範圍圖辨認，取最大一池的水面中央。永安液化天然氣廠：取圖上陸地廠區的中央。`,`https://maps.nlsc.gov.tw/`],[`twport-tunnel`,`過港隧道簡介`,`臺灣港務股份有限公司高雄港務分公司`,$,`過港隧道的沉埋管數與通車年。`,`https://tunnel2.twport.com.tw/%E9%81%8E%E6%B8%AF%E9%9A%A7%E9%81%93%E7%B0%A1%E4%BB%8B`],[`archives`,`檔案樂活情報：過港隧道、關渡大橋`,`國家發展委員會檔案管理局`,$,`過港隧道與關渡大橋的興建經過、長度與通車年（關渡大橋：https://www.archives.gov.tw/tw/arctw/336-8855.html ）。`,`https://www.archives.gov.tw/tw/arctw/69-1730.html`],[`fw-zhongliao`,`中寮隧道段改善工程`,`交通部高速公路局南區養護工程分局`,$,`中寮隧道的地形、斷層與改善工程（完工年：https://www.freeway.gov.tw/seo/Publish.aspx?cnid=3836 ）。`,`https://www.freeway.gov.tw/Southernarchives/publish.aspx?NID=3332&P=12893`],[`gsmma-fault`,`臺灣活動斷層：活動斷層分布圖`,`經濟部地質調查及礦業管理中心`,$,`中寮隧道說明卡：旗山斷層是活動斷層（36條活動斷層名單之一；名單裡沒有龍船斷層）。`,`https://fault.gsmma.gov.tw/About/fault_map`],[`cyhg-rename`,`北回地標公園與展館更名的公告`,`嘉義縣東石鄉公所`,$,`北回地標公園說明卡的園區名稱：「太陽館園區」更名為「北回地標公園」、「北回歸線太陽館」更名為「北回歸線第六代地標」。`,`https://dongshih.cyhg.gov.tw/News_Content.aspx?n=865&s=1327632`],[`president`,`新聞：北迴鐵路雙軌化`,`總統府`,$,`新觀音隧道的長度與興建背景。`,`https://www.president.gov.tw/NEWS/7349`],[`nanfangao`,`南方澳大橋的位置、斷橋與重建`,`宜蘭縣政府、交通部公路局、行政院`,$,`南方澳大橋的位置與說明（通車：https://www.thb.gov.tw/News_Content.aspx?n=87&s=206708 ；橋梁檢查：https://www.ey.gov.tw/Page/9277F759E41CCD91/6a54da96-aa39-43d5-a62f-d129796c3a50 ）。`,`https://travel.yilan.gov.tw/zh-tw/attraction/17/`],[`ia2`,`曹公圳、瑠公圳、桃園大圳、烏山嶺引水隧道`,`農業部農田水利署`,$,`圳道起點或取水口的位置、開鑿經過與用途（曹公圳基本資訊：https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=24 ；瑠公圳沿革：https://www.ialgo.nat.gov.tw/about/Articles?a=10853 ；瑠公圳：https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=1 、https://www.ia.gov.tw/fun/articles?a=1943 ；桃園大圳：https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=441&p=3&listid=109 、https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=4 ；烏山嶺引水隧道：https://www.ia.gov.tw/zh-TW/about/EngineeringContent?a=95&id=15&sdate=&edate=&q=&p=3&listid=95 、https://www.ia.gov.tw/zh-TW/fun/ShuizhenContent?a=100&id=23 ）。`,`https://www.ia.gov.tw/zh-TW/media/StoryContent?a=109&id=430&p=2&listid=109`],[`yuanlinyuan`,`圓林園滯洪池`,`彰化縣政府、總統府`,$,`圓林園滯洪池的所在地、完工年、面積與用途（總統府：https://www.president.gov.tw/News/23487 ）。`,`https://water.chcg.gov.tw/03bulletin/bulletin02_con.aspx?bull_id=265903`],[`dachaozhou`,`大潮州人工湖（大潮州地下水補注湖）`,`經濟部地質調查及礦業管理中心、經濟部水利署南區水資源分署`,$,`大潮州人工湖的作用與引水來源；工程名稱與範圍（https://www.wra.gov.tw/wrasb/cp.aspx?n=31384 ）。`,`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=205908&ctNode=1407&mp=6`],[`erfeng`,`二峰圳`,`文化部、屏東縣來義鄉公所、環境部`,$,`二峰圳的位置、完工年、取水方式與文化景觀登錄（來義鄉公所：https://www.pthg.gov.tw/laiyi/cp.aspx?n=FBECAC8C210F8DD2 ；環境部：https://neecs.moenv.gov.tw/Home/PlaceQryView?id=716c9797-bfed-4a53-acca-6fe4b40583a8 ）。`,`https://tcmb.culture.tw/zh-tw/detail?indexCode=BOCH_CountryCulture_31&id=20080103000003`],[`shigang`,`石岡壩`,`經濟部水利署中區水資源分署`,$,`石岡壩的位置、用途與九二一地震受損情形（主要設施：https://web.wra.gov.tw/shingang/cp.aspx?n=8747 ；921的震撼：https://web.wra.gov.tw/shingang/cp.aspx?n=8755 ）。`,`https://web.wra.gov.tw/shingang/cp.aspx?n=8743`],[`taipower2`,`大潭發電廠、離岸風電一期`,`台灣電力股份有限公司`,$,`大潭發電廠的燃料與興建目的；台電離岸風電一期的位置、座數與完工年（https://service.taipower.com.tw/csr/news/kZ/detail ）。`,`https://www.taipower.com.tw/2289/2558/2387/10647/`],[`navy-wind2`,`航船布告（民國111年第199號、113年第145號）`,`海軍大氣海洋局`,$,`台電離岸風電一期、大彰化風場的位置：取風場區域的中心（大彰化：https://navy.mnd.gov.tw/Files/Other/24-145(%E6%B0%91).pdf ）。不可用於航海。`,`https://navy.mnd.gov.tw/Files/Other/22-199(%E6%B0%91).pdf`],[`navy-wind3`,`航船布告（民國109年第65號、110年第97號、114年第68號與第101號、115年第199號）`,`海軍大氣海洋局`,$,`風場的位置。中能、允能：風機座標的平均（中能：https://navy.mnd.gov.tw/Files/Others/25-68(%E6%B0%91).pdf ；允能：https://navy.mnd.gov.tw/Files/Others/25-101(%E6%B0%91).pdf ）。大彰化第二階段：西北風場42座風機座標的平均（https://navy.mnd.gov.tw/Files/Others/26-199(%E6%B0%91-%E5%90%AB%E9%99%84%E4%BB%B6)-1151211%E4%BF%AE%E6%AD%A3.pdf ）。海能沒有完工布告，取109年風機安裝作業範圍的中心；彰芳暨西島沒有完工布告，取110年海上工程範圍的中心，去掉海纜段（https://navy.mnd.gov.tw/Files/Others/21-97(%E6%B0%91).pdf ）。不可用於航海。`,`https://navy.mnd.gov.tw/Files/Others/20-65(%E6%B0%91).pdf`],[`miaoli-haineng`,`新聞〈總統、縣長啟用離岸風電第二階段首座完工海能風場〉`,`苗栗縣政府`,$,`海能風場的所在海域與離岸距離。`,`https://www.miaoli.gov.tw/News_Content2.aspx?n=285&s=657726`],[`cfxd`,`離岸風場介紹`,`彰芳暨西島離岸風場`,$,`彰芳暨西島風場的所在海域。`,`https://www.cfxd.com.tw/offshore_detall.php?lang=tw&idx=20`],[`csc-zhongneng`,`中能發電股份有限公司`,`中國鋼鐵股份有限公司`,$,`中能風場的所在海域、離岸距離與開發者。`,`https://www.csc.com.tw/csc/gc/gro_ser_p5.html`],[`ly-wind`,`114年底風力發電累計裝置容量低於規劃目標（引用能源署統計表）`,`立法院`,$,`允能風場分兩期興建。`,`https://www.ly.gov.tw/Pages/Detail.aspx?nodeid=56678&pid=264106`],[`changhua2`,`大彰化西南第二階段及西北離岸風場完工`,`行政院`,$,`大彰化風場第二階段的座數、裝置容量與完工時間。`,`https://www.ey.gov.tw/Page/9277F759E41CCD91/3b4f755e-87c7-4255-b5b6-e79162d5795f`],[`yuanshanzi`,`員山子分洪道`,`行政院、經濟部水利署第十河川分署`,$,`位置取行政院行程頁所列「員山子分洪管理中心」的座標，不是進水口；分洪的目的、隧道長度與完工年（https://www.wra.gov.tw/wra10/cp.aspx?n=32138 ）。`,`https://www.ey.gov.tw/Page/98C9B1D4B4F70B85?page=1&T=3&SD=20230902&ED=20230902&K=`],[`yantian`,`臺南鹽田太陽光電場`,`行政院、臺南市政府`,$,`位置取行政院行程頁所列啟用典禮地點（將軍區南30鄉道），不是場區中心；所在行政區、土地與裝置容量（https://www.tainan.gov.tw/News_Content.aspx?n=13370&s=7755003 ）。`,`https://www.ey.gov.tw/Page/278197D37F0FCDA?page=1&T=1&SD=20210331&ED=20210331`],[`changhua-uav`,`遙控無人機禁止或限制飛航區域公告附件（民國114年6月20日）`,`彰化縣政府`,$,`彰濱太陽光電場的位置：取公告「彰222」各角點圍成範圍的中心，不是大門。只取中心點，不畫範圍。`,`https://www.changhua.gov.tw/Upload/RowView/%E3%80%8C%E5%BD%B0%E5%8C%96%E7%B8%A3%E9%81%99%E6%8E%A7%E7%84%A1%E4%BA%BA%E6%A9%9F%E9%A3%9B%E8%88%AA%E6%B4%BB%E5%8B%95%E4%B9%8B%E5%8D%80%E5%9F%9F%E3%80%81%E6%99%82%E9%96%93%E5%8F%8A%E5%85%B6%E4%BB%96%E7%AE%A1%E7%90%86%E4%BA%8B%E9%A0%85%E3%80%8D1140620%E5%85%AC%E5%91%8A%E9%99%84%E4%BB%B6.xlsx`],[`zhangbin`,`彰濱太陽光電場`,`行政院、經濟部能源署再生能源資訊網`,$,`彰濱太陽光電場的裝置容量、併聯時間與所在工業區（所在工業區：https://ea02.moeaea.gov.tw/d0308/news/more.aspx?cid=198&id=2546 ）。`,`https://www.ey.gov.tw/achievement/212C54ECAD28A29E`],[`yongan`,`永安液化天然氣廠`,`台灣中油股份有限公司、高雄市政府`,$,`完成年、用途與冷排水養殖（高雄畫刊：https://takao.kcg.gov.tw/article/338 ）。位置另以高雄市政府遙控無人機禁航公告「高32」的範圍核對，公告範圍含外海港區，不畫出（https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/288/relfile/66837/300320/96e9d285-c7b7-4aff-b3b0-ed25555a3bf0.pdf ）。`,`https://ws.cpc.com.tw/cpcannual/2025/files/basic-html/page20.html`],[`ctsp`,`中部科學園區：園區簡介、設立沿革`,`國家科學及技術委員會中部科學園區管理局`,$,`中科臺中園區的位置與產業（設立沿革：https://www.ctsp.gov.tw/chinese/03-Intro/01-develop.aspx?v=1&fr=1028&no=1029 ）。`,`https://www.ctsp.gov.tw/chinese/03-Intro/02-intro.aspx?v=1&fr=1028&no=1030`],[`stsp`,`南部科學園區：常見問答`,`國家科學及技術委員會南部科學園區管理局`,$,`南科臺南園區的位置與產業。`,`https://renoir.stsp.gov.tw/web/WEB/Jsp/Page/cindex.jsp?frontTarget=DEFAULT&thisRootID=94&PageNbr=2`],[`bip`,`前鎮科技產業園區、創設沿革`,`經濟部產業園區管理局`,$,`前鎮科技產業園區的位置、設立年與名稱（創設沿革：https://www.bip.gov.tw/CP/5784 ）。`,`https://land.bip.gov.tw/supply/Environ/Show?ParkID=E03`],[`steel`,`大煉鋼廠、製造流程`,`國軍退除役官兵輔導委員會、中國鋼鐵股份有限公司`,$,`中國鋼鐵的興建背景、廠區與原料（https://lov.vac.gov.tw/zh-tw/pioneer_c_4_108.htm?1= ；製造流程：https://www.csc.com.tw/csc/pd/pd.html ；石灰石的處理：https://www.csc.com.tw/csc/esg/env/env4_2.html ）。`,`https://lov.vac.gov.tw/zh-tw/story_c_4_9_11.htm?1=`],[`npm`,`國立故宮博物院：院史、南部院區`,`國立故宮博物院`,$,`故宮博物院與故宮南院的開館年、建築與設立目的（南部院區：https://south.npm.gov.tw/AboutUs/Info.htm ；南院開館十周年新聞：https://www.npm.gov.tw/News-Content.aspx?sno=04014090&l=1&idstr=MDMwMDAwOTY= ）。`,`https://www.npm.gov.tw/Articles.aspx?sno=03012533&l=1`],[`lm-tad`,`臺灣地標第二批：各景點的介紹頁`,`交通部觀光署`,$,`各處的所在鄉鎮、位置與部分說明（二沙灣砲臺（海門天險）：https://www.taiwan.net.tw/m1.aspx?sNo=0001105&id=205 ；總統府：https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=137 ；臺北龍山寺：https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=93 ；陽明山溫泉區_小油坑：https://www.taiwan.net.tw/m1.aspx?sno=0001090&id=a12-00251 ；陽明山國家公園：https://www.taiwan.net.tw/m1.aspx?sNo=0001090&id=738 ；野柳地質公園：https://www.taiwan.net.tw/m1.aspx?sNo=0001091&id=2890 ；三貂角燈塔：https://www.taiwan.net.tw/m1.aspx?sNo=0001091&id=A12-00202 ；石門水庫：https://www.taiwan.net.tw/m1.aspx?sNo=0001107&id=2540 ；大溪老街：https://www.taiwan.net.tw/m1.aspx?sNo=0001107&id=2488 ；竹塹城迎曦門：https://www.taiwan.net.tw/m1.aspx?sNo=0001109&id=C100_408 ；內灣風景區：https://www.taiwan.net.tw/m1.aspx?sNo=0001108&id=10387 ；勝興車站：https://www.taiwan.net.tw/m1.aspx?sNo=0001110&id=C100_341 ；龍騰斷橋：https://www.taiwan.net.tw/m1.aspx?sNo=0001110&id=C100_342 ；高美濕地：https://www.taiwan.net.tw/m1.aspx?sNo=0001112&id=R117 ；霧峰林家宮保第園區：https://www.taiwan.net.tw/m1.aspx?sNo=0001112&id=A12-00640 ；扇形車庫：https://www.taiwan.net.tw/m1.aspx?sNo=0001113&id=A12-00401 ；八卦山大佛風景區：https://www.taiwan.net.tw/m1.aspx?id=2154&sNo=0001113 ；臺灣地理中心碑：https://www.taiwan.net.tw/m1.aspx?sNo=0001114&id=644 ；日月潭國家風景區－向山遊客中心：https://www.taiwan.net.tw/m1.aspx?id=412&sNo=0001114 ；集集火車站：https://www.taiwan.net.tw/m1.aspx?sNo=0001114&id=C100_250 ；北港朝天宮：https://www.taiwan.net.tw/m1.aspx?sNo=0001115&id=2249 ；阿里山林業村暨檜意森活村：https://www.taiwan.net.tw/m1.aspx?sNo=0001117&id=A12-00445 ；阿里山國家森林遊樂區：https://www.taiwan.net.tw/m1.aspx?sNo=0001116&id=10949 ；奮起湖風景區：https://www.taiwan.net.tw/m1.aspx?sNo=0001116&id=C100_437 ；安平古堡：https://www.taiwan.net.tw/m1.aspx?sNo=0001119&id=147 ；赤崁樓：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=10889 ；臺南孔廟：https://www.taiwan.net.tw/m1.aspx?sNo=0001119&id=9638 ；打狗英國領事館文化園區：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=440 ；田寮月世界：https://taiwan.net.tw/m1.aspx?sNo=0001121&id=631 ；恆春古城：https://www.taiwan.net.tw/m1.aspx?sNo=0001122&id=2112 ；小琉球：https://www.taiwan.net.tw/m1.aspx?id=2344&sNo=0001122 ；龜山島：https://www.taiwan.net.tw/m1.aspx?sNo=0001106&id=c100_164 ；蘇澳冷泉：https://www.taiwan.net.tw/m1.aspx?sNo=0001106&id=612 ；太魯閣國家公園－太魯閣遊客中心：https://www.taiwan.net.tw/m1.aspx?sNo=0001124&id=R43 ；清水斷崖：https://www.taiwan.net.tw/m1.aspx?sno=0001124&id=2228 ；國立臺灣史前文化博物館－卑南遺址公園：https://www.taiwan.net.tw/m1.aspx?sNo=0001016&id=9576 ；三仙台：https://www.taiwan.net.tw/m1.aspx?sNo=0001123&id=745 ；澎湖天后宮：https://www.taiwan.net.tw/m1.aspx?sNo=0001125&id=2140 ；雙心石滬：https://www.taiwan.net.tw/m1.aspx?sNo=0001125&id=A12-00278 ；莒光樓：https://www.taiwan.net.tw/m1.aspx?sNo=0001126&id=C100_224 ；東引島燈塔：https://www.taiwan.net.tw/m1.aspx?sNo=0001127&id=A12-00213 ）。`,`https://www.taiwan.net.tw/m1.aspx?sNo=0001105&id=635`],[`lm-boch`,`國家文化資產網：古蹟、歷史建築、考古遺址與文化景觀`,`文化部文化資產局`,$,`創建與完工年代、用途、建築特色；金廣福公館、檜意森活村、恆春古城的位置（恆春古城座標：https://cloud.culture.tw/frontsite/trans/emapOpenDataAction.do?method=exportEmapJson&typeId=A ；艋舺龍山寺：https://nchdb.boch.gov.tw/assets/overview/monument/20181206000001 ；竹塹城迎曦門：https://nchdb.boch.gov.tw/assets/overview/monument/19850819000054 ；金廣福公館：https://nchdb.boch.gov.tw/assets/overview/monument/19831228000003 ；勝興火車站：https://nchdb.boch.gov.tw/assets/overview/monument/19990416000001 ；魚藤坪斷橋：https://nchdb.boch.gov.tw/assets/overview/monument/20031125000001 ；霧峰林家：https://nchdb.boch.gov.tw/assets/overview/monument/19851127000001 ；彰化扇形車庫：https://nchdb.boch.gov.tw/assets/overview/monument/20220804000001 ；彰化八卦山大佛：http://nchdb.boch.gov.tw/assets/advanceSearch/historicalBuilding/20201221000001 ；集集火車站：http://nchdb.boch.gov.tw/assets/advanceSearch/historicalBuilding/20041221000003 ；歷史建築嘉義市共和路與北門街林管處國有宿眷舍：https://nchdb.boch.gov.tw/assets/advanceSearch/historicalBuilding/20051026000003 ；熱蘭遮堡遺構：https://nchdb.boch.gov.tw/assets/overview/monument/20230901000001 ；赤嵌樓：https://nchdb.boch.gov.tw/assets/overview/monument/19831228000008 ；臺南孔子廟：https://nchdb.boch.gov.tw/assets/overview/monument/19831228000007 ；打狗英國領事館及官邸：https://nchdb.boch.gov.tw/assets/overview/monument/20190223000001 ；恆春古城：https://nchdb.boch.gov.tw/assets/overview/monument/19850819000085 ；卑南考古遺址：http://nchdb.boch.gov.tw/assets/advanceSearch/archaeologicalSite/20060501000006 ；澎湖天后宮：https://nchdb.boch.gov.tw/assets/overview/monument/19831228000013 ；七美雙心石滬：http://nchdb.boch.gov.tw/assets/advanceSearch/culturalLandscape/20061027000001 ；莒光樓：https://nchdb.boch.gov.tw/assets/overview/monument/20060613000004 ；東湧燈塔：https://nchdb.boch.gov.tw/assets/overview/monument/20160601000001 ）。`,`https://nchdb.boch.gov.tw/assets/overview/monument/19831228000001`],[`lm-forest`,`地景保育網、臺灣山林悠遊網`,`農業部林業及自然保育署`,$,`女王頭、田寮月世界、蘇澳冷泉、清水斷崖、阿里山、奮起湖的說明（阿里山國家森林遊樂區：https://recreation.forest.gov.tw/forest/ra?typ_id=0500001 ；奮起湖步道：https://recreation.forest.gov.tw/Trail/RT?tr_id=099&typ=1 ；月世界：https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=44 ；蘇澳冷泉：https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=314 ；清水斷崖：https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=306 ）。`,`https://landscape.forest.gov.tw/Front/LandscapeNews/communication/Periodicals.aspx?id=7KShBTi6PLM%3D&Cn=53&Sn=422`],[`lm-moa`,`檜意森活村`,`農業部`,$,`園區裡建築的棟數。`,`https://www.moa.gov.tw/ws.php?id=2446105`],[`lm-president`,`總統府建築`,`總統府`,$,`完工年與成為總統府的時間。`,`https://www.president.gov.tw/Page/45`],[`lm-north`,`和平島的地形與岩石`,`交通部觀光署北海岸及觀音山國家風景區管理處、和平島公園`,$,`和平島地質公園的海蝕地形、豆腐岩的成因（小島工的地質分享：島的石頭：https://www.hpigeopark.org/single-post/%E5%B0%8F%E5%B3%B6%E5%B7%A5%E7%9A%84%E5%9C%B0%E8%B3%AA%E5%88%86%E4%BA%AB-%E5%B3%B6%E7%9A%84%E7%9F%B3%E9%A0%AD ）。`,`https://www.northguan-nsa.gov.tw/user/article.aspx?Lang=1&SNo=04005328`],[`lm-volcano`,`小油坑、火山活動`,`臺北市政府觀光傳播局、國立自然科學博物館`,$,`小油坑的景觀與後火山作用（火山活動：https://libknowledge.nmns.edu.tw/nmns/upload/lib/000003905/209000c/314-5.pdf ）。`,`https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_379000000a_000010`],[`lm-mpb`,`燈塔資訊：三貂角燈塔`,`交通部航港局`,$,`位置特色、啟用與開放參觀的年份。`,`https://www.motcmpb.gov.tw/Lighthouse/Detail/358b3a83-0aad-4b41-8258-394ac1fab10e?SiteId=1&NodeId=50091`],[`lm-daxi`,`大溪老街`,`桃園市大溪區公所`,$,`河港、轉運的貨物與商店數。`,`https://www.daxi.tycg.gov.tw/cp.aspx?n=7518`],[`lm-neiwan`,`檔案樂活情報：內灣線`,`國家發展委員會檔案管理局`,$,`內灣線的通車年與運送的物資。`,`https://www.archives.gov.tw/tw/arctw/69-1898.html`],[`lm-gaomei`,`高美重要濕地（國家級）保育利用計畫`,`臺中市政府農業局`,$,`底棲生物與候鳥。`,`https://www.agriculture.taichung.gov.tw/media/729843/%E9%AB%98%E7%BE%8E%E9%87%8D%E8%A6%81%E6%BF%95%E5%9C%B0-%E5%9C%8B%E5%AE%B6%E7%B4%9A-%E4%BF%9D%E8%82%B2%E5%88%A9%E7%94%A8%E8%A8%88%E7%95%AB.pdf`],[`lm-center`,`臺灣地理中心碑與埔里的三角原點`,`交通部觀光署日月潭國家風景區管理處、中央研究院人社中心`,$,`石階、山頂的測量原點與它的用途（埔里虎子山一等天文三角原點標誌之沿革：https://gis.rchss.sinica.edu.tw/mapclub_20250630/ ）。`,`https://www.sunmoonlake.gov.tw/attractions/Attractions?A=20&Id=128&R=10008020&P=1`],[`lm-beigang`,`臺灣宗教文化地圖：北港朝天宮`,`內政部`,$,`沿革、分靈與香客。`,`https://taiwangods.moi.gov.tw/html/landscape/1_0011.aspx?i=57`],[`lm-fenqihu`,`便當王國奮起湖`,`嘉義縣教育網路中心`,$,`舊名的由來。`,`https://alishan.cyc.edu.tw/1996/alishan/html/als-5-3.htm`],[`lm-sanxiantai`,`三仙台`,`交通部觀光署東部海岸國家風景區管理處`,$,`離岸島的成因與岩石。`,`https://www.eastcoast-nsa.gov.tw/zh-tw/attractions/detail/41/`],[`lm-years`,`太平雲梯開幕、鵝鑾鼻燈塔動工`,`嘉義縣政府、內政部國家公園署`,$,`太平雲梯的啟用年、鵝鑾鼻燈塔的動工年（鵝鑾鼻燈塔：https://www.taiwan.nps.gov.tw/home/zh-tw/quarterly/7958/7364.html ）。`,`https://news.cyhg.gov.tw/News_Content.aspx?n=422&s=169943`]].map(([e,t,n,r,i,a])=>({id:`tw-work-${e}`,kind:`data`,name:t,provider:n,license:r,processing:i,url:a})),Mh=[[`rb`,`台灣高鐵、南迴鐵路電氣化`,`交通部鐵道局`,`高鐵的長度、車站、通車年與功能，臺鐵的功能；南迴線的起訖、長度與電氣化（南迴：https://www.rb.gov.tw/zh-TW/main/main_28/20250505_152320/20251104_134001/20250505_155256/ ）。`,`https://www.rb.gov.tw/zh-TW/main/main_28/20250505_152320/20251104_134001/20250505_180533/`],[`ey`,`國情簡介〈南北高速鐵路〉〈國道高速公路〉`,`行政院`,`高鐵的起訖站；國道1號的主線長度（國道高速公路一覽表：https://www.ey.gov.tw/state/A44E5E33CDA7E738/738c0735-9a67-4bb8-a7da-5a9b0e956461 ）。`,`https://www.ey.gov.tw/state/A44E5E33CDA7E738/5930b373-fd7d-4d8f-87e8-7f6ff15c67a7`],[`tcmb`,`國家文化記憶庫：新竹火車站、南迴線正式營運`,`文化部`,`縱貫線的通車年；日治時期完成的鐵路、南迴線的路線與通車典禮（南迴線：https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Object&id=684710 ）。`,`https://tcmb.culture.tw/zh-tw/detail?indexCode=BOCH_CountryCulture_11&id=19980623000001`],[`archives`,`檔案局專欄：臺灣鐵道線路圖、北迴鐵路`,`國家發展委員會檔案管理局`,`縱貫線的南端；北迴線的起訖、工程與影響（北迴鐵路：https://www.archives.gov.tw/tw/arctw/69-1880.html ）。`,`https://www.archives.gov.tw/tw/arctw/69-2011.html`],[`tra`,`大事紀`,`國營臺灣鐵路股份有限公司`,`北迴線的通車年、南迴線的正式營運年。`,`https://www.railway.gov.tw/tra-tip-web/adr/about-timeline?selectIndex=17`],[`freeway`,`國道1號、3號、5號的里程、歷史專區與大事紀`,`交通部高速公路局`,`三條國道的起訖、長度、通車年、興建目的與路線特色，雪山隧道的長度與縮短的車程（里程一覽表：https://www.freeway.gov.tw/Publish.aspx?cnid=1906&p=4617 ；組織與職掌：https://www.freeway.gov.tw/Publish.aspx?cnid=540 ；從第一代國道到第三代國道：https://www.freeway.gov.tw/Publish.aspx?cnid=3005 ；大事紀：https://www.freeway.gov.tw/Publish.aspx?cnid=2989 ；國道5號：https://www.freeway.gov.tw/Publish.aspx?cnid=3009&p=8919 、https://www.freeway.gov.tw/Publish.aspx?cnid=610&p=119 、https://www.freeway.gov.tw/Publish.aspx?cnid=610&p=120 ；《國道視窗》2026年8月：https://www.freeway.gov.tw/Upload/Html/202684349/files/basic-html/page12.html ）。`,`https://www.freeway.gov.tw/Publish.aspx?cnid=3007&p=8918`]].map(([e,t,n,r,i])=>({id:`tw-route-${e}`,kind:`data`,name:`交通路線說明卡：${t}`,provider:n,license:$,processing:r,url:i})),Nh=[...Bp.map(([e,t,n,r,i,a])=>({id:`world-lm-${e}`,kind:`data`,name:`地標景點：${t}`,provider:n,license:`${r.some(e=>e.includes(`unesco.org`))||a.includes(`unesco.org`)?`© UNESCO 的內容為 CC BY-SA 3.0 IGO。`:``}${a.includes(`openstreetmap.org`)?`位置：© OpenStreetMap contributors，ODbL 1.0。`:``}${Q}`,processing:`說明卡的事實${r.length>1?`（另見 ${r.slice(1).join(` 、`)} ）`:``}；${a.includes(`openstreetmap.org`)?`座標依開放街圖與影像判讀（${a} ）`:`位置取自${i}（${a} ）`}，是代表點，不是範圍。`,url:r[0]})),{id:`world-lm-shared`,kind:`data`,name:`地標景點：沿用站上原有說明卡的${Vp.length}處`,provider:`同原圖層`,license:`同原圖層的條目。`,processing:`${Vp.join(`、`)}：位置與說明都沿用本站原有的圖層，出處見各圖層的條目（山、湖、運河與地形標點在地形主題，火山在板塊主題，臺灣的地標與工程在人文主題）。`,url:``}],Ph=[...Ip.map(([e,t,n,r,i,a])=>({id:`terrain-point-${e}`,kind:`data`,name:`重要地形、水文與設施：${t}`,provider:n,license:`${[...r,a].some(e=>e.includes(`unesco.org`))?`© UNESCO 的內容為 CC BY-SA 3.0 IGO。`:``}${a.includes(`wikidata.org`)?`Wikidata 為 CC0 1.0。`:``}${Q}`,processing:`說明卡的事實${r.length>1?`（另見 ${r.slice(1).join(` 、`)} ）`:``}；位置取自${i}（${a} ），是代表點，不是範圍。`,url:r[0]})),{id:`terrain-point-shared`,kind:`data`,name:`重要地形、水文與設施：沿用站上原有說明卡的${Lp.length}處`,provider:`同原說明卡`,license:`同原說明卡的條目。`,processing:`${Lp.join(`、`)}：位置與說明都沿用本站原有的說明卡，出處見地標景點與地形主題的條目。`,url:``}],Fh=Hp.map(e=>({id:`city-src-${e.id}`,kind:`data`,name:`城市說明句：${e.title}`,provider:e.orgs.join(`；`),providerSummary:`共${e.orgs.length}個機關`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`世界城市說明卡裡的位置、歷史、人口與產業等事實，用在${e.cities}座城市（引用${e.hosts}個網站）；文字由本站改寫。`,url:``})),Ih=`https://eduforeveryone123.wixsite.com/flippinggeography/blog`,Lh=`經原作者同意授權引用（須標出處）`,Rh=`${Lh}。此部分不在本教具的 CC 授權範圍內，請勿另行轉載。`,zh=[{id:`famous-quakes-check-tangshan-mwr`,quake:`tangshan1976`,kind:`data`,name:`著名地震（世界）：〈我國發生過的地震之最〉`,provider:`中國水利部`,license:`只取事實並註明出處，圖文不複製`,processing:`唐山大地震的規模7.8。`,url:`http://gjkj.mwr.gov.cn/rdzt/2242/2244/202209/t20220903_1372616.html`},{id:`famous-quakes-check-tangshan-caltech`,quake:`tangshan1976`,kind:`data`,name:`著名地震（世界）：Butler, Stewart, Kanamori〈The July 27, 1976 Tangshan, China earthquake—A complex sequence of intraplate events〉`,provider:`加州理工學院論文典藏（CaltechAUTHORS）`,license:`只取事實並註明出處，圖文不複製`,processing:`唐山大地震屬於板塊內部的地震，斷層水平錯動。`,url:`https://authors.library.caltech.edu/48410/`},{id:`famous-quakes-check-tangshan-nilim`,quake:`tangshan1976`,kind:`data`,name:`著名地震（世界）：國總研資料第535號第7章〈中國的耐震設計基準〉（中国の耐震設計基準）`,provider:`日本國土技術政策總合研究所、建築研究所`,license:`只取事實並註明出處，圖文不複製`,processing:`1978年中國依唐山大地震的經驗修改建築耐震規範。`,url:`https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0535pdf/ks053510.pdf`},{id:`famous-quakes-check-mexico-beck-hall`,quake:`mexico1985`,kind:`data`,name:`著名地震（世界）：Beck、Hall（1986）〈Factors contributing to the catastrophe in Mexico City during the earthquake of September 19, 1985〉，《Geophysical Research Letters》13(6)，593–596`,provider:`James L. Beck、John F. Hall；全文讀自 earthjay.com 的副本`,license:`只取事實並註明出處，圖文不複製`,processing:`科克斯板塊隱沒到北美板塊下方；墨西哥市古湖泊的軟泥把搖晃放大。`,url:`https://doi.org/10.1029/GL013i006p00593`},{id:`famous-quakes-check-mexico-cndh`,quake:`mexico1985`,kind:`data`,name:`著名地震（世界）：〈Conmemoración de los sismos de 1985, 2017 y 2022〉`,provider:`墨西哥國家人權委員會（CNDH）`,license:`只取事實並註明出處，圖文不複製`,processing:`1985年墨西哥大地震後，墨西哥市大幅修改建築規範。`,url:`https://www.cndh.org.mx/sites/default/files/documentos/2025-09/FRN_SEP_19.pdf`},{id:`famous-quakes-check-wenchuan-ndrc`,quake:`wenchuan2008`,kind:`data`,name:`著名地震（世界）：國務院〈汶川地震災後恢復重建總體規劃〉（國發〔2008〕31號）`,provider:`中國國家發展和改革委員會網站`,license:`只取事實並註明出處，圖文不複製`,processing:`汶川大地震的規模8.0。`,url:`https://www.ndrc.gov.cn/xxgk/zcfb/qt/200809/t20080924_967737.html`},{id:`famous-quakes-check-wenchuan-mee`,quake:`wenchuan2008`,kind:`data`,name:`著名地震（世界）：國務院〈汶川地震災後恢復重建總體規劃〉（同一份文件，另一個網站的版本）`,provider:`中國生態環境部網站`,license:`只取事實並註明出處，圖文不複製`,processing:`核對汶川大地震的規模8.0。`,url:`https://www.mee.gov.cn/zcwj/gwywj/201811/t20181129_676461.shtml`},{id:`famous-quakes-check-wenchuan-consulate`,quake:`wenchuan2008`,kind:`data`,name:`著名地震（世界）：〈國務院新聞辦發表《中國的減災行動》白皮書〉（2009-05-12）`,provider:`中國駐紐約總領事館`,license:`只取事實並註明出處，圖文不複製`,processing:`2009年5月12日是中國第一個全國防災減災日。`,url:`https://newyork.china-consulate.gov.cn/xw/200905/t20090512_4235980.htm`},{id:`famous-quakes-check-turkey-springer`,quake:`turkey2023`,kind:`data`,name:`著名地震（世界）：Demir 等（2024）〈Destructive impact of successive high magnitude earthquakes occurred in Türkiye’s Kahramanmaraş on February 6, 2023〉，《Bulletin of Earthquake Engineering》23(3)，893–919`,provider:`Springer`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`災區多數鋼筋混凝土建築建於2000年以前，以及建築倒塌的原因；文字由本站改寫。`,url:`https://doi.org/10.1007/s10518-024-01865-5`}];function Bh(e=St,t=!1){let n=new Set(e.filter(e=>e.verified||t).map(e=>e.id));return zh.filter(e=>n.has(e.quake)).map(({quake:e,...t})=>t)}var Vh=`只取事實並註明出處，圖文不複製`,Hh=`美國政府作品，公有領域（U.S. Public Domain）；本站不使用網頁上的照片`,Uh=[{id:`famous-volc-jma`,hosts:[`data.jma.go.jp`],kind:`data`,name:`著名火山（日本）：〈National Catalogue of the Active Volcanoes in Japan〉（日本活火山總覽，英文版）`,provider:`日本氣象廳（Japan Meteorological Agency，JMA）`,license:`Public Data License (Version 1.0)，與 CC BY 4.0 相容，須註明來源（https://www.jma.go.jp/jma/en/copyright.html ）`,processing:`富士山、櫻島、阿蘇山、雲仙岳的類型、噴發年代與傷亡；文字由本站改寫，不是日本氣象廳製作。`,url:`https://www.data.jma.go.jp/vois/data/filing/souran_eng/souran.htm`},{id:`famous-volc-usgs`,hosts:[`www.usgs.gov`,`pubs.usgs.gov`,`volcanoes.usgs.gov`],kind:`data`,name:`著名火山：各火山頁、《This Dynamic Earth》、《Volcanoes》、Fact Sheet 113-97與115-97`,provider:`USGS Volcano Hazards Program（美國地質調查所火山災害計畫）`,license:Hh,processing:`噴發規模（VEI）、影響、火山類型與熱點的說明；黃石的位置與海拔；聖海倫斯火山的海拔2,539公尺（2009年光達測量，https://www.usgs.gov/volcanoes/mount-st.-helens ）。文字由本站改寫。`,url:`https://pubs.usgs.gov/gip/dynamic/tectonics.html`},{id:`famous-volc-nasa`,hosts:[`nasa.gov`],kind:`data`,name:`著名火山：NASA Earth Observatory 等網頁的文字說明`,provider:`美國國家航空暨太空總署（NASA）`,license:Hh,processing:`噴發年代、破火山口的形成與影響；文字由本站改寫。`,url:`https://science.nasa.gov/earth/earth-observatory/`},{id:`famous-volc-noaa`,hosts:[`ngdc.noaa.gov`,`ncei.noaa.gov`],kind:`data`,name:`著名火山：重大火山噴發資料庫（Significant Volcanic Eruption Database）與歷史事件專文`,provider:`NOAA National Centers for Environmental Information（美國國家環境資訊中心）`,license:Hh,processing:`各次噴發的死亡人數與火山爆發指數；和其他來源不一致時寫各來源都成立的量級。`,url:`https://www.ngdc.noaa.gov/hazel/view/hazards/volcano/event-search`},{id:`famous-volc-nps`,hosts:[`nps.gov`],kind:`data`,name:`著名火山（黃石）：〈Volcano〉`,provider:`美國國家公園管理局（National Park Service）`,license:Hh,processing:`最近一次大規模噴發的年代與破火山口大小（英里換算成公里）。`,url:`https://www.nps.gov/yell/learn/nature/volcano.htm`},{id:`famous-volc-unesco`,hosts:[`whc.unesco.org`],kind:`data`,name:`著名火山：世界遺產名錄（龐貝、埃特納火山、培雷火山、吉力馬札羅國家公園）`,provider:`聯合國教科文組織世界遺產中心（UNESCO World Heritage Centre）`,license:`© UNESCO 的內容為 CC BY-SA 3.0 IGO；本站只取事實，文字由本站改寫，不使用照片`,processing:`噴發年代、影響與地位（培雷火山：https://whc.unesco.org/en/list/1657/ ）。`,url:`https://whc.unesco.org/en/list/`},{id:`famous-volc-sinica`,hosts:[`research.sinica.edu.tw`],kind:`data`,name:`著名火山（大屯火山群）：〈大屯火山群不可怕，可怕來自不懂它〉`,provider:`中央研究院《研之有物》`,license:Vh,processing:`大屯火山群最近一次噴發的年代與認定為活火山的理由。`,url:`https://research.sinica.edu.tw/lin-cheng-horng-tatun-volcano-seismic-wave/`},{id:`famous-volc-gsmma`,hosts:[`twgeoref.gsmma.gov.tw`],kind:`data`,name:`著名火山（龜山島）：〈龜山島：謎樣的活火山〉`,provider:`經濟部地質調查及礦業管理中心，臺灣地質知識服務網`,license:Vh,processing:`龜山島的位置、噴發次數與成因的兩種說法。`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=148205&ctNode=1407&mp=6`},{id:`famous-volc-necoast`,hosts:[`events.necoast-nsa.gov.tw`],kind:`data`,name:`著名火山（龜山島）：〈龜山島登島申請〉`,provider:`交通部觀光署東北角暨宜蘭海岸國家風景區管理處`,license:Vh,processing:`龜山島的海拔。`,url:`https://events.necoast-nsa.gov.tw/coast/Articles.aspx?a=2656`},{id:`famous-volc-lym`,hosts:[`www.lym.gov.tw`],kind:`data`,name:`著名火山（龜山島）：蘭陽博物館電子報`,provider:`宜蘭縣立蘭陽博物館`,license:Vh,processing:`龜山島的海拔。`,url:`https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/138041f0-1180-11ea-8482-2760f1289ae7/`},{id:`famous-volc-phivolcs`,hosts:[`phivolcs.dost.gov.ph`],kind:`data`,name:`著名火山（塔阿爾）：〈Taal Volcano Bulletin 13 January 2020〉`,provider:`菲律賓火山地震研究所（PHIVOLCS）`,license:Vh,processing:`2020年1月的噴發與撤離建議。`,url:`https://www.phivolcs.dost.gov.ph/taal-volcano-bulletin-13-january-2020-8-00-a-m/`},{id:`famous-volc-ingv`,hosts:[`ov.ingv.it`],kind:`data`,name:`著名火山（維蘇威）：〈L’eruzione del 1944〉`,provider:`義大利國家地球物理與火山學研究所（INGV）維蘇威觀測站`,license:Vh,processing:`最近一次噴發的年份。`,url:`https://www.ov.ingv.it/index.php/storia-vesuvio/1944`},{id:`famous-volc-igepn`,hosts:[`igepn.edu.ec`],kind:`data`,name:`著名火山（哥多伯西）：〈Cotopaxi〉`,provider:`厄瓜多國立理工學院地球物理研究所（IG-EPN）`,license:Vh,processing:`海拔、噴發時期、冰河與火山泥流的威脅範圍。`,url:`https://www.igepn.edu.ec/cotopaxi`},{id:`famous-volc-ingv-etna`,hosts:[`ingvvulcani.com`],kind:`data`,name:`著名火山（埃特納）：〈Etna: come varia la quota di un vulcano attivo〉（2024年7月15日）`,provider:`義大利國家地球物理與火山學研究所（INGV）`,license:Vh,processing:`埃特納火山的海拔3,369公尺（2024年7月8日測量；這座火山仍在活動，高度會改變）。`,url:`https://ingvvulcani.com/2024/07/15/etna-come-varia-la-quota-di-un-vulcano-attivo/`},{id:`famous-volc-brgm`,hosts:[`martinique.developpement-durable.gouv.fr`],kind:`data`,name:`著名火山（培雷）：BRGM/RP-61443-FR〈Le cratère sommital et les dômes de la Montagne Pelée〉`,provider:`法國地質礦產調查局（BRGM）`,license:Vh,processing:`培雷火山的海拔1,397公尺。`,url:`https://www.martinique.developpement-durable.gouv.fr/IMG/pdf/Pages_de_Annexe2_Fiches_5f_cle17512e.pdf`},{id:`famous-volc-sgc`,hosts:[`sgc.gov.co`],kind:`data`,name:`著名火山（內瓦多德魯伊斯）：〈Informe de actividad volcánica, segmento norte 2024〉（2024年火山活動報告，北段）`,provider:`哥倫比亞地質調查局（Servicio Geológico Colombiano，SGC）`,license:Vh,processing:`內瓦多德魯伊斯火山的海拔5,321公尺。`,url:`https://www2.sgc.gov.co/Publicaciones/Informes%20tcnicos/Informe_de_actividad_volcanica_segmento_norte_2024.pdf`},{id:`famous-volc-magma`,hosts:[`magma.esdm.go.id`],kind:`data`,name:`著名火山（克拉卡托、麥拉匹）：MAGMA Indonesia 火山活動通報（2026年12月27日、28日）`,provider:`印尼火山與地質災害防治中心（PVMBG）`,license:Vh,processing:`克拉卡托火山的海拔157公尺（量的是「克拉卡托之子」這座火山島），麥拉匹火山的海拔2,968公尺。`,url:`https://magma.esdm.go.id/v1/gunung-api/tingkat-aktivitas`},{id:`famous-volc-hvo`,hosts:[`volcanoes.usgs.gov`],kind:`data`,name:`著名火山（基拉韋亞）：火山活動通報（2026年12月27日）`,provider:`美國地質調查所夏威夷火山觀測所（USGS Hawaiian Volcano Observatory）`,license:Hh,processing:`基拉韋亞火山的海拔1,247公尺。`,url:`https://volcanoes.usgs.gov/hans-public/volcano/hi3`},{id:`famous-volc-ucar`,hosts:[`scied.ucar.edu`],kind:`data`,name:`著名火山（坦博拉）：〈Mount Tambora and the Year Without a Summer〉`,provider:`UCAR Center for Science Education（美國大學大氣研究聯盟）`,license:Vh,processing:`1816年夏天新英格蘭下雪。`,url:`https://scied.ucar.edu/learning-zone/how-climate-works/mount-tambora-and-year-without-summer`}];function Wh(e=xt,t=!1,n=nl()){if(!n)return[];let r=e.filter(e=>e.verified||t).flatMap(e=>e.sources.map(e=>new URL(e.url).hostname));return Uh.filter(e=>e.hosts.some(e=>r.some(t=>t===e||t.endsWith(`.${e}`)))).map(({hosts:e,...t})=>t)}var Gh=[{text:`斷層分成正斷層（張力）、逆斷層（壓力）、平移（橫移）斷層（水平剪力），依中央氣象署的定義；上盤是斷層面上方的岩體，下盤是下方的岩體。`,refs:[{label:`中央氣象署地震測報中心〈地震百問〉11（斷層的種類）`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/11`},{label:`Yeats《Living with Earthquakes in the Pacific Northwest》（LibreTexts，斷層的分類）`,url:`https://geo.libretexts.org/Bookshelves/Seismology/Living_With_Earthquakes_in_The_Pacific_Northwest_(Yeats)/05%3A_Tectonic_Plates_Geologic_Time_and_Earthquakes/5.03%3A_Earthquake_Basics/5.3.03%3A_A_Classification_of_Faults`}]},{text:`地震成因：構造性、火山、衝擊性三類依中央氣象署的分類；陷落地震、誘發地震不在這個分類裡，名稱取自樂詞網，另依文獻補上。`,refs:[{label:`中央氣象署地震測報中心〈地震百問〉9（地震的種類）`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/9`},{label:`中央氣象署地震測報中心〈地震百問〉20（水庫與地震）`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/20`},{label:`USGS〈Can we cause earthquakes?〉`,url:`https://www.usgs.gov/faqs/can-we-cause-earthquakes-there-any-way-prevent-earthquakes`}]},{text:`地震波：P波是縱波、S波是橫波（橫波與縱波見108課綱自然科學領域 Ka-Ⅳ-2）；到達順序、地面的上下與水平震動、震央遠近的差別、預警的時間差、速度與表面波，依中央氣象署〈認識地震波〉；接近地面時的傳播方向依哥倫比亞大學的地震學講義。能不能通過液體依 IRIS 的說明。`,refs:[{label:`中央氣象署數位科普網〈地震的律動哪裡來？認識地震波〉`,url:`https://edu.cwa.gov.tw/PopularScience/kids/ec/ec_9.html`},{label:`Menke（哥倫比亞大學拉蒙特—多爾蒂地球觀測所）地震學講義第17講`,url:`https://www.ldeo.columbia.edu/~menke/www_users_menke/SED23/SED23_Lec17.pdf`},{label:`中央氣象署地震測報中心〈地震百問〉21（地震波的種類）`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/21`},{label:`中央氣象署地震測報中心〈地震百問〉22（搖晃的先後）`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/23`},{label:`IRIS〈Seismic Wave Motions—4 waves animated〉`,url:`https://www.iris.edu/hq/inclass/animation/seismic_wave_motions4_waves_animated`},{label:`USGS〈The Science of Earthquakes〉`,url:`https://www.usgs.gov/programs/earthquake-hazards/science-earthquakes`}]},{text:`震源、震央、依震源深度的四種分類、規模與震度的定義與寫法，依中央氣象署的說明；震度分級表的級數與各級「人的感受」「屋內情形」「屋外情形」照中央氣象署地震震度分級表的文字。`,refs:[{label:`中央氣象署地震測報中心〈地震百問〉13（震源與震央）`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/13`},{label:`中央氣象署地震測報中心〈地震百問〉14（淺層地震與深層地震）`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/14`},{label:`中央氣象署地震測報中心〈地震百問〉25（規模）`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/26`},{label:`中央氣象署地震測報中心〈地震百問〉35（震度與震度分級表）`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/36`}]}],Kh=[{id:`plates-fault-ai`,kind:`reference`,name:`斷層與地震示意圖五張（正斷層、逆斷層、平移斷層、地震波、震源與震央）`,provider:`本網站製作`,license:`本網站製作`,processing:`示意圖，非按比例。圖以 AI 影像生成工具繪製，文字與箭頭由本網站加上；只縮小與裁去空白，沒有改畫。斷層面的角度、錯開的距離、震源的深度與彈簧的形狀都是示意。`,url:``},{id:`fault-quake-facts`,kind:`data`,name:`斷層與地震成因的例子：1983年波拉峰地震、2007年克蘭德爾峽谷煤礦坍塌（USGS 出版品）；水庫誘發地震（中央氣象署〈地震百問〉）`,provider:`美國地質調查所；中央氣象署地震測報中心`,license:`只取事實並註明出處，圖文不複製`,processing:`波拉峰地震是正斷層活動、煤礦坍塌會產生地震紀錄（說明卡不寫這個事件）、大型水庫蓄水後附近地震變多；文字由本站改寫。`,url:`https://pubs.usgs.gov/publication/70272023`},{id:`cwa-intensity-scale`,kind:`data`,name:`交通部中央氣象署地震震度分級表`,provider:`交通部中央氣象署`,license:`政府網站資料開放宣告（須註明出處）`,processing:`說明卡「震度分級表」照原表列出10級的「人的感受」，屋內、屋外情形放在延伸說明；只調整標點與空格，文字未改。`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/36`}],qh=[{text:`地球內部分層：地殼、地函、外地核、內地核的深度依初步參考地球模型（PREM，Dziewonski & Anderson 1981）與中央氣象署；各層的狀態、成分與厚度另依美國地質調查所、美國國家公園署與中央研究院。內地核慢慢長大，依 McCammon 等的論文作者稿。`,refs:[{label:`Dziewonski & Anderson (1981) Preliminary reference Earth model, Phys. Earth Planet. Inter. 25, 297–356`,url:`https://lweb.cfa.harvard.edu/~lzeng/papers/PREM.pdf`},{label:`中央氣象署地震測報中心〈地震百問〉2（地球內部的構造）`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/2`},{label:`USGS〈The Interior of the Earth〉`,url:`https://pubs.usgs.gov/gip/interior/`},{label:`USGS〈Inside the Earth〉`,url:`https://pubs.usgs.gov/gip/dynamic/inside.html`},{label:`美國國家公園署〈Inner Earth Model〉`,url:`https://www.nps.gov/subjects/geology/plate-tectonics-inner-earth-model.htm`},{label:`美國國家公園署〈Evidence of Plate Motions〉（岩石怎麼熔化）`,url:`https://www.nps.gov/subjects/geology/plate-tectonics-evidence-of-plate-motions.htm`},{label:`USGS 出版品目錄：全球地殼厚度統計（一）`,url:`https://pubs.usgs.gov/publication/70242044`},{label:`USGS 出版品目錄：全球地殼厚度統計（二）`,url:`https://pubs.usgs.gov/publication/70210156`},{label:`NOAA 國家海洋局〈glacial adjustment〉（冰層融化後，陸地到今天還在上升）`,url:`https://oceanservice.noaa.gov/facts/glacial-adjustment.html`},{label:`McCammon 等〈Deep Earth Carbon Reactions Through Time and Space〉（作者稿）`,url:`https://par.nsf.gov/servlets/purl/10136606`}]},{text:`岩石圈與軟流圈：依軟硬（物理性質）分層，和依成分分的地殼、地函、地核是兩種分法；岩石圈平均厚度依中央氣象署。`,refs:[{label:`中央氣象署數位科普網〈漂浮的大地—板塊運動〉（岩石圈平均厚度）`,url:`https://pweb.cwa.gov.tw/PopularScience/kids/ec/ec_4.html`},{label:`中央氣象署數位科普網（固態的軟流圈）`,url:`https://edu.cwa.gov.tw/PopularScience/ec/ec_12.html`},{label:`USGS〈What is a tectonic plate?〉`,url:`https://pubs.usgs.gov/gip/dynamic/tectonic.html`},{label:`IRIS〈Exploring the Earth Using Seismology〉`,url:`https://www.iris.edu/hq/inclass/fact-sheet/exploring_earth_using_seismology`},{label:`IRIS〈Layers of the Earth〉`,url:`https://www.iris.edu/hq/inclass/animation/layers_of_the_earth`}]},{text:`板塊為什麼會動：地函對流依中央氣象署，板塊拉力依美國地質調查所，它和洋脊推力的大小比較依 Lithgow-Bertelloni & Richards（1998），洋脊推力（來自中洋脊與兩側海底的高度差）依 Frontiers in Earth Science 的論文；地球內部的熱源依中央氣象署。`,refs:[{label:`中央氣象署數位科普網〈漂浮的大地—板塊運動〉（地函對流）`,url:`https://pweb.cwa.gov.tw/PopularScience/kids/ec/ec_4.html`},{label:`USGS〈Some unanswered questions〉`,url:`https://pubs.usgs.gov/gip/dynamic/unanswered.html`},{label:`Lithgow-Bertelloni & Richards (1998), Reviews of Geophysics`,url:`https://courses.washington.edu/ess502/Lithgow-BertelloniRichards1998RG.pdf`},{label:`Frontiers in Earth Science (2021), 765893`,url:`https://www.frontiersin.org/articles/10.3389/feart.2021.765893/full`},{label:`中央氣象署地震測報中心〈地震百問〉7（地球內部的熱）`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/7`}]},{text:`地磁：外地核的液態鐵鎳流動產生電流與磁場（地球發電機），地磁北極在物理上是 S 極，臺灣的磁偏角，依中央研究院；磁極位置與反轉依美國國家環境資訊中心、美國地質調查所；磁場和大氣層的保護作用依美國太空總署。`,refs:[{label:`中央研究院地球科學研究所 Deschamps 專文`,url:`https://www.sinica.edu.tw/news_content/557/3802`},{label:`USGS〈How does the Earth’s core generate a magnetic field?〉`,url:`https://www.usgs.gov/faqs/how-does-earths-core-generate-magnetic-field`},{label:`USGS〈磁場反轉〉`,url:`https://www.usgs.gov/faqs/it-true-earths-magnetic-field-occasionally-reverses-its-polarity`},{label:`NOAA NCEI〈Wandering of the Geomagnetic Poles〉`,url:`https://www.ncei.noaa.gov/products/wandering-geomagnetic-poles`},{label:`NASA〈Earth’s Magnetosphere: Protecting Our Planet from Harmful Space Energy〉`,url:`https://science.nasa.gov/science-research/earth-science/earths-magnetosphere-protecting-our-planet-from-harmful-space-energy/`},{label:`NOAA NCEI〈地磁常見問題〉`,url:`https://www.ncei.noaa.gov/products/geomagnetism-frequently-asked-questions`}]},{text:`怎麼知道地球內部：S波不能通過液態的外地核、P波進入外地核時變慢並折射，依 IRIS 與美國地質調查所；「莫氏不連續面」的名稱依中央氣象署。`,refs:[{label:`IRIS〈Seismic Shadow Zone: Basic Introduction〉`,url:`https://www.iris.edu/hq/inclass/animation/seismic_shadow_zone_basic_introduction`},{label:`中央氣象署數位科普網（莫氏不連續面）`,url:`https://edu.cwa.gov.tw/PopularScience/ec/ec_14.html`}]}],Jh=[{id:`plates-interior-ai`,kind:`reference`,name:`地球內部示意圖（地球切開圖；板塊拉力、洋脊推力、岩石圈與軟流圈沿用板塊示意圖的底圖）`,provider:`本網站製作`,license:`本網站製作`,processing:`示意圖，非按比例。圖以 AI 影像生成工具繪製，文字、箭頭與磁力線由本網站加上；底圖只縮小，沒有改畫。地殼加厚才看得到；內地核、外地核與地球半徑的比例用 PREM 比對過。對流、液態金屬流動的路線與磁力線都是示意。`,url:``}],Yh={basis:{text:`規模是地震本身的大小，震度是各地感受到的搖晃程度或物體受破壞的程度；震度分十級，依中央氣象署。`,refs:[{label:`中央氣象署〈地震百問〉25. 何謂規模？`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/26`},{label:`中央氣象署〈地震百問〉35. 何謂震度？`,url:`https://scweb.cwa.gov.tw/zh-TW/Guidance/FAQdetail/36`}]},entry:{id:`live-cwa-intensity`,kind:`data`,name:`顯著有感地震報告（E-A0015-001）、小區域有感地震報告（E-A0016-001）`,provider:`交通部中央氣象署`,license:Z(`交通部中央氣象署 2026 顯著有感地震報告、小區域有感地震報告`),processing:`打開「各地震度」時讀取最近幾次地震的規模、深度、震央與各測站震度，網站不存檔；開著時每5分鐘更新。圓點顏色由本站自訂。`,url:`https://opendata.cwa.gov.tw/dataset/all/E-A0015-001`}},Xh=zp([{id:`base`,title:`地球底座`,basis:[{text:`地形底圖以數值高程模型（陸地高程與海底水深的格網資料）依高度分層設色，並加上山體陰影表現起伏。ETOPO 2022 整合各區域與全球的地形、水深與海岸線資料。`,refs:[{label:`NOAA NCEI〈ETOPO Global Relief Model〉`,url:`https://www.ncei.noaa.gov/products/etopo-global-relief-model`}]},{text:`地名譯名以國家教育研究院樂詞網為優先依據，翻轉地理教室圖資用來比對；國名寫法由教師裁定；國界畫法的依據見「人文環境特色」一節。`,refs:[{label:`國家教育研究院樂詞網`,url:`https://terms.naer.edu.tw/`}]},{text:`課程對應：國中地理地Aa-Ⅳ-2 全球海陸分布、地Ab-Ⅳ-1 地形與海岸的分類。`,refs:[Kp]}],entries:[{id:`etopo2022`,kind:`data`,name:`ETOPO 2022 Global Relief Model，60弧秒，冰面（surface）版 v1`,provider:`NOAA National Centers for Environmental Information (NCEI)`,license:`CC0 1.0（NCEI 中繼資料頁寫明 CC0-1.0）`,processing:`「地形」底圖由這份高程資料計算：在原始60弧秒網格上，陸地依高度分層設色、海洋依水深分層藍，加上光源在西北的山體陰影（陸地垂直誇大14倍、海底6.5倍），再面積平均縮成8192×4096與4096×2048的經緯度網格。海陸判定：高度在海平面以下、又和海洋相連的地方畫成海；但落在 Natural Earth 陸地輪廓內的大片低地（裏海北岸、荷蘭、波河與密西西比河三角洲等）仍畫成陸地，裏海的湖岸以 Natural Earth 為準。格陵蘭與南極是冰面高度。引用：NOAA National Centers for Environmental Information (2022). ETOPO 2022 60 Arc-Second Global Relief Model.`+zm(`選航線的地圖用這張地形底圖；飛行畫面裡，臺灣以外的地形用同一份資料的2弧分全球格網（約3.7公里一格），日本與朝鮮半島用30弧秒格網（約0.9公里一格），喜馬拉雅山用1弧分格網（約1.9公里一格），阿爾卑斯山用15弧秒格網（約460公尺一格）。海面一律畫成平的。`),url:`https://doi.org/10.25921/fd45-gt74`},...gt()?[qm]:[],{id:`natural-earth-terrain`,kind:`data`,name:`Natural Earth 1:10m land、1:50m lakes、1:50m Antarctic ice shelves`,provider:`Natural Earth`,license:`公眾領域（Public Domain）`,processing:`只當遮罩用在「地形」底圖：陸地窪地與海平面以下低地的海陸判定、湖泊填色、南極冰棚填色（不畫線）。Made with Natural Earth.`+zm(`飛行畫面哪裡是陸地、哪裡是海，依1:10m陸地與1:10m湖泊的輪廓，沿航線裁切，沒有簡化；臺灣、澎湖、金門、馬祖依內政部縣市界。東京羽田、大阪關西、深圳、廈門、香港、澳門機場的跑道有一部分在輪廓外（填海），四周改依高程判斷。`),url:`https://www.naturalearthdata.com/`},{id:`natural-earth-geography`,kind:`data`,name:`Natural Earth 1:10m Geography regions、Marine areas、Lakes`,provider:`Natural Earth`,license:`公眾領域（Public Domain）`,processing:`右欄「地形區」與「海洋」的名稱：名稱點取範圍內離邊界最遠的地方，狹長的取長軸中段；放大到幾倍才出現，由本站依教學需要編排。大洋依視角在幾個海面上的點裡挑一個。華北平原、山東丘陵、東南丘陵的點由本站在範圍內標定。Made with Natural Earth.`,url:`https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-physical-labels/`},{id:`etopo2022-regions`,kind:`data`,name:`ETOPO 2022：Natural Earth 沒有的地形區範圍`,provider:`NOAA National Centers for Environmental Information (NCEI)`,license:`CC0 1.0`,processing:`Natural Earth 沒有範圍的平原、高原、盆地、丘陵等26個地形區與巴士海峽，由本站依高度與起伏劃出大致範圍，再取名稱點。這些範圍沒有公認的界線，只用來放名稱，不畫在圖上。`,url:`https://doi.org/10.25921/fd45-gt74`},{id:`geonames-ranges`,kind:`data`,name:`GeoNames 地名資料庫（8條山脈的點）`,provider:`GeoNames`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`巴顏喀喇、岡底斯、唐古喇、橫斷、巫山、長白、賀蘭、太白山脈的名稱點，直接用資料庫的點位。`,url:`https://www.geonames.org/`},{id:`natural-earth`,kind:`data`,name:`Natural Earth 1:5千萬 國家界線與陸地輪廓（4.1.0版）`,provider:`Natural Earth（naturalearthdata.com）`,license:`公眾領域（Public Domain）`,processing:`取自 world-atlas 套件（2.0.2版，ISC 授權）轉成 TopoJSON 的版本。本站由國家多邊形取出海岸線與國界，濾掉180度經線與南極點上為了封閉多邊形而加的邊；「素面」底圖（以及地形底圖還沒載入時）是由陸地輪廓塗色而成。國界以 Natural Earth 資料為底，只改畫克里米亞與西撒哈拉兩處，其餘照原資料。湖泊取自 Natural Earth 1:50m 湖泊，剔除澳大利亞的間歇性鹽湖與小湖。`+zm(`小地圖的海陸。飛行畫面的海陸用較細的1:10m輪廓（見1:10m land的條目），還沒載好時暫用這一份。`),url:`https://www.naturalearthdata.com/`},{id:`natural-earth-rivers`,kind:`data`,name:`Natural Earth 1:10m Rivers + lake centerlines（5.0版）`,provider:`Natural Earth`,license:`公眾領域（Public Domain）`,processing:`「河川」方塊的世界大河主流線：取45條大河的主流（含湖心線），線段拼接、簡化約1.5公里；河口線頭對齊本站海岸線：伸到海上的切在海岸上，沒到海的接 Natural Earth 1:50m 同一條河的線，沒有可接的線時補一小段直線（示意）；長江鎮江以下沿 Natural Earth 1:10m 陸地挖空的江面算中線，經江陰、走南支接到地形底圖上的長江口（示意）。淮河、湄公河源頭段、聖羅倫斯河與日本、南韓的12條河改用下四條。Made with Natural Earth.`,url:`https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-rivers-lake-centerlines/`},{id:`osm-huaihe`,kind:`data`,name:`淮河河道：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,provider:`OpenStreetMap contributors`,license:`ODbL 1.0（Open Database License）`,processing:`「河川」方塊的淮河：取 OpenStreetMap 淮河（relation 407487）從源頭經洪澤湖、入江水道到三江營入長江的河道，洪澤湖出口斷開的一段以同一來源的水道補接，簡化約1.5公里。`,url:`https://www.openstreetmap.org/copyright`},{id:`osm-mekong-source`,kind:`data`,name:`湄公河（瀾滄江）源頭段河道：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,provider:`OpenStreetMap contributors`,license:`ODbL 1.0（Open Database License）`,processing:`「河川」方塊的湄公河：Natural Earth 的線只到扎曲中段（東經96.94度），上游改取 OpenStreetMap 扎曲（relation 9395016）與扎阿曲（5條 way）從源頭到接點的河道，簡化約1.5公里，接在 Natural Earth 線的上游端。正源與源頭的依據：周長進、關志華、冷允法（2000）〈瀾滄江（湄公河）正源問題〉《水利水電科技進展》20(3):15–17——正源為扎阿曲，源頭在青海省雜多縣果宗木查山；周長進、關志華（2001）《地理研究》20(2):184–190。`,url:`https://www.openstreetmap.org/copyright`},{id:`osm-jpkr-rivers`,kind:`data`,name:`日本、南韓12條河的河道：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,provider:`OpenStreetMap contributors`,license:`ODbL 1.0（Open Database License）`,processing:`人文主題中國、日本、南韓區域圖的「河川」：取 OpenStreetMap 的河川關聯，沿共用的節點由源頭接到河口，各成一條線，簡化約0.4公里。日本是信濃川、利根川、石狩川、北上川、最上川、木曾川、淀川，南韓是漢江、洛東江、錦江、榮山江、蟾津江。漢江、洛東江的主流關聯沒有收上游，另接同一來源的上游河段。`,url:`https://www.openstreetmap.org/copyright`},{id:`osm-st-lawrence`,kind:`data`,name:`聖羅倫斯河河道：© OpenStreetMap contributors，依 Open Database License（ODbL）提供`,provider:`OpenStreetMap contributors`,license:`ODbL 1.0（Open Database License）`,processing:`「河川」方塊與地形剖面的聖羅倫斯河：取 OpenStreetMap 聖羅倫斯河（relation 6122656）從安大略湖出口經蒙特婁、魁北克市，沿河口灣中線到安蒂科斯蒂島西南的河道，簡化約1.5公里。河口的位置依加拿大水道測量局《Sailing Directions ATL 110》所載、加拿大地理委員會決定的河與灣的界線（羅西耶角 Cap des Rosiers 到安蒂科斯蒂島西端 Pointe Ouest）；長度參考美國國家海洋暨大氣總署《United States Coast Pilot 6》第4章（744英里，約1,197公里）。`,url:`https://www.openstreetmap.org/copyright`}]},{id:`timezone`,title:`時區與航程換算`,basis:[{text:`理論時區：地球自轉一圈24小時，經度每15度相差1小時；1884年的國際子午線會議選定以格林威治子午線為本初子午線。`,refs:[{label:`英國皇家格林威治博物館〈Greenwich Mean Time (GMT)〉`,url:`https://www.rmg.co.uk/stories/topics/greenwich-mean-time-gmt`}]},{text:`標準時間的由來：英國的鐵路在1840年代、美國和加拿大的鐵路在1883年就開始用標準時間；1884年的會議選定本初子午線，決議沒有劃分時區。`,refs:[{label:`美國國家標準暨技術研究院（NIST）〈A Walk Through Time - World Time Scales〉`,url:`https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-world-time-scales`},{label:`美國海軍天文臺（USNO）〈U.S. Time Zones〉`,url:`https://aa.usno.navy.mil/faq/us_tzones`},{label:`1884年國際子午線會議議事錄（古騰堡計畫）`,url:`https://www.gutenberg.org/cache/epub/17759/pg17759.txt`}]},{text:`世界時間標準：世界協調時（UTC），以國際原子時為基礎，由國際度量衡局（BIPM）計算發布。`,refs:[{label:`國家時間與頻率標準實驗室〈閏秒調整〉`,url:`https://www.stdtime.gov.tw/chrono/index_1_4.html`},{label:`BIPM〈Time metrology〉`,url:`https://www.bipm.org/en/time-metrology`}]},{text:`實際時區：各國自行訂定標準時間；IANA 時區資料庫記錄世界各地當地時間的歷史與現況。`,refs:[{label:`IANA〈Time Zone Database〉`,url:`https://www.iana.org/time-zones`}]},{text:`國際換日線：沒有國際法律地位，大致沿180度經線，依各國選用的日期彎折，不是由國際會議畫定；1995年吉里巴斯統一全國日期，換日線往東凸出。NOAA 頁面寫換日線在1884年設立，但1884年會議的決議沒有提到換日線，本站不採用這個說法。`,refs:[{label:`美國海軍天文臺（USNO）〈The International Date Line〉`,url:`https://aa.usno.navy.mil/faq/international_date`},{label:`Bartky（2002）〈What a Difference a Day Makes: A History of the Date Line〉，美國天文學會第199次會議摘要`,url:`https://aasarchives.blob.core.windows.net/archives/BAAS/v33n4/aas199/117.htm`},{label:`NOAA National Ocean Service〈What is the international date line?〉`,url:`https://oceanservice.noaa.gov/facts/international-date-line.html`}]},{text:`晝夜與晨昏線：依太陽赤緯計算；對應108課綱自然科學領域 Id-Ⅳ-1～3（晝夜長短、太陽照射角度、四季成因）。`,refs:[{label:`NOAA GML〈General Solar Position Calculations〉`,url:`https://gml.noaa.gov/grad/solcalc/solareqns.PDF`}]},{text:`地軸傾斜與晝夜長短、日出方位：地軸和地球公轉的軌道面夾66.5度，偏離垂直線23.5度；臺灣春分、秋分的太陽從正東方升起，夏至偏北、冬至偏南。`,refs:[{label:`教育部教育百科〈地軸〉（國語辭典簡編本）`,url:`https://pedia.cloud.edu.tw/Entry/Detail/?title=%E5%9C%B0%E8%BB%B8`},{label:`美國國家氣象局〈Why Do We Have The Seasons?〉`,url:`https://www.weather.gov/fgz/Seasons`},{label:`中央氣象署《天文日曆》中華民國112年（臺灣四季太陽仰角與方位角、日出日沒時刻）`,url:`https://www.cwa.gov.tw/Data/service/notice/download/Publish_20221202095901.pdf`}]},{text:`課程對應：國中地理地Aa-Ⅳ-1 全球經緯度座標系統。`,refs:[Kp]}],entries:[{id:`tz-boundary-builder`,kind:`data`,name:`timezone-boundary-builder 時區界線（2026f 版，timezones-with-oceans-now）`,provider:`timezone-boundary-builder（Evan Siroky 等）；界線取自 © OpenStreetMap contributors`,license:`ODbL 1.0（Open Database License）`,processing:`轉成約0.09度格網；每一塊依 IANA 時區代號取標準時間（不計夏令時間）；新疆的重疊取北京時間；Eucla（+8:45）併入+8；克里米亞畫+2、西撒哈拉畫0（用 Natural Earth 國家多邊形覆寫）；南極洲陸地與冰棚不上色；沿岸海上幾格取鄰近陸地的值`,url:`https://github.com/evansiroky/timezone-boundary-builder`},{id:`ne-date-line`,kind:`data`,name:`Natural Earth 1:10m 地理線（Geographic Lines，5.0.0版）的國際換日線`,provider:`Natural Earth`,license:`公眾領域`,processing:`五段依端點接成一條，原樣繪製，未簡化、未改線；也用來決定日期分區（理論時區與實際時區的日期都以這條線為界）。換日線沒有國際條約規定的畫法`,url:`https://www.naturalearthdata.com/`},{id:`iana-tzdb`,kind:`data`,name:`IANA 時區資料庫（tzdb）`,provider:`IANA`,license:`公眾領域（tz 資料庫 LICENSE 檔：所有程式與資料檔屬公眾領域）`,processing:`只用來決定各時區代號的標準時間（不含夏令時間）。時區界線的分群是 2026f 版（timezone-boundary-builder 2026f）；各群的標準時間用 Node.js 內建的 2026a 版時區資料計算，再以 Chrome 內建的較新版本逐一核對。時區主題31城中的17城（首爾、新加坡、加德滿都、德黑蘭等）座標取 2026f 版 zone1970.tab（雷克雅維克取 zone.tab）的時區代表點，四捨五入到0.01度`,url:`https://www.iana.org/time-zones`},{id:`ne-populated-places`,kind:`data`,name:`Natural Earth 1:10m Populated Places（simple 版，5.1.2版）`,provider:`Natural Earth`,license:`公眾領域`,processing:`時區主題31城中的14城（臺北、東京、北京、曼谷、杜拜、新德里、倫敦、開羅、約翰尼斯堡、紐約、洛杉磯、里約熱內盧、雪梨、奧克蘭）的城市點座標，四捨五入到0.01度。Made with Natural Earth.`,url:`https://www.naturalearthdata.com/`},{id:`noaa-solar`,kind:`data`,name:`太陽位置的一般近似式（General Solar Position Calculations）`,provider:`NOAA Global Monitoring Laboratory`,license:`公有領域（NOAA GML 網站聲明：不得宣稱為己有、不得暗示 NOAA 背書、不得修改後當成官方資料）`,processing:`用其中的太陽赤緯公式算晝夜與晨昏線；直射點的經度預設用平太陽（不計均時差），切到「真太陽」時加上同一文件的均時差公式；晨昏線未計大氣折射。公式由本站改寫成程式，不是官方資料。Data provided by NOAA Global Monitoring Laboratory, Boulder, Colorado, USA (https://gml.noaa.gov)`,url:`https://gml.noaa.gov/grad/solcalc/solareqns.PDF`},{id:`ci-timetable`,kind:`data`,name:`中華航空2026/10/25–2027/3/27時刻表（Issue 1）`,provider:`中華航空`,license:`航空公司公開的時刻表，只引用班次時刻與飛行時間；使用條件見原網站`,processing:`依中華航空2026/10/25–2027/3/27時刻表，取 CI100（桃園→成田）、CI101（成田→桃園）的起飛、抵達當地時刻與飛行時間，用在臺北⇄東京的航程換算、去回對照與鐘面時間。班表每年夏、冬兩季會調整`,url:`https://www.china-airlines.com/tw/zh/booking/timetable`},{id:`br-schedule`,kind:`data`,name:`長榮航空官網航班時刻表`,provider:`長榮航空`,license:`航空公司公開的時刻表，只引用班次時刻；使用條件見原網站`,processing:`依長榮航空官網航班時刻表（2026年11月查詢，冬季班次）：BR12（桃園→洛杉磯）、BR11（洛杉磯→桃園）用在臺北⇄洛杉磯的航程換算與去回對照；去回對照的冬季／夏季小表用 BR198、BR197、BR12、BR11（冬季為2026年11–12月班次、夏季為2027年7月班次）。飛行時間由起飛、抵達的當地時刻換算。班表每年夏、冬兩季會調整`,url:`https://booking.evaair.com/flyeva/eva/b2c/flight-schedules.aspx?lang=zh-tw`}],note:`高空西風的位置與粗細、空速與風速都是示意，不是資料；航程換算的飛行時數除了取自上列班表的臺北⇄東京、臺北⇄洛杉磯，都是示意。高空西風的學理見「大氣環流與洋流」一節。`},{id:`circulation`,title:`大氣環流與洋流`,basis:[{text:`三胞環流模式：每個半球有哈德里胞、佛雷爾胞、極地胞三個環流；高壓帶約在南北緯30度與兩極。真實環流比模型複雜。`,refs:[qp,Jp]},{text:`風的成因：氣壓差產生風，水平運動受氣壓梯度力、科氏力和摩擦力影響（108課綱自然科學領域 Ib-Ⅳ-2、EIb-Vc-6）。`},{text:`季風：陸地與海洋受熱差異造成冬夏風向反轉；臺灣秋冬受東北季風、夏季受西南季風影響（108課綱自然科學領域 Ib-Ⅳ-6）。`,refs:[Xp]},{text:`大陸冷氣團：源地在西伯利亞與蒙古一帶，空氣在寒冷的陸地上停留而變得又冷又乾；南下經過海面時吸收水蒸氣，冬季的降雨多在臺灣北部與東北部。`,refs:[{label:`中央氣象署數位科普網〈變幻莫測的天氣—氣團與鋒面〉`,url:`https://edu.cwa.gov.tw/PopularScience/kids/wt/wt_1.html`},{label:`中央氣象署數位科普網〈寒冬的空中小路-認識雲街〉`,url:`https://edu.cwa.gov.tw/PopularScience/kids/wt/wt_14.html`},{label:`中央氣象署氣候服務入口網〈季節氣候：冬季〉`,url:`https://climate.cwa.gov.tw/SeasonalClimate?subpage=Winter`},{label:`NOAA JetStream〈Air Masses〉`,url:`https://www.noaa.gov/jetstream/synoptic/air-masses`}]},Zp,{text:`間熱帶輻合帶：兩半球信風的輻合帶，與哈德里胞上升支位置相同，隨季節南北移動。`,refs:[Yp,{label:`Schneider、Bischoff 與 Haug（2014）〈Migrations and dynamics of the intertropical convergence zone〉，Nature 513`,url:`https://www.whoi.edu/cms/files/schneider14nat_285505.pdf`}]},{text:`表層洋流：主要由盛行風驅動，受科氏力偏轉（艾克曼螺旋）；大洋西側的邊界流強而窄、東側弱而寬（108課綱自然科學領域 EIc-Vc-1）。`,refs:[{label:`NOAA National Ocean Service〈The Coriolis Effect〉`,url:`https://oceanservice.noaa.gov/education/tutorial_currents/04currents1.html`},{label:`NOAA National Ocean Service〈Boundary Currents〉`,url:`https://oceanservice.noaa.gov/education/tutorial_currents/04currents3.html`},{label:`NOAA National Ocean Service〈The Ekman Spiral〉`,url:`https://oceanservice.noaa.gov/education/tutorial_currents/04currents4.html`}]},{text:`赤道逆流：太平洋與大西洋的北赤道逆流約在北緯4到10度之間向東流，太平洋段由西往東略往北移；印度洋在冬季風期，向東的南赤道逆流在赤道以南。本站依此定出赤道逆流的緯度。`,refs:[{label:`Leetmaa、McCreary 與 Moore（1981）〈Equatorial Currents: Observations and Theory〉，Evolution of Physical Oceanography 第6章`,url:`https://ocw.mit.edu/ans7870/textbooks/Wunsch/Edited/Chapter6.pdf`},{label:`Johnson 等（2002）Progress in Oceanography 52（NOAA PMEL）`,url:`https://pmel.noaa.gov/pubs/outstand/john2337/zonal_velocity.shtml`},{label:`Schott 與 McCreary（2001）Progress in Oceanography 51`,url:`https://www.whoi.edu/cms/files/schott_mccreary_41948.pdf`}]},{text:`溫鹽環流：由海水密度差異驅動的深層流動（108課綱自然科學領域 EIc-Va-1），密度由溫度與鹽度決定；北大西洋、印度洋、太平洋的深層水往南流，在南極周圍的海洋湧升。圖上南極周圍的「湧升」標在極鋒以南，位置是示意。`,refs:[{label:`NOAA National Ocean Service〈Thermohaline Circulation〉`,url:`https://oceanservice.noaa.gov/education/tutorial_currents/05conveyor1.html`},{label:`Marshall 與 Speer（2012）〈Closure of the meridional overturning circulation through Southern Ocean upwelling〉，Nature Geoscience 5`,url:`https://www.whoi.edu/cms/files/marshall_speer_natgeo2012_270284.pdf`},{label:`Talley（2013）〈Closure of the global overturning circulation through the Indian, Pacific, and Southern Oceans〉，Oceanography 26`,url:`https://talleylab.ucsd.edu/ltalley/papers/2010s/talley_GOC_oceanography_feb2013.pdf`}]},{text:`黑潮的厚度：臺灣東部外海實測約400到600公尺（鄭鈞元2025年論文引述 Jan 等2015年的研究），本站寫約500公尺。`,refs:[{label:`鄭鈞元（2025）〈黑潮水文流速時空結構之研究〉，國立臺灣大學海洋研究所碩士論文`,url:`https://tdr.lib.ntu.edu.tw/handle/123456789/97741`},{label:`中央研究院淨零科技（海洋能）`,url:`https://netzero.sinica.edu.tw/feature/oceanenergy`}]},{text:`臺灣海峽的海流：海峽東側往北流的海水，夏季以南海的海水為主，其他季節以黑潮支流的海水為主；本站夏季的路線由南海畫進海峽，和部分示意圖由巴士海峽畫起不同。`,refs:[{label:`Jan 等（2002）〈Seasonal variation of the circulation in the Taiwan Strait〉，Journal of Marine Systems 35（臺灣大學學術典藏）`,url:`https://scholars.lib.ntu.edu.tw/entities/publication/cd7de2b9-bf79-4511-8692-9172ecbe638b`}]},{text:`南赤道洋流的緯度範圍：依美國氣象學會《氣象詞彙》，太平洋與大西洋約在北緯3度到南緯25度，印度洋約在南緯8到30度（9月往北擴到南緯6度）。`,refs:[{label:`美國氣象學會 Glossary of Meteorology〈South Equatorial Current〉`,url:`https://glossary.ametsoc.org/wiki/South_equatorial_current`}]},{text:`洋流流量（線條粗細）：以美國氣象學會《氣象詞彙》各洋流條目的體積流量為主（1 Sv＝每秒100萬立方公尺）；查不到可靠數字的洋流，粗細不代表流量。`,refs:[{label:`美國氣象學會 Glossary of Meteorology〈Antarctic Circumpolar Current〉等`,url:`https://glossary.ametsoc.org/`},{label:`Donohue 等（2016）Geophysical Research Letters 43（西風漂流流量實測）`,url:`https://digitalcommons.uri.edu/gsofacpubs/1235/`},{label:`鄭鈞元（2025）〈黑潮水文流速時空結構之研究〉，國立臺灣大學海洋研究所碩士論文（臺灣東部外海的黑潮）`,url:`https://tdr.lib.ntu.edu.tw/handle/123456789/97741`},{label:`Logan & Johnson（2017）Journal of Geophysical Research: Oceans 122（阿拉斯加暖流）`,url:`https://doi.org/10.1002/2016JC012302`},{label:`Auad 等（2011）Progress in Oceanography 91（加利福尼亞涼流）`,url:`https://doi.org/10.1016/j.pocean.2011.09.004`},{label:`Uehara 等（2004）Journal of Oceanography 60（親潮）`,url:`https://doi.org/10.1023/B:JOCE.0000038224.77418.91`},{label:`Qiu 等（2015）Oceanography 28(4)（太平洋北赤道洋流）`,url:`https://doi.org/10.5670/oceanog.2015.78`},{label:`Zhou 等（2021）Journal of Physical Oceanography 51（太平洋赤道逆流）`,url:`https://doi.org/10.1175/JPO-D-20-0293.1`},{label:`Arumí-Planas 等（2022）Progress in Oceanography 203（秘魯涼流）`,url:`https://doi.org/10.1016/j.pocean.2022.102780`},{label:`Hernández-Guerra 等（2005）Journal of Geophysical Research: Oceans 110（加那利涼流）`,url:`https://doi.org/10.1029/2005JC003032`},{label:`Stramma & Müller（1989）Journal of Geophysical Research: Oceans 94（大西洋北赤道洋流）`,url:`https://doi.org/10.1029/JC094iC03p03181`},{label:`Stramma（1991）Journal of Marine Research 49（大西洋南赤道洋流）`,url:`https://doi.org/10.1357/002224091784995864`},{label:`Artana 等（2018）Journal of Geophysical Research: Oceans 123（福克蘭寒流）`,url:`https://doi.org/10.1002/2017JC013600`},{label:`Schott 等（1994）Journal of Geophysical Research: Oceans 99（印度洋北赤道洋流、西南季風洋流）`,url:`https://doi.org/10.1029/94JC02216`}]},{text:`課程對應：高中地理地Ba-Ⅴ-2 大氣環流與洋流。`,refs:[Kp]}],entries:[{id:`circulation-ecc-wwd`,kind:`reference`,name:`赤道逆流、西風漂流的說明：JetStream MAX〈Major Ocean Currents〉、〈Antarctic Ocean Circulation〉`,provider:`NOAA National Weather Service（JetStream MAX，威斯康辛大學 CIMSS 轉載）、Woods Hole Oceanographic Institution（伍茲霍爾海洋研究所 Dive & Discover）`,license:`NOAA：美國政府作品，公有領域；WHOI：—（只取事實）`,processing:`只取「赤道逆流的方向和盛行風相反」「西風漂流由西風推動、是唯一環繞地球一圈並連接三大洋的洋流」這幾項事實；文字由本站改寫。`,url:`https://divediscover.whoi.edu/polar-regions/antarctic-ocean-circulation`},{id:`ncep-ncar-r1-wind`,kind:`data`,name:`季風箭頭：NCEP／NCAR 再分析（NCEP-NCAR Reanalysis 1）10公尺風，1991–2020長期月平均（一月、七月）`,provider:`NCEP-NCAR Reanalysis 1 data provided by the NOAA PSL, Boulder, Colorado, USA, from their website at https://psl.noaa.gov`,license:`公眾領域（NOAA PSL 網站聲明；請致謝 NOAA PSL）`,processing:`七月的季風箭頭沿平均風的流線繪製，沿線和平均風向的差都在25度以內；一月的箭頭位置是示意，整體方向和平均風相差30度以內。箭頭的位置、長短與寬窄由本站選定，只表示方向，不代表風速。這是月平均：臺灣附近七月平均起來偏南，不表示每一天都吹南風；圖上「西南季風」是季風的名稱。資料約1.9度一格，看不出臺灣地形的影響。不是 NOAA 官方產品，不代表 NOAA 認可本站。引用文獻：Kalnay, E., et al. (1996), The NCEP/NCAR 40-Year Reanalysis Project, Bull. Amer. Meteor. Soc., 77, 437-471, doi:10.1175/1520-0477(1996)077<0437:TNYRP>2.0.CO;2`,url:`https://psl.noaa.gov/data/gridded/data.ncep.reanalysis.html`},{id:`circulation-drawn`,kind:`reference`,name:`氣壓帶、風帶、洋流、溫鹽環流、間熱帶輻合帶的示意路徑`,provider:`本網站繪製`,license:`—`,processing:`依上列文獻的文字描述，自己用經緯度定點，沒有描圖、沒有用實測流場；個別洋流的位置依 Talley（SIO 210 課程講義）、Schott 與 McCreary（2001）、Johnson 等（2002）的研究定位。環流圈高度誇大；一月、七月氣壓帶移動約5度為示意；暖流、涼流、寒流採用常見的分類。`,url:``}]},{id:`enso`,title:`聖嬰與反聖嬰`,basis:[{text:`聖嬰—南方振盪（ENSO）：赤道太平洋大氣與海洋的交互作用。正常年西太平洋的溫暖洋面使空氣上升，在對流層頂附近流向東太平洋後下沉，形成沃克環流；聖嬰時中、東太平洋海溫偏高、信風減弱。聖嬰以 Niño 3.4 區海溫距平的三個月滑動平均（ONI）判定，連續5個值達+0.5以上為聖嬰。`,refs:[Qp]},{text:`採用的指標：本站依中央氣象署，用海洋聖嬰指標（ONI）判定聖嬰。美國氣象局自2026年2月1日起，官方監測與預測改用「相對海洋聖嬰指標（RONI）」，先扣掉整個熱帶海域的平均海溫距平再計算；兩種指標對同一段時間的判定可能不同。`,refs:[Qp,$p]},{text:`課程對應：108課綱自然科學領域 EIb-Vc-7「大氣與海洋的交互作用會影響天氣，造成氣候變化，例如：聖嬰現象」。`}],entries:[{id:`cwa-enso-walker`,kind:`reference`,name:`聖嬰專區〈ENSO 簡介〉沃克環流示意圖（正常年、聖嬰、反聖嬰）`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`只參考三種狀態的環流圈數與上升、下沉位置，圖由本站重繪；箭頭長短與暖水範圍只是比較用，不是某一年的觀測；環流高度誇大。`,url:`https://climate.cwa.gov.tw/ENSO?subpage=Intro`},{id:`enso-2026-status`,kind:`reference`,name:`2026年聖嬰現況與展望（說明卡「2026年的聖嬰」的數字與用語）`,provider:`NOAA Climate Prediction Center〈ENSO Diagnostic Discussion〉2026-12-10；中央氣象署聖嬰專區〈聖嬰展望〉115年12月15日、〈現況監測〉〈過去事件〉〈氣候影響〉，〈季長期天氣展望〉115年11月30日；世界氣象組織2026-12-03發布的聖嬰訊息`,license:`NOAA／NWS：公眾領域；中央氣象署：政府網站資料開放宣告（須註明出處）`,processing:`強度分級、「超強」用語與海洋聖嬰指標（ONI）名稱依中央氣象署；海溫高出平常的度數（2026年9～11月季平均約2.7°C）與「1950年以來同期最高」依中央氣象署〈聖嬰展望〉與〈現況監測〉，並和 NOAA 的季平均核對；高峰與減弱時間依 NOAA 與氣象署展望；超強聖嬰發展的冬天臺灣西半部雨量偏多，依〈季長期天氣展望〉；「是不是有紀錄以來最強」並列世界氣象組織與 NOAA 的說法。數字會隨新一期修正，讀取日期2026-12-16。`,url:`https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_dec2026/ensodisc.shtml`},{id:`noaa-crw-ssta-20261206`,kind:`data`,name:`全球每日海面溫度距平圖（2026年12月6日，Daily 5km SST Anomalies v3.1）`,provider:`NOAA Coral Reef Watch（美國國家海洋暨大氣總署珊瑚礁觀測計畫）`,license:`公眾領域（NOAA Coral Reef Watch 網站聲明；請署名 NOAA Coral Reef Watch）`,processing:`原圖原樣轉載，只轉成 WebP 並等比例縮小（1787 → 1600像素寬），未裁切、未改色、未加字；圖上的 NOAA 標誌屬原圖的一部分。本站轉載不代表 NOAA 認可本站。`,url:`https://coralreefwatch.noaa.gov/product/5km/index_5km_ssta.php`},...hs()?[Tm]:[],{id:`noaa-cpc-oni`,kind:`data`,name:`海洋聖嬰指標（ONI）數值表，1950年至2026年9～11月（說明卡「2026年的聖嬰」延伸說明的折線圖）`,provider:`NOAA Climate Prediction Center（美國國家海洋暨大氣總署氣候預報中心），Oceanic Niño Index（ERSSTv6）`,license:`公眾領域（美國聯邦政府作品）`,processing:`取用數值表的三個月滑動平均距平（°C），本站自繪折線圖：比平常暖塗紅、比平常冷塗藍，畫出±0.5°C參考線，標出1982–83、1997–98、2015–16與 2026 的高峰。數值未修改；取得日期2026-12-12，數值會隨新一期修正。`,url:`https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt`}]},{id:`climate`,title:`氣候分區與氣候圖`,basis:[{text:`分類法：柯本—蓋格氣候分類法（Köppen–Geiger），以最冷月、最暖月均溫與年雨量、雨季分配劃分氣候，是最常用的氣候分類。主要門檻：最冷月均溫18°C以上為熱帶；最暖月均溫不到10°C為極地氣候（E 類；本站的「寒帶氣候」還包含副極地）；溫帶與冷溫帶以最冷月−3°C（柯本原訂，Kottek 等2006沿用）或0°C（Peel 等2007、Beck 等2018採用）為界；乾燥氣候以年雨量和依氣溫計算的門檻比較。`,refs:[{label:`Kottek 等（2006）World Map of the Köppen-Geiger climate classification updated`,url:`https://doi.org/10.1127/0941-2948/2006/0130`},{label:`Peel 等（2007）Updated world map of the Köppen-Geiger climate classification`,url:`https://hess.copernicus.org/articles/11/1633/2007/`},{label:`Beck 等（2018）Present and future Köppen-Geiger climate classification maps at 1-km resolution`,url:`https://doi.org/10.1038/sdata.2018.214`}]},{text:`本站的分類：分成16類，名稱是本站採用的中文名稱。氣溫分界採用 Peel、Finlayson、McMahon（2007）柯本—蓋格分類的門檻（例如最冷月均溫0°C、18°C，最暖月均溫10°C、22°C）；沙漠約250毫米以下、草原約250～500毫米的年雨量是概略值；季風、高地氣候由本站另外歸類，高地氣候不設固定的溫度門檻。這是教學用的簡化判準，與柯本代碼的計算方式不完全相同。季風三類、夏雨型暖溫帶、高地氣候在柯本系統中沒有同名類別；高地氣候不屬於柯本原始或修訂的系統。各類型卡的「延伸說明」列出大致對應的柯本代碼。`,refs:[{label:`Peel、Finlayson、McMahon（2007）Updated world map of the Köppen-Geiger climate classification`,url:`https://hess.copernicus.org/articles/11/1633/2007/`},{label:`大英百科〈highland climate〉`,url:`https://www.britannica.com/science/highland-climate`}]},{text:`氣候分區圖的畫法：依 Beck 等（2023）用1991–2020年氣候資料算出的柯本—蓋格分類（約1公里一格），歸併成16類再簡化。大致的對照：Af 與南亞、東亞以外的 Am 為熱帶雨林；Aw 為熱帶莽原，在南亞、東亞的 Am 與 Aw 為熱帶季風；BWh 為熱帶沙漠、BWk 為溫帶沙漠、BSh 與 BSk 為草原；Csa、Csb 為溫帶地中海型（其中年雨量890毫米以上的 Csb 為溫帶海洋性）；Cfa 與冬乾的 Cwa、Cwb 在東亞為副熱帶季風，在其他地方為夏雨型暖溫帶；Cfb、Cfc 為溫帶海洋性；Dfa、Dfb 等夏季較長的 D 類在東亞為溫帶季風，在其他地方為溫帶大陸性；Dfc、Dfd 等為副極地；ET 為極地苔原、EF 為極地冰原。`,refs:[{label:`Beck 等（2023）High-resolution (1 km) Köppen-Geiger maps for 1901–2099 based on constrained CMIP6 projections`,url:`https://doi.org/10.1038/s41597-023-02549-6`}]},{text:`柯本分類沒有、由本站訂定的三條畫圖規則：（1）高地氣候：平均海拔2,500公尺以上，或1,500～2,500公尺而且符合下列條件：在南北回歸線之間的，大部分不屬於熱帶與乾燥氣候；在回歸線以外的，坡度2度以上，而且大部分屬於寒冷的類型。（2）東亞以北回歸線分開熱帶季風（以南）與副熱帶季風（以北）。（3）南亞、中南半島冬天最冷月均溫不到18°C、但雨水集中在夏季的地方，仍歸為熱帶季風。`},Po()?Dm:{text:`依教學慣例調整的地區（括號內是照資料計算的類型）：新德里一帶歸熱帶季風（草原）；北京與華北平原北部歸溫帶季風（草原）；華北平原南部、秦嶺與淮河以北歸溫帶季風（副熱帶季風）；日本本州南半、四國、九州與南韓南部歸溫帶季風（副熱帶季風）；德國大部分與鄰近的波蘭西部、捷克西緣歸溫帶大陸性（溫帶海洋性），界線約在東經10度；義大利北部與中部內陸、東側，以及亞得里亞海東岸、希臘北部到保加利亞南部歸溫帶地中海型（夏雨型暖溫帶）；匈牙利平原到黑海西岸歸溫帶大陸性（夏雨型暖溫帶）；克里米亞半島歸草原（夏雨型暖溫帶）；菲律賓東部與南部、斯里蘭卡西南部歸熱帶季風（熱帶雨林）。其他地方照資料繪製；簡化時併掉的幾處海岸照未簡化的資料補回，例如黑海東岸（索契到喬治亞西部）與土耳其北岸的夏雨型暖溫帶。`},{text:`年降水量圖：本站分成9級（以50、100、250、500、750、1000、1500、2000毫米為界），等雨量線畫250、500、750、1000毫米。`},{text:`平均氣溫圖：一月、七月的月均溫分10級（−30、−20、−10、0、10、18、20、25、30°C為界），級界包含柯本—蓋格分類的門檻：最冷月0°C、18°C，最暖月10°C；20°C是用來表示中國的高原、高山夏天也很涼的參考線，不是各地通用的標準。等溫線畫一月0°C、18°C與七月10°C、20°C。秦嶺—淮河一線大致是中國一月0°C等溫線的位置（人民日報2022年1月11日專文）；本圖用1991–2020年資料，0°C線東段在黃河下游一帶，比淮河偏北。山區的0°C等溫線是隨資料時段升降的高度帶（白紅英等2012，秦嶺1959–2009年平均上升約144公尺）。`,refs:[{label:`白紅英、馬新萍、高翔、侯欽磊（2012）〈基於 DEM 的秦嶺山地1月氣溫及0℃等溫線變化〉，《地理學報》67(11)`,url:`https://doi.org/10.11821/xb201211001`},{label:`人民日報（2022年1月11日）〈「秦嶺—淮河」線，是條什麼線？〉`,url:`https://paper.people.com.cn/rmrbwap/html/2022-01/11/nw.D110000renmrb_20220111_2-14.htm`}]},...Vo()?[Om]:[],{text:`成因：氣壓帶與行星風系、季風、洋流（見「大氣環流與洋流」一節）。`,refs:[qp]},Zp,{text:`氣候平均值：採世界氣象組織的30年氣候標準值（1991–2020）。`,refs:[{label:`NOAA NCEI〈WMO Climate Normals〉`,url:`https://www.ncei.noaa.gov/products/wmo-climate-normals`}]},{text:`課程對應：高中地理地Ba-Ⅴ-3 氣候類型、地Ba-Ⅴ-2 大氣環流與洋流、地Ba-Ⅴ-4 氣候與自然景觀帶；國中地理地Ac-Ⅳ-1 天氣與氣候、地Ac-Ⅳ-2 臺灣的氣候特色。課綱沒有指定氣候分類法。`,refs:[Kp]}],entries:[...Vo()?[km]:[],{id:`beck-koppen-2023`,kind:`data`,name:`High-resolution (1 km) Köppen-Geiger maps for 1901–2099 based on constrained CMIP6 projections（1991–2020年，約1公里格網）`,provider:`Beck, H.E., McVicar, T.R., Vergopolan, N., Berg, A., Lutsko, N.J., Dufour, A., Zeng, Z., Jiang, X., van Dijk, A.I.J.M., & Miralles, D.G.（2023），Scientific Data 10, 724`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ），須註明來源。資料集 https://doi.org/10.6084/m9.figshare.21789074 ；論文 https://doi.org/10.1038/s41597-023-02549-6`,processing:(Po()?`本站改作：把柯本—蓋格的30類歸併成16類，彙整成0.125度格網並簡化（去掉小碎塊、讓界線平順），用在「依氣候資料」版，不作教學慣例調整；對照規則見上方說明。`:`本站改作：把柯本—蓋格的30類歸併成16類，彙整成0.125度格網並簡化（去掉小碎塊、讓界線平順），再依教學慣例調整幾處；對照規則與調整的地方見上方說明。`)+`界線是概略的，簡化後看不出小範圍的差異。聖赫勒拿島不在這份資料裡，依 NOAA GHCN 月資料1991–2020的氣溫與雨量判定為草原氣候；斐濟南方的塞瓦伊拉礁沒有資料也沒有測站，用最近的島的類別。坡度與海拔取自 ETOPO 2022，歐洲南部冬雨與夏雨的比較取自 GPCC，國家範圍取自 Natural Earth（見各條目）。`,url:`https://www.gloh2o.org/koppen/`},{id:`ftj-climate-map`,kind:`reference`,name:`世界氣候分區圖；〈中國氣候與傳統農牧〉圖；115年全攻略填圖集（p.16、p.32–34）`,provider:`翻轉地理教室`,license:Po()?Rh:Lh,processing:Po()?`氣候分區「教學慣例」版的範圍與界線依〈世界氣候分區圖〉繪製，中國的部分依〈中國氣候與傳統農牧〉圖，轉成0.125度格網，位置會有些微誤差。原圖沒有畫的小島依鄰近陸地推定，其中7處明顯不合理的改依氣候資料；臺灣以北回歸線分成熱帶季風與副熱帶季風。填圖集只供比對。「依氣候資料」版不從這些圖取範圍或界線。`:`2026年12月起，氣候分區改用上列資料繪製；這些圖只供比對，本站不從圖上取範圍或界線。`,url:Fo},{id:`wmo-normals-9120`,kind:`data`,name:`WMO 1991–2020氣候標準值（v6.6 彙整檔：TAVG、PRCP）`,provider:`世界氣象組織（WMO）會員國，NOAA NCEI 典藏（Accession 0253808）`,license:`典藏頁只要求照格式引用：WMO Member Nations (2023). WMO Climatological Standard Normals for 1991-2020 (NCEI Accession 0253808). TAVG、PRCP 月值，v6.6 彙整檔. NOAA National Centers for Environmental Information. Dataset. https://doi.org/10.25921/800j-vn07`,processing:`取各城測站的月均溫與月降水量，照原值顯示；站號列在圖卡的資料說明。摩洛哥、阿根廷、貝里斯、巴哈馬、多明尼加國家卡的氣候說明，也用這份資料依 Peel 等（2007）的準則核對。`,url:`https://doi.org/10.25921/800j-vn07`},{id:`gpcc-clim-v2022`,kind:`data`,name:`GPCC Climatology Version 2022 at 0.25°（1991–2020月降水量氣候值）`,provider:`Global Precipitation Climatology Centre（GPCC），Deutscher Wetterdienst；Rustemeier, E.; Hänsel, S.; Finger, P.; Schneider, U.; Ziese, M. (2022)`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ；Deutscher Wetterdienst 開放資料），須註明來源；DOI 10.5676/DWD_GPCC/CLIM_M_V2022_025。Datenbasis: Deutscher Wetterdienst, Rasterdaten bildlich wiedergegeben`,processing:`本站重新分類繪製：12個月加總成年降水量，分成9級上色（只畫陸地，南極洲沒有資料）；等雨量線由平滑後的格網計算。城市的雨量數字仍用測站值，不用這份格網。`,url:`https://doi.org/10.5676/DWD_GPCC/CLIM_M_V2022_025`},{id:`ghcn-cams-temp`,kind:`data`,name:`GHCN_CAMS Gridded 2m Temperature (Land)，1991–2020長期月平均（0.5°；一月、七月）`,provider:`GHCN_CAMS Gridded 2m Temperature (Land) data provided by the NOAA PSL, Boulder, Colorado, USA, from their website at https://psl.noaa.gov；Fan, Y., and H. van den Dool (2008), A global monthly land surface air temperature analysis for 1948-present, J. Geophys. Res., 113, D01103, doi:10.1029/2007JD008470`,license:`資料頁 Usage Restrictions: None（請求顯名 NOAA PSL 並引用上列論文）`,processing:`本站取一月、七月，依10級重新分類上色（只畫陸地，南極洲沒有資料），等溫線由平滑後的格網計算。是實際近地面氣溫（依格網平均高度），沒有換算到海平面；0.5度格把山與谷平均在一起，山區和測站可能差很多。做過四處假值修正：哥倫比亞亞馬孫（向南連到秘魯亞馬孫）一塊沒有測站的格網高達59°C，附近測站約27°C，高於30°C的那一塊改用外圍正常格的中位數（一月27.5°C、七月27.1°C）；哥倫比亞太平洋岸 Chocó 低地一塊格網29～34°C，附近測站 El Carano 一月26.8°C，高於29°C的那一塊同樣改用外圍正常低地格（24～29°C）的中位數（一月27.6°C、七月27.2°C）；秘魯南部到智利北部海岸一條1～3格寬的帶子比海岸測站（Arica、Iquique 一月約22°C）高出3～16°C，標成無資料、不上色；秘魯中北部海岸（利馬一帶）一條1～2格寬的帶子格網一月26～30°C，明顯高於沿岸的實際氣溫，同樣標成無資料。資料限制：撒哈拉、阿拉伯沒有測站的地方七月格網值偏高（最高約50°C），分級（30°C以上）不受影響。`,url:`https://psl.noaa.gov/data/gridded/data.ghcncams.html`},{id:`cwa-monthly-mean`,kind:`data`,name:`氣候月平均（1991–2020）：臺北、高雄（舊高雄站467440）、淡水、花蓮、臺中、恆春`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`照原值顯示。`,url:`https://www.cwa.gov.tw/V8/C/C/Statistics/monthlymean.html`},{id:`cwa-station-hengchun`,kind:`data`,name:`恆春氣象站（46759）測站位置`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`城市點的經緯度取到小數3位（120.746°E、22.004°N），海拔22.3公尺。`,url:`https://www.cwa.gov.tw/V8/C/A/organ/46759.html`},{id:`ipma-normals-9120`,kind:`data`,name:`氣候平年值1991–2020：里斯本（535 Lisboa, Geofísico）`,provider:`葡萄牙海洋大氣研究所（Instituto Português do Mar e da Atmosfera，IPMA）`,license:`依 IPMA 網站使用條件：可免費使用，不得營利，須註明來源（https://www.ipma.pt/pt/siteinfo/ ）。Fonte: IPMA。此部分不在本教具的 CC 授權範圍內`,processing:`取月平均氣溫與月降水量，照原值顯示；網頁沒有年值，年均溫與年雨量由12個月計算。`,url:`https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/`},{id:`eccc-normals-9120`,kind:`data`,name:`Canadian Climate Normals 1991–2020：溫哥華（VANCOUVER INTERNATIONAL (AIRPORT)，Climate ID 1108395）、多倫多（TORONTO PEARSON (AIRPORT)，Climate ID 6158731）`,provider:`加拿大環境與氣候變遷部（Environment and Climate Change Canada，ECCC）`,license:`須註明出處：based on Environment and Climate Change Canada data；不得對產品本身收費（加值服務可以收）；再散布時接手的人須同意相同條件（合約：https://climate.weather.gc.ca/prods_servs/attachment1_e.html ）`,processing:`取月平均氣溫（Daily Average）與月降水量、年值，照原值顯示。`,url:`https://climate.weather.gc.ca/climate_normals/results_1991_2020_e.html?searchType=stnName_1991&txtStationName_1991=vancouver&searchMethod=contains&txtCentralLatMin=0&txtCentralLatSec=0&txtCentralLongMin=0&txtCentralLongSec=0&climate_id=1108395&dispBack=0`},{id:`scar-reader-vostok`,kind:`data`,name:`SCAR READER 地面測站月均溫：沃斯托克站（89606 Vostok）`,provider:`英國南極調查所（British Antarctic Survey，BAS）`,license:`Open Government Licence v3.0（https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/ ），須註明來源。Contains public sector information licensed under the Open Government Licence v3.0.`,processing:`取1991–2020年逐年的月均溫，由本站平均（缺測的月份略過，每個月有27～29年的資料），不是官方公布的平年值；年均溫由12個月計算。降水沒有可靠的觀測值，不列。`,url:`https://legacy.bas.ac.uk/met/READER/surface/Vostok.All.temperature.html`},{id:`jma-world-normals`,kind:`data`,name:`世界各地平年值（世界の地点別平年値）：加爾各答（42807）、胡志明市（48900）、雅典（16716）、奈洛比（63740）、阿迪斯阿貝巴（63450）、利馬（84628）、新德里（42182）`,provider:`日本氣象廳（Japan Meteorological Agency，JMA）`,license:`Public Data License (Version 1.0)，與 CC BY 4.0 相容，須註明來源（https://www.jma.go.jp/jma/en/copyright.html ）。Source: Japan Meteorological Agency website (https://www.data.jma.go.jp/cpd/monitor/nrmlist/NrmMonth.php?stn=42807 、https://www.data.jma.go.jp/cpd/monitor/nrmlist/NrmMonth.php?stn=48900 ，以及 stn=16716、63740、63450、84628、42182各頁)。年均溫與年雨量由本站計算：Based on “世界の地点別平年値” (Japan Meteorological Agency) (https://www.data.jma.go.jp/cpd/monitor/nrmlist/ )`,processing:`加爾各答取月均溫與月降水量；胡志明市這裡只有月均溫，雨量另取自世界天氣資訊網（見下一筆），所以氣溫與雨量出自兩個來源。月值照原值顯示，年均溫與年雨量由本站用12個月計算。雅典、奈洛比、阿迪斯阿貝巴、利馬、新德里取月均溫與月降水量。這是日本氣象廳整理的數值，不是印度、越南、希臘、肯亞、衣索比亞、秘魯官方公布的平年值；統計期間為1991–2020年（見日本氣象廳「世界の地点別平年値」說明頁）。`,url:`https://www.data.jma.go.jp/cpd/monitor/nrmlist/NrmMonth.php?stn=42807`},{id:`wwis-hochiminh`,kind:`data`,name:`世界天氣資訊網（World Weather Information Service）：胡志明市月降水量（1991–2020）`,provider:`世界氣象組織（WMO），資料由越南氣象水文機構提供`,license:`使用說明要求註明來源（“Acknowledgement must be given to the WMO World Weather Information Service (https://worldweather.wmo.int) as the source of information”）並照原值引用；此部分維持原條款，不在本教具的 CC 授權範圍內（https://worldweather.wmo.int/en/dataguide.html ）`,processing:`月降水量照原值（整數）顯示；年雨量由本站用12個月計算。氣溫取自日本氣象廳（見上一筆）。`,url:`https://worldweather.wmo.int/en/json/309_en.xml`},{id:`jma-normals-kawaguchiko`,kind:`data`,name:`平年值1991–2020：河口湖（47640）`,provider:`日本氣象廳（Japan Meteorological Agency，JMA）`,license:`Public Data License (Version 1.0)，與 CC BY 4.0 相容，須註明來源（https://www.jma.go.jp/jma/en/copyright.html ）。Source: Japan Meteorological Agency website (https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=49&block_no=47640 )`,processing:`取月平均氣溫、月降水量與年值，照原值顯示。測站位置與海拔（35.50°N、138.76°E、860公尺）取自同機關的測站表（https://www.jma.go.jp/bosai/amedas/const/amedastable.json ）。`,url:`https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=49&block_no=47640`},{id:`natural-earth-climate-mask`,kind:`data`,name:`Natural Earth 陸地輪廓（與「地球底座」一節的條目相同）`,provider:`Natural Earth（world-atlas）`,license:`公眾領域（Public Domain）`,processing:`分區只畫在陸地上：用同一份陸地輪廓做遮罩。`,url:`https://www.naturalearthdata.com/`}],note:`成因線索沿用「大氣環流與洋流」主題的資料。`},{id:`terrain`,title:`地形與水文`,basis:[{text:`地形分類與地形區名稱：課綱國中地理地Ab-Ⅳ-1 地形與海岸的分類、高中地理地Bb-Ⅴ-2 各類地形系統；地形區名稱的譯名參考國家教育研究院樂詞網。`,refs:[Kp,{label:`國家教育研究院樂詞網`,url:`https://terms.naer.edu.tw/`}]},{text:`等高線與地形剖面：先找出剖面線與等高線的交點，標到剖面圖，再連成曲線。「示意地形」的八種地形是本站用數學函式產生的理想化地形，不是真實地點，也沒有取用任何地形資料。`,refs:[Kp]},...en()?[Sm]:[],...us()?[wm]:[],...Zt()?[Mm]:[],...$t()?[Am]:[]],entries:[...us()?[Em]:[],{id:`tw-range-areas-method`,kind:`reference`,name:`五大山脈的大致範圍與走向線：山地定義與地形分區`,provider:`Körner 等（2011、2017）全球山地生物多樣性評估（GMBA）山地定義；林朝棨（1957）臺灣地形分區`,license:`學術文獻與政府網頁文字，只引用定義、分區界線與地名，不複製圖表`,processing:`「地形名稱」的五大山脈大致範圍由本網站計算。哪裡算山地：依 GMBA 的山地定義（Körner 等2011；Körner 等2017，Alpine Botany 第127卷）——3×3個相距30弧秒的點，最高與最低相差超過200公尺就算山地；原定義用固定的2.5弧分方格，本站改成以每一格為中心的移動視窗，高程用內政部20公尺數值地形模型，並扣掉谷底平地（縱谷、盆地、寬河谷）。怎麼分成五塊：依林朝棨（1957）臺灣地形分區的界線（本站未見原書，依中文維基百科〈中央山脈〉〈雪山山脈〉〈玉山山脈〉〈阿里山山脈〉條目的轉述）——匹亞南構造線（蘭陽溪、大甲溪上游、濁水溪、郡大溪、荖濃溪）、濁水溪、陳有蘭溪與楠梓仙溪、花東縱谷；河道用經濟部水利署河川河道。大甲溪上游到濁水溪上游之間沒有界河，由本站取兩條主稜之間的谷。五條主稜同時往外長，在河谷相遇，五塊互不重疊；加里山一帶併入雪山山脈。山脈兩端的岬角、低丘陵與河口一帶高差不到門檻，不畫進範圍，所以範圍比山脈的起訖短。範圍是示意。五大山脈走向線：由內政部20公尺數值地形（降成約200公尺的格網）沿主稜、經過主要山峰追出；起訖地名依交通部觀光署臺灣觀光資訊網各山脈頁的文字，並對照經濟部中央地質調查所《梨山》地質圖幅說明書與國立自然科學博物館館訊。`,url:`https://doi.org/10.1007/s00035-016-0182-6`},{id:`moi-dtm20`,kind:`data`,name:`全臺灣20公尺網格數值地形模型 DTM（2022、2025、2026年版；含澎湖、金門）`,provider:`內政部地政司`,license:Z(`內政部地政司 2022／2025／2026 全臺灣20公尺網格數值地形模型 DTM`),processing:`「地形與水文・臺灣」區域視圖的陸地高程：重新取樣成約400、100、30公尺三級格網，依高度分層設色並加上光源在西北的山體陰影；陸地或海洋以內政部國土測繪中心的縣市界為準。也用來計算「地形名稱」五大山脈的大致範圍與走向線（見〈五大山脈的大致範圍與走向線〉），以及臺中、埔里、泰源盆地名稱點的範圍。「人文環境特色・臺灣」選「地形」底圖時，陸地用同一份約400、100公尺格網與同一套設色、陰影（海不畫）。`+zm(`臺灣陸地的立體地形，以及山名標籤貼在山頂的高度（約400、100公尺格網）。`)+Bm(`由高程計算可視範圍，含地球曲率與大氣折射（折射係數七分之一）、眼睛離地1.6公尺；預設的65座山峰與2個車站先用約50公尺格網算好（其中玉山、雪山、北大武山、七星山與兩個車站用約25公尺格網），地圖上點的地方用約200、100公尺格網即時計算。`),url:`https://data.gov.tw/dataset/176927`},{id:`nlsc-boundary-1140318`,kind:`data`,name:`直轄市、縣市界線與鄉鎮市區界線（TWD97 經緯度，1140318版）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 2025 直轄市、縣市界線（TWD97 經緯度）1140318版；內政部國土測繪中心 2025 鄉鎮市區界線（TWD97 經緯度）1140318版`),processing:`「地形與水文・臺灣」區域視圖的縣市界、鄉鎮市區界與名稱，以及判斷陸地或海洋的海岸線：界線經簡化（縣市之間與縣市內部的界線容許約60公尺、海岸約5公尺），以原圖為準。`+zm(`判斷哪裡是陸地、哪裡是海。`),url:`https://data.gov.tw/dataset/7441`},{id:`wra-rivers-reservoirs`,kind:`data`,name:`河川河道（資料集25781）、水庫蓄水範圍（資料集13795）；河川支流（資料集25780）只用來核對名稱`,provider:`經濟部水利署`,license:Z(`經濟部水利署 2026 河川河道（統計年度2000，詮釋資料2026-11-14更新）；經濟部水利署 2024 水庫蓄水範圍（建置日期20240617）；經濟部水利署 2026 河川支流（統計年度2000）`),processing:`「地形與水文・臺灣」區域視圖的河川湖泊：取33條河川的河道面、27座水庫、壩與攔河堰的蓄水範圍，以及日月潭、澄清湖、大鵬灣、鯉魚潭（花蓮縣壽豐鄉）的水面；轉成經緯度後簡化（容許約25公尺），以原圖為準。河道也用來劃分「地形名稱」五大山脈大致範圍的界河（見〈五大山脈的大致範圍與走向線〉）。`,url:`https://data.gov.tw/dataset/25781`},{id:`wra-basin`,kind:`data`,name:`經濟部水利署 2020 河川流域範圍圖（資料集9823；清冊建置日期20201007，圖資2000年產製）`,provider:`經濟部水利署`,license:`政府資料開放授權條款－第1版：此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。政府資料開放授權條款：https://data.gov.tw/license`,processing:`「地形與水文・臺灣」區域視圖的流域：取11條主要河川的流域範圍，相鄰流域共用同一條界線、簡化（容許約70公尺），靠海的一側沿內政部國土測繪中心縣市界的海岸線；以原圖為準。`,url:`https://data.gov.tw/dataset/9823`},{id:`hydrobasins`,kind:`data`,name:`HydroBASINS v1c（標準版，第12層；亞洲、南美洲）`,provider:`World Wildlife Fund（WWF）HydroSHEDS`,license:`HydroSHEDS 授權合約（HydroBASINS 適用同一份合約）。這份流域資料依 HydroSHEDS 授權使用，不適用本站的 CC 授權，不得單獨取用、散布。`,processing:`「地形與水文」全球視圖的長江、黃河、恆河、亞馬孫河流域範圍取自 HydroBASINS，經合併化簡（同一條河的子流域合併成一個範圍，界線容許約5公里）；恆河只畫本流（與布拉馬普得拉河匯流處以上），長江不含淮河，黃河含鄂爾多斯內流區。This product 數位地球儀 incorporates data from the HydroSHEDS version 1 database which is © World Wildlife Fund, Inc. (2006-2022) and has been used herein under license. WWF has not evaluated the data as altered and incorporated within 數位地球儀, and therefore gives no warranty regarding its accuracy, completeness, currency or suitability for any particular purpose. Portions of the HydroSHEDS v1 database incorporate data which are the intellectual property rights of © USGS (2006-2008), NASA (2000-2005), ESRI (1992-1998), CIAT (2004-2006), UNEP-WCMC (1993), WWF (2004), Commonwealth of Australia (2007), and Her Royal Majesty and the British Crown and are used under license. The HydroSHEDS v1 database and more information are available at https://www.hydrosheds.org. Lehner, B., Verdin, K., Jarvis, A. (2008): New global hydrography derived from spaceborne elevation data. Eos, Transactions, AGU, 89(10): 93-94. 引用：Lehner, B., Grill G. (2013): Global river hydrography and network routing: baseline data and new approaches to study the world's large river systems. Hydrological Processes, 27(15): 2171–2186. Data is available at www.hydrosheds.org.`,url:`https://www.hydrosheds.org/products/hydrobasins`},{id:`gsmma-50k-fault`,kind:`data`,name:`五萬分之一臺灣地質圖—斷層（地質資料整合查詢 WMS 服務）`,provider:`經濟部地質調查及礦業管理中心`,license:Z(`經濟部地質調查及礦業管理中心 2026 五萬分之一臺灣地質圖—斷層（地質資料整合查詢 WMS 服務，2026年12月取用）`),processing:`加里山山脈東界的斷層線位：經濟部地質調查及礦業管理中心「五萬分之一臺灣地質圖—斷層」（地質資料整合查詢 WMS 服務），依政府資料開放授權條款第1版使用；本站描繪並簡化。`,url:`https://data.gov.tw/dataset/6695`},{id:`tw-landform-geology`,kind:`data`,name:`臺灣地形名稱的範圍：二十五萬分之一地層`,provider:`經濟部地質調查及礦業管理中心`,license:Z(`經濟部地質調查及礦業管理中心 2026 二十五萬分之一地層（地質雲，2026年12月25日下載；原資料未寫年份）`)+`同名圖資在政府資料開放平臺資料集6695標示這個條款。`,processing:`「地形名稱」的名稱點放在各地形範圍內離邊界最遠的地方。林口、桃園、大肚、八卦四處台地的範圍取紅土臺地堆積，大屯火山群取安山岩，新竹、苗栗丘陵取兩條大溪之間的頭嵙山層與卓蘭層。圖元屬於哪一處由本站對照。`,url:`https://data.gov.tw/dataset/6695`},{id:`wra-groundwater-region`,kind:`data`,name:`臺灣地形名稱的範圍：地下水分區範圍圖（資料集129317）`,provider:`經濟部水利署`,license:Z(`經濟部水利署 2026 地下水分區範圍圖（2026年12月27日下載）`),processing:`「地形名稱」的名稱點：臺北盆地、濁水溪沖積平原、嘉南平原、屏東平原、蘭陽平原、花東縱谷平原用同名分區的範圍。臺中盆地用臺中地區分區，扣掉台地，只取坡度5%以下的低平地；埔里、泰源盆地由內政部20公尺數值地形依坡度劃出。平地與坡地的門檻（坡度5%）同農業部土地面積統計的定義。`,url:`https://data.gov.tw/dataset/129317`},{id:`moi-placename-natural`,kind:`data`,name:`臺灣地區地名資料_自然地理實體類（資料集40456）`,provider:`內政部`,license:Z(`內政部 2026 臺灣地區地名資料_自然地理實體類（2026年12月27日下載）`),processing:`「地形名稱」的鵝鑾鼻、野柳、烏石鼻用官方點位；龜山島、基隆嶼用來核對。其他島嶼取離岸最遠的點、岬角取海岸線的端點，都由內政部國土測繪中心的鄉鎮市區界線算出。`,url:`https://data.gov.tw/dataset/40456`},{id:`etopo2022-15s`,kind:`data`,name:`ETOPO 2022 Global Relief Model，15弧秒，冰面（surface）版 v1`,provider:`NOAA National Centers for Environmental Information (NCEI)`,license:`CC0 1.0`,processing:`「地形與水文・臺灣」區域視圖（東經118.0～122.5度、北緯21.7～26.5度）的海底地形；雪山山脈北段內政部 DTM 缺漏的一塊也以它補上。引用：NOAA National Centers for Environmental Information. 2022: ETOPO 2022 15 Arc-Second Global Relief Model. https://doi.org/10.25921/fd45-gt74`+zm(`臺灣周邊約450公尺的高程格網，補上另外兩份高程沒有涵蓋的陸地（海面一律畫成平的）。`)+Bm(`臺灣島以外的範圍與 DTM 沒有資料處的高程（約400公尺格網；海面當成0公尺）。`),url:`https://doi.org/10.25921/fd45-gt74`},{id:`copernicus-glo30`,kind:`data`,name:`Copernicus DEM GLO-30（30公尺；含建物與樹冠高度的地表模型）`,provider:`European Union / ESA（Copernicus）`,license:`Copernicus DEM 免費授權（依授權第6(b) 條顯名、第6(c) 條聲明）`,processing:`富士山區域，以及「地形與水文・臺灣」區域視圖的馬祖、烏坵與福建沿岸陸地：重新取樣成約100、30公尺格網後分層設色（「人文環境特色・臺灣」的「地形」底圖也用其中馬祖、烏坵的部分）。顯名（授權第6(b) 條）：produced using Copernicus WorldDEM™-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved。聲明（授權第6(c) 條）：The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM™-30（依法或受託負責 Copernicus 計畫的機構，對 Copernicus WorldDEM™-30的任何使用不負任何責任）。`+zm(`馬祖、烏坵與福建沿岸陸地，以及富士山的立體地形。`)+Bm(`馬祖、烏坵與福建沿岸陸地的高程（約400公尺格網）。`),url:`https://registry.opendata.aws/copernicus-dem/`},{id:`copernicus-glo90`,kind:`data`,name:`Copernicus DEM GLO-90（90公尺；含建物與樹冠高度的地表模型）`,provider:`European Union / ESA（Copernicus）`,license:`Copernicus DEM 免費授權（依授權第6(b) 條顯名、第6(c) 條聲明）`,processing:`大峽谷區域的陸地高程。顯名（授權第6(b) 條）：produced using Copernicus WorldDEM™-90 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved。聲明（授權第6(c) 條）：The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM™-90（依法或受託負責 Copernicus 計畫的機構，對 Copernicus WorldDEM™-90的任何使用不負任何責任）。`+zm(`大峽谷的立體地形。`),url:`https://registry.opendata.aws/copernicus-dem/`},{id:`profile-lakes`,kind:`data`,name:`剖面圖的湖泊範圍與湖面高度（本站整理）`,provider:`本站整理自 Natural Earth 1:50m lakes 與 ETOPO 2022`,license:`—`,processing:`湖泊範圍用地形底圖同一份 Natural Earth 1:50m 湖泊遮罩（約4.9公里格）；裏海從海洋中扣掉、改當湖（湖面海平面下28公尺）。湖面高度：裏海、五大湖查表（見下兩條）；ETOPO 2022 在湖內幾乎同一個高度的湖（資料只有湖面、沒有湖底，例如坦干依喀湖、維多利亞湖、死海）取湖內最常見的高度；其餘有湖底水深的湖（例如貝加爾湖）以「ETOPO 湖岸推估」：湖外一圈約5公里內陸地高度的第10百分位。湖面範圍變化大的湖（南鹹海、烏爾米耶湖）與澳大利亞的間歇性鹽湖不畫水；死海只畫北邊的湖（南邊的蒸發池一帶不畫水、不標名稱）。DAHITI 湖面高度資料的授權未確認，未使用。`,url:``},{id:`samant-prange-2023`,kind:`data`,name:`Samant & Prange（2023）Climate-driven 21st century Caspian Sea level decline estimated from CMIP6 projections，Communications Earth & Environment 4, 357`,provider:`Samant, R. & Prange, M.`,license:`期刊論文（只引用數值）`,processing:`剖面圖的裏海湖面：取文中近年湖面約海平面下28公尺（湖面近年持續下降）。`,url:`https://doi.org/10.1038/s43247-023-01017-8`},{id:`noaa-great-lakes-lwd`,kind:`data`,name:`NOAA〈Great Lakes Water Level Datums〉低水位基準（Low Water Datum，IGLD 1985）`,provider:`NOAA Center for Operational Oceanographic Products and Services`,license:`美國聯邦政府著作（公有領域）`,processing:`剖面圖的五大湖湖面：蘇必略湖183.2、密西根湖與休倫湖176.0、伊利湖173.5、安大略湖74.2公尺（低水位基準，實際湖面通常略高）。`,url:`https://tidesandcurrents.noaa.gov/gldatums.html`},{id:`profile-taiwan-water`,kind:`data`,name:`剖面圖的臺灣湖潭、水庫水面與河道（本站整理）`,provider:`本站整理自經濟部水利署〈河川河道〉〈水庫蓄水範圍〉與內政部20公尺數值地形模型`,license:`—`,processing:`湖潭、水庫的水面高度：數值地形在水面量到的是測量當時的水位，取水面範圍內最常見的高度；沒有湖底資料，剖面只畫貼著水面的一層薄水。河川：剖面線經過〈河川河道〉的河道面時畫一層薄水色並標河名（示意）。世界大河只標剖面線與河的交點（Natural Earth 河川主流線，同「河川」方塊）。`,url:``},{id:`profile-global`,kind:`data`,name:`全球視圖剖面圖的高度資料（本站整理）`,provider:`本站整理自 ETOPO 2022（2弧分全球格網、區域較細格網）與內政部20公尺數值地形模型`,license:`—`,processing:`全球視圖的剖面沿線取 ETOPO 2022 的2弧分全球格網（赤道附近約3.7公里一格）；線經過喜馬拉雅、安地斯、東非、阿爾卑斯、臺灣周邊等已做好的區域時，改用該區較細的格網（1弧分、15弧秒），線長1,600公里以內、經過喜馬拉雅、安地斯、日本與朝鮮半島、阿空加瓜山、挑戰者深淵一帶時用30弧秒格網（約0.9公里一格），經過富士山、大峽谷時用 Copernicus DEM，經過臺灣陸地時用內政部20公尺數值地形模型的衍生網格（線長500公里以內才用到30公尺級）。取樣點數依線長與經過的最細格距決定（最多8,000點），圖下小字寫的是這條線實際用到的格距。長的自己畫的線走大圓（地球表面兩點間最短的路線），預設的沿緯線剖面照緯線走。格網是一格格的平均，所以剖面上的山頂會比實際低，海溝底會比實際淺（例如馬里亞納海溝剖面線上最深約10,500公尺、實測約10,900公尺）；線旁5公里內的世界山峰（珠穆朗瑪峰、阿空加瓜山、吉力馬札羅山、白朗峰、馬特洪峰、富士山）另外標出實際高度（同本站地形名稱卡）。剖面線經過哪些地形區，依 Natural Earth 1:10m 地理區（公眾領域）的範圍判定，名稱用本站的地形名稱；範圍只是大致界線。剖面線經過哪些海洋，依國際海道測量組織 S-23《Limits of Oceans and Seas》第3版（1953）的海域界線簡化判定；臺灣海峽依 Yu 與 Song（1993，臺灣大學海洋研究所）的南北界（富貴角—海壇島、鵝鑾鼻—東山島）；臺灣東側在 S-23 屬北太平洋的菲律賓海，本站標「太平洋（菲律賓海）」，圖太窄時只寫「太平洋」。`,url:``},{id:`region-view-etopo`,kind:`data`,name:`喜馬拉雅山與青藏高原、安地斯山、馬里亞納海溝的區域視圖（本站整理）`,provider:`本站整理自 ETOPO 2022 與 Natural Earth 1:10m 陸地輪廓`,license:`—`,processing:`地形：喜馬拉雅、安地斯用 ETOPO 2022 的1弧分格網（赤道附近約1.9公里一格），放大後主要山區換成30弧秒格網（約0.9公里一格；平地存到1公尺，陡坡最多取到8公尺），馬里亞納與周圍補滿畫面的部分用2弧分格網（約3.7公里一格），交界處漸變。海陸：Natural Earth 1:10m 陸地輪廓以內，或高度在海平面以上的地方算陸地；低於海平面的內陸窪地仍畫成陸地。格網是一格格的平均，海溝底與山頂會比實測淺、低。`,url:``},{id:`region-view-reg2`,kind:`data`,name:`富士山、大峽谷、阿爾卑斯山、東非大裂谷的區域視圖，以及馬里亞納海溝區域視圖的海溝線（本站整理）`,provider:`本站整理自 Copernicus DEM、ETOPO 2022 與 Natural Earth 1:10m 陸地與湖泊輪廓`,license:`—`,processing:`地形：富士山用 Copernicus DEM GLO-30（約30公尺一格），大峽谷用 GLO-90（約90公尺一格），阿爾卑斯山用 ETOPO 2022 的15弧秒格網（約460公尺一格），東非大裂谷用1弧分格網（約1.9公里一格），放大後換成15弧秒格網（約460公尺一格）；阿爾卑斯山、東非大裂谷周圍補滿畫面的部分用2弧分格網，交界處漸變。海陸判斷同上一條。東非大裂谷的湖面用 Natural Earth 1:10m 湖泊輪廓（盧夸湖用 1:50m）。海溝線：馬里亞納海溝區域視圖的線沿 ETOPO 2022 的2弧分格網逐點找最深處，再平滑成曲線，是示意的軸線。`,url:``},{id:`region-view-rift-danley`,kind:`data`,name:`東非大裂谷說明卡：Danley 等（2012）〈The impact of the geologic history and paleoclimate on the diversification of East African cichlids〉，《International Journal of Evolutionary Biology》2012: 574851（DOI 10.1155/2012/574851）`,provider:`Patrick D. Danley、Martin Husemann、Baoqing Ding、Lyndsay M. Dipietro、Emily J. Beverly、Daniel J. Peppe`,license:`CC BY 3.0（https://creativecommons.org/licenses/by/3.0/ ）。只取事實並註明出處，圖文不複製`,processing:`裂谷分成東、西兩支，維多利亞湖在兩支之間的東非高原上；文字由本站改寫。`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC3408716/`},{id:`terrain-trench-hasterok`,kind:`data`,name:Ie()?`阿留申、千島、東加、爪哇、克馬德克海溝的軸線`:`阿留申、千島、東加、爪哇海溝的軸線`,provider:`Hasterok, D. 等（2022），Zenodo`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`改繪自 Hasterok, D. 等（2022）〈New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file〉（Version 1），Zenodo，https://doi.org/10.5281/zenodo.6586972 ，依 CC BY 4.0 使用。本站只取這${Ie()?`五`:`四`}條海溝的隱沒帶邊界段，接成一條線，座標不改；位置用 ETOPO 2022 的2弧分格網核對。範圍對照 GEBCO 海底地名辭典：千島海溝含原資料另標的堪察加段，東加海溝往南接到克馬德克海溝的北端（南緯25.8度）。`+(Ie()?`克馬德克海溝從那裡往南，畫到原資料標的南端（南緯37.5度）。`:``),url:`https://doi.org/10.5281/zenodo.6586972`},{id:`terrain-trench-aleutian-card`,kind:`data`,name:`阿留申海溝說明卡：USGS〈Seismicity of the Earth 1900–2010, Aleutian arc and vicinity〉等三份資料`,provider:`美國地質調查所（USGS）、美國國家海洋暨大氣總署海洋探勘計畫（NOAA Ocean Exploration）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒方向、群島與海溝的成因、兩端位置依 USGS 開放檔案報告2010-1083-B；長度依 NOAA（https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-seascape-alaska-ex2302-features-logan-updates-media-aleutian-trench/ ）；最深處與海嘯依 NOAA（https://oceanexplorer.noaa.gov/expedition-feature/okeanos-seascape-alaska-ex2304-features-geology/ ）。`,url:`https://pubs.usgs.gov/publication/ofr20101083B`},{id:`terrain-trench-kuril-card`,kind:`data`,name:`千島海溝說明卡：USGS〈Seismicity of the Earth 1900–2007, Kuril-Kamchatka arc and vicinity〉等三份資料`,provider:`美國地質調查所（USGS）、GEBCO 海底地名辭典、《Frontiers in Marine Science》`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒、群島與海溝的成因、範圍與長度、板塊移動速度依 USGS 開放檔案報告2010-1083-C（2,100公里是報告寫的島弧長度）；名稱依 GEBCO 海底地名辭典；最深處依《Frontiers in Marine Science》9: 812464（2022，https://doi.org/10.3389/fmars.2022.812464 ）。`,url:`https://pubs.usgs.gov/of/2010/1083/c/`},{id:`terrain-trench-tonga-card`,kind:`data`,name:`東加海溝說明卡：2006年5月3日地震事件頁的構造摘要等三份資料`,provider:`美國地質調查所（USGS）、GEBCO 海底地名辭典、Bongiovanni 等（2021）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒方向依 USGS；深度、「南半球最深」與接上克馬德克海溝的位置依 GEBCO 海底地名辭典；「在太平洋僅次於馬里亞納海溝」依 Bongiovanni 等（2021）《Geoscience Data Journal》（https://nora.nerc.ac.uk/id/eprint/530930/ ）。USGS 寫澳洲板塊，本站依國家教育研究院樂詞網寫印澳板塊。`,url:`https://earthquake.usgs.gov/earthquakes/eventpage/usp000eg5g/executive`},{id:`terrain-trench-java-card`,kind:`data`,name:`爪哇海溝（巽他海溝）說明卡：USGS〈Seismicity of the Earth 1900–2012, Java and vicinity〉等四份資料`,provider:`美國地質調查所（USGS）、《Frontiers in Marine Science》、Bongiovanni 等（2021）、GEBCO 海底地名辭典`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒與長度依 USGS 開放檔案報告2010-1083-N；「印度洋最深」依 Jamieson 等（2022）《Frontiers in Marine Science》9: 856992（https://doi.org/10.3389/fmars.2022.856992 ）；深度依 Bongiovanni 等（2021）《Geoscience Data Journal》（https://nora.nerc.ac.uk/id/eprint/530930/ ）；名稱依 GEBCO 海底地名辭典。USGS 寫印度板塊、澳洲板塊與巽他板塊，本站依國家教育研究院樂詞網寫印澳板塊與歐亞板塊。`,url:`https://pubs.usgs.gov/publication/ofr20101083N`},...Ie()?[{id:`terrain-trench-kermadec-card`,kind:`data`,name:`克馬德克海溝說明卡：2021年3月4日地震事件頁的構造摘要等四份資料`,provider:`美國地質調查所（USGS）、紐西蘭國家水與大氣研究院（NIWA）、紐西蘭保育部（DOC）、GEBCO 海底地名辭典`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`隱沒方向、隱沒帶長度與2021年地震依 USGS；深度、長度與南端位置依 NIWA（https://niwa.co.nz/news/scientists-explore-deepest-depths-kermadec-trench ）；「紐西蘭海域最深」依 DOC（https://www.doc.govt.nz/nature/habitats/marine/the-deep-ocean/ ）；北端依 GEBCO 海底地名辭典。USGS 寫澳洲板塊，本站依國家教育研究院樂詞網寫印澳板塊。`,url:`https://earthquake.usgs.gov/earthquakes/eventpage/us7000dflf/executive`}]:[],...Gm()?[Km]:[],{id:`terrain-place-points`,kind:`data`,name:`海峽、湖泊、運河與臺灣新增山峰的位置（本站整理）`,provider:`本站整理自 Natural Earth 1:10m 與內政部20公尺數值地形模型`,license:`—`,processing:`海峽、湖泊的名稱點放在水面中央，用 Natural Earth 1:10m 陸地與湖泊輪廓核對；鹹海的名稱點是原來湖盆的中央，羅布泊已經乾涸，位置是約略值。蘇伊士運河、巴拿馬運河的線取自 Natural Earth 1:10m 河川資料；基爾運河、伊利運河的線見下面兩條。臺灣新增的山峰放在數值地形模型的山頂最高格；寫「約」的高度是由模型讀出或取概數，不是測量標高。`,url:``},...Im,{id:`terrain-marine-regions`,kind:`data`,name:`Marine Regions 地名庫（部分海峽的名稱點）`,provider:`Flanders Marine Institute（VLIZ，比利時法蘭德斯海洋研究所）`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ；依據 https://www.marineregions.org/disclaimer.php ），須註明來源。Flanders Marine Institute (2026): MarineRegions.org. Available online at www.marineregions.org. Consulted on 2026-12-23.`,processing:`部分海峽的名稱點取自地名庫的點或海域範圍中心，再用 Natural Earth 1:10m 陸地輪廓核對落在海面上；經緯度取到小數第四位以內。`,url:`https://www.marineregions.org/`},{id:`terrain-canal-kiel`,kind:`data`,name:`PEGELONLINE 水位站位置（基爾運河的示意走線）`,provider:`Wasserstraßen- und Schifffahrtsverwaltung des Bundes（德國聯邦水道航運管理局）`,license:`DL-DE→Zero-2.0（https://www.govdata.de/dl-de/zero-2-0 ）`,processing:`取運河沿線6個水位站與兩端海側各1個水位站的經緯度，由西向東依序連成線。站與站之間是直線，不是運河的實際彎曲，所以標「示意走線」。`,url:`https://www.pegelonline.wsv.de/`},{id:`terrain-canal-erie`,kind:`data`,name:`紐約州運河船閘、升降橋、擋水閘與美國地質調查所測站的位置（伊利運河的示意走線）`,provider:`New York State Canal Corporation（紐約州運河公司，資料公布於 data.ny.gov）；U.S. Geological Survey（美國地質調查所）`,license:`紐約州部分依〈OPEN-NY Terms of Use〉（2013-03-08版）：可自由使用，不要求標示來源，授權可撤回（https://data.ny.gov/download/77gx-ii52/application/pdf ）；美國地質調查所部分為美國政府作品，公有領域（U.S. Public Domain）`,processing:`取兩份資料公布的經緯度，由東向西依序連成線，點與點之間是直線，所以標「示意走線」。線是現在通航的路線：東端接哈德遜河，西端接尼加拉河，和1825年完工時的路線不完全相同。`,url:`https://data.ny.gov/Transportation/Canal-System-Locks/ta83-js48`},{id:`terrain-china-waterworks`,kind:`reference`,name:`京杭大運河、平陸運河的示意走線與三峽大壩、都江堰的位置（本站整理）`,provider:`聯合國教科文組織世界遺產中心〈The Grand Canal〉〈Mount Qingcheng and the Dujiangyan Irrigation System〉；廣西壯族自治區交通運輸廳公布的《廣西壯族自治區平陸運河保護與管理條例》；Natural Earth；Wikidata；GeoNames`,license:`只取位置，圖文不複製。Natural Earth 為公眾領域；Wikidata 為 CC0 1.0（https://creativecommons.org/publicdomain/zero/1.0/ ）。GeoNames 為 CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`大運河取17個遺產要素的座標，另有2點（鎮江、杭州）是估計；平陸運河依條例寫的起點（平塘江口）、經過地（靈山縣陸屋鎮、欽江）和終點（欽州港），取6個地點依序連成線：起點用 Natural Earth 的鬱江，其餘用 Wikidata 的座標；馬道、企石樞紐用所在的鎮代表，不是壩址。點與點之間是直線，所以標「示意走線」。都江堰取世界遺產頁的座標；三峽大壩的點放在壩體上，和 GeoNames 的點相差約0.5公里。`,url:`https://whc.unesco.org/en/list/1443/maps/`},...Pm,...Fm,...tn()?Lm:[],...en()?Cm:[],...Zt()?Nm:[],...U()?Rm:[],...$t()?[jm]:[],...vt()?Ph:[]],pending:`地形剖面工具已在各區域視圖與全球視圖上線；等高線只在區域視圖（全球視圖不畫等高線）。全球地形底圖的資料見「地球底座」。`,note:`地形剖面判斷海陸用的全球海陸遮罩（8192×4096經緯度網格），和「地球底座」的地形底圖是同一張：由 ETOPO 2022 高程與 Natural Earth 1:10m 陸地輪廓，依底圖的海陸判定規則算出，沒有另外取用其他資料。`},{id:`plates`,title:`板塊與地震火山分布`,basis:[{text:`板塊構造學說：地球最外層的岩石圈分成數個板塊，在軟流圈上緩慢移動；多數地震、火山與造山運動發生在板塊交界（108課綱自然科學領域 Ia-Ⅳ-2～4、EIa-Vc-1）。`,refs:[nm]},{text:`板塊邊界三類型：依相對運動分為聚合、張裂（分離）、錯動（轉形）三類（108課綱自然科學領域 EIa-Vc-2）。`,refs:[{label:`USGS〈Understanding plate motions〉`,url:`https://pubs.usgs.gov/gip/dynamic/understanding.html`},{label:`NOAA Ocean Exploration：plate boundaries`,url:`https://oceanexplorer.noaa.gov/facts/plate-boundaries.html`}]},{text:`大分水嶺：在古近紀、新近紀由澳大利亞東部的高地抬升形成；澳大利亞東部有些岩層早在志留紀初期就已經褶曲。`,refs:[{label:`澳大利亞地球科學局〈The long history of Australian landforms〉`,url:`https://www.ga.gov.au/scientific-topics/national-location-information/geography/history-of-australian-landforms`},{label:`新南威爾斯州地質調查所〈Statewide tectonics〉`,url:`https://resources.nsw.gov.au/geological-survey/geology/statewide-tectonics`}]},{text:`古老陸塊的地勢：拉布拉多東北部與阿拉伯半島西南部有高大崎嶇的山地；澳大利亞的西部高原大多平坦或緩緩起伏。`,refs:[{label:`加拿大國家公園署〈Torngat Mountains National Park〉`,url:`https://parks.canada.ca/pn-np/nl/torngats/nature`},{label:`美國地質調查所 Open-File Report 87-512`,url:`https://pubs.usgs.gov/of/1987/0512/report.pdf`},{label:`澳大利亞氣象局〈Australian Water Resources Assessment 2012〉西南高原`,url:`https://www.bom.gov.au/water/awra/2012/documents/southwesternplateau-lr.pdf`},{label:`同書西北高原`,url:`https://www.bom.gov.au/water/awra/2012/documents/northwesternplateau-lr.pdf`},{label:`澳大利亞地球科學局〈The long history of Australian landforms〉`,url:`https://www.ga.gov.au/scientific-topics/national-location-information/geography/history-of-australian-landforms`}]},{text:`新、古褶曲（褶皺）山脈：都由板塊互相擠壓形成；新褶曲山脈年代較近、多半高聳，古褶曲山脈年代久遠、經長期侵蝕而多半較低緩。`,refs:[{label:`美國國家公園署〈Collisional Mountain Ranges〉`,url:`https://www.nps.gov/subjects/geology/plate-tectonics-collisional-mountain-ranges.htm`},{label:`國家地理學會〈Fold Mountain〉`,url:`https://education.nationalgeographic.org/resource/fold-mountain/`}]},{text:`新褶曲山脈的分類：新生代的兩大造山帶，也就是阿爾卑斯—喜馬拉雅帶與環太平洋帶。洛磯山脈的造山期由中生代延續到新生代早期。`,refs:[{label:`Faccenna 等（2021）〈Mountain building, mantle convection, and supercontinents: Holmes (1931) revisited〉，《Earth and Planetary Science Letters》564`,url:`https://par.nsf.gov/servlets/purl/10286578`},{label:`美國國家公園署〈Rocky Mountain System〉`,url:`https://www.nps.gov/articles/rockies.htm`},{label:`Horton 等（2022）〈The role of flat slab subduction, ridge subduction, and tectonic inheritance in Andean deformation〉，《Geology》50`,url:`https://doi.org/10.1130/G50094.1`},{label:`Johnson 與 Harley（2012）《Orogenesis: The Making of Mountains》第5章摘要，劍橋大學出版社`,url:`https://www.cambridge.org/core/books/abs/orogenesis/evolution-of-orogens/7E181E579F7C387E3A4843093717E60E`},{label:`Teixell 等（2007）〈Geodinámica de las Cordilleras del Alto y Medio Atlas〉，《Revista de la Sociedad Geológica de España》20`,url:`https://ddd.uab.cat/pub/artpub/2007/181883/revsocgeoesp_a2007v20n3-4p333.pdf`},{label:`Vasey 等（2024）〈Episodic evolution of a protracted convergent margin … in the Greater Caucasus〉（美國地質調查所出版品庫）`,url:`https://pubs.usgs.gov/publication/70250643`},{label:`美國地質調查所〈Understanding plate motions〉`,url:`https://pubs.usgs.gov/gip/dynamic/understanding.html`},{label:`美國地質調查所〈Seismicity of the Earth 1900–2010, Middle East and Vicinity〉（Open-File Report 2010-1083-K）`,url:`https://pubs.usgs.gov/publication/ofr20101083K`},{label:`Wells 等（1994）〈Geologic Map of the Tillamook Highlands, Northwest Oregon Coast Range〉（美國地質調查所 Open-File Report 94-21）`,url:`https://pubs.usgs.gov/of/1994/0021/report.pdf`},{label:`Oszczypko 與 Ślączka（1989）〈The evolution of the Miocene basin in the Polish Outer Carpathians and their foreland〉，《Geologica Carpathica》40`,url:`https://www.sav.sk/journals/uploads/07080943GC_89_40_No1_23-36_Oszczypko%20et%20Slaczka.pdf`}]},{text:`古褶曲山脈的分類：古生代的造山帶，例如斯堪地那維亞山脈、阿帕拉契山脈、烏拉爾山脈。大分水嶺指岩層褶曲的年代；龍山山脈的成因不同，說明卡另外寫明。`,refs:[{label:`Faill（1998）〈A geologic history of the north-central Appalachians, Part 3: The Alleghany orogeny〉（美國地質調查所出版品）`,url:`https://www.usgs.gov/publications/a-geologic-history-north-central-appalachians-part-3-alleghany-orogeny`},{label:`英國地質調查所《The Pennines and adjacent areas》`,url:`https://webapps.bgs.ac.uk/memoirs/docs/B06061.html`},{label:`Gee 等（2008）〈From the Early Paleozoic Platforms of Baltica and Laurentia to the Caledonide Orogen of Scandinavia and Greenland〉，《Episodes》31`,url:`https://folk.uib.no/nglhe/Papers/Episodes%202008%20Gee%20et%20al%2007%20Early%20Proterozoic.pdf`},{label:`Hamilton（1970）〈The Uralides and the motion of the Russian and Siberian Platforms〉（美國地質調查所出版品庫）`,url:`https://pubs.usgs.gov/publication/70226793`},{label:`Abbott 與 Cook（2024）〈The Drakensberg Mountains: Southern Africa’s Barrier of Spears〉，美國地質學會《GSA Today》34(6)`,url:`https://rock.geosociety.org/net/gsatoday/archive/34/6/pdf/i1052-5173-34-6-20.pdf`},{label:`新南威爾斯州地質調查所〈Statewide tectonics〉`,url:`https://www.resources.nsw.gov.au/geological-survey/geology/statewide-tectonics`}]},{text:`全球板塊邊界的學術資料：Hasterok 等（2022）整合多份板塊模型與地質區資料，為每段邊界標出類型（張裂、聚合、隱沒、轉形錯動等）；PB2002（Bird 2003）是常用的全球板塊邊界數值模型。本站以前者為主、後者對照，並歸成聚合、張裂、錯動三類（108課綱自然科學領域 EIa-Vc-2）。`,refs:[{label:`Hasterok 等（2022）New maps of global geological provinces and tectonic plates，Earth-Science Reviews 231`,url:`https://doi.org/10.1016/j.earscirev.2022.104069`},{label:`Bird (2003) An updated digital model of plate boundaries`,url:`https://doi.org/10.1029/2001GC000252`}]},{text:`庫頁島到日本中部一帶，有些研究另劃出鄂霍次克板塊或阿穆爾板塊；本站依日本氣象廳的劃法，寫成歐亞板塊與北美板塊。`,refs:[{label:`日本氣象廳〈地震発生のしくみ〉`,url:`https://www.jma.go.jp/jma/kishou/know/jishin/jishin/about_eq.html`}]},...Sp()?[{text:`岩石分類：火成岩、沉積岩、變質岩三大類，特徵和成因各不相同（108課綱自然科學領域 Fa-Ⅳ-2）；還沒固結的沉積物、冰原與冰河不屬於三大類，分開標示。`,refs:[{label:`經濟部地質調查及礦業管理中心《地質百科》〈岩石〉`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=143272&ctNode=1233&mp=105`},{label:`美國國家公園署〈Igneous Rocks〉`,url:`https://www.nps.gov/subjects/geology/igneous.htm`},{label:`美國國家公園署〈Sedimentary Rocks〉`,url:`https://www.nps.gov/subjects/geology/sedimentary.htm`},{label:`美國國家公園署〈Metamorphic Rocks〉`,url:`https://www.nps.gov/subjects/geology/metamorphic.htm`},{label:`美國地質調查所詞彙庫〈unconsolidated deposits〉`,url:`https://apps.usgs.gov/thesaurus/term-simple.php?thcode=2&code=1199`},{label:`美國國家冰雪資料中心〈Glaciers〉`,url:`https://nsidc.org/learn/parts-cryosphere/glaciers`}]},{text:`臺灣的岩石歸類：岩性依地層資料的說明欄；雪山山脈的地層受造山運動影響，輕度變質，所以硬頁岩、板岩與大桶山層歸變質岩。中央山脈東側的蛇紋岩由區域變質形成，歸變質岩；火山碎屑岩歸火成岩，是分類上的選擇。金門的歸類依地質圖說明書；馬祖的歸類依文獻的文字描述，不是地質圖。`,refs:[{label:`經濟部地質調查及礦業管理中心《山崩與地滑地質敏感區劃定計畫書》新竹縣市`,url:`https://www.gsmma.gov.tw/uploads/1695373987626CtmTVogP.pdf`},{label:`經濟部地質調查及礦業管理中心《山崩與地滑地質敏感區劃定計畫書》苗栗縣`,url:`https://www.gsmma.gov.tw/uploads/1695373986880nMle6rFr.pdf`},{label:`經濟部地質調查及礦業管理中心《山崩與地滑地質敏感區劃定計畫書》花蓮縣`,url:`https://www.gsmma.gov.tw/uploads/1695373422835NIiA1qEW.pdf`},{label:`Chen 等（2019），Tectonics`,url:`https://doi.org/10.1029/2019TC005604`},{label:`經濟部地質調查及礦業管理中心《地質百科》〈蛇紋石〉`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=125971&ctNode=1233&mp=105`},{label:`鄭遠昌（2016）〈金門海岸的特殊地景〉，《地景保育通訊》42`,url:`https://landscape.forest.gov.tw/File/Periodicals/AF-BA-E9-E4-39-05-93-F0-1D-6D-13-C4-36-8B-5C-67.pdf`},{label:`林蔚等（2011）《五萬分之一地質圖金門地區說明書》，經濟部中央地質調查所`,url:`https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=%2F2011%2F20110273%2F0006.pdf`},{label:`林務局《臺灣的地景百選3》〈烈嶼青岐村海岸與復興嶼〉`,url:`https://www.forest.gov.tw/file/73611`},{label:`連江縣政府（2018）《107年度國土綠網地質公園推動計畫成果報告書》（馬祖各島的岩石）`,url:`https://www.forest.gov.tw/file/71952`},{label:`《地景保育通訊》45（2017）地質公園專論（馬祖的岩石）`,url:`https://landscape.forest.gov.tw/File/Periodicals/F2-09-A3-12-07-0B-48-EB-AD-7A-FC-03-C0-C8-55-81.pdf`}]}]:[],{text:`臺灣一帶的板塊邊界依中央氣象署的畫法，把歐亞板塊與菲律賓海板塊的交界畫在花東縱谷，往南經巴士海峽到呂宋島東側；馬尼拉海溝的位置取自 PB2002（Bird 2003），北端到臺灣西南外海的一段取自 Hasterok 等（2022）。學術資料的畫法與此不同：例如 Hasterok 等（2022）把兩個板塊的主要界線畫在臺灣東方外海的東呂宋海溝，臺灣本島劃入兩者之間的變形帶，馬尼拉海溝列為次要邊界。`,refs:[tm,em]},{text:`板塊移動方向：依 NNR-MORVEL56 板塊運動模型（Argus, Gordon & DeMets 2011）的板塊角速度，在箭頭所在位置計算移動方向與速率；參考框架為「無淨旋轉」（全球岩石圈整體不轉動）。印澳板塊的印度、澳洲部分分別用印度、澳洲板塊的角速度，非洲板塊用努比亞板塊的角速度；南極、蘇格夏板塊不畫箭頭。箭頭位置與長度由本站選定，長度不代表速率。`,refs:[{label:`Argus, Gordon & DeMets (2011) Geologically current motion of 56 plates relative to the no-net-rotation reference frame, G³ 12, Q11001`,url:`https://doi.org/10.1029/2011GC003751`},{label:`驗算：Altamimi 等 (2023) ITRF2020 plate motion model, GRL 50`,url:`https://doi.org/10.1029/2023GL106373`}]},{text:`地震：規模表示地震釋放能量的大小，本站資料以地震矩規模為主；震源深度依中央氣象署分為極淺、淺層、中層、深層四級，最深可到約700公里，依美國地質調查所。`,refs:[{label:`USGS〈Magnitude Types〉`,url:`https://www.usgs.gov/programs/earthquake-hazards/magnitude-types`},rm,{label:`USGS〈At what depth do earthquakes occur?〉`,url:`https://www.usgs.gov/faqs/what-depth-do-earthquakes-occur-what-significance-depth`}]},...rl()?Gh:[],...Wd()?qh:[],{text:`著名地震的規模：臺灣的事件以中央氣象署的芮氏規模（ML）為主，另附美國地質調查所的地震矩規模（Mw）；其他地區以美國地質調查所的地震矩規模為主，並列當地機構的數值。兩種規模的算法不同，同一次地震的數字會不一樣。「二十世紀臺灣陸地上規模最大」是依中央氣象署的規模。`,refs:[{label:`中央氣象署地震測報中心〈1901年後災害性地震列表〉`,url:`https://scweb.cwa.gov.tw/zh-tw/page/disaster/5`},{label:`中央氣象局技術報告 MOTC-CWB-90-E-17（第24頁：集集地震的規模）`,url:`https://scweb.cwa.gov.tw/Uploads/Reports/MOTC-CWB-90-E-17.pdf`},{label:`中央氣象署地震測報中心〈地震百問〉70（臺灣損害、死傷最大的地震）`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/71`}]},{text:`火山：全球地震、火山分布在特定的地帶，且兩者相當吻合（108課綱自然科學領域 Ia-Ⅳ-4）；火山資料依史密森尼全球火山計畫的全新世火山清單。`,refs:[{label:`Global Volcanism Program, Smithsonian Institution`,url:`https://volcano.si.edu/`},{label:`日本氣象廳〈55. Fujisan〉（富士山寶永噴發的起訖日期）`,url:`https://www.data.jma.go.jp/vois/data/filing/souran_eng/volcanoes/055_fujisan.pdf`}]}],entries:[{id:`ftj-world-terrain-plates`,kind:`reference`,name:`世界地形圖（確定版，2026）上的板塊邊界`,provider:`翻轉地理教室`,license:Lh,processing:`板塊邊界改用 Hasterok 等 2022 與 PB2002 繪製後，以這張圖比對校正邊界位置與齒向（本站不從圖上取線）。`,url:Ih},{id:`fold-ridges`,kind:`data`,name:`褶曲山脈符號的位置（山脈範圍與主要山脊）`,provider:`本站計算；高程：NOAA NCEI ETOPO 2022；山脈範圍：Natural Earth 1:10m`,license:`ETOPO 2022：CC0 1.0；Natural Earth：公眾領域`,processing:`山脈範圍取 Natural Earth 1:10m Geography Regions；本寧山脈沒有收錄，改用 ETOPO 2022 高程，取泰恩河谷到峰區之間高度200公尺以上的地方。在範圍內依60弧秒高程的相對高度、高度與起伏算出主要山脊（大分水嶺只看高度，不看起伏），平滑後約每100公里取一點；地圖上的山形符號沿這條線等間距排列，山脈越長、符號越多。`,url:`https://www.ncei.noaa.gov/products/etopo-global-relief-model`},{id:`ftj-atlas-plates-notes`,kind:`reference`,name:`《115年全攻略填圖集（解答）》主題20世界地形（第15、22、27頁）、東南亞主題（第24頁）、大洋洲主題`,provider:`翻轉地理教室`,license:Lh,processing:`板塊邊界說明卡的地名與說法（安地斯山脈、阿空加瓜山、菲律賓海板塊、菲律賓多地震、山脈走向受板塊擠壓方向影響、阿爾卑斯山、亞特拉斯山、紐西蘭北島多火山、東非大裂谷、東非高原、紅海）用這本圖集比對；文字由本站改寫，圖不複製。`,url:Ih},{id:`hasterok-cratons`,kind:`data`,name:`New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file（Version 1）（古老陸塊範圍）`,provider:`Hasterok, D. 等（2022），Zenodo`,license:`CC BY 4.0`,processing:`古老陸塊範圍：改繪自 Hasterok, D. 等（2022）〈New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file〉（Version 1），Zenodo，https://doi.org/10.5281/zenodo.6586972 ，依 CC BY 4.0 授權（https://creativecommons.org/licenses/by/4.0/）使用。本站已選取部分地質區、合併、裁切到陸地範圍（拉布拉多一塊另以魁北克省、紐芬蘭與拉布拉多省的省界為西界與南界）、沿海岸往內縮約5公里並簡化。`,url:`https://doi.org/10.5281/zenodo.6586972`},{id:`cwa-plates-ref`,kind:`reference`,name:`〈地震百問〉56〈臺灣何以東部地區地震最多?〉；〈臺灣地區地震活動特性探討〉；世界板塊圖（〈地震百問〉51附圖）、七大板塊分布圖（數位科普網〈漂浮的大地—板塊運動〉附圖）`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`只參考，圖不複製：臺灣一帶（花蓮外海經花東縱谷、巴士海峽到呂宋島東側）的板塊邊界位置，臺灣本島一段的齒向；臺灣示意圖的板塊運動速率與方向說法。後兩項只參考圖，不採用百問51的文字說明。`,url:`https://scweb.cwa.gov.tw/zh-tw/guidance/faqdetail/57`},{id:`plates-schem-ai`,kind:`reference`,name:`板塊示意圖五張（海洋板塊隱沒、兩塊大陸相撞、海底中洋脊、陸地裂谷、臺灣）`,provider:`本網站製作`,license:`本網站製作`,processing:`示意圖，非按比例。圖以 AI 影像生成工具繪製，文字與箭頭由本網站加上。臺灣一張：上表面是 AI 生成圖，再由本網站修圖（刪去離臺灣太近的小島、把琉球海溝改畫到島鏈南側、補畫與那國島與西表島、淡化東岸外海的深色溝）；正面與右側兩個切面由本網站重畫，隱沒方向依中央氣象署地震測報中心〈臺灣地區地震活動特性探討〉與〈地震百問〉；板塊厚度、下沉角度、島嶼的大小與距離都是示意。`,url:``},...rl()?Kh:[],...Wd()?Jh:[],{id:`hasterok-boundaries`,kind:`data`,name:`New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file（Version 1）（板塊邊界（主要來源））`,provider:`Hasterok, D.; Halpin, J.; Collins, A.; Hand, M.; Kreemer, C.; Gard, M.; Glorie, S.（2022），Zenodo`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`板塊邊界與類型：改繪自 Hasterok, D. 等（2022）〈New maps of global geologic provinces and tectonic plates: global tectonics data and QGIS project file〉（Version 1），Zenodo，https://doi.org/10.5281/zenodo.6586972 ，依 CC BY 4.0 使用。本站已把原資料的板塊併成14塊，只畫合併後仍是兩塊不同板塊之間的邊界（東非大裂谷例外保留）；把邊界類型歸成聚合（含隱沒與碰撞）、張裂、錯動三類；依原資料的點序與上覆板塊畫三角齒（相模海槽一段依日本氣象廳改成北美板塊在上；哈馬赫拉北方一段構造複雜，不畫三角齒）；阿尤海槽原資料歸碰撞帶，依 Bird（2003）與 PB2002 的分類（慢速擴張的海槽）改成張裂邊界；查不到哪一塊板塊在上面、或各段說法互相矛盾的地方不畫三角齒：庫頁島、日本海東緣、系魚川—靜岡構造線、北非的馬格里布前緣逆衝帶、新幾內亞東南方外海的特羅布里恩海槽、巴拿馬南方外海約西經80.5度以東、拉姆—馬卡姆斷層最西端（這兩處把原資料的一段切成兩段）；中洋脊上長40公里以上的錯開段依 PB2002 的邊界分類切成錯動段，錯動方向（右移、左移）依原資料或 PB2002；小安地列斯以東與蘇格夏板塊南緣的幾段，錯動方向查不到一致的說法，不畫錯動箭頭；接上3處小缺口與換日線斷口。臺灣一帶（花蓮外海到呂宋島東側）不用這份資料的線，改依中央氣象署的畫法；馬尼拉海溝只取北緯20.63度以北的3點（北端在北緯21.97度、東經119.71度）。錯動邊界旁的黑色箭頭、交界兩側的金黃色短箭頭是本站依邊界類型加的示意，不代表實際速度。`,url:`https://doi.org/10.5281/zenodo.6586972`},{id:`pb2002`,kind:`data`,name:`PB2002 板塊邊界模型（Bird, P. (2003) An updated digital model of plate boundaries, Geochemistry Geophysics Geosystems 4(3), 1027, doi:10.1029/2001GC000252）`,provider:`Peter Bird；GeoJSON 轉檔：Hugo Ahlenius（Nordpil）、Peter Bird，GitHub fraxen/tectonicplates`,license:`ODC Attribution License 1.0（https://opendatacommons.org/licenses/by/1-0/ ）：Contains information from PB2002, which is made available under the ODC Attribution License.`,processing:`用來對照 Hasterok 等 2022 的邊界位置與三角齒的方向；馬尼拉海溝北緯20.63度以南的9點取 PB2002座標，原樣不改（以北改取 Hasterok 等2022），三角形朝東；中洋脊上的錯開段依 PB2002 原始資料（PB2002_steps）每一小段的邊界分類與相對運動，決定哪些段畫成錯動邊界、往哪邊錯開；點板塊名稱時亮起的外框由哪幾段邊界圍成，也依每一小段左右兩側的板塊判斷，並把小板塊併入大板塊（本站只取分類、方向與兩側的板塊，未轉載檔案）。`,url:`https://github.com/fraxen/tectonicplates`},...Sp()?[bm,xm]:[],{id:`usgs-comcat`,kind:`data`,name:`ANSS Comprehensive Earthquake Catalog（ComCat）地震目錄：規模6以上、1976-01-01至2026-01-01（世界標準時間）`,provider:`USGS Earthquake Hazards Program（美國地質調查所地震災害計畫）`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`以 USGS FDSN 事件查詢下載（format=csv、starttime=1976-01-01、endtime=2026-01-01、minmagnitude=6、orderby=time-asc；下載時間2026-11-28T16:13Z，即臺灣時間2026-11-29）；只留類型為地震（earthquake）的7,031筆，濾掉核爆54筆。規模取自目錄所列值，約87%為地震矩規模（Mw 系列）。點的顏色依震源深度分四級，分級依中央氣象署地震測報中心〈地震百問〉14.何謂淺層地震、深層地震?：0–30公里極淺地震、30–70公里淺層地震、70–300公里中層地震、300–700公里深層地震（剛好在分界上的歸較深的一級）。地點描述照 USGS 英文原文，未翻譯。`,url:`https://earthquake.usgs.gov/fdsnws/event/1/query?format=csv&starttime=1976-01-01&endtime=2026-01-01&minmagnitude=6&orderby=time-asc`},{id:`quake-signal-greenland`,kind:`data`,name:`Svennevig 等（2024）〈A rockslide-generated tsunami in a Greenland fjord rang Earth for 9 days〉，《Science》385，1196–1205`,provider:`Kristian Svennevig 等（丹麥與格陵蘭地質調查所等機構）`,license:`—（只取事實，文字由本站改寫）`,processing:`取2023年9月格陵蘭東部岩石與冰崩落進峽灣、引發海嘯，海水來回晃動的訊號被全球地震儀記錄、持續9天這幾項事實。`,url:`https://doi.org/10.1126/science.adm9247`},{id:`quake-signal-nepal`,kind:`data`,name:`2026年8月26日尼泊爾與中國邊界山區的山體與冰河崩塌、土石流：USGS 事件頁（us7000tbwb）、GFZ 新聞稿`,provider:`USGS Earthquake Hazards Program（美國地質調查所）、GFZ Helmholtz Centre for Geosciences（德國地球科學研究中心）`,license:`USGS：美國政府作品，公有領域；GFZ：—（只取事實）`,processing:`取事件的時間、地點、崩塌的是冰河和下方岩盤、一開始被記為地震、後來判定沒有發生地震這幾項事實；文字由本站改寫。`,url:`https://earthquake.usgs.gov/earthquakes/eventpage/us7000tbwb/executive`},{id:`famous-quakes-cwa`,kind:`data`,name:`著名地震（臺灣）：〈1901年後災害性地震列表〉、〈臺灣十大災害地震圖集〉、〈土壤液化〉事件頁、地震報告、〈地震百問〉、海嘯資訊、技術報告 MOTC-CWB-90-E-17`,provider:`中央氣象署`,license:`政府網站資料開放宣告（無償、可再授權，須註明出處）`,processing:`取臺灣14件地震的發生時間、震央、深度、規模、震度、傷亡與災情紀錄，以及2024年4月3日海嘯警報的發布時間；文字由本站改寫。1906、1935、1941、1951、1964年這5件的標記位置用氣象署座標，其餘9件用美國地質調查所座標。`,url:`https://scweb.cwa.gov.tw/zh-tw/page/disaster/5`},{id:`famous-quakes-nfa`,kind:`data`,name:`著名地震（臺灣）：〈臺灣地區天然災害損失統計表〉`,provider:`內政部消防署`,license:`只取統計數字並註明出處`,processing:`921等事件的死亡、失蹤、受傷人數。`,url:`https://www.nfa.gov.tw/cht/index.php?code=list&ids=233`},{id:`famous-quakes-ncdr`,kind:`data`,name:`著名地震（臺灣）：2022年9月18日池上地震災害事件應變作業報告；〈0403花蓮地震應變作業、地質特性及災情資料綜整〉（NCDR 113-A25）`,provider:`國家災害防救科技中心（NCDR）`,license:`只取事實並註明出處，圖文不複製`,processing:`池上地震的主要錯動斷層（中央山脈斷層）與高寮大橋災情；核對0403海嘯警報的發布時間。`,url:`https://ncdr.nat.gov.tw/presentation2023/pdf/area2/3/01%E5%9C%B0%E4%BA%BA%E7%B5%84-%E6%87%89%E7%94%A8%E9%A1%9E-20220918%E6%B1%A0%E4%B8%8A%E5%9C%B0%E9%9C%87%E7%81%BD%E5%AE%B3%E4%BA%8B%E4%BB%B6%E6%87%89%E8%AE%8A%E4%BD%9C%E6%A5%AD%E8%88%87%E7%8F%BE%E5%9C%B0%E5%8B%98%E6%9F%A5%E5%A0%B1%E5%91%8A.pdf`},{id:`famous-quakes-tw-others`,kind:`data`,name:`著名地震（臺灣）：其他官方資料`,provider:`國立自然科學博物館、行政院、中央災害防救會報、國家地震工程研究中心、地質調查及礦業管理中心、經濟部水利署、國防部、臺南市政府、臺灣臺南地方檢察署、內政部國土管理署、太魯閣國家公園管理處`,license:`只取事實並註明出處，圖文不複製`,processing:`早期地震的調查與災情、發震斷層、耐震規範與災害防救法、土壤液化、草嶺潭的變化（1942、1951年）、維冠金龍大樓的罹難人數、步道封閉與開放等；文字由本站改寫。`,url:`https://www.wra.gov.tw/epaper/Article_Detail.aspx?s=1196&n=30173`},{id:`famous-quakes-usgs`,kind:`data`,name:`著名地震（全部）：各事件頁的震源參數、災情摘要與構造說明`,provider:`USGS Earthquake Hazards Program（美國地質調查所地震災害計畫）`,license:`美國政府作品，公有領域（U.S. Public Domain）`,processing:`取發生時間、震央、深度、地震矩規模與傷亡摘要。地震目錄（1976–2025年）裡沒有的事件另外補畫；深度剛好10公里的多是資料不足時的固定值，說明卡有註明。`,url:`https://earthquake.usgs.gov/earthquakes/search/`},{id:`famous-quakes-jma`,kind:`data`,name:`著名地震（日本）：〈日本付近で発生した主な被害地震〉與各地震的特設頁`,provider:`日本氣象廳（Japan Meteorological Agency，JMA）`,license:`Public Data License (Version 1.0)，與 CC BY 4.0 相容，須註明來源（https://www.jma.go.jp/jma/en/copyright.html ）。Based on “日本付近で発生した主な被害地震” (Japan Meteorological Agency) (https://www.data.jma.go.jp/eqev/data/higai/higai1996-new.html )`,processing:`日本事件的規模（Mj）、最大震度與傷亡人數；文字由本站改寫，不是日本氣象廳製作。`,url:`https://www.data.jma.go.jp/eqev/data/higai/higai1996-new.html`},{id:`famous-quakes-world-others`,kind:`data`,name:`著名地震（世界）：其他官方與國際組織資料`,provider:`日本國土交通省、總務省消防廳、地震調查研究推進本部、國土地理院、復興廳、環境省、熊本市；聯合國人道事務協調廳（OCHA）、聯合國新聞、世界銀行；美國國家海洋暨大氣總署（NOAA）；墨西哥國家防災中心（CENAPRED）`,license:`只取事實並註明出處，圖文不複製`,processing:`災情、法規與制度改變、傷亡的不同統計；文字由本站改寫。`,url:`https://www.mlit.go.jp/hakusyo/mlit/r02/hakusho/r03/html/n1122000.html`},...Bh(),...Wh(),{id:`gvp-votw`,kind:`data`,name:`Volcanoes of the World 5.4.1 全新世火山清單（Holocene Volcano List，1,209座；2026-11-28下載）`,provider:`Global Volcanism Program, Smithsonian Institution`,license:`Smithsonian 使用條款：可供個人、教育與其他非商業用途使用；最低引用標準為標示「Global Volcanism Program, Smithsonian Institution」並連結首頁 https://volcano.si.edu/ 。資料庫彙編是美國政府雇員的職務成果（使用條款智慧財產權一節第 (2) 類）。這部分資料不在本教具的 CC 授權範圍內，不得商業使用；本站不使用 GVP 的照片。引用（照官方範例格式）：Global Volcanism Program, 2026. [Database] Volcanoes of the World (v. 5.4.1; 15 Nov 2026). Distributed by Smithsonian Institution, compiled by Venzke, E. https://doi.org/10.5479/si.GVP.VOTW5-2026.5.4`,processing:`取每座火山的名稱、國家、類型、活動證據、最近已知噴發年份、海拔與板塊環境，畫成橘紅三角形；名稱、國家與類別保留資料庫英文原文，類別的中文是本站的對照；有主權爭議寫法的13座國家欄顯示「—」。部分火山海拔改採該國機關等資料的數字：龜山島398、哥多伯西5,897、亞拉拉特5,137、波波卡特佩特5,419、培雷1,397、內瓦多德魯伊斯5,321、克拉卡托157（量的是「克拉卡托之子」）、麥拉匹2,968、基拉韋亞1,247、埃特納3,369、聖海倫斯2,539公尺，來源見「著名火山」與「火山海拔」各條。`,url:`https://volcano.si.edu/`},{id:`volc-elev-inegi`,kind:`data`,name:`火山海拔（波波卡特佩特）：〈Coordenadas geográficas y altitud de las elevaciones principales〉（主要高地的座標與海拔，2024年）`,provider:`墨西哥國家統計地理局（INEGI）`,license:Vh,processing:`波波卡特佩特火山的海拔5,419公尺。`,url:`https://www.inegi.org.mx/app/cuadroentidad/Mex/2024/01/1_3`},{id:`volc-elev-serka`,kind:`data`,name:`火山海拔（亞拉拉特）：《Ağrı 旅遊指南》（Ağrı Turizm Keşif Rehberi）`,provider:`土耳其 SERKA 區域發展機構（Serhat Kalkınma Ajansı）`,license:Vh,processing:`亞拉拉特火山的海拔5,137公尺；另用 Doğanay 的論文〈Ağrı Dağı ve Turistik Önemi〉核對，文中轉述土耳其測繪總局的地圖也是5,137公尺（https://dergipark.org.tr/tr/download/article-file/26631 ）。`,url:`https://www.serka.gov.tr/assets/upload/dosyalar/agri-turizm-kesif-rehberi.pdf`},{id:`natural-earth-plates`,kind:`data`,name:`Natural Earth 國家界線與陸地輪廓（與「地球底座」一節的條目相同）`,provider:`Natural Earth（world-atlas）`,license:`公眾領域（Public Domain）`,processing:`板塊邊界疊在全站共用的國界與海岸線上。`,url:`https://www.naturalearthdata.com/`}]},{id:`human`,title:`人文環境特色`,basis:[{text:`大洲是依慣例劃分的陸地單元，常用七大洲；歐洲與亞洲同在歐亞大陸上，多數地理學者因文化差異仍分成兩洲，分界線大致沿烏拉爾山脈向南到裏海與黑海，各家畫法不完全相同。本站採常見的走法：烏拉爾山脈、烏拉河、裏海、高加索山脈、黑海、博斯普魯斯海峽與達達尼爾海峽，其中高加索一段沿大高加索山的分水嶺。亞洲與非洲在蘇伊士地峽相連，本站以橫越地峽的蘇伊士運河為界。`,refs:[{label:`National Geographic〈Map Policy〉`,url:`https://www.nationalgeographic.org/about-us/map-policy`},{label:`教育部《重編國語辭典修訂本》〈歐羅巴洲〉`,url:`https://pedia.cloud.edu.tw/Entry/Detail/?title=歐羅巴洲`},{label:`〈亞細亞洲〉`,url:`https://pedia.cloud.edu.tw/Entry/Detail/?title=亞細亞洲`},{label:`Yardumian 與 Schurr〈The Peopling of the Caucasus〉（劍橋大學出版社，試讀）`,url:`https://assets.cambridge.org/97810095/20232/excerpt/9781009520232_excerpt.pdf`},{label:`National Geographic Education〈Isthmus〉`,url:`https://education.nationalgeographic.org/resource/isthmus/`},{label:`National Geographic Education〈Continent〉`,url:`https://education.nationalgeographic.org/resource/Continent/`}]},{text:`亞塞拜然與喬治亞的歸屬依分類標準而不同：聯合國統計司 M49 分區把兩國列在亞洲的西亞（Asia › Western Asia）；中華民國外交部全球資訊網列在「亞西地區」；兩國都在歐洲理事會的成員國名單上，足球協會都是歐洲足球總會（UEFA）的會員協會。`,refs:[{label:`聯合國統計司〈Standard country or area codes for statistical use (M49)〉`,url:`https://unstats.un.org/unsd/methodology/m49/overview/`},{label:`中華民國外交部全球資訊網 亞西地區〈亞塞拜然共和國〉`,url:`https://www.mofa.gov.tw/CountryInfo.aspx?CASN=3&n=162&sms=33&s=152`},{label:`〈喬治亞〉`,url:`https://www.mofa.gov.tw/CountryInfo.aspx?CASN=3&n=162&sms=33&s=162`},{label:`歐洲理事會〈成員國名單〉（Member States）`,url:`https://www.coe.int/en/web/portal/members-states`},{label:`UEFA 會員協會〈亞塞拜然〉`,url:`https://www.uefa.com/nationalassociations/aze/`},{label:`〈喬治亞〉`,url:`https://www.uefa.com/nationalassociations/geo/`},{label:`歐洲歌唱大賽官方網站〈Azerbaijan〉`,url:`https://www.eurovision.com/eurovision-song-contest/countries/azerbaijan/`}]},{text:`國界畫法：各國國界用 Natural Earth 資料，只改兩處。克里米亞：聯合國大會2014年3月27日通過第68/262號決議〈烏克蘭的領土完整〉，呼籲各國不承認克里米亞自治共和國與塞瓦斯托波爾市地位的改變，本站把半島畫在烏克蘭境內。西撒哈拉：自1963年起列在聯合國的非自治領土名單上，本站把它和摩洛哥之間的界線補畫出來。`,refs:[{label:`聯合國新聞〈Backing Ukraine’s territorial integrity, UN Assembly declares Crimea referendum invalid〉（2014-03-27）`,url:`https://news.un.org/en/story/2014/03/464812`},{label:`聯合國數位圖書館 A/RES/68/262〈Territorial integrity of Ukraine〉`,url:`https://digitallibrary.un.org/record/767565`},{label:`聯合國〈Non-Self-Governing Territories〉名單`,url:`https://www.un.org/dppa/decolonization/en/nsgt`}]},...Cp()?[fh]:[],...Pp()?[mh]:[],...kt()?[hh]:[],...Mp()?[vh]:[],...jp()?[xh]:[],...Np()?[Sh]:[],...Tt()?[wh,Dh]:[],{text:`課程對應：國中地理地Aa-Ⅳ-2 全球海陸分布。`,refs:[Kp]},{text:`臺灣的區域劃分沒有單一的法定分法，各機關的分法略有不同；「五大區域」依交通部觀光署臺灣觀光資訊網的地區劃分：北部、中部、南部、東部、離島地區。課程對應：國中地理地Af-Ⅳ-3 臺灣的區域發展及其空間差異。`,refs:[{label:`交通部觀光署 臺灣觀光資訊網〈北部地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000501`},{label:`〈中部地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000502`},{label:`〈南部地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000503`},{label:`〈東部地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000504`},{label:`〈離島地區〉`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000505`},Kp]},{text:`臺灣的自然保護區域依法源分為六類：自然保留區（文化資產保存法）、野生動物保護區與野生動物重要棲息環境（野生動物保育法）、國家公園與國家自然公園（國家公園法）、自然保護區（森林法）。類別名稱與處數依農業部林業及自然保育署「自然保護區域總表」（臺灣國家保護區系統面積統計表，2026年4月版共97處），再加上2026年9月公告設置的 pakaSan賽夏自然保護區，共98處；各類範圍可能互相重疊。`,refs:[{label:`農業部林業及自然保育署〈自然保護區域總表〉`,url:`https://www.forest.gov.tw/total`},{label:`農業部林業及自然保育署〈自然保護區〉`,url:`https://www.forest.gov.tw/nature_protect`}]}],entries:[{id:`human-eurasia-line`,kind:`data`,name:`洲界與洲別（各洲上色、歐洲與亞洲的分界、蘇伊士運河）`,provider:`本站計算；高程：NOAA NCEI ETOPO 2022；河流與海岸線：Natural Earth 1:10m`,license:`ETOPO 2022：CC0 1.0；Natural Earth：公眾領域`,processing:`洲界的走法依上方學理依據的文字定義，位置由資料算出。烏拉山、大高加索山：用60弧秒的高程格網（南北約1.9公里一格）和河道，算出山脈兩側流域的分水嶺；烏拉山由卡拉河口旁的海岸到烏拉河源頭，大高加索山由刻赤海峽到阿布歇隆半島末端。東高加索的分水嶺不一定是最高的山脊。烏拉河、蘇伊士運河：取河流、運河的中線。博斯普魯斯海峽、馬爾馬拉海、達達尼爾海峽：取和兩岸距離相等的中線。線條再簡化約0.4公里。裏海、黑海、愛琴海、卡拉海上不畫線。各國的洲別依聯合國 M49 地理分區，中美洲與加勒比海併入北美洲。俄羅斯、土耳其、哈薩克、亞塞拜然、喬治亞依分界線分成歐洲與亞洲兩色，俄羅斯的北高加索整個塗歐洲色；埃及的西奈半島塗亞洲色；離本土很遠的海外部分，以及印度洋、南冰洋的幾個小島，依實際位置上色，和 M49 不一定相同。`,url:`https://www.ncei.noaa.gov/products/etopo-global-relief-model`},{id:`natural-earth-human`,kind:`data`,name:`Natural Earth 國家界線與陸地輪廓（與「地球底座」一節的條目相同）`,provider:`Natural Earth（world-atlas）`,license:`公眾領域（Public Domain）`,processing:`把各國多邊形轉成4096×2048的格網上色，色塊只畫在陸地上（用同一份陸地輪廓做遮罩）；點國家時也用同一份國家多邊形。克里米亞與西撒哈拉兩處改畫（全站國界相同，依據見上方學理依據）：克里米亞半島那一塊多邊形由俄羅斯改歸烏克蘭；西撒哈拉北界沿資料中西撒哈拉北緣的緯線（約北緯27°40′），由海岸補畫到沙牆北端，沙牆照資料畫。翻轉地理教室〈世界行政區圖〉的畫法相同，只作比對。`,url:`https://www.naturalearthdata.com/`},{id:`natural-earth-admin1`,kind:`data`,name:`Natural Earth 一級行政區界（Admin 1 – States, Provinces，10m，5.1.1版）`,provider:`Natural Earth`,license:`公眾領域（Public Domain）`,processing:`「省州界」方塊：取中國、香港、澳門、日本、南韓、美國的一級行政區，只畫同一國兩區之間的界線，並裁到本站國界之內（國界與海岸沿用本站底圖）；界線簡化約1公里（香港約100公尺）。西沙群島、釣魚臺列嶼不列入（點選時不出省州小卡）；南韓的全羅南道與光州廣域市自2026年7月1日起廢止，合併為新的光州特別市（全名：全南光州統合特別市），依新制的16個一級行政區畫。原資料把日本、南韓共17座離島歸錯行政區，本站改歸正確的：奄美群島6座與長島、獅子島屬鹿兒島縣，江華島等8座屬仁川，加德島屬釜山。名稱依教育部《重編國語辭典修訂本》、國家教育研究院樂詞網與各國法規的漢字名稱。臺灣的縣市界用內政部國土測繪中心的縣市界線（同「地形與水文」一節的條目），只畫線、不標名。「地形與水文」主題全球視圖的「行政區界」方塊用同一份界線與名稱。中國、日本、南韓區域圖放大後改用簡化約150公尺的一份，裁到下一條的海岸線與國界。`,url:`https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/`},{id:`natural-earth-human-10m`,kind:`data`,name:`Natural Earth 1:1千萬 國家界線與陸地輪廓（中國、日本、南韓區域圖）`,provider:`Natural Earth（world-atlas）`,license:`公眾領域（Public Domain）`,processing:`中國、日本、南韓區域圖放大後的海岸線與國界。國界畫法和全站相同，只換精度：中國、印度、不丹、巴基斯坦之間的界線沿用1:5千萬的走線；1:5千萬沒有畫的西沙群島、南沙群島、黃岩島、釣魚臺列嶼、獨島，這裡也不畫；拜科努爾併入哈薩克。線條簡化約100公尺。`,url:`https://www.naturalearthdata.com/`},...gt()?[Jm]:[],...mm,...hm,gm,{id:`taiwan-net-regions`,kind:`reference`,name:`臺灣觀光資訊網「地區」頁（北部、中部、南部、東部、離島地區）`,provider:`交通部觀光署`,license:`只取縣市分區的事實，圖文不複製`,processing:`「五大區域」方塊：22個縣市的分區照各地區頁所列的縣市（北部7、中部5、南部5、東部2、離島3）；區界不另外畫，是把內政部國土測繪中心的縣市界（同「地形與水文」一節的條目）中兩側屬於不同區的那幾段加粗。`,url:`https://www.taiwan.net.tw/m1.aspx?sNo=0000501`},..._m,...vm,{id:`dgbas-county-unemployment`,kind:`reference`,name:`人力資源調查縣市別失業率（政府資料開放平臺資料集6640）`,provider:`行政院主計總處`,license:Z(`行政院主計總處 2026 人力資源調查縣市別失業率（資料集6640，2026年取用）`),processing:`五大區域圖例與澎湖縣卡的附註：澎湖縣在這項統計的區域劃分列在南部地區；金門縣、連江縣不在調查範圍。`,url:`https://data.gov.tw/dataset/6640`},{id:`ne-populated-places-human`,kind:`data`,name:`Natural Earth 1:10m Populated Places（simple 版，5.1.2版）`,provider:`Natural Earth`,license:`公眾領域`,processing:`「首都與城市」方塊：首都與重要城市共201個點，其中193個取這份資料的城市點（四捨五入到小數第四位）；恩吉魯穆德用資料中帛琉首都的點（原名稱 Melekeok）；仙台的點偏在港邊，改用市政府的位置（日本國土地理院地址搜尋，https://msearch.gsi.go.jp/address-search/AddressSearch?q=仙台市役所 ）。其餘6個資料裡沒有，改用氣象站的位置：稚內、千歲、千葉、輕井澤、御殿場（日本氣象廳）、酒泉（世界氣象組織1991–2020氣候標準值的測站）；努山打拉（印尼興建中的新首都）用 GeoNames 的點（CC BY 4.0，geonames.org）。中文名稱依國家教育研究院樂詞網、外交部與國內通行寫法。Made with Natural Earth.`,url:`https://www.naturalearthdata.com/`},{id:`jma-amedas-stations`,kind:`data`,name:`AMeDAS 測站表（測站經緯度）`,provider:`日本氣象廳`,license:`Public Data License (Version 1.0)，與 CC BY 4.0 相容，須註明來源（https://www.jma.go.jp/jma/en/copyright.html ）。Source: Japan Meteorological Agency website (https://www.jma.go.jp/bosai/amedas/const/amedastable.json )。換算過的座標：Based on “AMeDAS station table” (Japan Meteorological Agency)（同一網址）`,processing:`「首都與城市」方塊：稚內、千歲、千葉、輕井澤、御殿場五個點用同名測站的經緯度（由度分換算成度）。`,url:`https://www.jma.go.jp/`},{id:`geonames`,kind:`data`,name:`GeoNames 地名資料庫（努山打拉、三峽大壩的點）`,provider:`GeoNames`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）`,processing:`「首都與城市」方塊的努山打拉用 GeoNames 的點；地形主題三峽大壩的點用 GeoNames 核對。`,url:`https://www.geonames.org/`},{id:`cc-cia-factbook`,kind:`data`,name:`重點國家卡：〈The World Factbook〉各國頁`,provider:`美國中央情報局（CIA）；2026年2月停刊，讀網際網路檔案館（Internet Archive）的存檔頁；原網頁已經不在，不附連結`,license:`公眾領域（CIA 說明頁）`,processing:`地形、氣候、農產、產業與人口分布等一般事實；文字由本站改寫，不使用 CIA 的標誌。`,url:``},{id:`cc-unesco-world-heritage`,kind:`data`,name:`重點國家卡與首都說明：世界遺產名錄各遺產頁`,provider:`聯合國教科文組織世界遺產中心（UNESCO World Heritage Centre）`,license:`© UNESCO 的內容為 CC BY-SA 3.0 IGO；本站只取事實，文字由本站改寫，不使用照片`,processing:`遺產的位置、年代、地形與文化背景等事實；首都說明用在瓜地馬拉市、聖多明哥、聖約翰、卡斯翠、橋鎮；文字由本站改寫。`,url:`https://whc.unesco.org/en/list/`},{id:`cc-unesco-ich`,kind:`data`,name:`重點國家卡與首都說明：非物質文化遺產名錄各項目頁；人與生物圈計畫的卡法（Kafa）、塔納湖（Lake Tana）生物圈保護區頁`,provider:`聯合國教科文組織（UNESCO）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`越冬泡菜、蒙古包、地下渠道、長棍麵包、披薩、阿甘樹、探戈、科威特的沙漠織布、哥斯大黎加的彩繪牛車、巴哈馬的節慶遊行、牙買加的雷鬼音樂、海地的南瓜湯等傳統的做法與背景，以及阿拉比卡咖啡的原產地、藍尼羅河的源頭；文字由本站改寫。`,url:`https://ich.unesco.org/en/lists`},{id:`cc-britannica`,kind:`reference`,name:`重點國家卡：《大英百科全書》（Encyclopaedia Britannica）呵叻高原條目`,provider:`大英百科全書公司（Encyclopaedia Britannica, Inc.）`,license:`—（只取事實，文字由本站改寫）`,processing:`泰國卡「東北部是呵叻高原」的方位依據；文字由本站改寫。`,url:`https://www.britannica.com/place/Khorat-Plateau`},{id:`cc-un-comtrade`,kind:`data`,name:`重點國家卡：聯合國商品貿易統計（UN Comtrade），各國2023、2024或2025年出口`,provider:`聯合國統計司（United Nations Statistics Division）`,license:`UN Comtrade 使用政策：原始資料轉散布須經同意，免費的視覺化與分析應用不在此限；引用寫「Source: UN Comtrade」（見 UN Comtrade 說明中心的 Policy on Comtrade Data Use）。本站只取主要出口品項，不提供其中的數值`,processing:`各國「主要出口」的品項：由本站用各品項占出口總值的比例判斷，卡片只寫品項名稱，不列數值；品項的中文名稱是本站對應的。`,url:`https://comtradeplus.un.org/`},{id:`cc-world-bank`,kind:`data`,name:`重點國家卡與首都說明：世界銀行開放資料（人口、人口密度、都市人口、耕地、森林、面積）；世界整合貿易方案（WITS）2023年各國貿易概況；〈Mongolia Country Climate and Development Report〉概要與世界銀行文件庫的各國報告`,provider:`世界銀行（World Bank）`,license:`世界銀行產製的資料集預設為 CC BY 4.0（https://datacatalog.worldbank.org/public-licenses ）；報告只取事實與數字`,processing:`比例由本站換算並取概數，例如最大都市占全國人口的比例、森林面積占全世界的比例；蒙古雪災的牲畜損失取自報告。科威特、巴林、匈牙利、捷克、貝里斯、薩爾瓦多、巴哈馬、牙買加、多明尼加的主要出口取自 WITS，只寫品項名稱；巴拿馬與巴哈馬的服務業、海地的農業就業取自開放資料；捷克的地形、貝里斯的遷都、多明尼加的高山與雨量，以及瓜地馬拉市、聖薩爾瓦多、馬納瓜、卡斯翠的地震、颶風與火山地質取自文件庫的報告。`,url:`https://data.worldbank.org/`},{id:`cc-fao`,kind:`data`,name:`重點國家卡：各國糧食概況（GIEWS Country Briefs）、埃及概況、咖啡市場、國際駱駝科年、波斯灣國家的海水淡化等頁；AQUASTAT 國家概況（越南、摩洛哥、阿根廷、貝里斯、巴拿馬、海地）`,provider:`聯合國糧食及農業組織（FAO）`,license:`可供研究與教學使用，須註明來源（https://www.fao.org/contact-us/terms/en/ ）；本站只取事實與數字，文字由本站改寫`,processing:`稻米、小麥、咖啡等農產，埃及人口集中在尼羅河沿岸，安地斯山區的駱馬與羊駝、科威特的海水淡化、牙買加的雨量分布，越南、摩洛哥、阿根廷、貝里斯、巴拿馬、海地的氣候等。`,url:`https://www.fao.org/giews/countrybrief/`},{id:`cc-intl-orgs`,kind:`data`,name:`重點國家卡：其他國際組織與研究機構`,provider:`國際咖啡組織（ICO）、國際橄欖理事會（IOC）、亞洲開發銀行（ADB）、國際馬鈴薯中心（CIP）、歐洲南方天文臺（ESO）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`越南的咖啡、西班牙的橄欖油產量、昭披耶河與稻田、帛琉的觀光、馬鈴薯的起源與品種、阿他加馬沙漠的觀測站。`,url:`https://ico.org/documents/cy2015-16/icc-117-11e-vietnam-declaration.pdf`},{id:`cc-us-agencies`,kind:`data`,name:`重點國家卡與首都說明：美國政府機關資料`,provider:`美國地質調查所（USGS）、美國國家航空暨太空總署（NASA，含地球觀測站與噴射推進實驗室）、美國能源資訊署（EIA）、美國商務部國際貿易署（ITA）、美國農業部經濟研究局（ERS）、美國環境保護署（EPA）、美國國家公園管理局（NPS）、美國國家海洋暨大氣總署圖書館（NOAA）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`皮納圖博火山與印尼的火山、各國銅產量、墨西哥市的海拔、彭巴草原、阿他加馬沙漠的乾燥程度、俄羅斯的能源出口，以及美國的玉米、五大湖、大峽谷的岩層與國家公園、貝加爾湖占地表淡水的比例、牙買加的石灰岩地形與藍山、馬納瓜的斷層與湖泊。`,url:`https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-copper.pdf`},{id:`cc-national-statistics`,kind:`data`,name:`重點國家卡與首都說明：各國統計機關與人口普查`,provider:`日本總務省統計局、泰國國家統計局、馬來西亞統計局、沙烏地阿拉伯統計總局、德國聯邦與各邦統計局、荷蘭統計局（CBS）、加拿大統計局、墨西哥經濟部 Data México、智利國家統計局、匈牙利中央統計局、巴哈馬國家統計局、哥斯大黎加國家統計與普查局（INEC）、巴拿馬國家統計與普查局、千里達及托巴哥中央統計局、安地卡及巴布達統計局、多米尼克中央統計局、聖露西亞中央統計局、聖克里斯多福及尼維斯2021–2022年普查報告（尼維斯島政府網站）；菲律賓2024年普查總人口依總統公告第973號（LawPhil 法規庫）與菲律賓國營電視臺（PTV）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`人口分布與比例、沙烏地阿拉伯的海水淡化、荷蘭的球根花卉、加拿大的楓糖、匈牙利的出口對象、巴拿馬兩側的雨量、巴哈馬人口集中在新普洛維頓斯島，以及加勒比海各首都的人口等；比例由本站換算並取概數。`,url:`https://www.statcan.gc.ca/`},{id:`cc-gov-asia`,kind:`data`,name:`重點國家卡：亞洲各國政府機關網站`,provider:`日本氣象廳、日本國土交通省觀光廳（多語言解說資料庫）、山梨縣官方觀光網、蒙古家庭、勞動與社會保障部、越南政府網、菲律賓大氣地球物理天文管理局（PAGASA）、新加坡公用事業局（PUB）、國家公園局（NParks）、海事及港務管理局（MPA）、氣象署（MSS）、馬來西亞氣象局、印度氣象局（IMD）、印度政府新聞局（PIB）、香港教育局、杜拜政府媒體辦公室、阿聯通訊社（WAM）、泰國政府入口網、泰國氣象局、科威特氣象局、巴林政府入口網`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`富士山的高度與火山類型、山腳神社的由來、河口湖畔的櫻花、日本冬季兩側天氣、合掌屋屋頂、有感地震次數、牧民人數、國土長度、颱風次數、供水、最高點、貨櫃量、氣候、季風雨量、降水分布、機場旅客、用水來源、科威特的沙塵暴與巴林的人口密度。`,url:`https://www.weather.gov.sg/`},{id:`cc-gov-others`,kind:`data`,name:`重點國家卡與首都說明：歐洲、非洲、美洲、大洋洲各國政府與公營機構網站`,provider:`瑞士外交部、瑞士聯邦總理府、西班牙農業漁業食品部（MAPA）、希臘投資貿易促進機構（Enterprise Greece）、希臘國家旅遊組織（Visit Greece）、挪威能源部〈Energifakta Norge〉、荷蘭環境評估署（PBL）、南非政府、肯亞野生生物署（KWS）、加拿大環境及氣候變遷部、伊泰普水力發電廠（Itaipu Binacional）、阿根廷國家地理院（IGN）、澳大利亞地球科學局（Geoscience Australia）、大堡礁海洋公園管理局、紐西蘭保育部（DOC）、捷克永續發展策略〈Česká republika 2030〉網站、巴拿馬運河管理局、巴拿馬氣象水文研究所（IMHPA）、貝里斯國家氣象局、哥斯大黎加國家氣象局（IMN）、薩爾瓦多國家國土研究局（SNET）、聖克里斯多福及尼維斯政府、聖露西亞國家印務局（NPC）、格瑞那達氣候韌性、環境與再生能源部、千里達及托巴哥國家檔案館、牙買加國家圖書館`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`瑞士的國家語言、各國官方語言、西班牙的橄欖油、希臘的出口與景觀、水力發電、低地範圍、首都、小紅鶴數量、湖泊、阿空加瓜山高度、鐵礦、珊瑚礁與奇異鳥、捷克的能源規畫、巴拿馬運河的船閘與吃水限制、中美洲的雨季與地震，以及京斯敦、巴士底、卡斯翠、聖喬治市、西班牙港的歷史與地理等。`,url:`https://www.canada.ca/en/environment-climate-change/services/water-overview/sources/lakes.html`},{id:`cc-mofa-tw`,kind:`data`,name:`重點國家卡與首都說明：〈國家與地區〉各國基本資料`,provider:`中華民國外交部`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`卡達、科威特、巴林、匈牙利、捷克、貝里斯、薩爾瓦多、哥斯大黎加、巴拿馬、巴哈馬、牙買加、海地、多明尼加的位置、面積、語言、歷史與物產，以及中美洲與加勒比海16個首都；巴士底的地名由來取自外交部多語網站。`,url:`https://www.mofa.gov.tw/`},{id:`cc-unfccc`,kind:`data`,name:`重點國家卡與首都說明：各國提交給《聯合國氣候變化綱要公約》的報告`,provider:`卡達、巴林、匈牙利、貝里斯、巴哈馬、海地政府；聯合國氣候變化綱要公約秘書處（UNFCCC）公開`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`卡達、巴林的地形、氣候與用水，匈牙利的平原與河流，貝里斯的舊首都與颶風，巴哈馬的島嶼與地勢，海地的坡地與颶風季節。`,url:`https://unfccc.int/`},{id:`cc-un-others`,kind:`data`,name:`重點國家卡與首都說明：聯合國其他機構`,provider:`聯合國環境經濟帳（SEEA）網站的哥斯大黎加簡報、世界氣象組織世界天氣資訊服務網、聯合國新聞、聯合國加勒比海辦公室、聯合國減災署（UNDRR）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`哥斯大黎加各種再生能源的發電比例、聖薩爾瓦多各月雨量、聖文森島2021年火山噴發的撤離人數、羅梭附近的地熱、格瑞那達2004年颶風的災情。`,url:`https://seea.un.org/`},{id:`cc-naer-terms`,kind:`data`,name:`重點國家卡與首都說明：樂詞網（地名譯名）`,provider:`國家教育研究院`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`提索河、巴拉頓湖、札泰次、杜阿提峰、查瓜納斯的中文譯名。`,url:`https://terms.naer.edu.tw/`},{id:`cc-rmg`,kind:`data`,name:`重點國家卡：〈What is the Prime Meridian and why is it in Greenwich?〉`,provider:`英國皇家格林威治博物館（Royal Museums Greenwich）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`本初子午線與格林威治標準時間的由來。`,url:`https://www.rmg.co.uk/stories/time/what-prime-meridian-why-it-greenwich`},{id:`cc-media-others`,kind:`data`,name:`重點國家卡：新聞媒體、大學與其他機構網頁`,provider:`人民日報；亞洲新聞網（Asia News Network）、《亞洲經濟》（轉述南韓官方登記人口）；Chequeado（轉述阿根廷2022年普查）；加拿大拉瓦爾大學（帛琉憲法的官方語言條文）；雙子星塔官方網站；土耳其榛果產業簡報（Nocciolare 轉載）；nippon.com（日本公益財團法人經營的多語網站）`,license:`—（只取事實與數字，文字由本站改寫）`,processing:`秦嶺—淮河的農業分界、首爾與布宜諾斯艾利斯一帶的人口比例、帛琉的官方語言、雙子星塔高度、土耳其的榛果、神社鳥居的意義。`,url:`https://paper.people.com.cn/rmrbwap/html/2022-01/11/nw.D110000renmrb_20220111_2-14.htm`},...Fh,...Et()?[Vm]:[],...Cp()?[ph]:[],...kt()?[gh,_h]:[],...Mp()?yh:jp()?yh.slice(0,2):[],...jp()?[bh]:[],...Np()?Ch:[],...Tt()?[...Eh,...Ah,...jh,...Mh]:[],...jt()?Nh:[],...kp()?[nh]:[],...Ap()?[rh,ih,ah,oh,sh,ch,lh,uh,dh]:[],{id:`ghs-pop`,kind:`data`,name:`GHS-POP R2023A，2020年，30角秒（人口密度）`,provider:`European Commission, Joint Research Centre（JRC）`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ；依據：https://registry.opendata.aws/ghs-pop/ ）`,processing:`人口密度的資料檔隨網站提供，目前沒有畫在地圖上。彙總成0.25度格，換算成陸地人口密度並分6級。引用：${th}`,url:`https://doi.org/10.2905/2FF68A52-5B5B-4A22-8F40-C41DA8332CFE`}]},{id:`projection`,title:`地圖投影`,basis:[{text:`平面地圖可切換五種投影，預設為 Equal Earth 等積投影（面積比例正確的偽圓柱投影）；另有麥卡托（正形，兩極在無限遠，本站只畫到南北緯82度）、羅賓森（折衷）、等積圓柱投影（等積的圓柱投影，標準緯線可選0°、30°、45°，預設30°）、${dt}（學名：${mt}，plate carrée；沿經線與沿赤道量的距離正確）。「地圖投影」主題另可切換等距方位投影（中心可選北極或臺灣（臺北）；北極中心可選畫到南極或畫到南緯60°，臺灣中心畫到離中心160度；只有從中心量出去的距離與方位正確；地圖上每5,000公里一圈的等距圈，半徑＝公里數 ÷ 地球平均半徑6371.0088公里）。任何平面世界地圖都有面積、形狀、方向或距離的變形。課程對應：高中地理地Ac-Ⅴ（地圖），課綱提醒介紹投影時「應著重於介紹地圖投影的變形及合宜應用的案例」。`,refs:[{label:`Šavrič、Patterson、Jenny（2019）The Equal Earth map projection`,url:`https://doi.org/10.1080/13658816.2018.1504949`},{label:`Snyder（1987）Map Projections: A Working Manual（USGS Professional Paper 1395）`,url:`https://doi.org/10.3133/pp1395`},Kp]}],entries:[{id:`equal-earth`,kind:`data`,name:`Equal Earth 投影`,provider:`Šavrič, B., Patterson, T., & Jenny, B. (2019). International Journal of Geographical Information Science 33(3), 454–465`,license:`—（數學方法）；程式取自 d3-geo（ISC 授權）`,processing:`全站平面地圖的預設投影。`,url:`https://doi.org/10.1080/13658816.2018.1504949`},{id:`mercator-equirect`,kind:`reference`,name:`麥卡托投影、${Up}：性質與正反算公式`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395`,license:`—（數學方法；美國政府出版品）；程式取自 d3-geo（ISC 授權）`,processing:`使用者可切換的平面投影。麥卡托的兩極在無限遠，本站裁在南北緯82度。`,url:`https://doi.org/10.3133/pp1395`},{id:`robinson`,kind:`reference`,name:`羅賓森投影`,provider:`Snyder, J. P., & Voxland, P. M. (1989). An Album of Map Projections. U.S. Geological Survey Professional Paper 1453`,license:`—（數學方法；美國政府出版品）；程式取自 d3-geo-projection（ISC 授權，查表內插）`,processing:`使用者可切換的平面投影（折衷投影）。`,url:`https://doi.org/10.3133/pp1453`},{id:`cylindrical-equal-area`,kind:`reference`,name:`等積圓柱投影（標準緯線0°、30°、45°）：性質與正反算公式`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395，第10節 Cylindrical Equal-Area Projection，頁76–85`,license:`—（數學方法；美國政府出版品）；程式取自 d3-geo-projection（ISC 授權）`,processing:`使用者可切換的平面投影（等積）。標準緯線三種：切在赤道（蘭伯特等積圓柱投影）、割在30°（貝爾曼投影，Behrmann）、割在45°（高爾正射圓柱投影，Gall orthographic；常稱高爾—彼得斯投影，Gall–Peters）；預設割在30°。`,url:`https://doi.org/10.3133/pp1395`},{id:`azimuthal-equidistant`,kind:`reference`,name:`等距方位投影（北極、臺灣、自選中心）：性質、正反算公式與圖上讀數`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395，第25節 Azimuthal Equidistant Projection，頁191–202（球體公式頁195–196）`,license:`—（數學方法；美國政府出版品）`,processing:`只在「地圖投影」主題開放的平面投影。以北極為中心，可選畫到南極（整個地球，外框是一個圓）或畫到南緯60°；從中心沿半徑方向的比例尺處處為1，所以從中心量到各地的距離與方位正確，離中心越遠，垂直半徑方向拉得越長（形狀、面積變形越大）。等距圈：從中心每5,000公里一圈，角距＝公里數 ÷ 地球平均半徑（6371.0088公里，IUGG 平均半徑，和本站大圓距離同一個常數）；北極中心時5,000公里圈約在北緯45.03度、10,000公里圈約在北緯0.07度、15,000公里圈約在南緯44.90度。離外框不到3度的圈不畫。中心有兩種：北極，或臺灣（取本站臺北示範城市點的經緯度，北緯25.04度、東經121.56度；用同一組通式，Snyder 式25-2、22-4、22-5、5-3）。臺灣中心只畫到離中心160度，臺北的正對面附近不畫；這時另畫從中心放射的方位線，每45度一條（從中心出發的大圓在圖上是直線，方位角就是圖上的方向）。自選中心：在圖上點一個地方當中心（以反算求出經緯度，四捨五入到小數2位；緯度超過89度的當作極點），同樣只畫到離中心160度、另畫方位線。圖上讀數：點一個地方，畫出從中心到那裡的大圓（在圖上是直線），距離用球體大圓角距（haversine 式）乘以同一個地球平均半徑6371.0088公里，四捨五入到10公里；方位是從中心出發的初始方位角（以正北為0度、順時針），四捨五入到整數度，並寫成八方位（北、東北、東、東南、南、西南、西、西北，每個方位涵蓋45度）；以極點為中心時所有方向都是正南（或正北），改寫那個地方所在的經線。地球當作正球體計算，和實際（橢球體）的大圓距離可能差到千分之幾。`,url:`https://doi.org/10.3133/pp1395`},{id:`un-emblem`,kind:`reference`,name:`聯合國徽章上的世界地圖（說明卡文字提及）`,provider:`United Nations〈United Nations Emblem and Flag〉（聯合國官網；頁面引自文件 A/107）；聯合國大會第92(I) 號決議（1946年12月7日）`,license:`—（本站只以文字提及，未使用徽章圖像）`,processing:`等距方位投影說明卡的延伸說明有一句：聯合國徽章上的世界地圖就是以北極為中心的等距方位投影，畫到南緯60度（依聯合國官網的描述）。本站只以文字提及，沒有放徽章、也沒有仿畫徽章（不畫橄欖枝）；第92(I) 號決議建議各會員國防止未經秘書長授權使用聯合國的徽章與名稱。投影切換鈕上的範圍方塊只寫切法（「畫到南緯60°」），不寫機構名。`,url:`https://www.un.org/en/about-us/un-emblem-and-flag`},{id:`map-compass-scale`,kind:`reference`,name:`指北針與比例尺`,provider:`Snyder, J. P. (1987). Map Projections: A Working Manual. U.S. Geological Survey Professional Paper 1395（各投影的比例變化）`,license:`—（本站自行計算）`,processing:`比例尺的長度由畫面上實際用的投影量出，距離用球體大圓距離（地球平均半徑6371.0088公里）。平面地圖看整張圖時只有麥卡托與方格投影有比例尺，並寫明在哪一條線上成立；放大後，畫面中間三成的範圍比例相差不到一成（本站自訂的門檻）才放「附近」的比例尺。指北針只放在圓柱投影的平面地圖上；立體地球要傾斜地軸或平移之後才出現，指向畫面中央那一點的正北。`,url:`https://doi.org/10.3133/pp1395`},...ut()?ym:[]]},...cs()?[{id:`nav`,title:`航行模擬`,basis:[{text:`國內線沿民航局公布的航路與航點；沒有固定航路的與國際線畫成大圓（地球表面兩點間最短的路線）。跑道的位置與方向取自各機場的資料；飛行高度、起飛後與降落前的轉彎是示意，不可用於飛航。`,refs:[{label:`交通部民用航空局《臺北飛航情報區飛航指南》`,url:Um.url}]}],entries:[Hm,Um,Wm,...ls()?[Qm,$m,eh,Ym,Xm,Zm]:[]]}]:[],{id:`live`,title:`即時資料`,basis:[{text:`近期地震的震源深度分四級，和「板塊與地震火山分布」一節相同，依中央氣象署的分級；用來對照地震分布與板塊邊界。`,refs:[{label:`USGS〈GeoJSON Summary Format〉（即時摘要的欄位說明）`,url:`https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php`}]},{text:`海面溫度是 GHRSST 第四級（L4）分析產品：以最佳內插法整合多顆衛星與海上實測的海面溫度，填成沒有空缺的每日全球格網。`,refs:[{label:`Chin、Vazquez-Cuervo、Armstrong（2017）A multi-scale high-resolution analysis of global sea surface temperature`,url:`https://doi.org/10.1016/j.rse.2017.07.029`}]},{text:`水庫蓄水率＝有效蓄水量 ÷ 有效容量，兩個數值都取自經濟部水利署。`,refs:[{label:`政府資料開放平臺〈水庫水情資料〉（欄位說明與用色注意事項）`,url:`https://data.gov.tw/dataset/45501`}]},{text:`城市天氣是數值天氣預報模式的計算結果，不是測站觀測；天氣狀況依世界氣象組織（WMO）的天氣代碼寫成中文，圓點顏色沿用氣候主題「平均氣溫」的分級。`,refs:[{label:`Open-Meteo〈Weather Forecast API〉（欄位與天氣代碼說明）`,url:`https://open-meteo.com/en/docs`}]},{text:`空氣品質指標（AQI）的六個等級、名稱與顏色，依環境部〈空氣品質指標〉；指標值取臭氧、細懸浮微粒、懸浮微粒、一氧化碳、二氧化硫、二氧化氮六種副指標的最大值。`,refs:[{label:`環境部空氣品質監測網〈空氣品質指標〉`,url:`https://airtw.moenv.gov.tw/CHT/Information/Standard/AirQualityIndicatorNew.aspx`}]},Yh.basis,{text:`城市天氣的前7天、未來7天都是數值天氣預報模式的計算結果：前7天取自已存檔的預報，不是測站觀測；今天以後是預報。`,refs:[{label:`Open-Meteo〈Weather Forecast API〉（Past Days、Forecast days 的說明）`,url:`https://open-meteo.com/en/docs`}]},{text:`颱風的暴風圈以平均半徑畫成圓形。預報位置的圓圈是中心有70%機率落在裡面的範圍，表示預報的不確定程度，不是暴風圈。最後一次定位超過12小時，就當作颱風已經結束（本站自訂）。`,refs:[{label:`氣象資料開放平臺〈颱風消息與警報－熱帶氣旋路徑〉（欄位與說明）`,url:`https://opendata.cwa.gov.tw/dataset/all/W-C0034-005`}]}],entries:[{id:`live-usgs-quakes`,kind:`data`,name:`過去7天規模4.5以上地震（即時摘要 GeoJSON）`,provider:`U.S. Geological Survey（USGS）Earthquake Hazards Program`,license:`美國公有領域（USGS 產製的資料；少數地震的震源由其他地震網提供、經 USGS 彙整發布）。Credit: U.S. Geological Survey。授權說明：https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits`,processing:`打開「近期地震」時由瀏覽器直接讀取，網站不存檔；開著時每5分鐘更新。只留天然地震，依震源深度上色、依規模分四級大小；時間換算成臺灣時間，規模寫到小數一位、深度取整數，地點維持 USGS 英文原文。`,url:`https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson`},{id:`live-gibs-mur-sst`,kind:`data`,name:`GHRSST Level 4 MUR Global Foundation Sea Surface Temperature Analysis (v4.1)`,provider:`NASA/JPL（2015），NASA Physical Oceanography Distributed Active Archive Center（PO.DAAC），https://doi.org/10.5067/GHGMR-4FJ04；影像由 NASA Global Imagery Browse Services（GIBS）提供`,license:`NASA 開放資料，無使用限制。We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS). 授權說明：https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance`,processing:`打開「海面溫度」時由瀏覽器直接讀取最近一天有內容的全球影像（寬 2048 像素），網站不存檔。影像顏色未修改，貼在地球上；陸地與沒有資料的水面由本站畫成灰色。圖例的顏色取自 GIBS 公布的色票，每2°C取一格。`,url:`https://www.earthdata.nasa.gov/data/catalog/pocloud-mur-jpl-l4-glob-v4.1-4.1`},{id:`live-wra-reservoir-now`,kind:`data`,name:`水庫水情資料（資料集45501）`,provider:`經濟部水利署`,license:Z(`經濟部水利署 2026 水庫水情資料`),processing:`打開「水庫蓄水」時由瀏覽器直接讀取，網站不存檔。每座水庫取有蓄水量的最新一筆，除以〈水庫每日營運狀況〉的有效容量算出蓄水率，取整數，超過100%時以100%顯示。依水利署的提醒，蓄水率不用綠、黃、橙、紅色，避免和水情燈號混淆。只列臺灣本島有效容量500萬立方公尺以上的21座水庫，不含攔河堰與抽蓄發電的下池；水庫位置取自〈水庫蓄水範圍〉（見「地形與水文」一節）。`,url:`https://data.gov.tw/dataset/45501`},{id:`live-wra-reservoir-daily`,kind:`data`,name:`水庫每日營運狀況（資料集41568）`,provider:`經濟部水利署`,license:Z(`經濟部水利署 2026 水庫每日營運狀況`),processing:`只取有效容量（萬立方公尺），用來計算蓄水率。當天沒有登打資料的水庫顯示「無資料」。`,url:`https://data.gov.tw/dataset/41568`},{id:`live-open-meteo`,kind:`data`,name:`Weather data by Open-Meteo.com（Weather Forecast API）`,provider:`Open-Meteo（整合各國氣象機構公開的數值預報模式）`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/）；免金鑰的查詢服務限非商業使用。授權與條款：https://open-meteo.com/en/licence 、https://open-meteo.com/en/terms`,processing:`打開「城市天氣」時由瀏覽器一次查詢33個城市，結果在使用者的瀏覽器裡保留一小時，網站不存檔。氣溫取整數；降雨機率是當地今天各時段的最高值；天氣代碼由本站寫成中文。城市位置取自 Natural Earth；臺中、高雄、花蓮和「氣候分區」主題的同名城市相同，是中央氣象署測站的概略位置。`,url:`https://open-meteo.com/`},{id:`live-moenv-aqi`,kind:`data`,name:`空氣品質指標（AQI）（AQX_P_432）`,provider:`環境部；經民生公共物聯網資料服務平臺取得`,license:Z(`環境部 2026 空氣品質指標（AQI）`),processing:`打開「空氣品質」時由瀏覽器直接讀取，網站不存檔；開著時每30分鐘更新。只取環境部測站最新一筆 AQI，依環境部的分級上色；資料超過3小時的測站不畫。`,url:`https://data.moenv.gov.tw/dataset/detail/AQX_P_432`},{id:`live-open-meteo-days`,kind:`data`,name:`Weather data by Open-Meteo.com（前7天與未來7天的每日數值）`,provider:`Open-Meteo（整合各國氣象機構公開的數值預報模式）`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/）；免金鑰的查詢服務限非商業使用。授權與條款：https://open-meteo.com/en/licence 、https://open-meteo.com/en/terms`,processing:`點選城市時由瀏覽器查詢那一個城市，網站不存檔。每日最高、最低氣溫與降水量由本站畫成圖；體感溫度、相對溼度取整數，風向寫成八方位。城市位置和今天的天氣相同。`,url:`https://open-meteo.com/`},{id:`live-usgs-quakes-30`,kind:`data`,name:`過去30天規模4.5以上地震（即時摘要 GeoJSON）`,provider:`U.S. Geological Survey（USGS）Earthquake Hazards Program`,license:`美國公有領域（USGS 產製的資料；少數地震的震源由其他地震網提供、經 USGS 彙整發布）。Credit: U.S. Geological Survey。授權說明：https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits`,processing:`選「近30天」時由瀏覽器直接讀取，網站不存檔；處理方式和過去7天的摘要相同。`,url:`https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson`},{id:`live-cwa-obs`,kind:`data`,name:`氣象觀測站－全測站逐時氣象資料（O-A0001-001）`,provider:`交通部中央氣象署`,license:Z(`交通部中央氣象署 2026 氣象觀測站－全測站逐時氣象資料`),processing:`打開「測站觀測」時讀取，網站不存檔；開著時每10分鐘檢查一次。只取測站位置、高度、氣溫、今天的雨量、相對溼度、風，和今天的最高、最低氣溫；儀器故障、缺值的不畫。氣溫的顏色沿用氣候主題的分級，雨量的分級與顏色由本站自訂。`,url:`https://opendata.cwa.gov.tw/dataset/all/O-A0001-001`},{id:`live-cwa-week`,kind:`data`,name:`鄉鎮天氣預報－臺灣未來1週天氣預報（F-D0047-091）`,provider:`交通部中央氣象署`,license:Z(`交通部中央氣象署 2026 鄉鎮天氣預報－臺灣未來1週天氣預報`),processing:`打開「縣市預報」時讀取，網站不存檔。只取各縣市的最高溫度、最低溫度、天氣現象與12小時降雨機率，把每12小時一段的預報併成白天和晚上；縣市底色依那一天的最高溫度，由本站上色。`,url:`https://opendata.cwa.gov.tw/dataset/all/F-D0047-091`},{id:`live-cwa-warn`,kind:`data`,name:`天氣特報－各別縣市地區目前之天氣警特報情形（W-C0033-001）、各別天氣警特報之內容及所影響之區域（W-C0033-002）`,provider:`交通部中央氣象署`,license:Z(`交通部中央氣象署 2026 天氣特報－各別縣市地區目前之天氣警特報情形；交通部中央氣象署 2026 天氣特報－各別天氣警特報之內容及所影響之區域`),processing:`打開「天氣特報」時讀取，網站不存檔；開著時每5分鐘更新。特報內文照登，已經過了結束時間的不列；地圖上有特報的縣市都用同一種顏色，不代表燈號。`,url:`https://opendata.cwa.gov.tw/dataset/all/W-C0033-001`},{id:`live-cwa-typhoon`,kind:`data`,name:`颱風消息與警報－熱帶氣旋路徑（W-C0034-005）`,provider:`交通部中央氣象署`,license:Z(`交通部中央氣象署 2026 颱風消息與警報－熱帶氣旋路徑`),processing:`打開「颱風消息」時讀取，網站不存檔；開著時每30分鐘更新。路徑由本站把各次定位以直線相連，暴風圈以平均半徑畫成圓形。`,url:`https://opendata.cwa.gov.tw/dataset/all/W-C0034-005`},Yh.entry],note:`即時資料由瀏覽器直接向 USGS、NASA、Open-Meteo、經濟部水利署與民生公共物聯網（環境部資料，sta.colife.org.tw）的伺服器讀取，不帶 Cookie，也不送出使用者資料；和任何網頁連線一樣，對方伺服器會看到連線的網路位址（IP）。Open-Meteo 說明其紀錄檔保留90天後刪除。各地震度、測站觀測、縣市預報、天氣特報、颱風消息經本站設在 Google Apps Script 的程式向中央氣象署讀取，Google 也會看到連線的網路位址（IP）。`}],e=>e.id),Zh=[{id:`climate-zones-teach`,name:`世界氣候分區「教學慣例」版（依〈世界氣候分區圖〉繪製）`,provider:`翻轉地理教室`,license:Rh,url:Fo,released:()=>Po()},{id:`climate-zones-data`,name:`世界氣候分區「依氣候資料」版（和目前圖上不同的地方）`,provider:`Beck, H.E. 等（2023），Scientific Data 10, 724`,license:`CC BY 4.0（https://creativecommons.org/licenses/by/4.0/ ）。本站有加工`,url:`https://www.gloh2o.org/koppen/`,released:()=>Po()},{id:`transport`,name:`臺灣交通路網（鐵路、公路、捷運、輕軌、纜車的路線與車站）`,provider:`內政部國土測繪中心`,license:Z(`內政部國土測繪中心 ${Th.map(([,e,t,n])=>`${t} ${e} ${n}`).join(`、`)}`),url:`https://data.gov.tw/dataset/73220`,released:()=>Tt()},{id:`tw-ports`,name:`臺灣機場與港口（位置與說明文字）`,provider:`交通部民用航空局、臺灣港務股份有限公司、金門縣港務處、中華民國海軍、海洋委員會海巡署、農業部`,license:`臺灣港務公司的部分與前鎮漁港的位置：${Z(`臺灣港務股份有限公司 2026 〈港口資訊〉各港介紹與統計；農業部 2026 台灣地區漁港位置圖`)}其他：${Q}`,url:`https://www.twport.com.tw/business/Articles?a=114`,released:()=>Tt()},{id:`tw-ports2`,name:`臺灣機場與港口的統計欄位與新增的港口（位置與說明文字）`,provider:`交通部民用航空局、臺灣港務股份有限公司、農業部、農業部漁業署、經濟部產業園區管理局、臺中市清水區公所`,license:`臺灣港務公司的部分與漁港的位置：${Z(`臺灣港務股份有限公司 2026 〈港口資訊〉各港介紹與統計；農業部 2026 台灣地區漁港位置圖`)}其他：${Q}`,url:`https://data.moa.gov.tw/open_search.aspx?id=B28`,released:()=>Tt()&&Pt()},{id:`tw-works`,name:`臺灣重大工程與設施（位置、線段與說明文字）`,provider:`內政部國土測繪中心、內政部、經濟部水利署、交通部高速公路局、交通部觀光署、農業部農田水利署、海軍大氣海洋局、台灣電力股份有限公司等`,license:`線段與部分位置：${Z(`內政部國土測繪中心 2026 國道及省道(含快速公路以上等級)道路中線1151110版、2026 臺灣鐵路1151110版；經濟部水利署 2024 水庫蓄水範圍；交通部高速公路局 2023 金門大橋工程橋墩座標`)}其他：${Q}`,url:`https://data.gov.tw/dataset/73220`,released:()=>Tt()},{id:`tw-routes`,name:`臺灣交通路線的說明文字（高鐵、臺鐵、國道）`,provider:`交通部鐵道局、行政院、文化部、國家發展委員會檔案管理局、國營臺灣鐵路股份有限公司、交通部高速公路局`,license:Q,url:`https://www.freeway.gov.tw/Publish.aspx?cnid=3007&p=8918`,released:()=>Tt()},{id:`pyramid-world`,name:`World Population Prospects 2024, Online Edition（各國1950至2023年分性別、五歲一組的人口）`,provider:yh[0].provider,license:`${yh[0].license}。本站有加工，聯合國沒有為本站背書`,url:yh[0].url,released:()=>Mp()||jp()},{id:`pyramid-taiwan`,name:`年底人口按性別及年齡（臺灣歷年人口）`,provider:yh[1].provider,license:yh[1].license,url:yh[1].url,released:()=>Mp()||jp()},{id:`pyramid-taiwan-projection`,name:`人口推計（臺灣2026年至2075年的人口推估）`,provider:yh[2].provider,license:yh[2].license,url:yh[2].url,released:()=>Mp()},{id:`ssta`,name:`海溫距平（2010、2013、2020、2026年11月）`,provider:Tm.provider,license:`${Tm.license}。本站計算，不是 NOAA 官方產品`,url:Tm.url,released:()=>hs()},{id:`china-steps`,name:`中國地勢三級階梯分區`,provider:Em.provider,license:Em.license,url:Em.url,released:()=>us()},{id:`china-climate-lines`,name:`中國氣候界線`,provider:km.provider,license:km.license,url:km.url,released:()=>Vo()},{id:`pop-dots`,name:`GHS-POP R2023A，2020年（人口分布）`,provider:nh.provider,license:`${nh.license}。本站有加工`,url:nh.url,released:()=>kp()},{id:`minerals`,name:`Major mineral deposits of the world（主要礦床）`,provider:rh.provider,license:rh.license,url:rh.url,released:()=>Ap()},{id:`minerals-ree`,name:`Global Distribution of Selected Mines, Deposits, and Districts of Critical Minerals（稀土礦床）`,provider:ih.provider,license:ih.license,url:ih.url,released:()=>Ap()},{id:`minerals-petroleum`,name:`Ranking of the World's Oil and Gas Provinces、Geologic Provinces of the World（主要油氣區）`,provider:ah.provider,license:ah.license,url:ah.url,released:()=>Ap()},{id:`minerals-coal`,name:`Climate TRACE Emissions Inventory v5.10.0（主要煤礦）`,provider:oh.provider,license:`${oh.license}。本站有加工`,url:oh.url,released:()=>Ap()},{id:`minerals-uranium-usgs`,name:`鈾礦場（中亞、非洲、中國）`,provider:sh.provider,license:`${sh.license}。本站有加工`,url:sh.url,released:()=>Ap()},{id:`minerals-uranium-au`,name:`Mineral Deposits（澳大利亞的鈾礦場）`,provider:ch.provider,license:`${ch.license}。本站有加工`,url:ch.url,released:()=>Ap()},{id:`minerals-uranium-ca`,name:`Critical Minerals Advanced Projects, Mines and Processing Facilities in Canada（加拿大的鈾礦場）`,provider:lh.provider,license:`${lh.license}。本站有加工`,url:lh.url,released:()=>Ap()},{id:`minerals-uranium-wiki`,name:`鈾礦場的位置（哈薩克南部）`,provider:uh.provider,license:`${uh.license}。本站有加工`,url:uh.url,released:()=>Ap()},{id:`minerals-uranium-placed`,name:`鈾礦場的概略位置（俄羅斯、中國）`,provider:dh.provider,license:`${dh.license}。本站有加工`,url:dh.url,released:()=>Ap()},{id:`cn-net`,name:`中國的鐵路與公路`,provider:gh.provider,license:`${gh.license}。本站有加工`,url:gh.url,released:()=>kt()},{id:`rocks`,name:bm.name,provider:bm.provider,license:`${bm.license}。本站有加工`,url:bm.url,released:()=>Sp()},{id:`tw-rocks`,name:xm.name,provider:xm.provider,license:`${xm.license}。本站有加工`,url:xm.url,released:()=>Sp()},{id:`satellite`,name:Km.name,provider:Km.provider,license:`${Km.license}。本站有加工`,url:Km.url,released:()=>Gm()},{id:`globe-satellite`,name:qm.name,provider:qm.provider,license:`${qm.license}。本站有加工`,url:qm.url,released:()=>gt()},{id:`satellite-human`,name:Jm.name,provider:Jm.provider,license:`${Jm.license}。本站有加工`,url:Jm.url,released:()=>gt()},{id:`viewshed`,name:`臺灣65座山峰與2個車站的可視範圍（由數值地形模型計算）`,provider:`內政部地政司；外圍與海域：NOAA NCEI ETOPO 2022、Copernicus DEM GLO-30`,license:`${Z(`內政部地政司 2022／2025／2026 全臺灣20公尺網格數值地形模型 DTM`)}。本站有加工`,url:`https://data.gov.tw/dataset/176927`,released:()=>Qt()},{id:`triangulation`,name:`臺灣地區一等三角點`,provider:jm.provider,license:`${jm.license}。本站有加工`,url:jm.url,released:()=>$t()},{id:`satellite-intl`,name:Ym.name,provider:Ym.provider,license:`${Ym.license}。本站有加工`,url:Ym.url,released:()=>ls()},{id:`world-landmarks`,name:`地標景點（274處的位置與說明）`,provider:`本網站整理`,license:`${Q}。其中四處座標取自 OpenStreetMap，依 ODbL 1.0 提供`,url:`https://www.openstreetmap.org/copyright`,released:()=>jt()},{id:`religion`,name:`各國宗教（人數最多的信仰、比例與主要教派）`,provider:`美國中央情報局、美國國務院、聯合國統計司、皮尤研究中心與各國統計機關`,license:Q,url:`https://www.state.gov/reports/2023-report-on-international-religious-freedom/`,released:()=>Np()}],Qh=`隨站附帶、尚未啟用的資料`,$h=`下列資料的檔案已隨網站提供，對應的圖層尚未開放。`,eg=Zh.filter(e=>!e.released()),tg={label:`各函式庫與字型的版權聲明及授權全文（純文字檔）`,url:`THIRD-PARTY-LICENSES.txt`},ng=[{name:`three.js`,license:`MIT`},{name:`d3-geo（內含 GeographicLib，MIT）`,license:`ISC`},{name:`d3-geo-projection（內含 integrate-adaptive-simpson，MIT）`,license:`ISC`},{name:`d3-array`,license:`ISC`},{name:`internmap`,license:`ISC`},{name:`topojson-client`,license:`ISC`},{name:`world-atlas`,license:`ISC`},{name:`Noto Sans TC 字型`,license:`SIL Open Font License 1.1`},{name:`Noto Serif TC 字型`,license:`SIL Open Font License 1.1`},{name:`Vite（建置時加入的一小段載入程式）`,license:`MIT`}];export{td as $,Bo as $n,Tc as $t,Uf as A,gs as An,nl as At,Vd as B,Ko as Bn,Vs as Bt,kp as C,Ps as Cn,Uu as Ct,rp as D,vs as Dn,tu as Dt,Gf as E,ys as En,mu as Et,Mf as F,cs as Fn,Wc as Ft,gd as G,Qo as Gn,Is as Gt,jd as H,ss as Hn,$c as Ht,Ff as I,ls as In,Ac as It,xd as J,Ro as Jn,Mc as Jt,Dd as K,Yo as Kn,Xs as Kt,Tf as L,Uo as Ln,Fs as Lt,xp as M,ms as Mn,Oc as Mt,pp as N,ps as Nn,Ec as Nt,yp as O,Cs as On,nu as Ot,vp as P,us as Pn,jc as Pt,ed as Q,Po as Qn,Ws as Qt,Pf as R,Wo as Rn,Ls as Rt,Dp as S,ws as Sn,Bu as St,Sp as T,Ns as Tn,lu as Tt,Nd as U,qo as Un,el as Ut,Hd as V,$o as Vn,kc as Vt,Od as W,os as Wn,Bs as Wt,wd as X,Lo as Xn,zc as Xt,Sd as Y,Fo as Yn,Qc as Yt,Td as Z,Io as Zn,Lc as Zt,Mp as _,Qs as _n,qu as _t,um as a,Zs as an,So as ar,nd as at,Op as b,js as bn,_u as bt,Gp as c,nc as cn,fo as cr,fd as ct,Xh as d,Fc as dn,md as dt,Ys as en,zo as er,Qu as et,tg as f,Us as fn,ad as ft,Np as g,rc as gn,Ju as gt,Pp as h,Bc as hn,Yu as ht,Yh as i,ac as in,ko as ir,$u as it,Wf as j,hs as jn,Dc as jt,lp as k,Ss as kn,rl as kt,Wp as l,tc as ln,uo as lr,ud as lt,Fp as m,Js as mn,Xu as mt,eg as n,vc as nn,Mo as nr,rd as nt,sm as o,sc as on,ho as or,sd as ot,zp as p,qs as pn,ld as pt,bd as q,Vo as qn,Zc as qt,Qh as r,tl as rn,jo as rr,id as rt,ng as s,oc as sn,go as sr,cd as st,$h as t,Gs as tn,No as tr,Zu as tt,om as u,Pc as un,ka as ur,dd as ut,jp as v,Ts as vn,Gu as vt,Cp as w,Ms as wn,iu as wt,Ap as x,As as xn,Hu as xt,wp as y,ks as yn,Lu as yt,Wd as z,Go as zn,Rs as zt};