/*! Ayi Studio · Squish. Adapted physics from AhoStudio/cuipi-nienie (330e1946) and Three.js r160.
MIT License

Copyright (c) 2026 AhoStudio

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
(()=>{var dg=Object.defineProperty;var pg=(s,t)=>{for(var e in t)dg(s,e,{get:t[e],enumerable:!0})};var Mo={};pg(Mo,{ACESFilmicToneMapping:()=>Ql,AddEquation:()=>hs,AddOperation:()=>Om,AdditiveAnimationBlendMode:()=>ld,AdditiveBlending:()=>iu,AgXToneMapping:()=>Gm,AlphaFormat:()=>Xm,AlwaysCompare:()=>h0,AlwaysDepth:()=>Pm,AlwaysStencilFunc:()=>Du,AmbientLight:()=>Vl,AnimationAction:()=>Kl,AnimationClip:()=>sr,AnimationLoader:()=>ff,AnimationMixer:()=>Rf,AnimationObjectGroup:()=>Cf,AnimationUtils:()=>k1,ArcCurve:()=>ol,ArrayCamera:()=>Jc,ArrowHelper:()=>Kf,AttachedBindMode:()=>cu,Audio:()=>Jl,AudioAnalyser:()=>Tf,AudioContext:()=>_o,AudioListener:()=>wf,AudioLoader:()=>bf,AxesHelper:()=>jf,BackSide:()=>Pn,BasicDepthPacking:()=>e0,BasicShadowMap:()=>yg,BatchedMesh:()=>sl,Bone:()=>Qa,BooleanKeyframeTrack:()=>Zi,Box2:()=>zf,Box3:()=>Ln,Box3Helper:()=>Jf,BoxGeometry:()=>Yi,BoxHelper:()=>Zf,BufferAttribute:()=>ke,BufferGeometry:()=>Re,BufferGeometryLoader:()=>Yl,ByteType:()=>Wm,Cache:()=>Bi,Camera:()=>Wr,CameraHelper:()=>Yf,CanvasTexture:()=>of,CapsuleGeometry:()=>dl,CatmullRomCurve3:()=>cl,CineonToneMapping:()=>km,CircleGeometry:()=>pl,ClampToEdgeWrapping:()=>On,Clock:()=>Zl,Color:()=>$t,ColorKeyframeTrack:()=>po,ColorManagement:()=>qe,CompressedArrayTexture:()=>rf,CompressedCubeTexture:()=>af,CompressedTexture:()=>Zr,CompressedTextureLoader:()=>df,ConeGeometry:()=>ml,ConstantAlphaFactor:()=>Em,ConstantColorFactor:()=>Am,CubeCamera:()=>Yc,CubeReflectionMapping:()=>Xi,CubeRefractionMapping:()=>ms,CubeTexture:()=>Js,CubeTextureLoader:()=>pf,CubeUVReflectionMapping:()=>Qr,CubicBezierCurve:()=>eo,CubicBezierCurve3:()=>ll,CubicInterpolant:()=>Fl,CullFaceBack:()=>nu,CullFaceFront:()=>fm,CullFaceFrontBack:()=>_g,CullFaceNone:()=>um,Curve:()=>ti,CurvePath:()=>fl,CustomBlending:()=>dm,CustomToneMapping:()=>Vm,CylinderGeometry:()=>$r,Cylindrical:()=>Of,Data3DTexture:()=>Wa,DataArrayTexture:()=>Vr,DataTexture:()=>Hi,DataTextureLoader:()=>mf,DataUtils:()=>Tx,DecrementStencilOp:()=>Lg,DecrementWrapStencilOp:()=>Ug,DefaultLoadingManager:()=>R0,DepthFormat:()=>ds,DepthStencilFormat:()=>Zs,DepthTexture:()=>Ja,DetachedBindMode:()=>Hm,DirectionalLight:()=>jr,DirectionalLightHelper:()=>Xf,DiscreteInterpolant:()=>Ol,DisplayP3ColorSpace:()=>ih,DodecahedronGeometry:()=>gl,DoubleSide:()=>Mi,DstAlphaFactor:()=>vm,DstColorFactor:()=>bm,DynamicCopyUsage:()=>Zg,DynamicDrawUsage:()=>Gg,DynamicReadUsage:()=>qg,EdgesGeometry:()=>xl,EllipseCurve:()=>Jr,EqualCompare:()=>a0,EqualDepth:()=>Im,EqualStencilFunc:()=>Og,EquirectangularReflectionMapping:()=>La,EquirectangularRefractionMapping:()=>Ia,Euler:()=>qa,EventDispatcher:()=>gi,ExtrudeGeometry:()=>_l,FileLoader:()=>xi,Float16BufferAttribute:()=>qu,Float32BufferAttribute:()=>ie,Float64BufferAttribute:()=>Xu,FloatType:()=>pi,Fog:()=>jc,FogExp2:()=>Kc,FramebufferTexture:()=>sf,FrontSide:()=>qi,Frustum:()=>$s,GLBufferAttribute:()=>Uf,GLSL1:()=>$g,GLSL3:()=>Nu,GreaterCompare:()=>o0,GreaterDepth:()=>Dm,GreaterEqualCompare:()=>l0,GreaterEqualDepth:()=>Um,GreaterEqualStencilFunc:()=>Vg,GreaterStencilFunc:()=>Bg,GridHelper:()=>Wf,Group:()=>us,HalfFloatType:()=>zr,HemisphereLight:()=>Bl,HemisphereLightHelper:()=>Hf,IcosahedronGeometry:()=>yl,ImageBitmapLoader:()=>Mf,ImageLoader:()=>rr,ImageUtils:()=>Ha,IncrementStencilOp:()=>Pg,IncrementWrapStencilOp:()=>Ig,InstancedBufferAttribute:()=>ys,InstancedBufferGeometry:()=>Xl,InstancedInterleavedBuffer:()=>If,InstancedMesh:()=>il,Int16BufferAttribute:()=>Hu,Int32BufferAttribute:()=>Wu,Int8BufferAttribute:()=>ku,IntType:()=>nd,InterleavedBuffer:()=>Yr,InterleavedBufferAttribute:()=>js,Interpolant:()=>er,InterpolateDiscrete:()=>Na,InterpolateLinear:()=>Fa,InterpolateSmooth:()=>kc,InvertStencilOp:()=>Dg,KeepStencilOp:()=>ks,KeyframeTrack:()=>ei,LOD:()=>tl,LatheGeometry:()=>ao,Layers:()=>Gr,LessCompare:()=>r0,LessDepth:()=>Lm,LessEqualCompare:()=>ud,LessEqualDepth:()=>Pa,LessEqualStencilFunc:()=>zg,LessStencilFunc:()=>Fg,Light:()=>Ai,LightProbe:()=>Wl,Line:()=>wi,Line3:()=>Bf,LineBasicMaterial:()=>In,LineCurve:()=>no,LineCurve3:()=>hl,LineDashedMaterial:()=>Nl,LineLoop:()=>rl,LineSegments:()=>oi,LinearDisplayP3ColorSpace:()=>vo,LinearEncoding:()=>hd,LinearFilter:()=>dn,LinearInterpolant:()=>fo,LinearMipMapLinearFilter:()=>wg,LinearMipMapNearestFilter:()=>Sg,LinearMipmapLinearFilter:()=>gs,LinearMipmapNearestFilter:()=>ed,LinearSRGBColorSpace:()=>Si,LinearToneMapping:()=>zm,LinearTransfer:()=>za,Loader:()=>Bn,LoaderUtils:()=>xo,LoadingManager:()=>mo,LoopOnce:()=>jm,LoopPingPong:()=>t0,LoopRepeat:()=>Qm,LuminanceAlphaFormat:()=>Zm,LuminanceFormat:()=>Ym,MOUSE:()=>gg,Material:()=>An,MaterialLoader:()=>ql,MathUtils:()=>ux,Matrix3:()=>Ce,Matrix4:()=>ve,MaxEquation:()=>ou,Mesh:()=>De,MeshBasicMaterial:()=>ri,MeshDepthMaterial:()=>$a,MeshDistanceMaterial:()=>Ka,MeshLambertMaterial:()=>Ul,MeshMatcapMaterial:()=>Dl,MeshNormalMaterial:()=>Il,MeshPhongMaterial:()=>Pl,MeshPhysicalMaterial:()=>Rl,MeshStandardMaterial:()=>Ms,MeshToonMaterial:()=>Ll,MinEquation:()=>au,MirroredRepeatWrapping:()=>Da,MixOperation:()=>Fm,MultiplyBlending:()=>ru,MultiplyOperation:()=>yo,NearestFilter:()=>fn,NearestMipMapLinearFilter:()=>bg,NearestMipMapNearestFilter:()=>Mg,NearestMipmapLinearFilter:()=>wa,NearestMipmapNearestFilter:()=>Hc,NeverCompare:()=>s0,NeverDepth:()=>Rm,NeverStencilFunc:()=>Ng,NoBlending:()=>ki,NoColorSpace:()=>Kn,NoToneMapping:()=>Vi,NormalAnimationBlendMode:()=>nh,NormalBlending:()=>Xs,NotEqualCompare:()=>c0,NotEqualDepth:()=>Nm,NotEqualStencilFunc:()=>kg,NumberKeyframeTrack:()=>nr,Object3D:()=>Ge,ObjectLoader:()=>vf,ObjectSpaceNormalMap:()=>i0,OctahedronGeometry:()=>ho,OneFactor:()=>xm,OneMinusConstantAlphaFactor:()=>Cm,OneMinusConstantColorFactor:()=>Tm,OneMinusDstAlphaFactor:()=>Mm,OneMinusDstColorFactor:()=>Sm,OneMinusSrcAlphaFactor:()=>Gc,OneMinusSrcColorFactor:()=>ym,OrthographicCamera:()=>qr,P3Primaries:()=>ka,PCFShadowMap:()=>td,PCFSoftShadowMap:()=>jl,PMREMGenerator:()=>Ks,Path:()=>Qs,PerspectiveCamera:()=>pn,Plane:()=>vi,PlaneGeometry:()=>Za,PlaneHelper:()=>$f,PointLight:()=>Kr,PointLightHelper:()=>Gf,Points:()=>al,PointsMaterial:()=>to,PolarGridHelper:()=>qf,PolyhedronGeometry:()=>vs,PositionalAudio:()=>Af,PropertyBinding:()=>We,PropertyMixer:()=>$l,QuadraticBezierCurve:()=>io,QuadraticBezierCurve3:()=>so,Quaternion:()=>zn,QuaternionKeyframeTrack:()=>bs,QuaternionLinearInterpolant:()=>zl,RED_GREEN_RGTC2_Format:()=>Iu,RED_RGTC1_Format:()=>Km,REVISION:()=>mg,RGBADepthPacking:()=>n0,RGBAFormat:()=>Xn,RGBAIntegerFormat:()=>od,RGBA_ASTC_10x10_Format:()=>Tu,RGBA_ASTC_10x5_Format:()=>Su,RGBA_ASTC_10x6_Format:()=>wu,RGBA_ASTC_10x8_Format:()=>Au,RGBA_ASTC_12x10_Format:()=>Eu,RGBA_ASTC_12x12_Format:()=>Cu,RGBA_ASTC_4x4_Format:()=>mu,RGBA_ASTC_5x4_Format:()=>gu,RGBA_ASTC_5x5_Format:()=>xu,RGBA_ASTC_6x5_Format:()=>_u,RGBA_ASTC_6x6_Format:()=>yu,RGBA_ASTC_8x5_Format:()=>vu,RGBA_ASTC_8x6_Format:()=>Mu,RGBA_ASTC_8x8_Format:()=>bu,RGBA_BPTC_Format:()=>Bc,RGBA_ETC2_EAC_Format:()=>pu,RGBA_PVRTC_2BPPV1_Format:()=>fu,RGBA_PVRTC_4BPPV1_Format:()=>uu,RGBA_S3TC_DXT1_Format:()=>Fc,RGBA_S3TC_DXT3_Format:()=>Oc,RGBA_S3TC_DXT5_Format:()=>zc,RGB_BPTC_SIGNED_Format:()=>Ru,RGB_BPTC_UNSIGNED_Format:()=>Pu,RGB_ETC1_Format:()=>cd,RGB_ETC2_Format:()=>du,RGB_PVRTC_2BPPV1_Format:()=>hu,RGB_PVRTC_4BPPV1_Format:()=>lu,RGB_S3TC_DXT1_Format:()=>Nc,RGFormat:()=>$m,RGIntegerFormat:()=>ad,RawShaderMaterial:()=>Cl,Ray:()=>xs,Raycaster:()=>Df,Rec709Primaries:()=>Ba,RectAreaLight:()=>Gl,RedFormat:()=>Jm,RedIntegerFormat:()=>rd,ReinhardToneMapping:()=>Bm,RenderTarget:()=>Xc,RepeatWrapping:()=>Ua,ReplaceStencilOp:()=>Rg,ReverseSubtractEquation:()=>mm,RingGeometry:()=>vl,SIGNED_RED_GREEN_RGTC2_Format:()=>Uu,SIGNED_RED_RGTC1_Format:()=>Lu,SRGBColorSpace:()=>xn,SRGBTransfer:()=>Ke,Scene:()=>_s,ShaderChunk:()=>Ae,ShaderLib:()=>di,ShaderMaterial:()=>ai,ShadowMaterial:()=>El,Shape:()=>Wi,ShapeGeometry:()=>Ml,ShapePath:()=>Qf,ShapeUtils:()=>bi,ShortType:()=>qm,Skeleton:()=>nl,SkeletonHelper:()=>Vf,SkinnedMesh:()=>el,Source:()=>Oi,Sphere:()=>wn,SphereGeometry:()=>uo,Spherical:()=>Ff,SphericalHarmonics3:()=>Hl,SplineCurve:()=>ro,SpotLight:()=>kl,SpotLightHelper:()=>kf,Sprite:()=>Qc,SpriteMaterial:()=>ja,SrcAlphaFactor:()=>Vc,SrcAlphaSaturateFactor:()=>wm,SrcColorFactor:()=>_m,StaticCopyUsage:()=>Yg,StaticDrawUsage:()=>Va,StaticReadUsage:()=>Wg,StereoCamera:()=>Sf,StreamCopyUsage:()=>Jg,StreamDrawUsage:()=>Hg,StreamReadUsage:()=>Xg,StringKeyframeTrack:()=>Ji,SubtractEquation:()=>pm,SubtractiveBlending:()=>su,TOUCH:()=>xg,TangentSpaceNormalMap:()=>Ss,TetrahedronGeometry:()=>bl,Texture:()=>_n,TextureLoader:()=>gf,TorusGeometry:()=>Sl,TorusKnotGeometry:()=>wl,Triangle:()=>zi,TriangleFanDrawMode:()=>Eg,TriangleStripDrawMode:()=>Tg,TrianglesDrawMode:()=>Ag,TubeGeometry:()=>Al,TwoPassDoubleSide:()=>vg,UVMapping:()=>th,Uint16BufferAttribute:()=>Xa,Uint32BufferAttribute:()=>Ya,Uint8BufferAttribute:()=>Vu,Uint8ClampedBufferAttribute:()=>Gu,Uniform:()=>Pf,UniformsGroup:()=>Lf,UniformsLib:()=>Ht,UniformsUtils:()=>m0,UnsignedByteType:()=>Gi,UnsignedInt248Type:()=>fs,UnsignedIntType:()=>Fi,UnsignedShort4444Type:()=>id,UnsignedShort5551Type:()=>sd,UnsignedShortType:()=>eh,VSMShadowMap:()=>yi,Vector2:()=>Rt,Vector3:()=>F,Vector4:()=>Xe,VectorKeyframeTrack:()=>ir,VideoTexture:()=>nf,WebGL1Renderer:()=>$c,WebGL3DRenderTarget:()=>zu,WebGLArrayRenderTarget:()=>Ou,WebGLCoordinateSystem:()=>mi,WebGLCubeRenderTarget:()=>Zc,WebGLMultipleRenderTargets:()=>Bu,WebGLRenderTarget:()=>Qn,WebGLRenderer:()=>Xr,WebGLUtils:()=>b0,WebGPUCoordinateSystem:()=>Br,WireframeGeometry:()=>Tl,WrapAroundEnding:()=>Oa,ZeroCurvatureEnding:()=>Hs,ZeroFactor:()=>gm,ZeroSlopeEnding:()=>Ws,ZeroStencilOp:()=>Cg,_SRGBAFormat:()=>Wc,createCanvasElement:()=>f0,sRGBEncoding:()=>ps});var mg="160",gg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},um=0,nu=1,fm=2,_g=3,yg=0,td=1,jl=2,yi=3,qi=0,Pn=1,Mi=2,vg=2,ki=0,Xs=1,iu=2,su=3,ru=4,dm=5,hs=100,pm=101,mm=102,au=103,ou=104,gm=200,xm=201,_m=202,ym=203,Vc=204,Gc=205,vm=206,Mm=207,bm=208,Sm=209,wm=210,Am=211,Tm=212,Em=213,Cm=214,Rm=0,Pm=1,Lm=2,Pa=3,Im=4,Um=5,Dm=6,Nm=7,yo=0,Fm=1,Om=2,Vi=0,zm=1,Bm=2,km=3,Ql=4,Vm=5,Gm=6,cu="attached",Hm="detached",th=300,Xi=301,ms=302,La=303,Ia=304,Qr=306,Ua=1e3,On=1001,Da=1002,fn=1003,Hc=1004,Mg=1004,wa=1005,bg=1005,dn=1006,ed=1007,Sg=1007,gs=1008,wg=1008,Gi=1009,Wm=1010,qm=1011,eh=1012,nd=1013,Fi=1014,pi=1015,zr=1016,id=1017,sd=1018,fs=1020,Xm=1021,Xn=1023,Ym=1024,Zm=1025,ds=1026,Zs=1027,Jm=1028,rd=1029,$m=1030,ad=1031,od=1033,Nc=33776,Fc=33777,Oc=33778,zc=33779,lu=35840,hu=35841,uu=35842,fu=35843,cd=36196,du=37492,pu=37496,mu=37808,gu=37809,xu=37810,_u=37811,yu=37812,vu=37813,Mu=37814,bu=37815,Su=37816,wu=37817,Au=37818,Tu=37819,Eu=37820,Cu=37821,Bc=36492,Ru=36494,Pu=36495,Km=36283,Lu=36284,Iu=36285,Uu=36286,jm=2200,Qm=2201,t0=2202,Na=2300,Fa=2301,kc=2302,Hs=2400,Ws=2401,Oa=2402,nh=2500,ld=2501,Ag=0,Tg=1,Eg=2,hd=3e3,ps=3001,e0=3200,n0=3201,Ss=0,i0=1,Kn="",xn="srgb",Si="srgb-linear",ih="display-p3",vo="display-p3-linear",za="linear",Ke="srgb",Ba="rec709",ka="p3",Cg=0,ks=7680,Rg=7681,Pg=7682,Lg=7683,Ig=34055,Ug=34056,Dg=5386,Ng=512,Fg=513,Og=514,zg=515,Bg=516,kg=517,Vg=518,Du=519,s0=512,r0=513,a0=514,ud=515,o0=516,c0=517,l0=518,h0=519,Va=35044,Gg=35048,Hg=35040,Wg=35045,qg=35049,Xg=35041,Yg=35046,Zg=35050,Jg=35042,$g="100",Nu="300 es",Wc=1035,mi=2e3,Br=2001,gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fd=1234567,Ys=Math.PI/180,kr=180/Math.PI;function jn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[s&255]+Dn[s>>8&255]+Dn[s>>16&255]+Dn[s>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function an(s,t,e){return Math.max(t,Math.min(e,s))}function fd(s,t){return(s%t+t)%t}function Kg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function jg(s,t,e){return s!==t?(e-s)/(t-s):0}function Aa(s,t,e){return(1-e)*s+e*t}function Qg(s,t,e,n){return Aa(s,t,1-Math.exp(-e*n))}function tx(s,t=1){return t-Math.abs(fd(s,t*2)-t)}function ex(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function nx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ix(s,t){return s+Math.floor(Math.random()*(t-s+1))}function sx(s,t){return s+Math.random()*(t-s)}function rx(s){return s*(.5-Math.random())}function ax(s){s!==void 0&&(Fd=s);let t=Fd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ox(s){return s*Ys}function cx(s){return s*kr}function Fu(s){return(s&s-1)===0&&s!==0}function lx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function qc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hx(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Yn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Te(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ux={DEG2RAD:Ys,RAD2DEG:kr,generateUUID:jn,clamp:an,euclideanModulo:fd,mapLinear:Kg,inverseLerp:jg,lerp:Aa,damp:Qg,pingpong:tx,smoothstep:ex,smootherstep:nx,randInt:ix,randFloat:sx,randFloatSpread:rx,seededRandom:ax,degToRad:ox,radToDeg:cx,isPowerOfTwo:Fu,ceilPowerOfTwo:lx,floorPowerOfTwo:qc,setQuaternionFromProperEuler:hx,normalize:Te,denormalize:Yn},Rt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],_=i[4],M=i[7],P=i[2],T=i[5],S=i[8];return r[0]=a*x+o*y+l*P,r[3]=a*g+o*_+l*T,r[6]=a*p+o*M+l*S,r[1]=c*x+h*y+u*P,r[4]=c*g+h*_+u*T,r[7]=c*p+h*M+u*S,r[2]=f*x+d*y+m*P,r[5]=f*g+d*_+m*T,r[8]=f*p+d*M+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vh.makeScale(t,e)),this}rotate(t){return this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vh=new Ce;function u0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var fx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Ir(s,t){return new fx[s](t)}function Ga(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function f0(){let s=Ga("canvas");return s.style.display="block",s}var Od={};function Ta(s){s in Od||(Od[s]=!0,console.warn(s))}var zd=new Ce().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bd=new Ce().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ho={[Si]:{transfer:za,primaries:Ba,toReference:s=>s,fromReference:s=>s},[xn]:{transfer:Ke,primaries:Ba,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[vo]:{transfer:za,primaries:ka,toReference:s=>s.applyMatrix3(Bd),fromReference:s=>s.applyMatrix3(zd)},[ih]:{transfer:Ke,primaries:ka,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Bd),fromReference:s=>s.applyMatrix3(zd).convertLinearToSRGB()}},dx=new Set([Si,vo]),qe={enabled:!0,_workingColorSpace:Si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!dx.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Ho[t].toReference,i=Ho[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Ho[s].primaries},getTransfer:function(s){return s===Kn?za:Ho[s].transfer}};function Fr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Mh(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ur,Ha=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ur===void 0&&(ur=Ga("canvas")),ur.width=t.width,ur.height=t.height;let n=ur.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ur}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Fr(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fr(e[n]/255)*255):e[n]=Fr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},px=0,Oi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=jn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(bh(i[a].image)):r.push(bh(i[a]))}else r=bh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function bh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ha.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mx=0,_n=class s extends gi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=On,i=On,r=dn,a=gs,o=Xn,l=Gi,c=s.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=jn(),this.name="",this.source=new Oi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ta("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ps?xn:Kn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ta("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xn?ps:hd}set encoding(t){Ta("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ps?xn:Kn}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=th;_n.DEFAULT_ANISOTROPY=1;var Xe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,P=(p+1)/2,T=(h+f)/4,S=(u+x)/4,L=(m+g)/4;return _>M&&_>P?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=T/n,r=S/n):M>P?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=L/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=S/r,i=L/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(Ta("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ps?xn:Kn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new _n(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oi(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ou=class extends Qn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Vr(null,t,e,n),this.texture.isRenderTargetTexture=!0}},Wa=class extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zu=class extends Qn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Wa(null,t,e,n),this.texture.isRenderTargetTexture=!0}},Bu=class extends Qn{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLMultipleRenderTargets=!0;let r=this.texture;this.texture=[];for(let a=0;a<n;a++)this.texture[a]=r.clone(),this.texture[a].isRenderTargetTexture=!0}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.texture.length;i<r;i++)this.texture[i].image.width=t,this.texture[i].image.height=e,this.texture[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}copy(t){this.dispose(),this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.texture.length=0;for(let e=0,n=t.texture.length;e<n;e++)this.texture[e]=t.texture[e].clone(),this.texture[e].isRenderTargetTexture=!0;return this}},zn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-o,p=l*f+c*d+h*m+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),T=Math.atan2(P,p*y);g=Math.sin(g*T)/P,o=Math.sin(o*T)/P}let M=o*y;if(l=l*g+f*M,c=c*g+d*M,h=h*g+m*M,u=u*g+x*M,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new F,kd=new zn,Ln=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),qo.subVectors(this.max,fa),fr.subVectors(t.a,fa),dr.subVectors(t.b,fa),pr.subVectors(t.c,fa),is.subVectors(dr,fr),ss.subVectors(pr,dr),Ps.subVectors(fr,pr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ps.z,Ps.y,is.z,0,-is.x,ss.z,0,-ss.x,Ps.z,0,-Ps.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ps.y,Ps.x,0];return!wh(e,fr,dr,pr,qo)||(e=[1,0,0,0,1,0,0,0,1],!wh(e,fr,dr,pr,qo))?!1:(Xo.crossVectors(is,ss),e=[Xo.x,Xo.y,Xo.z],wh(e,fr,dr,pr,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ri=[new F,new F,new F,new F,new F,new F,new F,new F],hi=new F,Wo=new Ln,fr=new F,dr=new F,pr=new F,is=new F,ss=new F,Ps=new F,fa=new F,qo=new F,Xo=new F,Ls=new F;function wh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ls.fromArray(s,r);let o=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gx=new Ln,da=new F,Ah=new F,wn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(da,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(Ah)),this.expandByPoint(da.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new F,Th=new F,Yo=new F,rs=new F,Eh=new F,Zo=new F,Ch=new F,xs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Th.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(Th);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),o=rs.dot(this.direction),l=-rs.dot(Yo),c=rs.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Th).addScaledVector(Yo,f),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),i=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,i,r){Eh.subVectors(e,t),Zo.subVectors(n,t),Ch.crossVectors(Eh,Zo);let a=this.direction.dot(Ch),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rs.subVectors(this.origin,t);let l=o*this.direction.dot(Zo.crossVectors(rs,Zo));if(l<0)return null;let c=o*this.direction.dot(Eh.cross(rs));if(c<0||l+c>a)return null;let h=-o*rs.dot(Ch);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,x,g)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xx,t,_x)}lookAt(t,e,n){let i=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),as.crossVectors(n,Jn),as.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),as.crossVectors(n,Jn)),as.normalize(),Jo.crossVectors(Jn,as),i[0]=as.x,i[4]=Jo.x,i[8]=Jn.x,i[1]=as.y,i[5]=Jo.y,i[9]=Jn.y,i[2]=as.z,i[6]=Jo.z,i[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],M=n[11],P=n[15],T=i[0],S=i[4],L=i[8],v=i[12],w=i[1],C=i[5],V=i[9],z=i[13],U=i[2],O=i[6],$=i[10],ht=i[14],xt=i[3],Q=i[7],et=i[11],Y=i[15];return r[0]=a*T+o*w+l*U+c*xt,r[4]=a*S+o*C+l*O+c*Q,r[8]=a*L+o*V+l*$+c*et,r[12]=a*v+o*z+l*ht+c*Y,r[1]=h*T+u*w+f*U+d*xt,r[5]=h*S+u*C+f*O+d*Q,r[9]=h*L+u*V+f*$+d*et,r[13]=h*v+u*z+f*ht+d*Y,r[2]=m*T+x*w+g*U+p*xt,r[6]=m*S+x*C+g*O+p*Q,r[10]=m*L+x*V+g*$+p*et,r[14]=m*v+x*z+g*ht+p*Y,r[3]=y*T+_*w+M*U+P*xt,r[7]=y*S+_*C+M*O+P*Q,r[11]=y*L+_*V+M*$+P*et,r[15]=y*v+_*z+M*ht+P*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*c-x*f*c+x*l*d-o*g*d-u*l*p+o*f*p,_=m*f*c-h*g*c-m*l*d+a*g*d+h*l*p-a*f*p,M=h*x*c-m*u*c+m*o*d-a*x*d-h*o*p+a*u*p,P=m*u*l-h*x*l-m*o*f+a*x*f+h*o*g-a*u*g,T=e*y+n*_+i*M+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return t[0]=y*S,t[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*S,t[2]=(o*g*r-x*l*r+x*i*c-n*g*c-o*i*p+n*l*p)*S,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*S,t[4]=_*S,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*S,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*p-e*l*p)*S,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*S,t[8]=M*S,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*S,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*S,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*S,t[12]=P*S,t[13]=(h*x*i-m*u*i+m*n*f-e*x*f-h*n*g+e*u*g)*S,t[14]=(m*o*i-a*x*i-m*n*l+e*x*l+a*n*g-e*o*g)*S,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,y=l*c,_=l*h,M=l*u,P=n.x,T=n.y,S=n.z;return i[0]=(1-(x+p))*P,i[1]=(d+M)*P,i[2]=(m-_)*P,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(f+p))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(m+_)*S,i[9]=(g-y)*S,i[10]=(1-(f+x))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=mr.set(i[0],i[1],i[2]).length(),a=mr.set(i[4],i[5],i[6]).length(),o=mr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ui.copy(this);let c=1/r,h=1/a,u=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=mi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,m;if(o===mi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Br)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=mi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*c,d=(n+i)*h,m,x;if(o===mi)m=(a+r)*u,x=-2*u;else if(o===Br)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mr=new F,ui=new ve,xx=new F(0,0,0),_x=new F(1,1,1),as=new F,Jo=new F,Jn=new F,Vd=new ve,Gd=new zn,qa=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qa.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yx=0,Hd=new F,gr=new zn,Li=new ve,$o=new F,pa=new F,vx=new F,Mx=new zn,Wd=new F(1,0,0),qd=new F(0,1,0),Xd=new F(0,0,1),bx={type:"added"},Sx={type:"removed"},Ge=class s extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new qa,n=new zn,i=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new Ce}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Wd,t)}rotateY(t){return this.rotateOnAxis(qd,t)}rotateZ(t){return this.rotateOnAxis(Xd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wd,t)}translateY(t){return this.translateOnAxis(qd,t)}translateZ(t){return this.translateOnAxis(Xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(pa,$o,this.up):Li.lookAt($o,pa,this.up),this.quaternion.setFromRotationMatrix(Li),i&&(Li.extractRotation(i.matrixWorld),gr.setFromRotationMatrix(Li),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(bx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sx)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,Mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ge.DEFAULT_UP=new F(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new F,Ii=new F,Rh=new F,Ui=new F,xr=new F,_r=new F,Yd=new F,Ph=new F,Lh=new F,Ih=new F,Ko=!1,zi=class s{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fi.subVectors(t,e),i.cross(fi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){fi.subVectors(i,e),Ii.subVectors(n,e),Rh.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Ii),l=fi.dot(Rh),c=Ii.dot(Ii),h=Ii.dot(Rh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getUV(t,e,n,i,r,a,o,l){return Ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ko=!0),this.getInterpolation(t,e,n,i,r,a,o,l)}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static isFrontFacing(t,e,n,i){return fi.subVectors(n,e),Ii.subVectors(t,e),fi.cross(Ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),fi.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return Ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ko=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;xr.subVectors(i,n),_r.subVectors(r,n),Ph.subVectors(t,n);let l=xr.dot(Ph),c=_r.dot(Ph);if(l<=0&&c<=0)return e.copy(n);Lh.subVectors(t,i);let h=xr.dot(Lh),u=_r.dot(Lh);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(xr,a);Ih.subVectors(t,r);let d=xr.dot(Ih),m=_r.dot(Ih);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(_r,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Yd.subVectors(r,i),o=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(Yd,o);let p=1/(g+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(xr,a).addScaledVector(_r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},d0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Uh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=qe.workingColorSpace){if(t=fd(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Uh(a,r,t+1/3),this.g=Uh(a,r,t),this.b=Uh(a,r,t-1/3)}return qe.toWorkingColorSpace(this,i),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=d0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}copyLinearToSRGB(t){return this.r=Mh(t.r),this.g=Mh(t.g),this.b=Mh(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return qe.fromWorkingColorSpace(Nn.copy(this),t),Math.round(an(Nn.r*255,0,255))*65536+Math.round(an(Nn.g*255,0,255))*256+Math.round(an(Nn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.fromWorkingColorSpace(Nn.copy(this),e);let n=Nn.r,i=Nn.g,r=Nn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qe.workingColorSpace){return qe.fromWorkingColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=xn){qe.fromWorkingColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,i=Nn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(jo);let n=Aa(os.h,jo.h,e),i=Aa(os.s,jo.s,e),r=Aa(os.l,jo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new $t;$t.NAMES=d0;var wx=0,An=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Xs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Gc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vc&&(n.blendSrc=this.blendSrc),this.blendDst!==Gc&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ri=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ni=Ax();function Ax(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function qn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=an(s,-65504,65504),Ni.floatView[0]=s;let t=Ni.uint32View[0],e=t>>23&511;return Ni.baseTable[e]+((t&8388607)>>Ni.shiftTable[e])}function Sa(s){let t=s>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[t]+(s&1023)]+Ni.exponentTable[t],Ni.floatView[0]}var Tx={toHalfFloat:qn,fromHalfFloat:Sa},gn=new F,Qo=new Rt,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Va,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Va&&(t.usage=this.usage),t}},ku=class extends ke{constructor(t,e,n){super(new Int8Array(t),e,n)}},Vu=class extends ke{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Gu=class extends ke{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Hu=class extends ke{constructor(t,e,n){super(new Int16Array(t),e,n)}},Xa=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Wu=class extends ke{constructor(t,e,n){super(new Int32Array(t),e,n)}},Ya=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}},qu=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=Sa(this.array[t*this.itemSize]);return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=qn(e),this}getY(t){let e=Sa(this.array[t*this.itemSize+1]);return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=qn(e),this}getZ(t){let e=Sa(this.array[t*this.itemSize+2]);return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=qn(e),this}getW(t){let e=Sa(this.array[t*this.itemSize+3]);return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=qn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=qn(e),this.array[t+1]=qn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[t+0]=qn(e),this.array[t+1]=qn(n),this.array[t+2]=qn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),r=Te(r,this.array)),this.array[t+0]=qn(e),this.array[t+1]=qn(n),this.array[t+2]=qn(i),this.array[t+3]=qn(r),this}},ie=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xu=class extends ke{constructor(t,e,n){super(new Float64Array(t),e,n)}},Ex=0,si=new ve,Dh=new Ge,yr=new F,$n=new Ln,ma=new Ln,Sn=new F,Re=class s extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(u0(t)?Ya:Xa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ie(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors($n.min,ma.min),$n.expandByPoint(Sn),Sn.addVectors($n.max,ma.max),$n.expandByPoint(Sn)):($n.expandByPoint(ma.min),$n.expandByPoint(ma.max))}$n.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Sn.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(t,c),Sn.add(yr)),i=Math.max(i,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new F,h[w]=new F;let u=new F,f=new F,d=new F,m=new Rt,x=new Rt,g=new Rt,p=new F,y=new F;function _(w,C,V){u.fromArray(i,w*3),f.fromArray(i,C*3),d.fromArray(i,V*3),m.fromArray(a,w*2),x.fromArray(a,C*2),g.fromArray(a,V*2),f.sub(u),d.sub(u),x.sub(m),g.sub(m);let z=1/(x.x*g.y-g.x*x.y);isFinite(z)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(z),y.copy(d).multiplyScalar(x.x).addScaledVector(f,-g.x).multiplyScalar(z),c[w].add(p),c[C].add(p),c[V].add(p),h[w].add(y),h[C].add(y),h[V].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let w=0,C=M.length;w<C;++w){let V=M[w],z=V.start,U=V.count;for(let O=z,$=z+U;O<$;O+=3)_(n[O+0],n[O+1],n[O+2])}let P=new F,T=new F,S=new F,L=new F;function v(w){S.fromArray(r,w*3),L.copy(S);let C=c[w];P.copy(C),P.sub(S.multiplyScalar(S.dot(C))).normalize(),T.crossVectors(L,C);let z=T.dot(h[w])<0?-1:1;l[w*4]=P.x,l[w*4+1]=P.y,l[w*4+2]=P.z,l[w*4+3]=z}for(let w=0,C=M.length;w<C;++w){let V=M[w],z=V.start,U=V.count;for(let O=z,$=z+U;O<$;O+=3)v(n[O+0]),v(n[O+1]),v(n[O+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zd=new ve,Is=new xs,tc=new wn,Jd=new F,vr=new F,Mr=new F,br=new F,Nh=new F,ec=new F,nc=new Rt,ic=new Rt,sc=new Rt,$d=new F,Kd=new F,jd=new F,rc=new F,ac=new F,De=class extends Ge{constructor(t=new Re,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ec.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Nh.fromBufferAttribute(u,t),a?ec.addScaledVector(Nh,h):ec.addScaledVector(Nh.sub(e),h))}e.add(ec)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(tc.containsPoint(Is.origin)===!1&&(Is.intersectSphere(tc,Jd)===null||Is.origin.distanceToSquared(Jd)>(t.far-t.near)**2))&&(Zd.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Zd),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,P=_;M<P;M+=3){let T=o.getX(M),S=o.getX(M+1),L=o.getX(M+2);i=oc(this,p,t,n,c,h,u,T,S,L),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);i=oc(this,a,t,n,c,h,u,y,_,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,P=_;M<P;M+=3){let T=M,S=M+1,L=M+2;i=oc(this,p,t,n,c,h,u,T,S,L),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,M=g+2;i=oc(this,a,t,n,c,h,u,y,_,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Cx(s,t,e,n,i,r,a,o){let l;if(t.side===Pn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===qi,o),l===null)return null;ac.copy(o),ac.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ac);return c<e.near||c>e.far?null:{distance:c,point:ac.clone(),object:s}}function oc(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,vr),s.getVertexPosition(l,Mr),s.getVertexPosition(c,br);let h=Cx(s,t,e,n,vr,Mr,br,rc);if(h){i&&(nc.fromBufferAttribute(i,o),ic.fromBufferAttribute(i,l),sc.fromBufferAttribute(i,c),h.uv=zi.getInterpolation(rc,vr,Mr,br,nc,ic,sc,new Rt)),r&&(nc.fromBufferAttribute(r,o),ic.fromBufferAttribute(r,l),sc.fromBufferAttribute(r,c),h.uv1=zi.getInterpolation(rc,vr,Mr,br,nc,ic,sc,new Rt),h.uv2=h.uv1),a&&($d.fromBufferAttribute(a,o),Kd.fromBufferAttribute(a,l),jd.fromBufferAttribute(a,c),h.normal=zi.getInterpolation(rc,vr,Mr,br,$d,Kd,jd,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};zi.getNormal(vr,Mr,br,u.normal),h.face=u}return h}var Yi=class s extends Re{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function m(x,g,p,y,_,M,P,T,S,L,v){let w=M/S,C=P/L,V=M/2,z=P/2,U=T/2,O=S+1,$=L+1,ht=0,xt=0,Q=new F;for(let et=0;et<$;et++){let Y=et*C-z;for(let tt=0;tt<O;tt++){let k=tt*w-V;Q[x]=k*y,Q[g]=Y*_,Q[p]=U,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(tt/S),u.push(1-et/L),ht+=1}}for(let et=0;et<L;et++)for(let Y=0;Y<S;Y++){let tt=f+Y+O*et,k=f+Y+O*(et+1),ot=f+(Y+1)+O*(et+1),Mt=f+(Y+1)+O*et;l.push(tt,k,Mt),l.push(k,ot,Mt),xt+=6}o.addGroup(d,xt,v),d+=xt,f+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Hn(s){let t={};for(let e=0;e<s.length;e++){let n=Hr(s[e]);for(let i in n)t[i]=n[i]}return t}function Rx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function p0(s){return s.getRenderTarget()===null?s.outputColorSpace:qe.workingColorSpace}var m0={clone:Hr,merge:Hn},Px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Px,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=Rx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wr=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pn=class extends Wr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sr=-90,wr=1,Yc=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new pn(Sr,wr,t,e);i.layers=this.layers,this.add(i);let r=new pn(Sr,wr,t,e);r.layers=this.layers,this.add(r);let a=new pn(Sr,wr,t,e);a.layers=this.layers,this.add(a);let o=new pn(Sr,wr,t,e);o.layers=this.layers,this.add(o);let l=new pn(Sr,wr,t,e);l.layers=this.layers,this.add(l);let c=new pn(Sr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Js=class extends _n{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Xi,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zc=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(Ta("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ps?xn:Kn),this.texture=new Js(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yi(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:ki});r.uniforms.tEquirect.value=e;let a=new De(i,r),o=e.minFilter;return e.minFilter===gs&&(e.minFilter=dn),new Yc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Fh=new F,Ix=new F,Ux=new Ce,vi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Fh.subVectors(n,e).cross(Ix.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ux.getNormalMatrix(t),i=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new wn,cc=new F,$s=class{constructor(t=new vi,e=new vi,n=new vi,i=new vi,r=new vi,a=new vi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],x=i[10],g=i[11],p=i[12],y=i[13],_=i[14],M=i[15];if(n[0].setComponents(l-r,f-c,g-d,M-p).normalize(),n[1].setComponents(l+r,f+c,g+d,M+p).normalize(),n[2].setComponents(l+a,f+h,g+m,M+y).normalize(),n[3].setComponents(l-a,f-h,g-m,M-y).normalize(),n[4].setComponents(l-o,f-u,g-x,M-_).normalize(),e===mi)n[5].setComponents(l+o,f+u,g+x,M+_).normalize();else if(e===Br)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(cc.x=i.normal.x>0?t.max.x:t.min.x,cc.y=i.normal.y>0?t.max.y:t.min.y,cc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function g0(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Dx(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,d=u.byteLength,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,m=h.updateRanges;if(s.bindBuffer(u,c),d.count===-1&&m.length===0&&s.bufferSubData(u,0,f),m.length!==0){for(let x=0,g=m.length;x<g;x++){let p=m[x];e?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Za=class s extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-a;for(let _=0;_<c;_++){let M=_*u-r;m.push(M,-y,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let _=y+c*p,M=y+c*(p+1),P=y+1+c*(p+1),T=y+1+c*p;d.push(_,M,T),d.push(M,P,T)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fx=`#ifdef USE_ALPHAHASH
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
#endif`,Ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vx=`#ifdef USE_AOMAP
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
#endif`,Gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hx=`#ifdef USE_BATCHING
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
#endif`,Wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,s_=`#define PI 3.141592653589793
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
} // validated`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a_=`vec3 transformedNormal = objectNormal;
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
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u_="gl_FragColor = linearToOutputTexel( gl_FragColor );",f_=`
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
}`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b_=`#ifdef USE_GRADIENTMAP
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
}`,S_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E_=`uniform bool receiveShadow;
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
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,R_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U_=`PhysicalMaterial material;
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
#endif`,D_=`struct PhysicalMaterial {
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
}`,N_=`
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
#endif`,F_=`#if defined( RE_IndirectDiffuse )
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
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,V_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );

	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q_=`#if defined( USE_POINTS_UV )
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
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J_=`#ifdef USE_MORPHNORMALS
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
#endif`,$_=`#ifdef USE_MORPHTARGETS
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
#endif`,K_=`#ifdef USE_MORPHTARGETS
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
#endif`,j_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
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
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,my=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,by=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ny=`uniform sampler2D t2D;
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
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
}`,Vy=`#if DEPTH_PACKING == 3200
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
}`,Gy=`#define DISTANCE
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
}`,Hy=`#define DISTANCE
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`uniform float scale;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,$y=`#define LAMBERT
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
}`,Ky=`#define LAMBERT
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
}`,jy=`#define MATCAP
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
}`,Qy=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,av=`#define TOON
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
}`,ov=`#define TOON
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
}`,cv=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,dv=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Nx,alphahash_pars_fragment:Fx,alphamap_fragment:Ox,alphamap_pars_fragment:zx,alphatest_fragment:Bx,alphatest_pars_fragment:kx,aomap_fragment:Vx,aomap_pars_fragment:Gx,batching_pars_vertex:Hx,batching_vertex:Wx,begin_vertex:qx,beginnormal_vertex:Xx,bsdfs:Yx,iridescence_fragment:Zx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:jx,clipping_planes_vertex:Qx,color_fragment:t_,color_pars_fragment:e_,color_pars_vertex:n_,color_vertex:i_,common:s_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:a_,displacementmap_pars_vertex:o_,displacementmap_vertex:c_,emissivemap_fragment:l_,emissivemap_pars_fragment:h_,colorspace_fragment:u_,colorspace_pars_fragment:f_,envmap_fragment:d_,envmap_common_pars_fragment:p_,envmap_pars_fragment:m_,envmap_pars_vertex:g_,envmap_physical_pars_fragment:C_,envmap_vertex:x_,fog_vertex:__,fog_pars_vertex:y_,fog_fragment:v_,fog_pars_fragment:M_,gradientmap_pars_fragment:b_,lightmap_fragment:S_,lightmap_pars_fragment:w_,lights_lambert_fragment:A_,lights_lambert_pars_fragment:T_,lights_pars_begin:E_,lights_toon_fragment:R_,lights_toon_pars_fragment:P_,lights_phong_fragment:L_,lights_phong_pars_fragment:I_,lights_physical_fragment:U_,lights_physical_pars_fragment:D_,lights_fragment_begin:N_,lights_fragment_maps:F_,lights_fragment_end:O_,logdepthbuf_fragment:z_,logdepthbuf_pars_fragment:B_,logdepthbuf_pars_vertex:k_,logdepthbuf_vertex:V_,map_fragment:G_,map_pars_fragment:H_,map_particle_fragment:W_,map_particle_pars_fragment:q_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:Y_,morphcolor_vertex:Z_,morphnormal_vertex:J_,morphtarget_pars_vertex:$_,morphtarget_vertex:K_,normal_fragment_begin:j_,normal_fragment_maps:Q_,normal_pars_fragment:ty,normal_pars_vertex:ey,normal_vertex:ny,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:ry,clearcoat_pars_fragment:ay,iridescence_pars_fragment:oy,opaque_fragment:cy,packing:ly,premultiplied_alpha_fragment:hy,project_vertex:uy,dithering_fragment:fy,dithering_pars_fragment:dy,roughnessmap_fragment:py,roughnessmap_pars_fragment:my,shadowmap_pars_fragment:gy,shadowmap_pars_vertex:xy,shadowmap_vertex:_y,shadowmask_pars_fragment:yy,skinbase_vertex:vy,skinning_pars_vertex:My,skinning_vertex:by,skinnormal_vertex:Sy,specularmap_fragment:wy,specularmap_pars_fragment:Ay,tonemapping_fragment:Ty,tonemapping_pars_fragment:Ey,transmission_fragment:Cy,transmission_pars_fragment:Ry,uv_pars_fragment:Py,uv_pars_vertex:Ly,uv_vertex:Iy,worldpos_vertex:Uy,background_vert:Dy,background_frag:Ny,backgroundCube_vert:Fy,backgroundCube_frag:Oy,cube_vert:zy,cube_frag:By,depth_vert:ky,depth_frag:Vy,distanceRGBA_vert:Gy,distanceRGBA_frag:Hy,equirect_vert:Wy,equirect_frag:qy,linedashed_vert:Xy,linedashed_frag:Yy,meshbasic_vert:Zy,meshbasic_frag:Jy,meshlambert_vert:$y,meshlambert_frag:Ky,meshmatcap_vert:jy,meshmatcap_frag:Qy,meshnormal_vert:tv,meshnormal_frag:ev,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:av,meshtoon_frag:ov,points_vert:cv,points_frag:lv,shadow_vert:hv,shadow_frag:uv,sprite_vert:fv,sprite_frag:dv},Ht={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},di={basic:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Hn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Hn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Hn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Hn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Hn([Ht.points,Ht.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Hn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Hn([Ht.common,Ht.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Hn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Hn([Ht.sprite,Ht.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Hn([Ht.common,Ht.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Hn([Ht.lights,Ht.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};di.physical={uniforms:Hn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var lc={r:0,b:0,g:0};function pv(s,t,e,n,i,r,a){let o=new $t(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(g,p){let y=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,l):_&&_.isColor&&(x(_,1),y=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Qr)?(h===void 0&&(h=new De(new Yi(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Hr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=qe.getTransfer(_.colorSpace)!==Ke,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new De(new Za(2,2),new ai({name:"BackgroundMaterial",uniforms:Hr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=qe.getTransfer(_.colorSpace)!==Ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,p){g.getRGB(lc,p0(s)),n.buffers.color.setClear(lc.r,lc.g,lc.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:m}}function mv(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function u(U,O,$,ht,xt){let Q=!1;if(a){let et=x(ht,$,O);c!==et&&(c=et,d(c.object)),Q=p(U,ht,$,xt),Q&&y(U,ht,$,xt)}else{let et=O.wireframe===!0;(c.geometry!==ht.id||c.program!==$.id||c.wireframe!==et)&&(c.geometry=ht.id,c.program=$.id,c.wireframe=et,Q=!0)}xt!==null&&e.update(xt,s.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,L(U,O,$,ht),xt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(xt).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(U){return n.isWebGL2?s.bindVertexArray(U):r.bindVertexArrayOES(U)}function m(U){return n.isWebGL2?s.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function x(U,O,$){let ht=$.wireframe===!0,xt=o[U.id];xt===void 0&&(xt={},o[U.id]=xt);let Q=xt[O.id];Q===void 0&&(Q={},xt[O.id]=Q);let et=Q[ht];return et===void 0&&(et=g(f()),Q[ht]=et),et}function g(U){let O=[],$=[],ht=[];for(let xt=0;xt<i;xt++)O[xt]=0,$[xt]=0,ht[xt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:$,attributeDivisors:ht,object:U,attributes:{},index:null}}function p(U,O,$,ht){let xt=c.attributes,Q=O.attributes,et=0,Y=$.getAttributes();for(let tt in Y)if(Y[tt].location>=0){let ot=xt[tt],Mt=Q[tt];if(Mt===void 0&&(tt==="instanceMatrix"&&U.instanceMatrix&&(Mt=U.instanceMatrix),tt==="instanceColor"&&U.instanceColor&&(Mt=U.instanceColor)),ot===void 0||ot.attribute!==Mt||Mt&&ot.data!==Mt.data)return!0;et++}return c.attributesNum!==et||c.index!==ht}function y(U,O,$,ht){let xt={},Q=O.attributes,et=0,Y=$.getAttributes();for(let tt in Y)if(Y[tt].location>=0){let ot=Q[tt];ot===void 0&&(tt==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),tt==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let Mt={};Mt.attribute=ot,ot&&ot.data&&(Mt.data=ot.data),xt[tt]=Mt,et++}c.attributes=xt,c.attributesNum=et,c.index=ht}function _(){let U=c.newAttributes;for(let O=0,$=U.length;O<$;O++)U[O]=0}function M(U){P(U,0)}function P(U,O){let $=c.newAttributes,ht=c.enabledAttributes,xt=c.attributeDivisors;$[U]=1,ht[U]===0&&(s.enableVertexAttribArray(U),ht[U]=1),xt[U]!==O&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,O),xt[U]=O)}function T(){let U=c.newAttributes,O=c.enabledAttributes;for(let $=0,ht=O.length;$<ht;$++)O[$]!==U[$]&&(s.disableVertexAttribArray($),O[$]=0)}function S(U,O,$,ht,xt,Q,et){et===!0?s.vertexAttribIPointer(U,O,$,xt,Q):s.vertexAttribPointer(U,O,$,ht,xt,Q)}function L(U,O,$,ht){if(n.isWebGL2===!1&&(U.isInstancedMesh||ht.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let xt=ht.attributes,Q=$.getAttributes(),et=O.defaultAttributeValues;for(let Y in Q){let tt=Q[Y];if(tt.location>=0){let k=xt[Y];if(k===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(k=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(k=U.instanceColor)),k!==void 0){let ot=k.normalized,Mt=k.itemSize,Et=e.get(k);if(Et===void 0)continue;let W=Et.buffer,Z=Et.type,Ct=Et.bytesPerElement,At=n.isWebGL2===!0&&(Z===s.INT||Z===s.UNSIGNED_INT||k.gpuType===nd);if(k.isInterleavedBufferAttribute){let Ft=k.data,N=Ft.stride,St=k.offset;if(Ft.isInstancedInterleavedBuffer){for(let H=0;H<tt.locationSize;H++)P(tt.location+H,Ft.meshPerAttribute);U.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let H=0;H<tt.locationSize;H++)M(tt.location+H);s.bindBuffer(s.ARRAY_BUFFER,W);for(let H=0;H<tt.locationSize;H++)S(tt.location+H,Mt/tt.locationSize,Z,ot,N*Ct,(St+Mt/tt.locationSize*H)*Ct,At)}else{if(k.isInstancedBufferAttribute){for(let Ft=0;Ft<tt.locationSize;Ft++)P(tt.location+Ft,k.meshPerAttribute);U.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Ft=0;Ft<tt.locationSize;Ft++)M(tt.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Ft=0;Ft<tt.locationSize;Ft++)S(tt.location+Ft,Mt/tt.locationSize,Z,ot,Mt*Ct,Mt/tt.locationSize*Ft*Ct,At)}}else if(et!==void 0){let ot=et[Y];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(tt.location,ot);break;case 3:s.vertexAttrib3fv(tt.location,ot);break;case 4:s.vertexAttrib4fv(tt.location,ot);break;default:s.vertexAttrib1fv(tt.location,ot)}}}}T()}function v(){V();for(let U in o){let O=o[U];for(let $ in O){let ht=O[$];for(let xt in ht)m(ht[xt].object),delete ht[xt];delete O[$]}delete o[U]}}function w(U){if(o[U.id]===void 0)return;let O=o[U.id];for(let $ in O){let ht=O[$];for(let xt in ht)m(ht[xt].object),delete ht[xt];delete O[$]}delete o[U.id]}function C(U){for(let O in o){let $=o[O];if($[U.id]===void 0)continue;let ht=$[U.id];for(let xt in ht)m(ht[xt].object),delete ht[xt];delete $[U.id]}}function V(){z(),h=!0,c!==l&&(c=l,d(c.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:V,resetDefaultState:z,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:M,disableUnusedAttributes:T}}function gv(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,m;if(i)d=s,m="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f;m++)this.render(h[m],u[m]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];e.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function xv(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,M=a||t.has("OES_texture_float"),P=_&&M,T=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:P,maxSamples:T}}function _v(s){let t=this,e=null,n=0,i=!1,r=!1,a=new vi,o=new Ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,_=y*4,M=p.clippingState||null;l.value=M,M=h(m,f,_,d);for(let P=0;P!==_;++P)M[P]=e[P];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,M=d;_!==x;++_,M+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function yv(s){let t=new WeakMap;function e(a,o){return o===La?a.mapping=Xi:o===Ia&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===La||o===Ia)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Zc(l.height/2);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qr=class extends Wr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ur=4,Qd=[.125,.215,.35,.446,.526,.582],Gs=20,Oh=new qr,tp=new $t,zh=null,Bh=0,kh=0,Vs=(1+Math.sqrt(5))/2,Ar=1/Vs,ep=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Vs,Ar),new F(0,Vs,-Ar),new F(Ar,0,Vs),new F(-Ar,0,Vs),new F(Vs,Ar,0),new F(-Vs,Ar,0)],Ks=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){zh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zh,Bh,kh),t.scissorTest=!1,hc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:zr,format:Xn,colorSpace:Si,depthBuffer:!1},i=np(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=Mv(r,t,e)}return i}_compileMaterial(t){let e=new De(this._lodPlanes[0],t);this._renderer.compile(e,Oh)}_sceneToCubeUV(t,e,n,i){let o=new pn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(tp),h.toneMapping=Vi,h.autoClear=!1;let d=new ri({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),m=new De(new Yi,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(tp),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;hc(i,y*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Xi||t.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;hc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Oh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=ep[(i-1)%ep.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new De(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);let p=[],y=0;for(let S=0;S<Gs;++S){let L=S/x,v=Math.exp(-L*L/2);p.push(v),S===0?y+=v:S<g&&(y+=2*v)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let M=this._sizeLods[i],P=3*M*(i>_-Ur?i-_+Ur:0),T=4*(this._cubeSize-M);hc(e,P,T,3*M,2*M),l.setRenderTarget(e),l.render(u,Oh)}};function vv(s){let t=[],e=[],n=[],i=s,r=s-Ur+1+Qd.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ur?l=Qd[a-s+Ur-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),_=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,L=T>2?0:-1,v=[S,L,0,S+2/3,L,0,S+2/3,L+1,0,S,L,0,S+2/3,L+1,0,S,L+1,0];y.set(v,x*m*T),_.set(f,g*m*T);let w=[T,T,T,T,T,T];M.set(w,p*m*T)}let P=new Re;P.setAttribute("position",new ke(y,x)),P.setAttribute("uv",new ke(_,g)),P.setAttribute("faceIndex",new ke(M,p)),t.push(P),i>Ur&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function np(s,t,e){let n=new Qn(s,t,e);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hc(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Mv(s,t,e){let n=new Float32Array(Gs),i=new F(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:dd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function ip(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function sp(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function bv(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===La||l===Ia,h=l===Xi||l===ms;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ks(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ks(s));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Sv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wv(s,t,e,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,M=y.length;_<M;_+=3){let P=y[_+0],T=y[_+1],S=y[_+2];f.push(P,T,T,S,S,P)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let P=_+0,T=_+1,S=_+2;f.push(P,T,T,S,S,P)}}else return;let g=new(u0(f)?Ya:Xa)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Av(s,t,e,n){let i=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,m){s.drawElements(r,m,o,d*l),e.update(m,r,1)}function u(d,m,x){if(x===0)return;let g,p;if(i)g=s,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,o,d*l,x),e.update(m,r,x)}function f(d,m,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<x;p++)this.render(d[p]/l,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,o,d,0,x);let p=0;for(let y=0;y<x;y++)p+=m[y];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Tv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ev(s,t){return s[0]-t[0]}function Cv(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Rv(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new Xe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==m){let U=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],L=0;y===!0&&(L=1),_===!0&&(L=2),M===!0&&(L=3);let v=h.attributes.position.count*L,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*w*4*m),V=new Vr(C,v,w,m);V.type=pi,V.needsUpdate=!0;let z=L*4;for(let O=0;O<m;O++){let $=P[O],ht=T[O],xt=S[O],Q=v*w*4*O;for(let et=0;et<$.count;et++){let Y=et*z;y===!0&&(a.fromBufferAttribute($,et),C[Q+Y+0]=a.x,C[Q+Y+1]=a.y,C[Q+Y+2]=a.z,C[Q+Y+3]=0),_===!0&&(a.fromBufferAttribute(ht,et),C[Q+Y+4]=a.x,C[Q+Y+5]=a.y,C[Q+Y+6]=a.z,C[Q+Y+7]=0),M===!0&&(a.fromBufferAttribute(xt,et),C[Q+Y+8]=a.x,C[Q+Y+9]=a.y,C[Q+Y+10]=a.z,C[Q+Y+11]=xt.itemSize===4?a.w:1)}}x={count:m,texture:V,size:new Rt(v,w)},r.set(h,x),h.addEventListener("dispose",U)}let g=0;for(let y=0;y<f.length;y++)g+=f[y];let p=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,m=n[h.id];if(m===void 0||m.length!==d){m=[];for(let _=0;_<d;_++)m[_]=[_,0];n[h.id]=m}for(let _=0;_<d;_++){let M=m[_];M[0]=_,M[1]=f[_]}m.sort(Cv);for(let _=0;_<8;_++)_<d&&m[_][1]?(o[_][0]=m[_][0],o[_][1]=m[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Ev);let x=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let M=o[_],P=M[0],T=M[1];P!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+_)!==x[P]&&h.setAttribute("morphTarget"+_,x[P]),g&&h.getAttribute("morphNormal"+_)!==g[P]&&h.setAttribute("morphNormal"+_,g[P]),i[_]=T,p+=T):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),g&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),i[_]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Pv(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ja=class extends _n{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:ds,h!==ds&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=Fi),n===void 0&&h===Zs&&(n=fs),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},x0=new _n,_0=new Ja(1,1);_0.compareFunction=ud;var y0=new Vr,v0=new Wa,M0=new Js,rp=[],ap=[],op=new Float32Array(16),cp=new Float32Array(9),lp=new Float32Array(4);function ta(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=rp[i];if(r===void 0&&(r=new Float32Array(i),rp[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function yn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function vn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function sh(s,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;s.uniform2fv(this.addr,t),vn(e,t)}}function Uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;s.uniform3fv(this.addr,t),vn(e,t)}}function Dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;s.uniform4fv(this.addr,t),vn(e,t)}}function Nv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,n))return;lp.set(n),s.uniformMatrix2fv(this.addr,!1,lp),vn(e,n)}}function Fv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,n))return;cp.set(n),s.uniformMatrix3fv(this.addr,!1,cp),vn(e,n)}}function Ov(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(yn(e,n))return;op.set(n),s.uniformMatrix4fv(this.addr,!1,op),vn(e,n)}}function zv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;s.uniform2iv(this.addr,t),vn(e,t)}}function kv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;s.uniform3iv(this.addr,t),vn(e,t)}}function Vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;s.uniform4iv(this.addr,t),vn(e,t)}}function Gv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;s.uniform2uiv(this.addr,t),vn(e,t)}}function Wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;s.uniform3uiv(this.addr,t),vn(e,t)}}function qv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;s.uniform4uiv(this.addr,t),vn(e,t)}}function Xv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?_0:x0;e.setTexture2D(t||r,i)}function Yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||v0,i)}function Zv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||M0,i)}function Jv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||y0,i)}function $v(s){switch(s){case 5126:return Lv;case 35664:return Iv;case 35665:return Uv;case 35666:return Dv;case 35674:return Nv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return zv;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Hv;case 36295:return Wv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}function Kv(s,t){s.uniform1fv(this.addr,t)}function jv(s,t){let e=ta(t,this.size,2);s.uniform2fv(this.addr,e)}function Qv(s,t){let e=ta(t,this.size,3);s.uniform3fv(this.addr,e)}function tM(s,t){let e=ta(t,this.size,4);s.uniform4fv(this.addr,e)}function eM(s,t){let e=ta(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function nM(s,t){let e=ta(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function iM(s,t){let e=ta(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function sM(s,t){s.uniform1iv(this.addr,t)}function rM(s,t){s.uniform2iv(this.addr,t)}function aM(s,t){s.uniform3iv(this.addr,t)}function oM(s,t){s.uniform4iv(this.addr,t)}function cM(s,t){s.uniform1uiv(this.addr,t)}function lM(s,t){s.uniform2uiv(this.addr,t)}function hM(s,t){s.uniform3uiv(this.addr,t)}function uM(s,t){s.uniform4uiv(this.addr,t)}function fM(s,t,e){let n=this.cache,i=t.length,r=sh(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||x0,r[a])}function dM(s,t,e){let n=this.cache,i=t.length,r=sh(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||v0,r[a])}function pM(s,t,e){let n=this.cache,i=t.length,r=sh(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||M0,r[a])}function mM(s,t,e){let n=this.cache,i=t.length,r=sh(e,i);yn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||y0,r[a])}function gM(s){switch(s){case 5126:return Kv;case 35664:return jv;case 35665:return Qv;case 35666:return tM;case 35674:return eM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return oM;case 5125:return cM;case 36294:return lM;case 36295:return hM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}var Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}},Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gM(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function hp(s,t){s.seq.push(t),s.map[t.id]=t}function xM(s,t,e){let n=s.name,i=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),a=Vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){hp(e,c===void 0?new Yu(o,s,t):new Zu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ju(o),hp(e,u)),e=u}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);xM(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function up(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var _M=37297,yM=0;function vM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function MM(s){let t=qe.getPrimaries(qe.workingColorSpace),e=qe.getPrimaries(s),n;switch(t===e?n="":t===ka&&e===Ba?n="LinearDisplayP3ToLinearSRGB":t===Ba&&e===ka&&(n="LinearSRGBToLinearDisplayP3"),s){case Si:case vo:return[n,"LinearTransferOETF"];case xn:case ih:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function fp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+vM(s.getShaderSource(t),a)}else return i}function bM(s,t){let e=MM(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function SM(s,t){let e;switch(t){case zm:e="Linear";break;case Bm:e="Reinhard";break;case km:e="OptimizedCineon";break;case Ql:e="ACESFilmic";break;case Gm:e="AgX";break;case Vm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function wM(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Dr).join(`
`)}function AM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Dr).join(`
`)}function TM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function EM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Dr(s){return s!==""}function dp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var CM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(s){return s.replace(CM,PM)}var RM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function PM(s,t){let e=Ae[t];if(e===void 0){let n=RM.get(t);if(n!==void 0)e=Ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $u(e)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(s){return s.replace(LM,IM)}function IM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gp(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function UM(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===td?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function DM(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xi:case ms:t="ENVMAP_TYPE_CUBE";break;case Qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function NM(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ms&&(t="ENVMAP_MODE_REFRACTION"),t}function FM(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yo:t="ENVMAP_BLENDING_MULTIPLY";break;case Fm:t="ENVMAP_BLENDING_MIX";break;case Om:t="ENVMAP_BLENDING_ADD";break}return t}function OM(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zM(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=UM(e),c=DM(e),h=NM(e),u=FM(e),f=OM(e),d=e.isWebGL2?"":wM(e),m=AM(e),x=TM(r),g=i.createProgram(),p,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Dr).join(`
`),p.length>0&&(p+=`
`),y=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Dr).join(`
`),y.length>0&&(y+=`
`)):(p=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),y=[d,gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Vi?SM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,bM("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),a=$u(a),a=dp(a,e),a=pp(a,e),o=$u(o),o=dp(o,e),o=pp(o,e),a=mp(a),o=mp(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=_+p+a,P=_+y+o,T=up(i,i.VERTEX_SHADER,M),S=up(i,i.FRAGMENT_SHADER,P);i.attachShader(g,T),i.attachShader(g,S),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function L(V){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(g).trim(),U=i.getShaderInfoLog(T).trim(),O=i.getShaderInfoLog(S).trim(),$=!0,ht=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,T,S);else{let xt=fp(i,T,"vertex"),Q=fp(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+xt+`
`+Q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||O==="")&&(ht=!1);ht&&(V.diagnostics={runnable:$,programLog:z,vertexShader:{log:U,prefix:p},fragmentShader:{log:O,prefix:y}})}i.deleteShader(T),i.deleteShader(S),v=new Or(i,g),w=EM(i,g)}let v;this.getUniforms=function(){return v===void 0&&L(this),v};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,_M)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}var BM=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ju(t),e.set(t,n)),n}},ju=class{constructor(t){this.id=BM++,this.code=t,this.usedTimes=0}};function kM(s,t,e,n,i,r,a){let o=new Gr,l=new Ku,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function g(v,w,C,V,z){let U=V.fog,O=z.geometry,$=v.isMeshStandardMaterial?V.environment:null,ht=(v.isMeshStandardMaterial?e:t).get(v.envMap||$),xt=ht&&ht.mapping===Qr?ht.image.height:null,Q=m[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let et=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Y=et!==void 0?et.length:0,tt=0;O.morphAttributes.position!==void 0&&(tt=1),O.morphAttributes.normal!==void 0&&(tt=2),O.morphAttributes.color!==void 0&&(tt=3);let k,ot,Mt,Et;if(Q){let kt=di[Q];k=kt.vertexShader,ot=kt.fragmentShader}else k=v.vertexShader,ot=v.fragmentShader,l.update(v),Mt=l.getVertexShaderID(v),Et=l.getFragmentShaderID(v);let W=s.getRenderTarget(),Z=z.isInstancedMesh===!0,Ct=z.isBatchedMesh===!0,At=!!v.map,Ft=!!v.matcap,N=!!ht,St=!!v.aoMap,H=!!v.lightMap,st=!!v.bumpMap,nt=!!v.normalMap,ut=!!v.displacementMap,dt=!!v.emissiveMap,E=!!v.metalnessMap,A=!!v.roughnessMap,j=v.anisotropy>0,gt=v.clearcoat>0,lt=v.iridescence>0,pt=v.sheen>0,It=v.transmission>0,Pt=j&&!!v.anisotropyMap,zt=gt&&!!v.clearcoatMap,qt=gt&&!!v.clearcoatNormalMap,le=gt&&!!v.clearcoatRoughnessMap,Tt=lt&&!!v.iridescenceMap,ge=lt&&!!v.iridescenceThicknessMap,Kt=pt&&!!v.sheenColorMap,Xt=pt&&!!v.sheenRoughnessMap,Qt=!!v.specularMap,Zt=!!v.specularColorMap,ae=!!v.specularIntensityMap,xe=It&&!!v.transmissionMap,Ve=It&&!!v.thicknessMap,Me=!!v.gradientMap,Ot=!!v.alphaMap,J=v.alphaTest>0,Gt=!!v.alphaHash,Bt=!!v.extensions,K=!!O.attributes.uv1,at=!!O.attributes.uv2,ct=!!O.attributes.uv3,vt=Vi;return v.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(vt=s.toneMapping),{isWebGL2:h,shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:k,fragmentShader:ot,defines:v.defines,customVertexShaderID:Mt,customFragmentShaderID:Et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ct,instancing:Z,instancingColor:Z&&z.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:W===null?s.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Si,map:At,matcap:Ft,envMap:N,envMapMode:N&&ht.mapping,envMapCubeUVHeight:xt,aoMap:St,lightMap:H,bumpMap:st,normalMap:nt,displacementMap:f&&ut,emissiveMap:dt,normalMapObjectSpace:nt&&v.normalMapType===i0,normalMapTangentSpace:nt&&v.normalMapType===Ss,metalnessMap:E,roughnessMap:A,anisotropy:j,anisotropyMap:Pt,clearcoat:gt,clearcoatMap:zt,clearcoatNormalMap:qt,clearcoatRoughnessMap:le,iridescence:lt,iridescenceMap:Tt,iridescenceThicknessMap:ge,sheen:pt,sheenColorMap:Kt,sheenRoughnessMap:Xt,specularMap:Qt,specularColorMap:Zt,specularIntensityMap:ae,transmission:It,transmissionMap:xe,thicknessMap:Ve,gradientMap:Me,opaque:v.transparent===!1&&v.blending===Xs,alphaMap:Ot,alphaTest:J,alphaHash:Gt,combine:v.combine,mapUv:At&&x(v.map.channel),aoMapUv:St&&x(v.aoMap.channel),lightMapUv:H&&x(v.lightMap.channel),bumpMapUv:st&&x(v.bumpMap.channel),normalMapUv:nt&&x(v.normalMap.channel),displacementMapUv:ut&&x(v.displacementMap.channel),emissiveMapUv:dt&&x(v.emissiveMap.channel),metalnessMapUv:E&&x(v.metalnessMap.channel),roughnessMapUv:A&&x(v.roughnessMap.channel),anisotropyMapUv:Pt&&x(v.anisotropyMap.channel),clearcoatMapUv:zt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&x(v.sheenRoughnessMap.channel),specularMapUv:Qt&&x(v.specularMap.channel),specularColorMapUv:Zt&&x(v.specularColorMap.channel),specularIntensityMapUv:ae&&x(v.specularIntensityMap.channel),transmissionMapUv:xe&&x(v.transmissionMap.channel),thicknessMapUv:Ve&&x(v.thicknessMap.channel),alphaMapUv:Ot&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(nt||j),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:K,vertexUv2s:at,vertexUv3s:ct,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(At||Ot),fog:!!U,useFog:v.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:tt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:At&&v.map.isVideoTexture===!0&&qe.getTransfer(v.map.colorSpace)===Ke,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mi,flipSided:v.side===Pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Bt&&v.extensions.derivatives===!0,extensionFragDepth:Bt&&v.extensions.fragDepth===!0,extensionDrawBuffers:Bt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Bt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Bt&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)w.push(C),w.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(y(w,v),_(w,v),w.push(s.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function y(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function _(v,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),v.push(o.mask)}function M(v){let w=m[v.type],C;if(w){let V=di[w];C=m0.clone(V.uniforms)}else C=v.uniforms;return C}function P(v,w){let C;for(let V=0,z=c.length;V<z;V++){let U=c[V];if(U.cacheKey===w){C=U,++C.usedTimes;break}}return C===void 0&&(C=new zM(s,w,v,r),c.push(C)),C}function T(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),v.destroy()}}function S(v){l.remove(v)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:T,releaseShaderCache:S,programs:c,dispose:L}}function VM(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function GM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function xp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function _p(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||GM),n.length>1&&n.sort(f||xp),i.length>1&&i.sort(f||xp)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function HM(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new _p,s.set(n,[a])):i>=r.length?(a=new _p,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function WM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new $t};break;case"SpotLight":e={position:new F,direction:new F,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function qM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var XM=0;function YM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ZM(s,t){let e=new WM,n=qM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new F);let r=new F,a=new ve,o=new ve;function l(h,u){let f=0,d=0,m=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let x=0,g=0,p=0,y=0,_=0,M=0,P=0,T=0,S=0,L=0,v=0;h.sort(YM);let w=u===!0?Math.PI:1;for(let V=0,z=h.length;V<z;V++){let U=h[V],O=U.color,$=U.intensity,ht=U.distance,xt=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=O.r*$*w,d+=O.g*$*w,m+=O.b*$*w;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(U.sh.coefficients[Q],$);v++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){let et=U.shadow,Y=n.get(U);Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,i.directionalShadow[x]=Y,i.directionalShadowMap[x]=xt,i.directionalShadowMatrix[x]=U.shadow.matrix,M++}i.directional[x]=Q,x++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(O).multiplyScalar($*w),Q.distance=ht,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,i.spot[p]=Q;let et=U.shadow;if(U.map&&(i.spotLightMap[S]=U.map,S++,et.updateMatrices(U),U.castShadow&&L++),i.spotLightMatrix[p]=et.matrix,U.castShadow){let Y=n.get(U);Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=xt,T++}p++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(O).multiplyScalar($),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),i.rectArea[y]=Q,y++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*w),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let et=U.shadow,Y=n.get(U);Y.shadowBias=et.bias,Y.shadowNormalBias=et.normalBias,Y.shadowRadius=et.radius,Y.shadowMapSize=et.mapSize,Y.shadowCameraNear=et.camera.near,Y.shadowCameraFar=et.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=xt,i.pointShadowMatrix[g]=U.shadow.matrix,P++}i.point[g]=Q,g++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar($*w),Q.groundColor.copy(U.groundColor).multiplyScalar($*w),i.hemi[_]=Q,_++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=m;let C=i.hash;(C.directionalLength!==x||C.pointLength!==g||C.spotLength!==p||C.rectAreaLength!==y||C.hemiLength!==_||C.numDirectionalShadows!==M||C.numPointShadows!==P||C.numSpotShadows!==T||C.numSpotMaps!==S||C.numLightProbes!==v)&&(i.directional.length=x,i.spot.length=p,i.rectArea.length=y,i.point.length=g,i.hemi.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=T+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=v,C.directionalLength=x,C.pointLength=g,C.spotLength=p,C.rectAreaLength=y,C.hemiLength=_,C.numDirectionalShadows=M,C.numPointShadows=P,C.numSpotShadows=T,C.numSpotMaps=S,C.numLightProbes=v,i.version=XM++)}function c(h,u){let f=0,d=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let M=h[y];if(M.isDirectionalLight){let P=i.directional[f];P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),f++}else if(M.isSpotLight){let P=i.spot[m];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let P=i.rectArea[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let P=i.point[d];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let P=i.hemi[g];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(p),g++}}}return{setup:l,setupView:c,state:i}}function yp(s,t){let e=new ZM(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function JM(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new yp(s,t),e.set(r,[l])):a>=o.length?(l=new yp(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var $a=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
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
}`;function jM(s,t,e){let n=new $s,i=new Rt,r=new Rt,a=new Xe,o=new $a({depthPacking:n0}),l=new Ka,c={},h=e.maxTextureSize,u={[qi]:Pn,[Pn]:qi,[Mi]:Mi},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:$M,fragmentShader:KM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Re;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new De(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=td;let p=this.type;this.render=function(T,S,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let v=s.getRenderTarget(),w=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),V=s.state;V.setBlending(ki),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=p!==yi&&this.type===yi,U=p===yi&&this.type!==yi;for(let O=0,$=T.length;O<$;O++){let ht=T[O],xt=ht.shadow;if(xt===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(xt.autoUpdate===!1&&xt.needsUpdate===!1)continue;i.copy(xt.mapSize);let Q=xt.getFrameExtents();if(i.multiply(Q),r.copy(xt.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,xt.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,xt.mapSize.y=r.y)),xt.map===null||z===!0||U===!0){let Y=this.type!==yi?{minFilter:fn,magFilter:fn}:{};xt.map!==null&&xt.map.dispose(),xt.map=new Qn(i.x,i.y,Y),xt.map.texture.name=ht.name+".shadowMap",xt.camera.updateProjectionMatrix()}s.setRenderTarget(xt.map),s.clear();let et=xt.getViewportCount();for(let Y=0;Y<et;Y++){let tt=xt.getViewport(Y);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),V.viewport(a),xt.updateMatrices(ht,Y),n=xt.getFrustum(),M(S,L,xt.camera,ht,this.type)}xt.isPointLightShadow!==!0&&this.type===yi&&y(xt,L),xt.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(v,w,C)};function y(T,S){let L=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(S,null,L,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(S,null,L,d,x,null)}function _(T,S,L,v){let w=null,C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)w=C;else if(w=L.isPointLight===!0?l:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let V=w.uuid,z=S.uuid,U=c[V];U===void 0&&(U={},c[V]=U);let O=U[z];O===void 0&&(O=w.clone(),U[z]=O,S.addEventListener("dispose",P)),w=O}if(w.visible=S.visible,w.wireframe=S.wireframe,v===yi?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let V=s.properties.get(w);V.light=L}return w}function M(T,S,L,v,w){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===yi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let z=t.update(T),U=T.material;if(Array.isArray(U)){let O=z.groups;for(let $=0,ht=O.length;$<ht;$++){let xt=O[$],Q=U[xt.materialIndex];if(Q&&Q.visible){let et=_(T,Q,v,w);T.onBeforeShadow(s,T,S,L,z,et,xt),s.renderBufferDirect(L,null,z,et,T,xt),T.onAfterShadow(s,T,S,L,z,et,xt)}}}else if(U.visible){let O=_(T,U,v,w);T.onBeforeShadow(s,T,S,L,z,O,null),s.renderBufferDirect(L,null,z,O,T,null),T.onAfterShadow(s,T,S,L,z,O,null)}}let V=T.children;for(let z=0,U=V.length;z<U;z++)M(V[z],S,L,v,w)}function P(T){T.target.removeEventListener("dispose",P);for(let L in c){let v=c[L],w=T.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}function QM(s,t,e){let n=e.isWebGL2;function i(){let J=!1,Gt=new Xe,Bt=null,K=new Xe(0,0,0,0);return{setMask:function(at){Bt!==at&&!J&&(s.colorMask(at,at,at,at),Bt=at)},setLocked:function(at){J=at},setClear:function(at,ct,vt,bt,kt){kt===!0&&(at*=bt,ct*=bt,vt*=bt),Gt.set(at,ct,vt,bt),K.equals(Gt)===!1&&(s.clearColor(at,ct,vt,bt),K.copy(Gt))},reset:function(){J=!1,Bt=null,K.set(-1,0,0,0)}}}function r(){let J=!1,Gt=null,Bt=null,K=null;return{setTest:function(at){at?Ct(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(at){Gt!==at&&!J&&(s.depthMask(at),Gt=at)},setFunc:function(at){if(Bt!==at){switch(at){case Rm:s.depthFunc(s.NEVER);break;case Pm:s.depthFunc(s.ALWAYS);break;case Lm:s.depthFunc(s.LESS);break;case Pa:s.depthFunc(s.LEQUAL);break;case Im:s.depthFunc(s.EQUAL);break;case Um:s.depthFunc(s.GEQUAL);break;case Dm:s.depthFunc(s.GREATER);break;case Nm:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Bt=at}},setLocked:function(at){J=at},setClear:function(at){K!==at&&(s.clearDepth(at),K=at)},reset:function(){J=!1,Gt=null,Bt=null,K=null}}}function a(){let J=!1,Gt=null,Bt=null,K=null,at=null,ct=null,vt=null,bt=null,kt=null;return{setTest:function(Nt){J||(Nt?Ct(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(Nt){Gt!==Nt&&!J&&(s.stencilMask(Nt),Gt=Nt)},setFunc:function(Nt,Vt,Wt){(Bt!==Nt||K!==Vt||at!==Wt)&&(s.stencilFunc(Nt,Vt,Wt),Bt=Nt,K=Vt,at=Wt)},setOp:function(Nt,Vt,Wt){(ct!==Nt||vt!==Vt||bt!==Wt)&&(s.stencilOp(Nt,Vt,Wt),ct=Nt,vt=Vt,bt=Wt)},setLocked:function(Nt){J=Nt},setClear:function(Nt){kt!==Nt&&(s.clearStencil(Nt),kt=Nt)},reset:function(){J=!1,Gt=null,Bt=null,K=null,at=null,ct=null,vt=null,bt=null,kt=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},m=new WeakMap,x=[],g=null,p=!1,y=null,_=null,M=null,P=null,T=null,S=null,L=null,v=new $t(0,0,0),w=0,C=!1,V=null,z=null,U=null,O=null,$=null,ht=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xt=!1,Q=0,et=s.getParameter(s.VERSION);et.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(et)[1]),xt=Q>=1):et.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),xt=Q>=2);let Y=null,tt={},k=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),Mt=new Xe().fromArray(k),Et=new Xe().fromArray(ot);function W(J,Gt,Bt,K){let at=new Uint8Array(4),ct=s.createTexture();s.bindTexture(J,ct),s.texParameteri(J,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(J,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let vt=0;vt<Bt;vt++)n&&(J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY)?s.texImage3D(Gt,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(Gt+vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return ct}let Z={};Z[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Z[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ct(s.DEPTH_TEST),l.setFunc(Pa),dt(!1),E(nu),Ct(s.CULL_FACE),nt(ki);function Ct(J){f[J]!==!0&&(s.enable(J),f[J]=!0)}function At(J){f[J]!==!1&&(s.disable(J),f[J]=!1)}function Ft(J,Gt){return d[J]!==Gt?(s.bindFramebuffer(J,Gt),d[J]=Gt,n&&(J===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Gt),J===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Gt)),!0):!1}function N(J,Gt){let Bt=x,K=!1;if(J)if(Bt=m.get(Gt),Bt===void 0&&(Bt=[],m.set(Gt,Bt)),J.isWebGLMultipleRenderTargets){let at=J.texture;if(Bt.length!==at.length||Bt[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,vt=at.length;ct<vt;ct++)Bt[ct]=s.COLOR_ATTACHMENT0+ct;Bt.length=at.length,K=!0}}else Bt[0]!==s.COLOR_ATTACHMENT0&&(Bt[0]=s.COLOR_ATTACHMENT0,K=!0);else Bt[0]!==s.BACK&&(Bt[0]=s.BACK,K=!0);K&&(e.isWebGL2?s.drawBuffers(Bt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Bt))}function St(J){return g!==J?(s.useProgram(J),g=J,!0):!1}let H={[hs]:s.FUNC_ADD,[pm]:s.FUNC_SUBTRACT,[mm]:s.FUNC_REVERSE_SUBTRACT};if(n)H[au]=s.MIN,H[ou]=s.MAX;else{let J=t.get("EXT_blend_minmax");J!==null&&(H[au]=J.MIN_EXT,H[ou]=J.MAX_EXT)}let st={[gm]:s.ZERO,[xm]:s.ONE,[_m]:s.SRC_COLOR,[Vc]:s.SRC_ALPHA,[wm]:s.SRC_ALPHA_SATURATE,[bm]:s.DST_COLOR,[vm]:s.DST_ALPHA,[ym]:s.ONE_MINUS_SRC_COLOR,[Gc]:s.ONE_MINUS_SRC_ALPHA,[Sm]:s.ONE_MINUS_DST_COLOR,[Mm]:s.ONE_MINUS_DST_ALPHA,[Am]:s.CONSTANT_COLOR,[Tm]:s.ONE_MINUS_CONSTANT_COLOR,[Em]:s.CONSTANT_ALPHA,[Cm]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(J,Gt,Bt,K,at,ct,vt,bt,kt,Nt){if(J===ki){p===!0&&(At(s.BLEND),p=!1);return}if(p===!1&&(Ct(s.BLEND),p=!0),J!==dm){if(J!==y||Nt!==C){if((_!==hs||T!==hs)&&(s.blendEquation(s.FUNC_ADD),_=hs,T=hs),Nt)switch(J){case Xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case iu:s.blendFunc(s.ONE,s.ONE);break;case su:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ru:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case iu:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case su:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ru:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}M=null,P=null,S=null,L=null,v.set(0,0,0),w=0,y=J,C=Nt}return}at=at||Gt,ct=ct||Bt,vt=vt||K,(Gt!==_||at!==T)&&(s.blendEquationSeparate(H[Gt],H[at]),_=Gt,T=at),(Bt!==M||K!==P||ct!==S||vt!==L)&&(s.blendFuncSeparate(st[Bt],st[K],st[ct],st[vt]),M=Bt,P=K,S=ct,L=vt),(bt.equals(v)===!1||kt!==w)&&(s.blendColor(bt.r,bt.g,bt.b,kt),v.copy(bt),w=kt),y=J,C=!1}function ut(J,Gt){J.side===Mi?At(s.CULL_FACE):Ct(s.CULL_FACE);let Bt=J.side===Pn;Gt&&(Bt=!Bt),dt(Bt),J.blending===Xs&&J.transparent===!1?nt(ki):nt(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),l.setFunc(J.depthFunc),l.setTest(J.depthTest),l.setMask(J.depthWrite),o.setMask(J.colorWrite);let K=J.stencilWrite;c.setTest(K),K&&(c.setMask(J.stencilWriteMask),c.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),c.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),j(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Ct(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function dt(J){V!==J&&(J?s.frontFace(s.CW):s.frontFace(s.CCW),V=J)}function E(J){J!==um?(Ct(s.CULL_FACE),J!==z&&(J===nu?s.cullFace(s.BACK):J===fm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),z=J}function A(J){J!==U&&(xt&&s.lineWidth(J),U=J)}function j(J,Gt,Bt){J?(Ct(s.POLYGON_OFFSET_FILL),(O!==Gt||$!==Bt)&&(s.polygonOffset(Gt,Bt),O=Gt,$=Bt)):At(s.POLYGON_OFFSET_FILL)}function gt(J){J?Ct(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function lt(J){J===void 0&&(J=s.TEXTURE0+ht-1),Y!==J&&(s.activeTexture(J),Y=J)}function pt(J,Gt,Bt){Bt===void 0&&(Y===null?Bt=s.TEXTURE0+ht-1:Bt=Y);let K=tt[Bt];K===void 0&&(K={type:void 0,texture:void 0},tt[Bt]=K),(K.type!==J||K.texture!==Gt)&&(Y!==Bt&&(s.activeTexture(Bt),Y=Bt),s.bindTexture(J,Gt||Z[J]),K.type=J,K.texture=Gt)}function It(){let J=tt[Y];J!==void 0&&J.type!==void 0&&(s.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Pt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function zt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function qt(){try{s.texSubImage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function le(){try{s.texSubImage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Tt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ge(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Xt(){try{s.texStorage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Qt(){try{s.texImage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Zt(){try{s.texImage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ae(J){Mt.equals(J)===!1&&(s.scissor(J.x,J.y,J.z,J.w),Mt.copy(J))}function xe(J){Et.equals(J)===!1&&(s.viewport(J.x,J.y,J.z,J.w),Et.copy(J))}function Ve(J,Gt){let Bt=u.get(Gt);Bt===void 0&&(Bt=new WeakMap,u.set(Gt,Bt));let K=Bt.get(J);K===void 0&&(K=s.getUniformBlockIndex(Gt,J.name),Bt.set(J,K))}function Me(J,Gt){let K=u.get(Gt).get(J);h.get(Gt)!==K&&(s.uniformBlockBinding(Gt,K,J.__bindingPointIndex),h.set(Gt,K))}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},Y=null,tt={},d={},m=new WeakMap,x=[],g=null,p=!1,y=null,_=null,M=null,P=null,T=null,S=null,L=null,v=new $t(0,0,0),w=0,C=!1,V=null,z=null,U=null,O=null,$=null,Mt.set(0,0,s.canvas.width,s.canvas.height),Et.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ct,disable:At,bindFramebuffer:Ft,drawBuffers:N,useProgram:St,setBlending:nt,setMaterial:ut,setFlipSided:dt,setCullFace:E,setLineWidth:A,setPolygonOffset:j,setScissorTest:gt,activeTexture:lt,bindTexture:pt,unbindTexture:It,compressedTexImage2D:Pt,compressedTexImage3D:zt,texImage2D:Qt,texImage3D:Zt,updateUBOMapping:Ve,uniformBlockBinding:Me,texStorage2D:Kt,texStorage3D:Xt,texSubImage2D:qt,texSubImage3D:le,compressedTexSubImage2D:Tt,compressedTexSubImage3D:ge,scissor:ae,viewport:xe,reset:Ot}}function t1(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,A){return d?new OffscreenCanvas(E,A):Ga("canvas")}function x(E,A,j,gt){let lt=1;if((E.width>gt||E.height>gt)&&(lt=gt/Math.max(E.width,E.height)),lt<1||A===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let pt=A?qc:Math.floor,It=pt(lt*E.width),Pt=pt(lt*E.height);u===void 0&&(u=m(It,Pt));let zt=j?m(It,Pt):u;return zt.width=It,zt.height=Pt,zt.getContext("2d").drawImage(E,0,0,It,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+It+"x"+Pt+")."),zt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function g(E){return Fu(E.width)&&Fu(E.height)}function p(E){return o?!1:E.wrapS!==On||E.wrapT!==On||E.minFilter!==fn&&E.minFilter!==dn}function y(E,A){return E.generateMipmaps&&A&&E.minFilter!==fn&&E.minFilter!==dn}function _(E){s.generateMipmap(E)}function M(E,A,j,gt,lt=!1){if(o===!1)return A;if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pt=A;if(A===s.RED&&(j===s.FLOAT&&(pt=s.R32F),j===s.HALF_FLOAT&&(pt=s.R16F),j===s.UNSIGNED_BYTE&&(pt=s.R8)),A===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(pt=s.R8UI),j===s.UNSIGNED_SHORT&&(pt=s.R16UI),j===s.UNSIGNED_INT&&(pt=s.R32UI),j===s.BYTE&&(pt=s.R8I),j===s.SHORT&&(pt=s.R16I),j===s.INT&&(pt=s.R32I)),A===s.RG&&(j===s.FLOAT&&(pt=s.RG32F),j===s.HALF_FLOAT&&(pt=s.RG16F),j===s.UNSIGNED_BYTE&&(pt=s.RG8)),A===s.RGBA){let It=lt?za:qe.getTransfer(gt);j===s.FLOAT&&(pt=s.RGBA32F),j===s.HALF_FLOAT&&(pt=s.RGBA16F),j===s.UNSIGNED_BYTE&&(pt=It===Ke?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(pt=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(pt=s.RGB5_A1)}return(pt===s.R16F||pt===s.R32F||pt===s.RG16F||pt===s.RG32F||pt===s.RGBA16F||pt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function P(E,A,j){return y(E,j)===!0||E.isFramebufferTexture&&E.minFilter!==fn&&E.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?A.mipmaps.length:1}function T(E){return E===fn||E===Hc||E===wa?s.NEAREST:s.LINEAR}function S(E){let A=E.target;A.removeEventListener("dispose",S),v(A),A.isVideoTexture&&h.delete(A)}function L(E){let A=E.target;A.removeEventListener("dispose",L),C(A)}function v(E){let A=n.get(E);if(A.__webglInit===void 0)return;let j=E.source,gt=f.get(j);if(gt){let lt=gt[A.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&w(E),Object.keys(gt).length===0&&f.delete(j)}n.remove(E)}function w(E){let A=n.get(E);s.deleteTexture(A.__webglTexture);let j=E.source,gt=f.get(j);delete gt[A.__cacheKey],a.memory.textures--}function C(E){let A=E.texture,j=n.get(E),gt=n.get(A);if(gt.__webglTexture!==void 0&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(j.__webglFramebuffer[lt]))for(let pt=0;pt<j.__webglFramebuffer[lt].length;pt++)s.deleteFramebuffer(j.__webglFramebuffer[lt][pt]);else s.deleteFramebuffer(j.__webglFramebuffer[lt]);j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer[lt])}else{if(Array.isArray(j.__webglFramebuffer))for(let lt=0;lt<j.__webglFramebuffer.length;lt++)s.deleteFramebuffer(j.__webglFramebuffer[lt]);else s.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&s.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let lt=0;lt<j.__webglColorRenderbuffer.length;lt++)j.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(j.__webglColorRenderbuffer[lt]);j.__webglDepthRenderbuffer&&s.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let lt=0,pt=A.length;lt<pt;lt++){let It=n.get(A[lt]);It.__webglTexture&&(s.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(A[lt])}n.remove(A),n.remove(E)}let V=0;function z(){V=0}function U(){let E=V;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),V+=1,E}function O(E){let A=[];return A.push(E.wrapS),A.push(E.wrapT),A.push(E.wrapR||0),A.push(E.magFilter),A.push(E.minFilter),A.push(E.anisotropy),A.push(E.internalFormat),A.push(E.format),A.push(E.type),A.push(E.generateMipmaps),A.push(E.premultiplyAlpha),A.push(E.flipY),A.push(E.unpackAlignment),A.push(E.colorSpace),A.join()}function $(E,A){let j=n.get(E);if(E.isVideoTexture&&ut(E),E.isRenderTargetTexture===!1&&E.version>0&&j.__version!==E.version){let gt=E.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(j,E,A);return}}e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+A)}function ht(E,A){let j=n.get(E);if(E.version>0&&j.__version!==E.version){Mt(j,E,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+A)}function xt(E,A){let j=n.get(E);if(E.version>0&&j.__version!==E.version){Mt(j,E,A);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+A)}function Q(E,A){let j=n.get(E);if(E.version>0&&j.__version!==E.version){Et(j,E,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+A)}let et={[Ua]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[Da]:s.MIRRORED_REPEAT},Y={[fn]:s.NEAREST,[Hc]:s.NEAREST_MIPMAP_NEAREST,[wa]:s.NEAREST_MIPMAP_LINEAR,[dn]:s.LINEAR,[ed]:s.LINEAR_MIPMAP_NEAREST,[gs]:s.LINEAR_MIPMAP_LINEAR},tt={[s0]:s.NEVER,[h0]:s.ALWAYS,[r0]:s.LESS,[ud]:s.LEQUAL,[a0]:s.EQUAL,[l0]:s.GEQUAL,[o0]:s.GREATER,[c0]:s.NOTEQUAL};function k(E,A,j){if(j?(s.texParameteri(E,s.TEXTURE_WRAP_S,et[A.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,et[A.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,et[A.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,Y[A.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,Y[A.minFilter])):(s.texParameteri(E,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(E,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(A.wrapS!==On||A.wrapT!==On)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(E,s.TEXTURE_MAG_FILTER,T(A.magFilter)),s.texParameteri(E,s.TEXTURE_MIN_FILTER,T(A.minFilter)),A.minFilter!==fn&&A.minFilter!==dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,tt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let gt=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===fn||A.minFilter!==wa&&A.minFilter!==gs||A.type===pi&&t.has("OES_texture_float_linear")===!1||o===!1&&A.type===zr&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(s.texParameterf(E,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function ot(E,A){let j=!1;E.__webglInit===void 0&&(E.__webglInit=!0,A.addEventListener("dispose",S));let gt=A.source,lt=f.get(gt);lt===void 0&&(lt={},f.set(gt,lt));let pt=O(A);if(pt!==E.__cacheKey){lt[pt]===void 0&&(lt[pt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),lt[pt].usedTimes++;let It=lt[E.__cacheKey];It!==void 0&&(lt[E.__cacheKey].usedTimes--,It.usedTimes===0&&w(A)),E.__cacheKey=pt,E.__webglTexture=lt[pt].texture}return j}function Mt(E,A,j){let gt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(gt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(gt=s.TEXTURE_3D);let lt=ot(E,A),pt=A.source;e.bindTexture(gt,E.__webglTexture,s.TEXTURE0+j);let It=n.get(pt);if(pt.version!==It.__version||lt===!0){e.activeTexture(s.TEXTURE0+j);let Pt=qe.getPrimaries(qe.workingColorSpace),zt=A.colorSpace===Kn?null:qe.getPrimaries(A.colorSpace),qt=A.colorSpace===Kn||Pt===zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let le=p(A)&&g(A.image)===!1,Tt=x(A.image,le,!1,i.maxTextureSize);Tt=dt(A,Tt);let ge=g(Tt)||o,Kt=r.convert(A.format,A.colorSpace),Xt=r.convert(A.type),Qt=M(A.internalFormat,Kt,Xt,A.colorSpace,A.isVideoTexture);k(gt,A,ge);let Zt,ae=A.mipmaps,xe=o&&A.isVideoTexture!==!0&&Qt!==cd,Ve=It.__version===void 0||lt===!0,Me=P(A,Tt,ge);if(A.isDepthTexture)Qt=s.DEPTH_COMPONENT,o?A.type===pi?Qt=s.DEPTH_COMPONENT32F:A.type===Fi?Qt=s.DEPTH_COMPONENT24:A.type===fs?Qt=s.DEPTH24_STENCIL8:Qt=s.DEPTH_COMPONENT16:A.type===pi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===ds&&Qt===s.DEPTH_COMPONENT&&A.type!==eh&&A.type!==Fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Fi,Xt=r.convert(A.type)),A.format===Zs&&Qt===s.DEPTH_COMPONENT&&(Qt=s.DEPTH_STENCIL,A.type!==fs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=fs,Xt=r.convert(A.type))),Ve&&(xe?e.texStorage2D(s.TEXTURE_2D,1,Qt,Tt.width,Tt.height):e.texImage2D(s.TEXTURE_2D,0,Qt,Tt.width,Tt.height,0,Kt,Xt,null));else if(A.isDataTexture)if(ae.length>0&&ge){xe&&Ve&&e.texStorage2D(s.TEXTURE_2D,Me,Qt,ae[0].width,ae[0].height);for(let Ot=0,J=ae.length;Ot<J;Ot++)Zt=ae[Ot],xe?e.texSubImage2D(s.TEXTURE_2D,Ot,0,0,Zt.width,Zt.height,Kt,Xt,Zt.data):e.texImage2D(s.TEXTURE_2D,Ot,Qt,Zt.width,Zt.height,0,Kt,Xt,Zt.data);A.generateMipmaps=!1}else xe?(Ve&&e.texStorage2D(s.TEXTURE_2D,Me,Qt,Tt.width,Tt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt.width,Tt.height,Kt,Xt,Tt.data)):e.texImage2D(s.TEXTURE_2D,0,Qt,Tt.width,Tt.height,0,Kt,Xt,Tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xe&&Ve&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Qt,ae[0].width,ae[0].height,Tt.depth);for(let Ot=0,J=ae.length;Ot<J;Ot++)Zt=ae[Ot],A.format!==Xn?Kt!==null?xe?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ot,0,0,0,Zt.width,Zt.height,Tt.depth,Kt,Zt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ot,Qt,Zt.width,Zt.height,Tt.depth,0,Zt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?e.texSubImage3D(s.TEXTURE_2D_ARRAY,Ot,0,0,0,Zt.width,Zt.height,Tt.depth,Kt,Xt,Zt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Ot,Qt,Zt.width,Zt.height,Tt.depth,0,Kt,Xt,Zt.data)}else{xe&&Ve&&e.texStorage2D(s.TEXTURE_2D,Me,Qt,ae[0].width,ae[0].height);for(let Ot=0,J=ae.length;Ot<J;Ot++)Zt=ae[Ot],A.format!==Xn?Kt!==null?xe?e.compressedTexSubImage2D(s.TEXTURE_2D,Ot,0,0,Zt.width,Zt.height,Kt,Zt.data):e.compressedTexImage2D(s.TEXTURE_2D,Ot,Qt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?e.texSubImage2D(s.TEXTURE_2D,Ot,0,0,Zt.width,Zt.height,Kt,Xt,Zt.data):e.texImage2D(s.TEXTURE_2D,Ot,Qt,Zt.width,Zt.height,0,Kt,Xt,Zt.data)}else if(A.isDataArrayTexture)xe?(Ve&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Qt,Tt.width,Tt.height,Tt.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Kt,Xt,Tt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Qt,Tt.width,Tt.height,Tt.depth,0,Kt,Xt,Tt.data);else if(A.isData3DTexture)xe?(Ve&&e.texStorage3D(s.TEXTURE_3D,Me,Qt,Tt.width,Tt.height,Tt.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Kt,Xt,Tt.data)):e.texImage3D(s.TEXTURE_3D,0,Qt,Tt.width,Tt.height,Tt.depth,0,Kt,Xt,Tt.data);else if(A.isFramebufferTexture){if(Ve)if(xe)e.texStorage2D(s.TEXTURE_2D,Me,Qt,Tt.width,Tt.height);else{let Ot=Tt.width,J=Tt.height;for(let Gt=0;Gt<Me;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,Qt,Ot,J,0,Kt,Xt,null),Ot>>=1,J>>=1}}else if(ae.length>0&&ge){xe&&Ve&&e.texStorage2D(s.TEXTURE_2D,Me,Qt,ae[0].width,ae[0].height);for(let Ot=0,J=ae.length;Ot<J;Ot++)Zt=ae[Ot],xe?e.texSubImage2D(s.TEXTURE_2D,Ot,0,0,Kt,Xt,Zt):e.texImage2D(s.TEXTURE_2D,Ot,Qt,Kt,Xt,Zt);A.generateMipmaps=!1}else xe?(Ve&&e.texStorage2D(s.TEXTURE_2D,Me,Qt,Tt.width,Tt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Kt,Xt,Tt)):e.texImage2D(s.TEXTURE_2D,0,Qt,Kt,Xt,Tt);y(A,ge)&&_(gt),It.__version=pt.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function Et(E,A,j){if(A.image.length!==6)return;let gt=ot(E,A),lt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+j);let pt=n.get(lt);if(lt.version!==pt.__version||gt===!0){e.activeTexture(s.TEXTURE0+j);let It=qe.getPrimaries(qe.workingColorSpace),Pt=A.colorSpace===Kn?null:qe.getPrimaries(A.colorSpace),zt=A.colorSpace===Kn||It===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let qt=A.isCompressedTexture||A.image[0].isCompressedTexture,le=A.image[0]&&A.image[0].isDataTexture,Tt=[];for(let Ot=0;Ot<6;Ot++)!qt&&!le?Tt[Ot]=x(A.image[Ot],!1,!0,i.maxCubemapSize):Tt[Ot]=le?A.image[Ot].image:A.image[Ot],Tt[Ot]=dt(A,Tt[Ot]);let ge=Tt[0],Kt=g(ge)||o,Xt=r.convert(A.format,A.colorSpace),Qt=r.convert(A.type),Zt=M(A.internalFormat,Xt,Qt,A.colorSpace),ae=o&&A.isVideoTexture!==!0,xe=pt.__version===void 0||gt===!0,Ve=P(A,ge,Kt);k(s.TEXTURE_CUBE_MAP,A,Kt);let Me;if(qt){ae&&xe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,Zt,ge.width,ge.height);for(let Ot=0;Ot<6;Ot++){Me=Tt[Ot].mipmaps;for(let J=0;J<Me.length;J++){let Gt=Me[J];A.format!==Xn?Xt!==null?ae?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,J,0,0,Gt.width,Gt.height,Xt,Gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,J,Zt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,J,0,0,Gt.width,Gt.height,Xt,Qt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,J,Zt,Gt.width,Gt.height,0,Xt,Qt,Gt.data)}}}else{Me=A.mipmaps,ae&&xe&&(Me.length>0&&Ve++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,Zt,Tt[0].width,Tt[0].height));for(let Ot=0;Ot<6;Ot++)if(le){ae?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Tt[Ot].width,Tt[Ot].height,Xt,Qt,Tt[Ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Zt,Tt[Ot].width,Tt[Ot].height,0,Xt,Qt,Tt[Ot].data);for(let J=0;J<Me.length;J++){let Bt=Me[J].image[Ot].image;ae?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,J+1,0,0,Bt.width,Bt.height,Xt,Qt,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,J+1,Zt,Bt.width,Bt.height,0,Xt,Qt,Bt.data)}}else{ae?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Xt,Qt,Tt[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Zt,Xt,Qt,Tt[Ot]);for(let J=0;J<Me.length;J++){let Gt=Me[J];ae?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,J+1,0,0,Xt,Qt,Gt.image[Ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,J+1,Zt,Xt,Qt,Gt.image[Ot])}}}y(A,Kt)&&_(s.TEXTURE_CUBE_MAP),pt.__version=lt.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function W(E,A,j,gt,lt,pt){let It=r.convert(j.format,j.colorSpace),Pt=r.convert(j.type),zt=M(j.internalFormat,It,Pt,j.colorSpace);if(!n.get(A).__hasExternalTextures){let le=Math.max(1,A.width>>pt),Tt=Math.max(1,A.height>>pt);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,pt,zt,le,Tt,A.depth,0,It,Pt,null):e.texImage2D(lt,pt,zt,le,Tt,0,It,Pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),nt(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,lt,n.get(j).__webglTexture,0,st(A)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,gt,lt,n.get(j).__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Z(E,A,j){if(s.bindRenderbuffer(s.RENDERBUFFER,E),A.depthBuffer&&!A.stencilBuffer){let gt=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(j||nt(A)){let lt=A.depthTexture;lt&&lt.isDepthTexture&&(lt.type===pi?gt=s.DEPTH_COMPONENT32F:lt.type===Fi&&(gt=s.DEPTH_COMPONENT24));let pt=st(A);nt(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,gt,A.width,A.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,gt,A.width,A.height)}else s.renderbufferStorage(s.RENDERBUFFER,gt,A.width,A.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,E)}else if(A.depthBuffer&&A.stencilBuffer){let gt=st(A);j&&nt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,s.DEPTH24_STENCIL8,A.width,A.height):nt(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,s.DEPTH24_STENCIL8,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,E)}else{let gt=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let lt=0;lt<gt.length;lt++){let pt=gt[lt],It=r.convert(pt.format,pt.colorSpace),Pt=r.convert(pt.type),zt=M(pt.internalFormat,It,Pt,pt.colorSpace),qt=st(A);j&&nt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,zt,A.width,A.height):nt(A)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,zt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,zt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(E,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),$(A.depthTexture,0);let gt=n.get(A.depthTexture).__webglTexture,lt=st(A);if(A.depthTexture.format===ds)nt(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,gt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,gt,0);else if(A.depthTexture.format===Zs)nt(A)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,gt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function At(E){let A=n.get(E),j=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ct(A.__webglFramebuffer,E)}else if(j){A.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[gt]),A.__webglDepthbuffer[gt]=s.createRenderbuffer(),Z(A.__webglDepthbuffer[gt],E,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=s.createRenderbuffer(),Z(A.__webglDepthbuffer,E,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(E,A,j){let gt=n.get(E);A!==void 0&&W(gt.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&At(E)}function N(E){let A=E.texture,j=n.get(E),gt=n.get(A);E.addEventListener("dispose",L),E.isWebGLMultipleRenderTargets!==!0&&(gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture()),gt.__version=A.version,a.memory.textures++);let lt=E.isWebGLCubeRenderTarget===!0,pt=E.isWebGLMultipleRenderTargets===!0,It=g(E)||o;if(lt){j.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(o&&A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[Pt]=[];for(let zt=0;zt<A.mipmaps.length;zt++)j.__webglFramebuffer[Pt][zt]=s.createFramebuffer()}else j.__webglFramebuffer[Pt]=s.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)j.__webglFramebuffer[Pt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(pt)if(i.drawBuffers){let Pt=E.texture;for(let zt=0,qt=Pt.length;zt<qt;zt++){let le=n.get(Pt[zt]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&nt(E)===!1){let Pt=pt?A:[A];j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let zt=0;zt<Pt.length;zt++){let qt=Pt[zt];j.__webglColorRenderbuffer[zt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[zt]);let le=r.convert(qt.format,qt.colorSpace),Tt=r.convert(qt.type),ge=M(qt.internalFormat,le,Tt,qt.colorSpace,E.isXRRenderTarget===!0),Kt=st(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,ge,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,j.__webglColorRenderbuffer[zt])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Z(j.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,gt.__webglTexture),k(s.TEXTURE_CUBE_MAP,A,It);for(let Pt=0;Pt<6;Pt++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)W(j.__webglFramebuffer[Pt][zt],E,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt);else W(j.__webglFramebuffer[Pt],E,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);y(A,It)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){let Pt=E.texture;for(let zt=0,qt=Pt.length;zt<qt;zt++){let le=Pt[zt],Tt=n.get(le);e.bindTexture(s.TEXTURE_2D,Tt.__webglTexture),k(s.TEXTURE_2D,le,It),W(j.__webglFramebuffer,E,le,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,0),y(le,It)&&_(s.TEXTURE_2D)}e.unbindTexture()}else{let Pt=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?Pt=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Pt,gt.__webglTexture),k(Pt,A,It),o&&A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)W(j.__webglFramebuffer[zt],E,A,s.COLOR_ATTACHMENT0,Pt,zt);else W(j.__webglFramebuffer,E,A,s.COLOR_ATTACHMENT0,Pt,0);y(A,It)&&_(Pt),e.unbindTexture()}E.depthBuffer&&At(E)}function St(E){let A=g(E)||o,j=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let gt=0,lt=j.length;gt<lt;gt++){let pt=j[gt];if(y(pt,A)){let It=E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Pt=n.get(pt).__webglTexture;e.bindTexture(It,Pt),_(It),e.unbindTexture()}}}function H(E){if(o&&E.samples>0&&nt(E)===!1){let A=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],j=E.width,gt=E.height,lt=s.COLOR_BUFFER_BIT,pt=[],It=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(E),zt=E.isWebGLMultipleRenderTargets===!0;if(zt)for(let qt=0;qt<A.length;qt++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let qt=0;qt<A.length;qt++){pt.push(s.COLOR_ATTACHMENT0+qt),E.depthBuffer&&pt.push(It);let le=Pt.__ignoreDepthValues!==void 0?Pt.__ignoreDepthValues:!1;if(le===!1&&(E.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),zt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[qt]),le===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[It]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[It])),zt){let Tt=n.get(A[qt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Tt,0)}s.blitFramebuffer(0,0,j,gt,0,0,j,gt,lt,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),zt)for(let qt=0;qt<A.length;qt++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[qt]);let le=n.get(A[qt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+qt,s.TEXTURE_2D,le,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}}function st(E){return Math.min(i.maxSamples,E.samples)}function nt(E){let A=n.get(E);return o&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ut(E){let A=a.render.frame;h.get(E)!==A&&(h.set(E,A),E.update())}function dt(E,A){let j=E.colorSpace,gt=E.format,lt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Wc||j!==Si&&j!==Kn&&(qe.getTransfer(j)===Ke?o===!1?t.has("EXT_sRGB")===!0&&gt===Xn?(E.format=Wc,E.minFilter=dn,E.generateMipmaps=!1):A=Ha.sRGBToLinear(A):(gt!==Xn||lt!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=ht,this.setTexture3D=xt,this.setTextureCube=Q,this.rebindTextures=Ft,this.setupRenderTarget=N,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=W,this.useMultisampledRTT=nt}function b0(s,t,e){let n=e.isWebGL2;function i(r,a=Kn){let o,l=qe.getTransfer(a);if(r===Gi)return s.UNSIGNED_BYTE;if(r===id)return s.UNSIGNED_SHORT_4_4_4_4;if(r===sd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Wm)return s.BYTE;if(r===qm)return s.SHORT;if(r===eh)return s.UNSIGNED_SHORT;if(r===nd)return s.INT;if(r===Fi)return s.UNSIGNED_INT;if(r===pi)return s.FLOAT;if(r===zr)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Xm)return s.ALPHA;if(r===Xn)return s.RGBA;if(r===Ym)return s.LUMINANCE;if(r===Zm)return s.LUMINANCE_ALPHA;if(r===ds)return s.DEPTH_COMPONENT;if(r===Zs)return s.DEPTH_STENCIL;if(r===Wc)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Jm)return s.RED;if(r===rd)return s.RED_INTEGER;if(r===$m)return s.RG;if(r===ad)return s.RG_INTEGER;if(r===od)return s.RGBA_INTEGER;if(r===Nc||r===Fc||r===Oc||r===zc)if(l===Ke)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Nc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Oc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Nc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Oc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lu||r===hu||r===uu||r===fu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===lu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cd)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===du||r===pu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===du)return l===Ke?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===pu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mu||r===gu||r===xu||r===_u||r===yu||r===vu||r===Mu||r===bu||r===Su||r===wu||r===Au||r===Tu||r===Eu||r===Cu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===mu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_u)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===vu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Su)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Au)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Tu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Eu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Cu)return l===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Bc||r===Ru||r===Pu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Bc)return l===Ke?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ru)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Pu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Km||r===Lu||r===Iu||r===Uu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Bc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Lu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Iu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Uu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fs?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Jc=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},us=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new us;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qu=class extends gi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=e.getContextAttributes(),g=null,p=null,y=[],_=[],M=new Rt,P=null,T=new pn;T.layers.enable(1),T.viewport=new Xe;let S=new pn;S.layers.enable(2),S.viewport=new Xe;let L=[T,S],v=new Jc;v.layers.enable(1),v.layers.enable(2);let w=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ot=y[k];return ot===void 0&&(ot=new Ea,y[k]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(k){let ot=y[k];return ot===void 0&&(ot=new Ea,y[k]=ot),ot.getGripSpace()},this.getHand=function(k){let ot=y[k];return ot===void 0&&(ot=new Ea,y[k]=ot),ot.getHandSpace()};function V(k){let ot=_.indexOf(k.inputSource);if(ot===-1)return;let Mt=y[ot];Mt!==void 0&&(Mt.update(k.inputSource,k.frame,c||a),Mt.dispatchEvent({type:k.type,data:k.inputSource}))}function z(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",U);for(let k=0;k<y.length;k++){let ot=_[k];ot!==null&&(_[k]=null,y[k].disconnect(ot))}w=null,C=null,t.setRenderTarget(g),d=null,f=null,u=null,i=null,p=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",z),i.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(M),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ot={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Qn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ot=null,Mt=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=x.stencil?Zs:ds,Mt=x.stencil?fs:Fi);let W={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(W),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new Qn(f.textureWidth,f.textureHeight,{format:Xn,type:Gi,depthTexture:new Ja(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Z=t.properties.get(p);Z.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function U(k){for(let ot=0;ot<k.removed.length;ot++){let Mt=k.removed[ot],Et=_.indexOf(Mt);Et>=0&&(_[Et]=null,y[Et].disconnect(Mt))}for(let ot=0;ot<k.added.length;ot++){let Mt=k.added[ot],Et=_.indexOf(Mt);if(Et===-1){for(let Z=0;Z<y.length;Z++)if(Z>=_.length){_.push(Mt),Et=Z;break}else if(_[Z]===null){_[Z]=Mt,Et=Z;break}if(Et===-1)break}let W=y[Et];W&&W.connect(Mt)}}let O=new F,$=new F;function ht(k,ot,Mt){O.setFromMatrixPosition(ot.matrixWorld),$.setFromMatrixPosition(Mt.matrixWorld);let Et=O.distanceTo($),W=ot.projectionMatrix.elements,Z=Mt.projectionMatrix.elements,Ct=W[14]/(W[10]-1),At=W[14]/(W[10]+1),Ft=(W[9]+1)/W[5],N=(W[9]-1)/W[5],St=(W[8]-1)/W[0],H=(Z[8]+1)/Z[0],st=Ct*St,nt=Ct*H,ut=Et/(-St+H),dt=ut*-St;ot.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(dt),k.translateZ(ut),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let E=Ct+ut,A=At+ut,j=st-dt,gt=nt+(Et-dt),lt=Ft*At/A*E,pt=N*At/A*E;k.projectionMatrix.makePerspective(j,gt,lt,pt,E,A),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function xt(k,ot){ot===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ot.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;v.near=S.near=T.near=k.near,v.far=S.far=T.far=k.far,(w!==v.near||C!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,C=v.far);let ot=k.parent,Mt=v.cameras;xt(v,ot);for(let Et=0;Et<Mt.length;Et++)xt(Mt[Et],ot);Mt.length===2?ht(v,T,S):v.projectionMatrix.copy(T.projectionMatrix),Q(k,v,ot)};function Q(k,ot,Mt){Mt===null?k.matrix.copy(ot.matrixWorld):(k.matrix.copy(Mt.matrixWorld),k.matrix.invert(),k.matrix.multiply(ot.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ot.projectionMatrix),k.projectionMatrixInverse.copy(ot.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=kr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)};let et=null;function Y(k,ot){if(h=ot.getViewerPose(c||a),m=ot,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let Et=!1;Mt.length!==v.cameras.length&&(v.cameras.length=0,Et=!0);for(let W=0;W<Mt.length;W++){let Z=Mt[W],Ct=null;if(d!==null)Ct=d.getViewport(Z);else{let Ft=u.getViewSubImage(f,Z);Ct=Ft.viewport,W===0&&(t.setRenderTargetTextures(p,Ft.colorTexture,f.ignoreDepthValues?void 0:Ft.depthStencilTexture),t.setRenderTarget(p))}let At=L[W];At===void 0&&(At=new pn,At.layers.enable(W),At.viewport=new Xe,L[W]=At),At.matrix.fromArray(Z.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Z.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),W===0&&(v.matrix.copy(At.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Et===!0&&v.cameras.push(At)}}for(let Mt=0;Mt<y.length;Mt++){let Et=_[Mt],W=y[Mt];Et!==null&&W!==void 0&&W.update(Et,ot,c||a)}et&&et(k,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let tt=new g0;tt.setAnimationLoop(Y),this.setAnimationLoop=function(k){et=k},this.dispose=function(){}}};function n1(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,p0(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p).envMap;if(y&&(g.envMap.value=y,g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let _=s._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i1(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function c(y,_){let M=i[y.id];M===void 0&&(m(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",g));let P=_.program;n.updateUBOMapping(y,P);let T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){let _=u();y.__bindingPointIndex=_;let M=s.createBuffer(),P=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,P,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=i[y.id],M=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,S=M.length;T<S;T++){let L=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,w=L.length;v<w;v++){let C=L[v];if(d(C,T,v,P)===!0){let V=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],U=0;for(let O=0;O<z.length;O++){let $=z[O],ht=x($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,V+U,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,U),U+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,M,P){let T=y.value,S=_+"_"+M;if(P[S]===void 0)return typeof T=="number"||typeof T=="boolean"?P[S]=T:P[S]=T.clone(),!0;{let L=P[S];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return P[S]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(y){let _=y.uniforms,M=0,P=16;for(let S=0,L=_.length;S<L;S++){let v=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,C=v.length;w<C;w++){let V=v[w],z=Array.isArray(V.value)?V.value:[V.value];for(let U=0,O=z.length;U<O;U++){let $=z[U],ht=x($),xt=M%P;xt!==0&&P-xt<ht.boundary&&(M+=P-xt),V.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=ht.storage}}}let T=M%P;return T>0&&(M+=P-T),y.__size=M,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Xr=class{constructor(t={}){let{canvas:e=f0(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this._useLegacyLights=!1,this.toneMapping=Vi,this.toneMappingExposure=1;let _=this,M=!1,P=0,T=0,S=null,L=-1,v=null,w=new Xe,C=new Xe,V=null,z=new $t(0),U=0,O=e.width,$=e.height,ht=1,xt=null,Q=null,et=new Xe(0,0,O,$),Y=new Xe(0,0,O,$),tt=!1,k=new $s,ot=!1,Mt=!1,Et=null,W=new ve,Z=new Rt,Ct=new F,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ft(){return S===null?ht:1}let N=n;function St(R,it){for(let mt=0;mt<R.length;mt++){let _t=R[mt],ft=e.getContext(_t,it);if(ft!==null)return ft}return null}try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),N===null){let it=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&it.shift(),N=St(it,R),N===null)throw St(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let H,st,nt,ut,dt,E,A,j,gt,lt,pt,It,Pt,zt,qt,le,Tt,ge,Kt,Xt,Qt,Zt,ae,xe;function Ve(){H=new Sv(N),st=new xv(N,H,t),H.init(st),Zt=new b0(N,H,st),nt=new QM(N,H,st),ut=new Tv(N),dt=new VM,E=new t1(N,H,nt,dt,st,Zt,ut),A=new yv(_),j=new bv(_),gt=new Dx(N,st),ae=new mv(N,H,gt,st),lt=new wv(N,gt,ut,ae),pt=new Pv(N,lt,gt,ut),Kt=new Rv(N,st,E),le=new _v(dt),It=new kM(_,A,j,H,st,ae,le),Pt=new n1(_,dt),zt=new HM,qt=new JM(H,st),ge=new pv(_,A,j,nt,pt,f,l),Tt=new jM(_,pt,st),xe=new i1(N,ut,st,nt),Xt=new gv(N,H,ut,st),Qt=new Av(N,H,ut,st),ut.programs=It.programs,_.capabilities=st,_.extensions=H,_.properties=dt,_.renderLists=zt,_.shadowMap=Tt,_.state=nt,_.info=ut}Ve();let Me=new Qu(_,N);this.xr=Me,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=H.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=H.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(R){R!==void 0&&(ht=R,this.setSize(O,$,!1))},this.getSize=function(R){return R.set(O,$)},this.setSize=function(R,it,mt=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,$=it,e.width=Math.floor(R*ht),e.height=Math.floor(it*ht),mt===!0&&(e.style.width=R+"px",e.style.height=it+"px"),this.setViewport(0,0,R,it)},this.getDrawingBufferSize=function(R){return R.set(O*ht,$*ht).floor()},this.setDrawingBufferSize=function(R,it,mt){O=R,$=it,ht=mt,e.width=Math.floor(R*mt),e.height=Math.floor(it*mt),this.setViewport(0,0,R,it)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,it,mt,_t){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,it,mt,_t),nt.viewport(w.copy(et).multiplyScalar(ht).floor())},this.getScissor=function(R){return R.copy(Y)},this.setScissor=function(R,it,mt,_t){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,it,mt,_t),nt.scissor(C.copy(Y).multiplyScalar(ht).floor())},this.getScissorTest=function(){return tt},this.setScissorTest=function(R){nt.setScissorTest(tt=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor.apply(ge,arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha.apply(ge,arguments)},this.clear=function(R=!0,it=!0,mt=!0){let _t=0;if(R){let ft=!1;if(S!==null){let Yt=S.texture.format;ft=Yt===od||Yt===ad||Yt===rd}if(ft){let Yt=S.texture.type,Jt=Yt===Gi||Yt===Fi||Yt===eh||Yt===fs||Yt===id||Yt===sd,oe=ge.getClearColor(),he=ge.getClearAlpha(),ce=oe.r,fe=oe.g,de=oe.b;Jt?(d[0]=ce,d[1]=fe,d[2]=de,d[3]=he,N.clearBufferuiv(N.COLOR,0,d)):(m[0]=ce,m[1]=fe,m[2]=de,m[3]=he,N.clearBufferiv(N.COLOR,0,m))}else _t|=N.COLOR_BUFFER_BIT}it&&(_t|=N.DEPTH_BUFFER_BIT),mt&&(_t|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),zt.dispose(),qt.dispose(),dt.dispose(),A.dispose(),j.dispose(),pt.dispose(),ae.dispose(),xe.dispose(),It.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",kt),Me.removeEventListener("sessionend",Nt),Et&&(Et.dispose(),Et=null),Vt.stop()};function Ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=ut.autoReset,it=Tt.enabled,mt=Tt.autoUpdate,_t=Tt.needsUpdate,ft=Tt.type;Ve(),ut.autoReset=R,Tt.enabled=it,Tt.autoUpdate=mt,Tt.needsUpdate=_t,Tt.type=ft}function Gt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bt(R){let it=R.target;it.removeEventListener("dispose",Bt),K(it)}function K(R){at(R),dt.remove(R)}function at(R){let it=dt.get(R).programs;it!==void 0&&(it.forEach(function(mt){It.releaseProgram(mt)}),R.isShaderMaterial&&It.releaseShaderCache(R))}this.renderBufferDirect=function(R,it,mt,_t,ft,Yt){it===null&&(it=At);let Jt=ft.isMesh&&ft.matrixWorld.determinant()<0,oe=Le(R,it,mt,_t,ft);nt.setMaterial(_t,Jt);let he=mt.index,ce=1;if(_t.wireframe===!0){if(he=lt.getWireframeAttribute(mt),he===void 0)return;ce=2}let fe=mt.drawRange,de=mt.attributes.position,ze=fe.start*ce,Qe=(fe.start+fe.count)*ce;Yt!==null&&(ze=Math.max(ze,Yt.start*ce),Qe=Math.min(Qe,(Yt.start+Yt.count)*ce)),he!==null?(ze=Math.max(ze,0),Qe=Math.min(Qe,he.count)):de!=null&&(ze=Math.max(ze,0),Qe=Math.min(Qe,de.count));let Oe=Qe-ze;if(Oe<0||Oe===1/0)return;ae.setup(ft,_t,oe,mt,he);let on,Be=Xt;if(he!==null&&(on=gt.get(he),Be=Qt,Be.setIndex(on)),ft.isMesh)_t.wireframe===!0?(nt.setLineWidth(_t.wireframeLinewidth*Ft()),Be.setMode(N.LINES)):Be.setMode(N.TRIANGLES);else if(ft.isLine){let Se=_t.linewidth;Se===void 0&&(Se=1),nt.setLineWidth(Se*Ft()),ft.isLineSegments?Be.setMode(N.LINES):ft.isLineLoop?Be.setMode(N.LINE_LOOP):Be.setMode(N.LINE_STRIP)}else ft.isPoints?Be.setMode(N.POINTS):ft.isSprite&&Be.setMode(N.TRIANGLES);if(ft.isBatchedMesh)Be.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else if(ft.isInstancedMesh)Be.renderInstances(ze,Oe,ft.count);else if(mt.isInstancedBufferGeometry){let Se=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,na=Math.min(mt.instanceCount,Se);Be.renderInstances(ze,Oe,na)}else Be.render(ze,Oe)};function ct(R,it,mt){R.transparent===!0&&R.side===Mi&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,ee(R,it,mt),R.side=qi,R.needsUpdate=!0,ee(R,it,mt),R.side=Mi):ee(R,it,mt)}this.compile=function(R,it,mt=null){mt===null&&(mt=R),g=qt.get(mt),g.init(),y.push(g),mt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(it.layers)&&(g.pushLight(ft),ft.castShadow&&g.pushShadow(ft))}),R!==mt&&R.traverseVisible(function(ft){ft.isLight&&ft.layers.test(it.layers)&&(g.pushLight(ft),ft.castShadow&&g.pushShadow(ft))}),g.setupLights(_._useLegacyLights);let _t=new Set;return R.traverse(function(ft){let Yt=ft.material;if(Yt)if(Array.isArray(Yt))for(let Jt=0;Jt<Yt.length;Jt++){let oe=Yt[Jt];ct(oe,mt,ft),_t.add(oe)}else ct(Yt,mt,ft),_t.add(Yt)}),y.pop(),g=null,_t},this.compileAsync=function(R,it,mt=null){let _t=this.compile(R,it,mt);return new Promise(ft=>{function Yt(){if(_t.forEach(function(Jt){dt.get(Jt).currentProgram.isReady()&&_t.delete(Jt)}),_t.size===0){ft(R);return}setTimeout(Yt,10)}H.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let vt=null;function bt(R){vt&&vt(R)}function kt(){Vt.stop()}function Nt(){Vt.start()}let Vt=new g0;Vt.setAnimationLoop(bt),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(R){vt=R,Me.setAnimationLoop(R),R===null?Vt.stop():Vt.start()},Me.addEventListener("sessionstart",kt),Me.addEventListener("sessionend",Nt),this.render=function(R,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(it),it=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,it,S),g=qt.get(R,y.length),g.init(),y.push(g),W.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),k.setFromProjectionMatrix(W),Mt=this.localClippingEnabled,ot=le.init(this.clippingPlanes,Mt),x=zt.get(R,p.length),x.init(),p.push(x),Wt(R,it,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(xt,Q),this.info.render.frame++,ot===!0&&le.beginShadows();let mt=g.state.shadowsArray;if(Tt.render(mt,R,it),ot===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset(),ge.render(x,R),g.setupLights(_._useLegacyLights),it.isArrayCamera){let _t=it.cameras;for(let ft=0,Yt=_t.length;ft<Yt;ft++){let Jt=_t[ft];Dt(x,R,Jt,Jt.viewport)}}else Dt(x,R,it);S!==null&&(E.updateMultisampleRenderTarget(S),E.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(_,R,it),ae.resetDefaultState(),L=-1,v=null,y.pop(),y.length>0?g=y[y.length-1]:g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Wt(R,it,mt,_t){if(R.visible===!1)return;if(R.layers.test(it.layers)){if(R.isGroup)mt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(it);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||k.intersectsSprite(R)){_t&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(W);let Jt=pt.update(R),oe=R.material;oe.visible&&x.push(R,Jt,oe,mt,Ct.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||k.intersectsObject(R))){let Jt=pt.update(R),oe=R.material;if(_t&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),Ct.copy(Jt.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(W)),Array.isArray(oe)){let he=Jt.groups;for(let ce=0,fe=he.length;ce<fe;ce++){let de=he[ce],ze=oe[de.materialIndex];ze&&ze.visible&&x.push(R,Jt,ze,mt,Ct.z,de)}}else oe.visible&&x.push(R,Jt,oe,mt,Ct.z,null)}}let Yt=R.children;for(let Jt=0,oe=Yt.length;Jt<oe;Jt++)Wt(Yt[Jt],it,mt,_t)}function Dt(R,it,mt,_t){let ft=R.opaque,Yt=R.transmissive,Jt=R.transparent;g.setupLightsView(mt),ot===!0&&le.setGlobalState(_.clippingPlanes,mt),Yt.length>0&&te(ft,Yt,it,mt),_t&&nt.viewport(w.copy(_t)),ft.length>0&&jt(ft,it,mt),Yt.length>0&&jt(Yt,it,mt),Jt.length>0&&jt(Jt,it,mt),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function te(R,it,mt,_t){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;let Yt=st.isWebGL2;Et===null&&(Et=new Qn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")?zr:Gi,minFilter:gs,samples:Yt?4:0})),_.getDrawingBufferSize(Z),Yt?Et.setSize(Z.x,Z.y):Et.setSize(qc(Z.x),qc(Z.y));let Jt=_.getRenderTarget();_.setRenderTarget(Et),_.getClearColor(z),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let oe=_.toneMapping;_.toneMapping=Vi,jt(R,mt,_t),E.updateMultisampleRenderTarget(Et),E.updateRenderTargetMipmap(Et);let he=!1;for(let ce=0,fe=it.length;ce<fe;ce++){let de=it[ce],ze=de.object,Qe=de.geometry,Oe=de.material,on=de.group;if(Oe.side===Mi&&ze.layers.test(_t.layers)){let Be=Oe.side;Oe.side=Pn,Oe.needsUpdate=!0,se(ze,mt,_t,Qe,Oe,on),Oe.side=Be,Oe.needsUpdate=!0,he=!0}}he===!0&&(E.updateMultisampleRenderTarget(Et),E.updateRenderTargetMipmap(Et)),_.setRenderTarget(Jt),_.setClearColor(z,U),_.toneMapping=oe}function jt(R,it,mt){let _t=it.isScene===!0?it.overrideMaterial:null;for(let ft=0,Yt=R.length;ft<Yt;ft++){let Jt=R[ft],oe=Jt.object,he=Jt.geometry,ce=_t===null?Jt.material:_t,fe=Jt.group;oe.layers.test(mt.layers)&&se(oe,it,mt,he,ce,fe)}}function se(R,it,mt,_t,ft,Yt){R.onBeforeRender(_,it,mt,_t,ft,Yt),R.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ft.onBeforeRender(_,it,mt,_t,R,Yt),ft.transparent===!0&&ft.side===Mi&&ft.forceSinglePass===!1?(ft.side=Pn,ft.needsUpdate=!0,_.renderBufferDirect(mt,it,_t,ft,R,Yt),ft.side=qi,ft.needsUpdate=!0,_.renderBufferDirect(mt,it,_t,ft,R,Yt),ft.side=Mi):_.renderBufferDirect(mt,it,_t,ft,R,Yt),R.onAfterRender(_,it,mt,_t,ft,Yt)}function ee(R,it,mt){it.isScene!==!0&&(it=At);let _t=dt.get(R),ft=g.state.lights,Yt=g.state.shadowsArray,Jt=ft.state.version,oe=It.getParameters(R,ft.state,Yt,it,mt),he=It.getProgramCacheKey(oe),ce=_t.programs;_t.environment=R.isMeshStandardMaterial?it.environment:null,_t.fog=it.fog,_t.envMap=(R.isMeshStandardMaterial?j:A).get(R.envMap||_t.environment),ce===void 0&&(R.addEventListener("dispose",Bt),ce=new Map,_t.programs=ce);let fe=ce.get(he);if(fe!==void 0){if(_t.currentProgram===fe&&_t.lightsStateVersion===Jt)return ue(R,oe),fe}else oe.uniforms=It.getUniforms(R),R.onBuild(mt,oe,_),R.onBeforeCompile(oe,_),fe=It.acquireProgram(oe,he),ce.set(he,fe),_t.uniforms=oe.uniforms;let de=_t.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(de.clippingPlanes=le.uniform),ue(R,oe),_t.needsLights=Ze(R),_t.lightsStateVersion=Jt,_t.needsLights&&(de.ambientLightColor.value=ft.state.ambient,de.lightProbe.value=ft.state.probe,de.directionalLights.value=ft.state.directional,de.directionalLightShadows.value=ft.state.directionalShadow,de.spotLights.value=ft.state.spot,de.spotLightShadows.value=ft.state.spotShadow,de.rectAreaLights.value=ft.state.rectArea,de.ltc_1.value=ft.state.rectAreaLTC1,de.ltc_2.value=ft.state.rectAreaLTC2,de.pointLights.value=ft.state.point,de.pointLightShadows.value=ft.state.pointShadow,de.hemisphereLights.value=ft.state.hemi,de.directionalShadowMap.value=ft.state.directionalShadowMap,de.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,de.spotShadowMap.value=ft.state.spotShadowMap,de.spotLightMatrix.value=ft.state.spotLightMatrix,de.spotLightMap.value=ft.state.spotLightMap,de.pointShadowMap.value=ft.state.pointShadowMap,de.pointShadowMatrix.value=ft.state.pointShadowMatrix),_t.currentProgram=fe,_t.uniformsList=null,fe}function ne(R){if(R.uniformsList===null){let it=R.currentProgram.getUniforms();R.uniformsList=Or.seqWithValue(it.seq,R.uniforms)}return R.uniformsList}function ue(R,it){let mt=dt.get(R);mt.outputColorSpace=it.outputColorSpace,mt.batching=it.batching,mt.instancing=it.instancing,mt.instancingColor=it.instancingColor,mt.skinning=it.skinning,mt.morphTargets=it.morphTargets,mt.morphNormals=it.morphNormals,mt.morphColors=it.morphColors,mt.morphTargetsCount=it.morphTargetsCount,mt.numClippingPlanes=it.numClippingPlanes,mt.numIntersection=it.numClipIntersection,mt.vertexAlphas=it.vertexAlphas,mt.vertexTangents=it.vertexTangents,mt.toneMapping=it.toneMapping}function Le(R,it,mt,_t,ft){it.isScene!==!0&&(it=At),E.resetTextureUnits();let Yt=it.fog,Jt=_t.isMeshStandardMaterial?it.environment:null,oe=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Si,he=(_t.isMeshStandardMaterial?j:A).get(_t.envMap||Jt),ce=_t.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,fe=!!mt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),de=!!mt.morphAttributes.position,ze=!!mt.morphAttributes.normal,Qe=!!mt.morphAttributes.color,Oe=Vi;_t.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Oe=_.toneMapping);let on=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Be=on!==void 0?on.length:0,Se=dt.get(_t),na=g.state.lights;if(ot===!0&&(Mt===!0||R!==v)){let Fe=R===v&&_t.id===L;le.setState(_t,R,Fe)}let Ne=!1;_t.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==na.state.version||Se.outputColorSpace!==oe||ft.isBatchedMesh&&Se.batching===!1||!ft.isBatchedMesh&&Se.batching===!0||ft.isInstancedMesh&&Se.instancing===!1||!ft.isInstancedMesh&&Se.instancing===!0||ft.isSkinnedMesh&&Se.skinning===!1||!ft.isSkinnedMesh&&Se.skinning===!0||ft.isInstancedMesh&&Se.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Se.instancingColor===!1&&ft.instanceColor!==null||Se.envMap!==he||_t.fog===!0&&Se.fog!==Yt||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==le.numPlanes||Se.numIntersection!==le.numIntersection)||Se.vertexAlphas!==ce||Se.vertexTangents!==fe||Se.morphTargets!==de||Se.morphNormals!==ze||Se.morphColors!==Qe||Se.toneMapping!==Oe||st.isWebGL2===!0&&Se.morphTargetsCount!==Be)&&(Ne=!0):(Ne=!0,Se.__version=_t.version);let Ei=Se.currentProgram;Ne===!0&&(Ei=ee(_t,it,ft));let ar=!1,_e=!1,Je=!1,cn=Ei.getUniforms(),Ie=Se.uniforms;if(nt.useProgram(Ei.program)&&(ar=!0,_e=!0,Je=!0),_t.id!==L&&(L=_t.id,_e=!0),ar||v!==R){cn.setValue(N,"projectionMatrix",R.projectionMatrix),cn.setValue(N,"viewMatrix",R.matrixWorldInverse);let Fe=cn.map.cameraPosition;Fe!==void 0&&Fe.setValue(N,Ct.setFromMatrixPosition(R.matrixWorld)),st.logarithmicDepthBuffer&&cn.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&cn.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,_e=!0,Je=!0)}if(ft.isSkinnedMesh){cn.setOptional(N,ft,"bindMatrix"),cn.setOptional(N,ft,"bindMatrixInverse");let Fe=ft.skeleton;Fe&&(st.floatVertexTextures?(Fe.boneTexture===null&&Fe.computeBoneTexture(),cn.setValue(N,"boneTexture",Fe.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ft.isBatchedMesh&&(cn.setOptional(N,ft,"batchingTexture"),cn.setValue(N,"batchingTexture",ft._matricesTexture,E));let He=mt.morphAttributes;if((He.position!==void 0||He.normal!==void 0||He.color!==void 0&&st.isWebGL2===!0)&&Kt.update(ft,mt,Ei),(_e||Se.receiveShadow!==ft.receiveShadow)&&(Se.receiveShadow=ft.receiveShadow,cn.setValue(N,"receiveShadow",ft.receiveShadow)),_t.isMeshGouraudMaterial&&_t.envMap!==null&&(Ie.envMap.value=he,Ie.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),_e&&(cn.setValue(N,"toneMappingExposure",_.toneMappingExposure),Se.needsLights&&Ye(Ie,Je),Yt&&_t.fog===!0&&Pt.refreshFogUniforms(Ie,Yt),Pt.refreshMaterialUniforms(Ie,_t,ht,$,Et),Or.upload(N,ne(Se),Ie,E)),_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(Or.upload(N,ne(Se),Ie,E),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&cn.setValue(N,"center",ft.center),cn.setValue(N,"modelViewMatrix",ft.modelViewMatrix),cn.setValue(N,"normalMatrix",ft.normalMatrix),cn.setValue(N,"modelMatrix",ft.matrixWorld),_t.isShaderMaterial||_t.isRawShaderMaterial){let Fe=_t.uniformsGroups;for(let As=0,bo=Fe.length;As<bo;As++)if(st.isWebGL2){let Pe=Fe[As];xe.update(Pe,Ei),xe.bind(Pe,Ei)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ei}function Ye(R,it){R.ambientLightColor.needsUpdate=it,R.lightProbe.needsUpdate=it,R.directionalLights.needsUpdate=it,R.directionalLightShadows.needsUpdate=it,R.pointLights.needsUpdate=it,R.pointLightShadows.needsUpdate=it,R.spotLights.needsUpdate=it,R.spotLightShadows.needsUpdate=it,R.rectAreaLights.needsUpdate=it,R.hemisphereLights.needsUpdate=it}function Ze(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,it,mt){dt.get(R.texture).__webglTexture=it,dt.get(R.depthTexture).__webglTexture=mt;let _t=dt.get(R);_t.__hasExternalTextures=!0,_t.__hasExternalTextures&&(_t.__autoAllocateDepthBuffer=mt===void 0,_t.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_t.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,it){let mt=dt.get(R);mt.__webglFramebuffer=it,mt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(R,it=0,mt=0){S=R,P=it,T=mt;let _t=!0,ft=null,Yt=!1,Jt=!1;if(R){let he=dt.get(R);he.__useDefaultFramebuffer!==void 0?(nt.bindFramebuffer(N.FRAMEBUFFER,null),_t=!1):he.__webglFramebuffer===void 0?E.setupRenderTarget(R):he.__hasExternalTextures&&E.rebindTextures(R,dt.get(R.texture).__webglTexture,dt.get(R.depthTexture).__webglTexture);let ce=R.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(Jt=!0);let fe=dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(fe[it])?ft=fe[it][mt]:ft=fe[it],Yt=!0):st.isWebGL2&&R.samples>0&&E.useMultisampledRTT(R)===!1?ft=dt.get(R).__webglMultisampledFramebuffer:Array.isArray(fe)?ft=fe[mt]:ft=fe,w.copy(R.viewport),C.copy(R.scissor),V=R.scissorTest}else w.copy(et).multiplyScalar(ht).floor(),C.copy(Y).multiplyScalar(ht).floor(),V=tt;if(nt.bindFramebuffer(N.FRAMEBUFFER,ft)&&st.drawBuffers&&_t&&nt.drawBuffers(R,ft),nt.viewport(w),nt.scissor(C),nt.setScissorTest(V),Yt){let he=dt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+it,he.__webglTexture,mt)}else if(Jt){let he=dt.get(R.texture),ce=it||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.__webglTexture,mt||0,ce)}L=-1},this.readRenderTargetPixels=function(R,it,mt,_t,ft,Yt,Jt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Jt!==void 0&&(oe=oe[Jt]),oe){nt.bindFramebuffer(N.FRAMEBUFFER,oe);try{let he=R.texture,ce=he.format,fe=he.type;if(ce!==Xn&&Zt.convert(ce)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let de=fe===zr&&(H.has("EXT_color_buffer_half_float")||st.isWebGL2&&H.has("EXT_color_buffer_float"));if(fe!==Gi&&Zt.convert(fe)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(fe===pi&&(st.isWebGL2||H.has("OES_texture_float")||H.has("WEBGL_color_buffer_float")))&&!de){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=R.width-_t&&mt>=0&&mt<=R.height-ft&&N.readPixels(it,mt,_t,ft,Zt.convert(ce),Zt.convert(fe),Yt)}finally{let he=S!==null?dt.get(S).__webglFramebuffer:null;nt.bindFramebuffer(N.FRAMEBUFFER,he)}}},this.copyFramebufferToTexture=function(R,it,mt=0){let _t=Math.pow(2,-mt),ft=Math.floor(it.image.width*_t),Yt=Math.floor(it.image.height*_t);E.setTexture2D(it,0),N.copyTexSubImage2D(N.TEXTURE_2D,mt,0,0,R.x,R.y,ft,Yt),nt.unbindTexture()},this.copyTextureToTexture=function(R,it,mt,_t=0){let ft=it.image.width,Yt=it.image.height,Jt=Zt.convert(mt.format),oe=Zt.convert(mt.type);E.setTexture2D(mt,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,mt.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mt.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,mt.unpackAlignment),it.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_t,R.x,R.y,ft,Yt,Jt,oe,it.image.data):it.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_t,R.x,R.y,it.mipmaps[0].width,it.mipmaps[0].height,Jt,it.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,_t,R.x,R.y,Jt,oe,it.image),_t===0&&mt.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),nt.unbindTexture()},this.copyTextureToTexture3D=function(R,it,mt,_t,ft=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Yt=R.max.x-R.min.x+1,Jt=R.max.y-R.min.y+1,oe=R.max.z-R.min.z+1,he=Zt.convert(_t.format),ce=Zt.convert(_t.type),fe;if(_t.isData3DTexture)E.setTexture3D(_t,0),fe=N.TEXTURE_3D;else if(_t.isDataArrayTexture||_t.isCompressedArrayTexture)E.setTexture2DArray(_t,0),fe=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,_t.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_t.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,_t.unpackAlignment);let de=N.getParameter(N.UNPACK_ROW_LENGTH),ze=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qe=N.getParameter(N.UNPACK_SKIP_PIXELS),Oe=N.getParameter(N.UNPACK_SKIP_ROWS),on=N.getParameter(N.UNPACK_SKIP_IMAGES),Be=mt.isCompressedTexture?mt.mipmaps[ft]:mt.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Be.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Be.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,R.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,R.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,R.min.z),mt.isDataTexture||mt.isData3DTexture?N.texSubImage3D(fe,ft,it.x,it.y,it.z,Yt,Jt,oe,he,ce,Be.data):mt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(fe,ft,it.x,it.y,it.z,Yt,Jt,oe,he,Be.data)):N.texSubImage3D(fe,ft,it.x,it.y,it.z,Yt,Jt,oe,he,ce,Be),N.pixelStorei(N.UNPACK_ROW_LENGTH,de),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ze),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,on),ft===0&&_t.generateMipmaps&&N.generateMipmap(fe),nt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?E.setTextureCube(R,0):R.isData3DTexture?E.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?E.setTexture2DArray(R,0):E.setTexture2D(R,0),nt.unbindTexture()},this.resetState=function(){P=0,T=0,S=null,nt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ih?"display-p3":"srgb",e.unpackColorSpace=qe.workingColorSpace===vo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xn?ps:hd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ps?xn:Si}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},$c=class extends Xr{};$c.prototype.isWebGL1Renderer=!0;var Kc=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},jc=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_s=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Va,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new F,js=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ja=class extends An{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tr,ga=new F,Er=new F,Cr=new F,Rr=new Rt,xa=new Rt,S0=new ve,uc=new F,_a=new F,fc=new F,vp=new Rt,Gh=new Rt,Mp=new Rt,Qc=class extends Ge{constructor(t=new ja){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(e,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new js(n,3,0,!1)),Tr.setAttribute("uv",new js(n,2,3,!1))}this.geometry=Tr,this.material=t,this.center=new Rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),S0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Cr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;dc(uc.set(-.5,-.5,0),Cr,a,Er,i,r),dc(_a.set(.5,-.5,0),Cr,a,Er,i,r),dc(fc.set(.5,.5,0),Cr,a,Er,i,r),vp.set(0,0),Gh.set(1,0),Mp.set(1,1);let o=t.ray.intersectTriangle(uc,_a,fc,!1,ga);if(o===null&&(dc(_a.set(-.5,.5,0),Cr,a,Er,i,r),Gh.set(0,1),o=t.ray.intersectTriangle(uc,fc,_a,!1,ga),o===null))return;let l=t.ray.origin.distanceTo(ga);l<t.near||l>t.far||e.push({distance:l,point:ga.clone(),uv:zi.getInterpolation(ga,uc,_a,fc,vp,Gh,Mp,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function dc(s,t,e,n,i,r){Rr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(xa.x=r*Rr.x-i*Rr.y,xa.y=i*Rr.x+r*Rr.y):xa.copy(Rr),s.copy(t),s.x+=xa.x,s.y+=xa.y,s.applyMatrix4(S0)}var pc=new F,bp=new F,tl=class extends Ge{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){pc.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(pc);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){pc.setFromMatrixPosition(t.matrixWorld),bp.setFromMatrixPosition(this.matrixWorld);let n=pc.distanceTo(bp)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Sp=new F,wp=new Xe,Ap=new Xe,s1=new F,Tp=new ve,mc=new F,Hh=new wn,Ep=new ve,Wh=new xs,el=class extends De{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cu,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mc),this.boundingSphere.expandByPoint(mc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(i),t.ray.intersectsSphere(Hh)!==!1&&(Ep.copy(i).invert(),Wh.copy(t.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Xe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;wp.fromBufferAttribute(i.attributes.skinIndex,t),Ap.fromBufferAttribute(i.attributes.skinWeight,t),Sp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Ap.getComponent(r);if(a!==0){let o=wp.getComponent(r);Tp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(s1.copy(Sp).applyMatrix4(Tp),a)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}},Qa=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hi=class extends _n{constructor(t=null,e=1,n=1,i,r,a,o,l,c=fn,h=fn,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cp=new ve,r1=new ve,nl=class s{constructor(t=[],e=[]){this.uuid=jn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ve;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:r1;Cp.multiplyMatrices(o,e[r]),Cp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Hi(e,t,t,Xn,pi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Qa),this.bones.push(a),this.boneInverses.push(new ve().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},ys=class extends ke{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new ve,Rp=new ve,gc=[],Pp=new Ln,a1=new ve,ya=new De,va=new wn,il=class extends De{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,a1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),Pp.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Pp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),va.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pr),Rp.multiplyMatrices(n,Pr),ya.matrixWorld=Rp,ya.raycast(t,gc);for(let a=0,o=gc.length;a<o;a++){let l=gc[a];l.instanceId=r,l.object=this,e.push(l)}gc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};function o1(s,t){return s.z-t.z}function c1(s,t){return t.z-s.z}var tf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let r=n[this.index];i.push(r),this.index++,r.start=t.start,r.count=t.count,r.z=e}reset(){this.list.length=0,this.index=0}},Lr="batchId",cs=new ve,Lp=new ve,l1=new ve,Ip=new ve,qh=new $s,xc=new Ln,Ds=new wn,Ma=new F,Xh=new tf,Fn=new De,_c=[];function h1(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}var sl=class extends De{get maxGeometryCount(){return this._maxGeometryCount}constructor(t,e,n=e*2,i){super(new Re,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxGeometryCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Hi(e,t,t,Xn,pi);this._matricesTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxGeometryCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let o in t.attributes){let l=t.getAttribute(o),{array:c,itemSize:h,normalized:u}=l,f=new c.constructor(n*h),d=new l.constructor(f,h,u);d.setUsage(l.usage),e.setAttribute(o,d)}if(t.getIndex()!==null){let o=n>65536?new Uint32Array(r):new Uint16Array(r);e.setIndex(new ke(o,1))}let a=i>65536?new Uint32Array(n):new Uint16Array(n);e.setAttribute(Lr,new ke(a,1)),this._geometryInitialized=!0}}_validateGeometry(t){if(t.getAttribute(Lr))throw new Error(`BatchedMesh: Geometry cannot use attribute "${Lr}"`);let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(n===Lr)continue;if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this._geometryCount,e=this.boundingBox,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)n[i]!==!1&&(this.getMatrixAt(i,cs),this.getBoundingBoxAt(i,xc).applyMatrix4(cs),e.union(xc))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this._geometryCount,e=this.boundingSphere,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)n[i]!==!1&&(this.getMatrixAt(i,cs),this.getBoundingSphereAt(i,Ds).applyMatrix4(cs),e.union(Ds))}addGeometry(t,e=-1,n=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");let i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},r=null,a=this._reservedRanges,o=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(r=a[a.length-1]),e===-1?i.vertexCount=t.getAttribute("position").count:i.vertexCount=e,r===null?i.vertexStart=0:i.vertexStart=r.vertexStart+r.vertexCount;let c=t.getIndex(),h=c!==null;if(h&&(n===-1?i.indexCount=c.count:i.indexCount=n,r===null?i.indexStart=0:i.indexStart=r.indexStart+r.indexCount),i.indexStart!==-1&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let u=this._visibility,f=this._active,d=this._matricesTexture,m=this._matricesTexture.image.data;u.push(!0),f.push(!0);let x=this._geometryCount;this._geometryCount++,l1.toArray(m,x*16),d.needsUpdate=!0,a.push(i),o.push({start:h?i.indexStart:i.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new Ln,sphereInitialized:!1,sphere:new wn});let g=this.geometry.getAttribute(Lr);for(let p=0;p<i.vertexCount;p++)g.setX(i.vertexStart+p,x);return g.needsUpdate=!0,this.setGeometryAt(x,t),x}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._reservedRanges[t];if(i&&a.count>o.indexCount||e.attributes.position.count>o.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.vertexCount;for(let d in n.attributes){if(d===Lr)continue;let m=e.getAttribute(d),x=n.getAttribute(d);h1(m,x,l);let g=m.itemSize;for(let p=m.count,y=c;p<y;p++){let _=l+p;for(let M=0;M<g;M++)x.setComponent(_,M,0)}x.needsUpdate=!0}if(i){let d=o.indexStart;for(let m=0;m<a.count;m++)r.setX(d+m,l+a.getX(m));for(let m=a.count,x=o.indexCount;m<x;m++)r.setX(d+m,l);r.needsUpdate=!0}let h=this._bounds[t];e.boundingBox!==null?(h.box.copy(e.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,e.boundingSphere!==null?(h.sphere.copy(e.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;let u=this._drawRanges[t],f=e.getAttribute("position");return u.count=i?a.count:f.count,this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._active;return t>=e.length||e[t]===!1?this:(e[t]=!1,this._visibilityChanged=!0,this)}getBoundingBoxAt(t,e){if(this._active[t]===!1)return this;let i=this._bounds[t],r=i.box,a=this.geometry;if(i.boxInitialized===!1){r.makeEmpty();let o=a.index,l=a.attributes.position,c=this._drawRanges[t];for(let h=c.start,u=c.start+c.count;h<u;h++){let f=h;o&&(f=o.getX(f)),r.expandByPoint(Ma.fromBufferAttribute(l,f))}i.boxInitialized=!0}return e.copy(r),e}getBoundingSphereAt(t,e){if(this._active[t]===!1)return this;let i=this._bounds[t],r=i.sphere,a=this.geometry;if(i.sphereInitialized===!1){r.makeEmpty(),this.getBoundingBoxAt(t,xc),xc.getCenter(r.center);let o=a.index,l=a.attributes.position,c=this._drawRanges[t],h=0;for(let u=c.start,f=c.start+c.count;u<f;u++){let d=u;o&&(d=o.getX(d)),Ma.fromBufferAttribute(l,d),h=Math.max(h,r.center.distanceToSquared(Ma))}r.radius=Math.sqrt(h),i.sphereInitialized=!0}return e.copy(r),e}setMatrixAt(t,e){let n=this._active,i=this._matricesTexture,r=this._matricesTexture.image.data,a=this._geometryCount;return t>=a||n[t]===!1?this:(e.toArray(r,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){let n=this._active,i=this._matricesTexture.image.data,r=this._geometryCount;return t>=r||n[t]===!1?null:e.fromArray(i,t*16)}setVisibleAt(t,e){let n=this._visibility,i=this._active,r=this._geometryCount;return t>=r||i[t]===!1||n[t]===e?this:(n[t]=e,this._visibilityChanged=!0,this)}getVisibleAt(t){let e=this._visibility,n=this._active,i=this._geometryCount;return t>=i||n[t]===!1?!1:e[t]}raycast(t,e){let n=this._visibility,i=this._active,r=this._drawRanges,a=this._geometryCount,o=this.matrixWorld,l=this.geometry;Fn.material=this.material,Fn.geometry.index=l.index,Fn.geometry.attributes=l.attributes,Fn.geometry.boundingBox===null&&(Fn.geometry.boundingBox=new Ln),Fn.geometry.boundingSphere===null&&(Fn.geometry.boundingSphere=new wn);for(let c=0;c<a;c++){if(!n[c]||!i[c])continue;let h=r[c];Fn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(c,Fn.matrixWorld).premultiply(o),this.getBoundingBoxAt(c,Fn.geometry.boundingBox),this.getBoundingSphereAt(c,Fn.geometry.boundingSphere),Fn.raycast(t,_c);for(let u=0,f=_c.length;u<f;u++){let d=_c[u];d.object=this,d.batchId=c,e.push(d)}_c.length=0}Fn.material=null,Fn.geometry.index=null,Fn.geometry.attributes={},Fn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map(e=>({...e})),this._reservedRanges=t._reservedRanges.map(e=>({...e})),this._visibility=t._visibility.slice(),this._active=t._active.slice(),this._bounds=t._bounds.map(e=>({boxInitialized:e.boxInitialized,box:e.box.clone(),sphereInitialized:e.sphereInitialized,sphere:e.sphere.clone()})),this._maxGeometryCount=t._maxGeometryCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._visibility,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._drawRanges,f=this.perObjectFrustumCulled;f&&(Ip.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),qh.setFromProjectionMatrix(Ip,t.isWebGPURenderer?Br:mi));let d=0;if(this.sortObjects){Lp.copy(this.matrixWorld).invert(),Ma.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Lp);for(let g=0,p=l.length;g<p;g++)if(l[g]){this.getMatrixAt(g,cs),this.getBoundingSphereAt(g,Ds).applyMatrix4(cs);let y=!1;if(f&&(y=!qh.intersectsSphere(Ds)),!y){let _=Ma.distanceTo(Ds.center);Xh.push(u[g],_)}}let m=Xh.list,x=this.customSort;x===null?m.sort(r.transparent?c1:o1):x.call(this,m,n);for(let g=0,p=m.length;g<p;g++){let y=m[g];c[d]=y.start*o,h[d]=y.count,d++}Xh.reset()}else for(let m=0,x=l.length;m<x;m++)if(l[m]){let g=!1;if(f&&(this.getMatrixAt(m,cs),this.getBoundingSphereAt(m,Ds).applyMatrix4(cs),g=!qh.intersectsSphere(Ds)),!g){let p=u[m];c[d]=p.start*o,h[d]=p.count,d++}}this._multiDrawCount=d,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,a){this.onBeforeRender(t,null,i,r,a)}},In=class extends An{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Up=new F,Dp=new F,Np=new ve,Yh=new xs,yc=new wn,wi=class extends Ge{constructor(t=new Re,e=new In){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Up.fromBufferAttribute(e,i-1),Dp.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Up.distanceTo(Dp);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(i),yc.radius+=r,t.ray.intersectsSphere(yc)===!1)return;Np.copy(i).invert(),Yh.copy(t.ray).applyMatrix4(Np);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new F,h=new F,u=new F,f=new F,d=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){let p=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let _=p,M=y-1;_<M;_+=d){let P=m.getX(_),T=m.getX(_+1);if(c.fromBufferAttribute(g,P),h.fromBufferAttribute(g,T),Yh.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(f);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let _=p,M=y-1;_<M;_+=d){if(c.fromBufferAttribute(g,_),h.fromBufferAttribute(g,_+1),Yh.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(f);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Fp=new F,Op=new F,oi=class extends wi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Fp.fromBufferAttribute(e,i),Op.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fp.distanceTo(Op);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rl=class extends wi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zp=new ve,ef=new xs,vc=new wn,Mc=new F,al=class extends Ge{constructor(t=new Re,e=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(i),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;zp.copy(i).invert(),ef.copy(t.ray).applyMatrix4(zp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Mc.fromBufferAttribute(u,g),Bp(Mc,g,l,i,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)Mc.fromBufferAttribute(u,m),Bp(Mc,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bp(s,t,e,n,i,r,a){let o=ef.distanceSqToPoint(s);if(o<e){let l=new F;ef.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var nf=class extends _n{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:dn,this.magFilter=r!==void 0?r:dn,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},sf=class extends _n{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=fn,this.minFilter=fn,this.generateMipmaps=!1,this.needsUpdate=!0}},Zr=class extends _n{constructor(t,e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},rf=class extends Zr{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=On}},af=class extends Zr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Xi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},of=class extends _n{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Rt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,i=[],r=[],a=[],o=new F,l=new ve;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(an(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(an(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends ti{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new Rt,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Jr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var bc=new F,Zh=new pd,Jh=new pd,$h=new pd,cl=class extends ti{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(bc.subVectors(i[0],i[1]).add(i[0]),c=bc);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(bc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=bc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Zh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Jh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),$h.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Jh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),$h.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Zh.calc(l),Jh.calc(l),$h.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kp(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function u1(s,t){let e=1-s;return e*e*t}function f1(s,t){return 2*(1-s)*s*t}function d1(s,t){return s*s*t}function Ca(s,t,e,n){return u1(s,t)+f1(s,e)+d1(s,n)}function p1(s,t){let e=1-s;return e*e*e*t}function m1(s,t){let e=1-s;return 3*e*e*s*t}function g1(s,t){return 3*(1-s)*s*s*t}function x1(s,t){return s*s*s*t}function Ra(s,t,e,n,i){return p1(s,t)+m1(s,e)+g1(s,n)+x1(s,i)}var eo=class extends ti{constructor(t=new Rt,e=new Rt,n=new Rt,i=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,i.x,r.x,a.x,o.x),Ra(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends ti{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(t,i.x,r.x,a.x,o.x),Ra(t,i.y,r.y,a.y,o.y),Ra(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends ti{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends ti{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends ti{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ca(t,i.x,r.x,a.x),Ca(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends ti{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ca(t,i.x,r.x,a.x),Ca(t,i.y,r.y,a.y),Ca(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(kp(o,l.x,c.x,h.x,u.x),kp(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Rt().fromArray(i))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:cl,CubicBezierCurve:eo,CubicBezierCurve3:ll,EllipseCurve:Jr,LineCurve:no,LineCurve3:hl,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),fl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ul[i.type]().fromJSON(i))}return this}},Qs=class extends fl{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new no(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new io(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new eo(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i),new Rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Jr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ao=class s extends Re{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=an(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,f=new Rt,d=new F,m=new F,x=new F,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=e;y++){let _=n+y*h*i,M=Math.sin(_),P=Math.cos(_);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*P,a.push(u.x,u.y,u.z),f.x=y/e,f.y=T/(t.length-1),o.push(f.x,f.y);let S=l[3*T+0]*M,L=l[3*T+1],v=l[3*T+0]*P;c.push(S,L,v)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,P=M,T=M+t.length,S=M+t.length+1,L=M+1;r.push(P,T,L),r.push(S,L,T)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},dl=class s extends ao{constructor(t=1,e=1,n=4,i=8){let r=new Qs;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},pl=class s extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new Rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$r=class s extends Re{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function y(){let M=new F,P=new F,T=0,S=(e-t)/n;for(let L=0;L<=r;L++){let v=[],w=L/r,C=w*(e-t)+t;for(let V=0;V<=i;V++){let z=V/i,U=z*l+o,O=Math.sin(U),$=Math.cos(U);P.x=C*O,P.y=-w*n+g,P.z=C*$,u.push(P.x,P.y,P.z),M.set(O,S,$).normalize(),f.push(M.x,M.y,M.z),d.push(z,1-w),v.push(m++)}x.push(v)}for(let L=0;L<i;L++)for(let v=0;v<r;v++){let w=x[v][L],C=x[v+1][L],V=x[v+1][L+1],z=x[v][L+1];h.push(w,C,z),h.push(C,V,z),T+=6}c.addGroup(p,T,0),p+=T}function _(M){let P=m,T=new Rt,S=new F,L=0,v=M===!0?t:e,w=M===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let C=m;for(let V=0;V<=i;V++){let U=V/i*l+o,O=Math.cos(U),$=Math.sin(U);S.x=v*$,S.y=g*w,S.z=v*O,u.push(S.x,S.y,S.z),f.push(0,w,0),T.x=O*.5+.5,T.y=$*.5*w+.5,d.push(T.x,T.y),m++}for(let V=0;V<i;V++){let z=P+V,U=C+V;M===!0?h.push(U,U+1,z):h.push(U+1,U,z),L+=3}c.addGroup(p,L,M===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ml=class s extends $r{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class s extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new F,M=new F,P=new F;for(let T=0;T<e.length;T+=3)d(e[T+0],_),d(e[T+1],M),d(e[T+2],P),l(_,M,P,y)}function l(y,_,M,P){let T=P+1,S=[];for(let L=0;L<=T;L++){S[L]=[];let v=y.clone().lerp(M,L/T),w=_.clone().lerp(M,L/T),C=T-L;for(let V=0;V<=C;V++)V===0&&L===T?S[L][V]=v:S[L][V]=v.clone().lerp(w,V/C)}for(let L=0;L<T;L++)for(let v=0;v<2*(T-L)-1;v++){let w=Math.floor(v/2);v%2===0?(f(S[L][w+1]),f(S[L+1][w]),f(S[L][w])):(f(S[L][w+1]),f(S[L+1][w+1]),f(S[L+1][w]))}}function c(y){let _=new F;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new F;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=g(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;a.push(M,1-P)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],M=a[y+2],P=a[y+4],T=Math.max(_,M,P),S=Math.min(_,M,P);T>.9&&S<.1&&(_<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function m(){let y=new F,_=new F,M=new F,P=new F,T=new Rt,S=new Rt,L=new Rt;for(let v=0,w=0;v<r.length;v+=9,w+=6){y.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),T.set(a[w+0],a[w+1]),S.set(a[w+2],a[w+3]),L.set(a[w+4],a[w+5]),P.copy(y).add(_).add(M).divideScalar(3);let C=g(P);x(T,w+0,y,C),x(S,w+2,_,C),x(L,w+4,M,C)}}function x(y,_,M,P){P<0&&y.x===1&&(a[_]=y.x-1),M.x===0&&M.z===0&&(a[_]=P/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},gl=class s extends vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Sc=new F,wc=new F,Kh=new F,Ac=new zi,xl=class extends Re{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Ys*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Ac;if(x.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Ac.getNormal(Kh),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let _=(y+1)%3,M=u[y],P=u[_],T=Ac[h[y]],S=Ac[h[_]],L=`${M}_${P}`,v=`${P}_${M}`;v in f&&f[v]?(Kh.dot(f[v].normal)<=r&&(d.push(T.x,T.y,T.z),d.push(S.x,S.y,S.z)),f[v]=null):L in f||(f[L]={index0:c[y],index1:c[_],normal:Kh.clone()})}}for(let m in f)if(f[m]){let{index0:x,index1:g}=f[m];Sc.fromBufferAttribute(o,x),wc.fromBufferAttribute(o,g),d.push(Sc.x,Sc.y,Sc.z),d.push(wc.x,wc.y,wc.z)}this.setAttribute("position",new ie(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Wi=class extends Qs{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Qs().fromJSON(i))}return this}},_1={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=w0(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=S1(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)u=s[m],f=s[m+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return oo(r,a,e,o,l,d,0),a}};function w0(s,t,e,n,i){let r,a;if(i===D1(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Vp(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Vp(r,s[r],s[r+1],a);return a&&rh(a,a.next)&&(lo(a),a=a.next),a}function tr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(rh(e,e.next)||en(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(s,t,e,n,i,r,a){if(!s)return;!a&&r&&C1(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?v1(s,n,i,r):y1(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),lo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=M1(tr(s),t,e),oo(s,t,e,n,i,r,2)):a===2&&b1(s,t,e,n,i,r):oo(tr(s),t,e,n,i,r,1);break}}}function y1(s){let t=s.prev,e=s,n=s.next;if(en(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=i>r?i>a?i:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Nr(i,o,r,l,a,c,m.x,m.y)&&en(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function v1(s,t,e,n){let i=s.prev,r=s,a=s.next;if(en(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=cf(d,m,t,e,n),y=cf(x,g,t,e,n),_=s.prevZ,M=s.nextZ;for(;_&&_.z>=p&&M&&M.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Nr(o,h,l,u,c,f,_.x,_.y)&&en(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&Nr(o,h,l,u,c,f,M.x,M.y)&&en(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Nr(o,h,l,u,c,f,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&Nr(o,h,l,u,c,f,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function M1(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!rh(i,r)&&A0(i,n,n.next,r)&&co(i,r)&&co(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),lo(n),lo(n.next),n=s=r),n=n.next}while(n!==s);return tr(n)}function b1(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&L1(a,o)){let l=T0(a,o);a=tr(a,a.next),l=tr(l,l.next),oo(a,t,e,n,i,r,0),oo(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function S1(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=w0(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(P1(c));for(i.sort(w1),r=0;r<i.length;r++)e=A1(i[r],e);return e}function w1(s,t){return s.x-t.x}function A1(s,t){let e=T1(s,t);if(!e)return t;let n=T0(e,s);return tr(n,n.next),tr(e,e.next)}function T1(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Nr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),co(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&E1(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function E1(s,t){return en(s.prev,s,t.prev)<0&&en(t.next,s,s.next)<0}function C1(s,t,e,n){let i=s;do i.z===0&&(i.z=cf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,R1(i)}function R1(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function cf(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function P1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Nr(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function L1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!I1(s,t)&&(co(s,t)&&co(t,s)&&U1(s,t)&&(en(s.prev,s,t.prev)||en(s,t.prev,t))||rh(s,t)&&en(s.prev,s,s.next)>0&&en(t.prev,t,t.next)>0)}function en(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function rh(s,t){return s.x===t.x&&s.y===t.y}function A0(s,t,e,n){let i=Ec(en(s,t,e)),r=Ec(en(s,t,n)),a=Ec(en(e,n,s)),o=Ec(en(e,n,t));return!!(i!==r&&a!==o||i===0&&Tc(s,e,t)||r===0&&Tc(s,n,t)||a===0&&Tc(e,s,n)||o===0&&Tc(e,t,n))}function Tc(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ec(s){return s>0?1:s<0?-1:0}function I1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&A0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function co(s,t){return en(s.prev,s,s.next)<0?en(s,t,s.next)>=0&&en(s,s.prev,t)>=0:en(s,t,s.prev)<0||en(s,s.next,t)<0}function U1(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function T0(s,t){let e=new lf(s.i,s.x,s.y),n=new lf(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vp(s,t,e,n){let i=new lf(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lf(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function D1(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var bi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Gp(t),Hp(n,t);let a=t.length;e.forEach(Gp);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Hp(n,e[l]);let o=_1.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Hp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var _l=class s extends Re{constructor(t=new Wi([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ie(i,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:N1,_,M=!1,P,T,S,L;p&&(_=p.getSpacedPoints(h),M=!0,f=!1,P=p.computeFrenetFrames(h,!1),T=new F,S=new F,L=new F),f||(g=0,d=0,m=0,x=0);let v=o.extractPoints(c),w=v.shape,C=v.holes;if(!bi.isClockWise(w)){w=w.reverse();for(let N=0,St=C.length;N<St;N++){let H=C[N];bi.isClockWise(H)&&(C[N]=H.reverse())}}let z=bi.triangulateShape(w,C),U=w;for(let N=0,St=C.length;N<St;N++){let H=C[N];w=w.concat(H)}function O(N,St,H){return St||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(St,H)}let $=w.length,ht=z.length;function xt(N,St,H){let st,nt,ut,dt=N.x-St.x,E=N.y-St.y,A=H.x-N.x,j=H.y-N.y,gt=dt*dt+E*E,lt=dt*j-E*A;if(Math.abs(lt)>Number.EPSILON){let pt=Math.sqrt(gt),It=Math.sqrt(A*A+j*j),Pt=St.x-E/pt,zt=St.y+dt/pt,qt=H.x-j/It,le=H.y+A/It,Tt=((qt-Pt)*j-(le-zt)*A)/(dt*j-E*A);st=Pt+dt*Tt-N.x,nt=zt+E*Tt-N.y;let ge=st*st+nt*nt;if(ge<=2)return new Rt(st,nt);ut=Math.sqrt(ge/2)}else{let pt=!1;dt>Number.EPSILON?A>Number.EPSILON&&(pt=!0):dt<-Number.EPSILON?A<-Number.EPSILON&&(pt=!0):Math.sign(E)===Math.sign(j)&&(pt=!0),pt?(st=-E,nt=dt,ut=Math.sqrt(gt)):(st=dt,nt=E,ut=Math.sqrt(gt/2))}return new Rt(st/ut,nt/ut)}let Q=[];for(let N=0,St=U.length,H=St-1,st=N+1;N<St;N++,H++,st++)H===St&&(H=0),st===St&&(st=0),Q[N]=xt(U[N],U[H],U[st]);let et=[],Y,tt=Q.concat();for(let N=0,St=C.length;N<St;N++){let H=C[N];Y=[];for(let st=0,nt=H.length,ut=nt-1,dt=st+1;st<nt;st++,ut++,dt++)ut===nt&&(ut=0),dt===nt&&(dt=0),Y[st]=xt(H[st],H[ut],H[dt]);et.push(Y),tt=tt.concat(Y)}for(let N=0;N<g;N++){let St=N/g,H=d*Math.cos(St*Math.PI/2),st=m*Math.sin(St*Math.PI/2)+x;for(let nt=0,ut=U.length;nt<ut;nt++){let dt=O(U[nt],Q[nt],st);W(dt.x,dt.y,-H)}for(let nt=0,ut=C.length;nt<ut;nt++){let dt=C[nt];Y=et[nt];for(let E=0,A=dt.length;E<A;E++){let j=O(dt[E],Y[E],st);W(j.x,j.y,-H)}}}let k=m+x;for(let N=0;N<$;N++){let St=f?O(w[N],tt[N],k):w[N];M?(S.copy(P.normals[0]).multiplyScalar(St.x),T.copy(P.binormals[0]).multiplyScalar(St.y),L.copy(_[0]).add(S).add(T),W(L.x,L.y,L.z)):W(St.x,St.y,0)}for(let N=1;N<=h;N++)for(let St=0;St<$;St++){let H=f?O(w[St],tt[St],k):w[St];M?(S.copy(P.normals[N]).multiplyScalar(H.x),T.copy(P.binormals[N]).multiplyScalar(H.y),L.copy(_[N]).add(S).add(T),W(L.x,L.y,L.z)):W(H.x,H.y,u/h*N)}for(let N=g-1;N>=0;N--){let St=N/g,H=d*Math.cos(St*Math.PI/2),st=m*Math.sin(St*Math.PI/2)+x;for(let nt=0,ut=U.length;nt<ut;nt++){let dt=O(U[nt],Q[nt],st);W(dt.x,dt.y,u+H)}for(let nt=0,ut=C.length;nt<ut;nt++){let dt=C[nt];Y=et[nt];for(let E=0,A=dt.length;E<A;E++){let j=O(dt[E],Y[E],st);M?W(j.x,j.y+_[h-1].y,_[h-1].x+H):W(j.x,j.y,u+H)}}}ot(),Mt();function ot(){let N=i.length/3;if(f){let St=0,H=$*St;for(let st=0;st<ht;st++){let nt=z[st];Z(nt[2]+H,nt[1]+H,nt[0]+H)}St=h+g*2,H=$*St;for(let st=0;st<ht;st++){let nt=z[st];Z(nt[0]+H,nt[1]+H,nt[2]+H)}}else{for(let St=0;St<ht;St++){let H=z[St];Z(H[2],H[1],H[0])}for(let St=0;St<ht;St++){let H=z[St];Z(H[0]+$*h,H[1]+$*h,H[2]+$*h)}}n.addGroup(N,i.length/3-N,0)}function Mt(){let N=i.length/3,St=0;Et(U,St),St+=U.length;for(let H=0,st=C.length;H<st;H++){let nt=C[H];Et(nt,St),St+=nt.length}n.addGroup(N,i.length/3-N,1)}function Et(N,St){let H=N.length;for(;--H>=0;){let st=H,nt=H-1;nt<0&&(nt=N.length-1);for(let ut=0,dt=h+g*2;ut<dt;ut++){let E=$*ut,A=$*(ut+1),j=St+st+E,gt=St+nt+E,lt=St+nt+A,pt=St+st+A;Ct(j,gt,lt,pt)}}}function W(N,St,H){l.push(N),l.push(St),l.push(H)}function Z(N,St,H){At(N),At(St),At(H);let st=i.length/3,nt=y.generateTopUV(n,i,st-3,st-2,st-1);Ft(nt[0]),Ft(nt[1]),Ft(nt[2])}function Ct(N,St,H,st){At(N),At(St),At(st),At(St),At(H),At(st);let nt=i.length/3,ut=y.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);Ft(ut[0]),Ft(ut[1]),Ft(ut[3]),Ft(ut[1]),Ft(ut[2]),Ft(ut[3])}function At(N){i.push(l[N*3+0]),i.push(l[N*3+1]),i.push(l[N*3+2])}function Ft(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return F1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ul[i.type]().fromJSON(i)),new s(n,t.options)}},N1={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Rt(r,a),new Rt(o,l),new Rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Rt(a,1-l),new Rt(c,1-u),new Rt(f,1-m),new Rt(x,1-p)]:[new Rt(o,1-l),new Rt(h,1-u),new Rt(d,1-m),new Rt(g,1-p)]}};function F1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yl=class s extends vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ho=class s extends vs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},vl=class s extends Re{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new F,m=new Rt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,_=y,M=y+n+1,P=y+n+2,T=y+1;o.push(_,M,T),o.push(M,P,T)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ml=class s extends Re{constructor(t=new Wi([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ie(i,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(a,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;bi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];bi.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=bi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],_=y[0]+u,M=y[1]+u,P=y[2]+u;n.push(_,M,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O1(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function O1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var uo=class s extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){let T=P/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+M,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],M=h[p][y],P=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&d.push(_,M,T),(p!==n-1||l<Math.PI)&&d.push(M,P,T)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bl=class s extends vs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Sl=class s extends Re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new F,u=new F,f=new F;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,y=(i+1)*d+m;a.push(x,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},wl=class s extends Re{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new F,f=new F,d=new F,m=new F,x=new F,g=new F,p=new F;for(let _=0;_<=n;++_){let M=_/n*r*Math.PI*2;y(M,r,a,t,d),y(M+.01,r,a,t,m),g.subVectors(m,d),p.addVectors(m,d),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let P=0;P<=i;++P){let T=P/i*Math.PI*2,S=-e*Math.cos(T),L=e*Math.sin(T);u.x=d.x+(S*p.x+L*x.x),u.y=d.y+(S*p.y+L*x.y),u.z=d.z+(S*p.z+L*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(P/i)}}for(let _=1;_<=n;_++)for(let M=1;M<=i;M++){let P=(i+1)*(_-1)+(M-1),T=(i+1)*_+(M-1),S=(i+1)*_+M,L=(i+1)*(_-1)+M;o.push(P,T,L),o.push(T,S,L)}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2));function y(_,M,P,T,S){let L=Math.cos(_),v=Math.sin(_),w=P/M*_,C=Math.cos(w);S.x=T*(2+C)*.5*L,S.y=T*(2+C)*v*.5,S.z=T*Math.sin(w)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Al=class s extends Re{constructor(t=new so(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Rt,h=new F,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),p()}function g(_){h=t.getPointAt(_/e,h);let M=a.normals[_],P=a.binormals[_];for(let T=0;T<=i;T++){let S=T/i*Math.PI*2,L=Math.sin(S),v=-Math.cos(S);l.x=v*M.x+L*P.x,l.y=v*M.y+L*P.y,l.z=v*M.z+L*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let M=1;M<=i;M++){let P=(i+1)*(_-1)+(M-1),T=(i+1)*_+(M-1),S=(i+1)*_+M,L=(i+1)*(_-1)+M;m.push(P,T,L),m.push(T,S,L)}}function y(){for(let _=0;_<=e;_++)for(let M=0;M<=i;M++)c.x=_/e,c.y=M/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ul[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Tl=class extends Re{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new F,r=new F;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let m=f,x=f+d;m<x;m+=3)for(let g=0;g<3;g++){let p=o.getX(m+g),y=o.getX(m+(g+1)%3);i.fromBufferAttribute(a,p),r.fromBufferAttribute(a,y),Wp(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Wp(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ie(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Wp(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var qp=Object.freeze({__proto__:null,BoxGeometry:Yi,CapsuleGeometry:dl,CircleGeometry:pl,ConeGeometry:ml,CylinderGeometry:$r,DodecahedronGeometry:gl,EdgesGeometry:xl,ExtrudeGeometry:_l,IcosahedronGeometry:yl,LatheGeometry:ao,OctahedronGeometry:ho,PlaneGeometry:Za,PolyhedronGeometry:vs,RingGeometry:vl,ShapeGeometry:Ml,SphereGeometry:uo,TetrahedronGeometry:bl,TorusGeometry:Sl,TorusKnotGeometry:wl,TubeGeometry:Al,WireframeGeometry:Tl}),El=class extends An{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $t(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},Cl=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ms=class extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rl=class extends Ms{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Pl=class extends An{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $t(16777215),this.specular=new $t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ll=class extends An{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new $t(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Il=class extends An{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Ul=class extends An{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dl=class extends An{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new $t(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ss,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nl=class extends In{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function qs(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function E0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function C0(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function hf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function md(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function z1(s,t,e,n,i=30){let r=s.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let m=c.times[d]*i;if(!(m<e||m>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=qs(u,c.times.constructor),c.values=qs(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function B1(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(p){return p.name===o.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=o.times.length-1,x;if(r<=o.times[0]){let p=h,y=u-h;x=o.values.slice(p,y)}else if(r>=o.times[m]){let p=m*u+h,y=p+u-h;x=o.values.slice(p,y)}else{let p=o.createInterpolant(),y=h,_=u-h;p.evaluate(r),x=p.resultBuffer.slice(y,_)}l==="quaternion"&&new zn().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let p=0;p<g;++p){let y=p*d+f;if(l==="quaternion")zn.multiplyQuaternionsFlat(c.values,y,x,0,c.values,y);else{let _=d-f*2;for(let M=0;M<_;++M)c.values[y+M]-=x[M]}}}return s.blendMode=ld,s}var k1={convertArray:qs,isTypedArray:E0,getKeyframeOrder:C0,sortedArray:hf,flattenJSON:md,subclip:z1,makeClipAdditive:B1},er=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fl=class extends er{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hs,endingEnd:Hs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ws:r=t,o=2*e-n;break;case Oa:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ws:a=t,l=2*n-e;break;case Oa:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,M=d*g-d*x;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+y*a[c+P]+_*a[l+P]+M*a[u+P];return r}},fo=class extends er{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ol=class extends er{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case kc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&E0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===kc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Fa;var Zi=class extends ei{};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Na;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends ei{};po.prototype.ValueTypeName="color";var nr=class extends ei{};nr.prototype.ValueTypeName="number";var zl=class extends er{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},bs=class extends ei{InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.DefaultInterpolation=Fa;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends ei{};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Na;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends ei{};ir.prototype.ValueTypeName="vector";var sr=class{constructor(t,e=-1,n,i=nh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=jn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(G1(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(ei.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=C0(l);l=hf(l,1,h),c=hf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new nr(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];md(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new nr(".morphTargetInfluence["+x+"]",g,p))}l=d.length*a}else{let d=".bones["+e[u].name+"]";n(ir,d+".position",f,"pos",i),n(bs,d+".quaternion",f,"rot",i),n(ir,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function V1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nr;case"vector":case"vector2":case"vector3":case"vector4":return ir;case"color":return po;case"quaternion":return bs;case"bool":case"boolean":return Zi;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function G1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=V1(s.type);if(s.times===void 0){let e=[],n=[];md(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Bi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},mo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},R0=new mo,Bn=class{constructor(t){this.manager=t!==void 0?t:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},uf=class extends Error{constructor(t,e){super(t),this.response=e}},xi=class extends Bn{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Bi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Di[t]!==void 0){Di[t].push({onLoad:e,onProgress:n,onError:i});return}Di[t]=[],Di[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Di[t],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:M})=>{if(_)p.close();else{x+=M.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,S=h.length;T<S;T++){let L=h[T];L.onProgress&&L.onProgress(P)}p.enqueue(M),y()}})}}});return new Response(g)}else throw new uf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Bi.add(t,c);let h=Di[t];delete Di[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Di[t];if(h===void 0)throw this.manager.itemError(t),c;delete Di[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},ff=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new xi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=sr.parse(t[n]);e.push(i)}return e}},df=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=[],o=new Zr,l=new xi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=dn),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){a[m]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+x]),a[m].format=f.format,a[m].width=f.width,a[m].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=dn),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}},rr=class extends Bn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Bi.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=Ga("img");function l(){h(),Bi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}},pf=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=new Js;r.colorSpace=xn;let a=new rr(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},mf=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Hi,o=new xi(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:On,a.wrapT=c.wrapT!==void 0?c.wrapT:On,a.magFilter=c.magFilter!==void 0?c.magFilter:dn,a.minFilter=c.minFilter!==void 0?c.minFilter:dn,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0?a.colorSpace=c.colorSpace:c.encoding!==void 0&&(a.encoding=c.encoding),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=gs),c.mipmapCount===1&&(a.minFilter=dn),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,i),a}},gf=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=new _n,a=new rr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ai=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Bl=class extends Ai{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jh=new ve,Xp=new F,Yp=new F,go=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xp),Yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yp),e.updateMatrixWorld(),jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xf=class extends go{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=kr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},kl=class extends Ai{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new xf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Zp=new ve,ba=new F,Qh=new F,_f=class extends go{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ba.setFromMatrixPosition(t.matrixWorld),n.position.copy(ba),Qh.copy(n.position),Qh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qh),n.updateMatrixWorld(),i.makeTranslation(-ba.x,-ba.y,-ba.z),Zp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zp)}},Kr=class extends Ai{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yf=class extends go{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Ai{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new yf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Vl=class extends Ai{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Gl=class extends Ai{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Hl=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new F)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*i),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*i),e.addScaledVector(a[5],2*.429043*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Wl=class extends Ai{constructor(t=new Hl,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},ql=class s extends Bn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,a=new xi(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=s.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let a=t.uniforms[r];switch(i.uniforms[r]={},a.type){case"t":i.uniforms[r].value=n(a.value);break;case"c":i.uniforms[r].value=new $t().setHex(a.value);break;case"v2":i.uniforms[r].value=new Rt().fromArray(a.value);break;case"v3":i.uniforms[r].value=new F().fromArray(a.value);break;case"v4":i.uniforms[r].value=new Xe().fromArray(a.value);break;case"m3":i.uniforms[r].value=new Ce().fromArray(a.value);break;case"m4":i.uniforms[r].value=new ve().fromArray(a.value);break;default:i.uniforms[r].value=a.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new Rt().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}static createMaterialFromType(t){let e={ShadowMaterial:El,SpriteMaterial:ja,RawShaderMaterial:Cl,ShaderMaterial:ai,PointsMaterial:to,MeshPhysicalMaterial:Rl,MeshStandardMaterial:Ms,MeshPhongMaterial:Pl,MeshToonMaterial:Ll,MeshNormalMaterial:Il,MeshLambertMaterial:Ul,MeshDepthMaterial:$a,MeshDistanceMaterial:Ka,MeshBasicMaterial:ri,MeshMatcapMaterial:Dl,LineDashedMaterial:Nl,LineBasicMaterial:In,Material:An};return new e[t]}},xo=class{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Xl=class extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Yl=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new xi(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(d,m){if(e[m]!==void 0)return e[m];let g=d.interleavedBuffers[m],p=r(d,g.buffer),y=Ir(g.type,p),_=new Yr(y,g.stride);return _.uuid=g.uuid,e[m]=_,_}function r(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let a=t.isInstancedBufferGeometry?new Xl:new Re,o=t.data.index;if(o!==void 0){let d=Ir(o.type,o.array);a.setIndex(new ke(d,1))}let l=t.data.attributes;for(let d in l){let m=l[d],x;if(m.isInterleavedBufferAttribute){let g=i(t.data,m.data);x=new js(g,m.itemSize,m.offset,m.normalized)}else{let g=Ir(m.type,m.array),p=m.isInstancedBufferAttribute?ys:ke;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),a.setAttribute(d,x)}let c=t.data.morphAttributes;if(c)for(let d in c){let m=c[d],x=[];for(let g=0,p=m.length;g<p;g++){let y=m[g],_;if(y.isInterleavedBufferAttribute){let M=i(t.data,y.data);_=new js(M,y.itemSize,y.offset,y.normalized)}else{let M=Ir(y.type,y.array);_=new ke(M,y.itemSize,y.normalized)}y.name!==void 0&&(_.name=y.name),x.push(_)}a.morphAttributes[d]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let x=u[d];a.addGroup(x.start,x.count,x.materialIndex)}let f=t.data.boundingSphere;if(f!==void 0){let d=new F;f.center!==void 0&&d.fromArray(f.center),a.boundingSphere=new wn(d,f.radius)}return t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},vf=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=this.path===""?xo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new xi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?xo.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new xi(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o=JSON.parse(a),l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new Wi().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new nl().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Yl;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in qp?o=qp[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new ql;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=sr.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function a(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Ir(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new mo(e);r=new rr(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new Hi(p.data,p.width,p.height)))}i[u.uuid]=new Oi(d)}else{let d=o(u.url);i[u.uuid]=new Oi(d)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Ir(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new rr(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=await r(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new Hi(m.data,m.width,m.height)))}n[l.uuid]=new Oi(h)}else{let h=await r(l.url);n[l.uuid]=new Oi(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new Js,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Hi:h=new _n,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,H1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Jp),h.wrapT=n(o.wrap[1],Jp)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.encoding!==void 0&&(h.encoding=o.encoding),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,$p)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,$p)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new _s,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new $t(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new jc(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Kc(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity);break;case"PerspectiveCamera":a=new pn(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new qr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new Vl(t.color,t.intensity);break;case"DirectionalLight":a=new jr(t.color,t.intensity);break;case"PointLight":a=new Kr(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new Gl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new kl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":a=new Bl(t.color,t.groundColor,t.intensity);break;case"LightProbe":a=new Wl().fromJSON(t);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new el(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new De(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let f=t.count,d=t.instanceMatrix,m=t.instanceColor;a=new il(h,u,f),a.instanceMatrix=new ys(new Float32Array(d.array),16),m!==void 0&&(a.instanceColor=new ys(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new sl(t.maxGeometryCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._visibility=t.visibility,a._active=t.active,a._bounds=t.bounds.map(x=>{let g=new Ln;g.min.fromArray(x.boxMin),g.max.fromArray(x.boxMax);let p=new wn;return p.radius=x.sphereRadius,p.center.fromArray(x.sphereCenter),{boxInitialized:x.boxInitialized,box:g,sphereInitialized:x.sphereInitialized,sphere:p}}),a._maxGeometryCount=t.maxGeometryCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._geometryCount=t.geometryCount,a._matricesTexture=c(t.matricesTexture.uuid);break;case"LOD":a=new tl;break;case"Line":a=new wi(o(t.geometry),l(t.material));break;case"LineLoop":a=new rl(o(t.geometry),l(t.material));break;case"LineSegments":a=new oi(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new al(o(t.geometry),l(t.material));break;case"Sprite":a=new Qc(l(t.material));break;case"Group":a=new us;break;case"Bone":a=new Qa;break;default:a=new Ge}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.up!==void 0&&a.up.fromArray(t.up),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let m=f[d];a.animations.push(r[m])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate);let f=t.levels;for(let d=0;d<f.length;d++){let m=f[d],x=a.getObjectByProperty("uuid",m.object);x!==void 0&&a.addLevel(x,m.distance,m.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}},H1={UVMapping:th,CubeReflectionMapping:Xi,CubeRefractionMapping:ms,EquirectangularReflectionMapping:La,EquirectangularRefractionMapping:Ia,CubeUVReflectionMapping:Qr},Jp={RepeatWrapping:Ua,ClampToEdgeWrapping:On,MirroredRepeatWrapping:Da},$p={NearestFilter:fn,NearestMipmapNearestFilter:Hc,NearestMipmapLinearFilter:wa,LinearFilter:dn,LinearMipmapNearestFilter:ed,LinearMipmapLinearFilter:gs},Mf=class extends Bn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Bi.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Bi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Bi.add(t,l),r.manager.itemStart(t)}},Cc,_o=class{static getContext(){return Cc===void 0&&(Cc=new(window.AudioContext||window.webkitAudioContext)),Cc}static setContext(t){Cc=t}},bf=class extends Bn{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new xi(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0);_o.getContext().decodeAudioData(c,function(u){e(u)}).catch(o)}catch(c){o(c)}},n,i);function o(l){i?i(l):console.error(l),r.manager.itemError(t)}}},Kp=new ve,jp=new ve,Ns=new ve,Sf=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new pn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new pn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Ns.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(Ys*e.fov*.5)/e.zoom,o,l;jp.elements[12]=-i,Kp.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,Ns.elements[0]=2*e.near/(l-o),Ns.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Ns),o=-a*e.aspect-r,l=a*e.aspect-r,Ns.elements[0]=2*e.near/(l-o),Ns.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Ns)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(jp),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Kp)}},Zl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Qp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Qp(){return(typeof performance>"u"?Date:performance).now()}var Fs=new F,tm=new zn,W1=new F,Os=new F,wf=class extends Ge{constructor(){super(),this.type="AudioListener",this.context=_o.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Zl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Fs,tm,W1),Os.set(0,0,-1).applyQuaternion(tm),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Fs.x,i),e.positionY.linearRampToValueAtTime(Fs.y,i),e.positionZ.linearRampToValueAtTime(Fs.z,i),e.forwardX.linearRampToValueAtTime(Os.x,i),e.forwardY.linearRampToValueAtTime(Os.y,i),e.forwardZ.linearRampToValueAtTime(Os.z,i),e.upX.linearRampToValueAtTime(n.x,i),e.upY.linearRampToValueAtTime(n.y,i),e.upZ.linearRampToValueAtTime(n.z,i)}else e.setPosition(Fs.x,Fs.y,Fs.z),e.setOrientation(Os.x,Os.y,Os.z,n.x,n.y,n.z)}},Jl=class extends Ge{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){if(this.detune=t,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}},zs=new F,em=new zn,q1=new F,Bs=new F,Af=class extends Jl{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(zs,em,q1),Bs.set(0,0,1).applyQuaternion(em);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(zs.x,n),e.positionY.linearRampToValueAtTime(zs.y,n),e.positionZ.linearRampToValueAtTime(zs.z,n),e.orientationX.linearRampToValueAtTime(Bs.x,n),e.orientationY.linearRampToValueAtTime(Bs.y,n),e.orientationZ.linearRampToValueAtTime(Bs.z,n)}else e.setPosition(zs.x,zs.y,zs.z),e.setOrientation(Bs.x,Bs.y,Bs.z)}},Tf=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},$l=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){zn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let a=this._workIndex*r;zn.multiplyQuaternionsFlat(t,a,t,e,t,n),zn.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*i}}},gd="\\[\\]\\.:\\/",X1=new RegExp("["+gd+"]","g"),xd="[^"+gd+"]",Y1="[^"+gd.replace("\\.","")+"]",Z1=/((?:WC+[\/:])*)/.source.replace("WC",xd),J1=/(WCOD+)?/.source.replace("WCOD",Y1),$1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),K1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),j1=new RegExp("^"+Z1+J1+$1+K1+"$"),Q1=["material","materials","bones","map"],Ef=class{constructor(t,e,n){let i=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X1,"")}static parseTrackName(t){let e=j1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Q1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Ef;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cf=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=jn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=e[d];if(m===void 0){m=l++,e[d]=m,t.push(f);for(let x=0,g=a;x!==g;++x)r[x].push(new We(f,n[x],i[x]))}else if(m<c){o=t[m];let x=--c,g=t[x];e[g.uuid]=m,t[m]=g,e[d]=x,t[x]=f;for(let p=0,y=a;p!==y;++p){let _=r[p],M=_[x],P=_[m];_[m]=M,P===void 0&&(P=new We(f,n[p],i[p])),_[x]=P}}else t[m]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,m=i;d!==m;++d){let x=n[d],g=x[u],p=x[h];x[h]=g,x[u]=p}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],m=--a,x=t[m];e[d.uuid]=u,t[u]=d,e[x.uuid]=f,t[f]=x,t.pop();for(let g=0,p=i;g!==p;++g){let y=n[g],_=y[f],M=y[m];y[u]=_,y[f]=M,y.pop()}}else{let f=--a,d=t[f];f>0&&(e[d.uuid]=u),t[u]=d,t.pop();for(let m=0,x=i;m!==x;++m){let g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){let m=l[f];u[f]=new We(m,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=t[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Kl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Hs,endingEnd:Hs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Qm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ld:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case nh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,a=n===t0;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===jm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Ws,i.endingEnd=Ws):(t?i.endingStart=this.zeroSlopeAtStart?Ws:Hs:i.endingStart=Oa,e?i.endingEnd=this.zeroSlopeAtEnd?Ws:Hs:i.endingEnd=Oa)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},tb=new Float32Array(1),Rf=class extends gi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;m=new $l(We.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new fo(new Float32Array(2),new Float32Array(2),1,tb),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,a=typeof t=="string"?sr.findByName(i,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=nh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Kl(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?sr.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Pf=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},eb=0,Lf=class extends gi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:eb++}),this.name="",this.usage=Va,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}},If=class extends Yr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Uf=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Df=class{constructor(t,e,n=0,i=1/0){this.ray=new xs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Nf(t,this,n,e),n.sort(nm),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Nf(t[i],this,n,e);return n.sort(nm),n}};function nm(s,t){return s.distance-t.distance}function Nf(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)Nf(i[r],t,e,!0)}}var Ff=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(an(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Of=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},im=new Rt,zf=class{constructor(t=new Rt(1/0,1/0),e=new Rt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=im.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,im).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},sm=new F,Rc=new F,Bf=class{constructor(t=new F,e=new F){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){sm.subVectors(t,this.start),Rc.subVectors(this.end,this.start);let n=Rc.dot(Rc),r=Rc.dot(sm)/n;return e&&(r=an(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},rm=new F,kf=class extends Ge{constructor(t,e){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new Re,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new ie(i,3));let r=new In({fog:!1,toneMapped:!1});this.cone=new oi(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),rm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(rm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ls=new F,Pc=new ve,tu=new ve,Vf=class extends oi{constructor(t){let e=P0(t),n=new Re,i=[],r=[],a=new $t(0,0,1),o=new $t(0,1,0);for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(a.r,a.g,a.b),r.push(o.r,o.g,o.b))}n.setAttribute("position",new ie(i,3)),n.setAttribute("color",new ie(r,3));let l=new In({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");tu.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Pc.multiplyMatrices(tu,o.matrixWorld),ls.setFromMatrixPosition(Pc),i.setXYZ(a,ls.x,ls.y,ls.z),Pc.multiplyMatrices(tu,o.parent.matrixWorld),ls.setFromMatrixPosition(Pc),i.setXYZ(a+1,ls.x,ls.y,ls.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}};function P0(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push.apply(t,P0(s.children[e]));return t}var Gf=class extends De{constructor(t,e,n){let i=new uo(e,4,2),r=new ri({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},nb=new F,am=new $t,om=new $t,Hf=class extends Ge{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new ho(e);i.rotateY(Math.PI*.5),this.material=new ri({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new ke(a,3)),this.add(new De(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");am.copy(this.light.color),om.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?am:om;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(nb.setFromMatrixPosition(this.light.matrixWorld).negate())}},Wf=class extends oi{constructor(t=10,e=10,n=4473924,i=8947848){n=new $t(n),i=new $t(i);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,m=-o;f<=e;f++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Re;h.setAttribute("position",new ie(l,3)),h.setAttribute("color",new ie(c,3));let u=new In({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},qf=class extends oi{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new $t(r),a=new $t(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,m=Math.cos(f)*t;o.push(0,0,0),o.push(d,0,m);let x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:a,d=t-t/n*u;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d;o.push(g,0,p),l.push(f.r,f.g,f.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d,o.push(g,0,p),l.push(f.r,f.g,f.b)}}let c=new Re;c.setAttribute("position",new ie(o,3)),c.setAttribute("color",new ie(l,3));let h=new In({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},cm=new F,Lc=new F,lm=new F,Xf=class extends Ge{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new Re;i.setAttribute("position",new ie([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new In({fog:!1,toneMapped:!1});this.lightPlane=new wi(i,r),this.add(this.lightPlane),i=new Re,i.setAttribute("position",new ie([0,0,0,0,0,1],3)),this.targetLine=new wi(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),cm.setFromMatrixPosition(this.light.matrixWorld),Lc.setFromMatrixPosition(this.light.target.matrixWorld),lm.subVectors(Lc,cm),this.lightPlane.lookAt(Lc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Lc),this.targetLine.scale.z=lm.length()}},Ic=new F,rn=new Wr,Yf=class extends oi{constructor(t){let e=new Re,n=new In({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(m,x){l(m),l(x)}function l(m){i.push(0,0,0),r.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(i.length/3-1)}e.setAttribute("position",new ie(i,3)),e.setAttribute("color",new ie(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new $t(16755200),h=new $t(16711680),u=new $t(43775),f=new $t(16777215),d=new $t(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,r){let o=this.geometry.getAttribute("color");o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0}update(){let t=this.geometry,e=this.pointMap,n=1,i=1;rn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),un("c",e,t,rn,0,0,-1),un("t",e,t,rn,0,0,1),un("n1",e,t,rn,-n,-i,-1),un("n2",e,t,rn,n,-i,-1),un("n3",e,t,rn,-n,i,-1),un("n4",e,t,rn,n,i,-1),un("f1",e,t,rn,-n,-i,1),un("f2",e,t,rn,n,-i,1),un("f3",e,t,rn,-n,i,1),un("f4",e,t,rn,n,i,1),un("u1",e,t,rn,n*.7,i*1.1,-1),un("u2",e,t,rn,-n*.7,i*1.1,-1),un("u3",e,t,rn,0,i*2,-1),un("cf1",e,t,rn,-n,0,1),un("cf2",e,t,rn,n,0,1),un("cf3",e,t,rn,0,-i,1),un("cf4",e,t,rn,0,i,1),un("cn1",e,t,rn,-n,0,-1),un("cn2",e,t,rn,n,0,-1),un("cn3",e,t,rn,0,-i,-1),un("cn4",e,t,rn,0,i,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function un(s,t,e,n,i,r,a){Ic.set(i,r,a).unproject(n);let o=t[s];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Ic.x,Ic.y,Ic.z)}}var Uc=new Ln,Zf=class extends oi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Re;r.setIndex(new ke(n,1)),r.setAttribute("position",new ke(i,3)),super(r,new In({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Uc.setFromObject(this.object),Uc.isEmpty())return;let e=Uc.min,n=Uc.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Jf=class extends oi{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Re;r.setIndex(new ke(n,1)),r.setAttribute("position",new ie(i,3)),super(r,new In({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},$f=class extends wi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Re;a.setAttribute("position",new ie(r,3)),a.computeBoundingSphere(),super(a,new In({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Re;l.setAttribute("position",new ie(o,3)),l.computeBoundingSphere(),this.add(new De(l,new ri({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},hm=new F,Dc,eu,Kf=class extends Ge{constructor(t=new F(0,0,1),e=new F(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Dc===void 0&&(Dc=new Re,Dc.setAttribute("position",new ie([0,0,0,0,1,0],3)),eu=new $r(0,.5,1,5,1),eu.translate(0,-.5,0)),this.position.copy(e),this.line=new wi(Dc,new In({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new De(eu,new ri({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{hm.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(hm,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},jf=class extends oi{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Re;i.setAttribute("position",new ie(e,3)),i.setAttribute("color",new ie(n,3));let r=new In({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new $t,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Qf=class{constructor(){this.type="ShapePath",this.color=new $t,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Qs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let y=[];for(let _=0,M=p.length;_<M;_++){let P=p[_],T=new Wi;T.curves=P.curves,y.push(T)}return y}function n(p,y){let _=y.length,M=!1;for(let P=_-1,T=0;T<_;P=T++){let S=y[P],L=y[T],v=L.x-S.x,w=L.y-S.y;if(Math.abs(w)>Number.EPSILON){if(w<0&&(S=y[T],v=-v,L=y[P],w=-w),p.y<S.y||p.y>L.y)continue;if(p.y===S.y){if(p.x===S.x)return!0}else{let C=w*(p.x-S.x)-v*(p.y-S.y);if(C===0)return!0;if(C<0)continue;M=!M}}else{if(p.y!==S.y)continue;if(L.x<=p.x&&p.x<=S.x||S.x<=p.x&&p.x<=L.x)return!0}}return M}let i=bi.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,l,c=[];if(r.length===1)return o=r[0],l=new Wi,l.curves=o.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;let u=[],f=[],d=[],m=0,x;f[m]=void 0,d[m]=[];for(let p=0,y=r.length;p<y;p++)o=r[p],x=o.getPoints(),a=i(x),a=t?!a:a,a?(!h&&f[m]&&m++,f[m]={s:new Wi,p:x},f[m].s.curves=o.curves,h&&m++,d[m]=[]):d[m].push({h:o,p:x[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,y=0;for(let _=0,M=f.length;_<M;_++)u[_]=[];for(let _=0,M=f.length;_<M;_++){let P=d[_];for(let T=0;T<P.length;T++){let S=P[T],L=!0;for(let v=0;v<f.length;v++)n(S.p,f[v].p)&&(_!==v&&y++,L?(L=!1,u[v].push(S)):p=!0);L&&u[_].push(S)}}y>0&&p===!1&&(d=u)}let g;for(let p=0,y=f.length;p<y;p++){l=f[p].s,c.push(l),g=d[p];for(let _=0,M=g.length;_<M;_++)l.holes.push(g[_].h)}return c}};var ah=class extends _s{constructor(t=null){super();let e=new Yi;e.deleteAttribute("uv");let n=new Ms({side:Pn}),i=new Ms,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let a=new Kr(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new De(e,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new De(e,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new De(e,i);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new De(e,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new De(e,i);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new De(e,i);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new De(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let m=new De(e,ea(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let x=new De(e,ea(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let g=new De(e,ea(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let p=new De(e,ea(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new De(e,ea(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let _=new De(e,ea(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ea(s){let t=new ri;return t.color.setScalar(s),t}var oh=class s{constructor(){this.left=this.bottom=1/0,this.right=this.top=-1/0}include(t,e){this.left=Math.min(this.left,t),this.right=Math.max(this.right,t),this.bottom=Math.min(this.bottom,e),this.top=Math.max(this.top,e)}get centerX(){return(this.left+this.right)/2}get centerY(){return(this.bottom+this.top)/2}viewHeight(t,e){let n=this.right-this.left,i=this.top-this.bottom,r=Math.min(t,e)*.79;return Math.max(e*Math.sqrt(n*i)/r,n*e/(.91*t),i/.88)}includeGeometry(t,e,n){let i=t.matrixWorldInverse.clone().multiply(n),r=t.position.clone();for(let a=0;a<e.length;a+=3)r.fromArray(e,a).applyMatrix4(i),this.include(r.x/-r.z,r.y/-r.z)}static fromMeshes(t,e){let n=new s;for(let i of e)i.updateWorldMatrix(!0,!1),n.includeGeometry(t,i.geometry.attributes.position.array,i.matrixWorld);return n}fitCamera(t,e,n,i=1){let r=this.viewHeight(e,n)/i,a=n/r;t.zoom=2*Math.tan(t.fov*Math.PI/360)/r,t.setViewOffset(e,n,this.centerX*a,-this.centerY*a,e,n)}},Ti=!0;function L0(s,t,e,n){let i=H=>e.querySelector(H),r=(H,st)=>H+Math.random()*(st-H),a=(H,st,nt)=>Math.max(st,Math.min(nt,H)),l=matchMedia("(pointer: coarse)").matches,c=null,h=null,u=null;n.addEventListener("abort",()=>{c&&(c.onstatechange=null,c.close().catch(()=>{}))},{once:!0});function f(){if(c){if(c.state!=="running")try{c.resume()}catch{}return}let H=window.AudioContext||window.webkitAudioContext;if(!H)return;try{c=new H}catch{c=null;return}c.onstatechange=()=>Ct();let st=c.createDynamicsCompressor();st.threshold.value=-16,st.ratio.value=4,st.attack.value=.002,st.release.value=.12,h=c.createGain(),h.gain.value=Ti?.9:0,h.connect(st),st.connect(c.destination);let nt=Math.floor(c.sampleRate*2);u=c.createBuffer(1,nt,c.sampleRate);let ut=u.getChannelData(0);for(let dt=0;dt<nt;dt++)ut[dt]=Math.random()*2-1}let d=()=>c&&Ti&&c.state==="running",m=50,x=0;function g(){let H=c.currentTime;return m=Math.min(50,m+(H-x)*140),x=H,m<1?!1:(m-=1,!0)}function p(H,st,nt,ut,dt,E,A,j){if(!g())return;let gt=j||.0015,lt=c.createBufferSource();lt.buffer=u;let pt=c.createBiquadFilter();pt.type=nt,pt.frequency.setValueAtTime(ut,H),dt&&pt.frequency.exponentialRampToValueAtTime(dt,H+gt+st),pt.Q.value=E;let It=c.createGain();It.gain.setValueAtTime(1e-4,H),It.gain.exponentialRampToValueAtTime(Math.max(2e-4,A),H+gt),It.gain.exponentialRampToValueAtTime(1e-4,H+gt+st),lt.connect(pt),pt.connect(It),It.connect(h),lt.start(H,Math.random()*1.3,gt+st+.05)}function y(H,st,nt,ut,dt,E,A){if(!g())return;let j=A||.004,gt=c.createOscillator();gt.type=nt,gt.frequency.setValueAtTime(ut,H),gt.frequency.exponentialRampToValueAtTime(dt,H+j+st);let lt=c.createGain();lt.gain.setValueAtTime(1e-4,H),lt.gain.exponentialRampToValueAtTime(E,H+j),lt.gain.exponentialRampToValueAtTime(1e-4,H+j+st),gt.connect(lt),lt.connect(h),gt.start(H),gt.stop(H+j+st+.05)}function _(){d()&&p(c.currentTime+.001,r(.003,.009),"bandpass",r(3200,7800)*1.18,0,1,r(.05,.13))}function M(H){if(!d())return;let st=c.currentTime+.002,nt=2+Math.round(H*3+Math.random()*2),ut=st;for(let dt=0;dt<nt;dt++)p(ut,r(.006,.02),"bandpass",r(2600,5600)*1.18,0,r(.8,1.8),r(.25,.55)*H),ut+=r(.003,.014);p(st,.03,"bandpass",1100*1.18,0,1.4,.25*H)}function P(H){if(!d())return;let st=c.currentTime+.002;for(let nt=0;nt<H;nt++){let ut=st+nt*r(.012,.03);p(ut,.045,"bandpass",r(1300,2e3)*1.18,0,2.2,.6),p(ut,.01,"highpass",5e3*1.18,0,.7,.45);let dt=ut+.004,E=4+(Math.random()*3|0);for(let A=0;A<E;A++)p(dt,r(.005,.015),"bandpass",r(3e3,7e3)*1.18,0,1.2,r(.15,.35)),dt+=r(.004,.012);p(ut,.07,"lowpass",420,0,.7,.22)}}function T(H){if(!d())return;let st=c.currentTime+.002;p(st,.06,"bandpass",1500*1.18,0,1.6,.55*H),p(st,.02,"highpass",4200*1.18,0,.7,.4*H);let nt=st+.006;for(let ut=0;ut<9;ut++)p(nt,r(.004,.014),"bandpass",r(2400,7200)*1.18,0,1.1,r(.12,.32)*H),nt+=r(.005,.018);p(st,.09,"lowpass",380,180,.8,.25*H,.004)}function S(H){if(!d())return;let st=c.currentTime+.002;p(st,.012,"bandpass",r(2600,4200)*1.18,0,1.3,.22*H),p(st,.03,"lowpass",900,0,.8,.12*H)}function L(H){if(!d())return;let st=c.currentTime+.002;p(st,r(.1,.16),"lowpass",r(450,620),190,.8,.32*H,.008),y(st,.09,"sine",r(120,145),75,.12*H,.006)}function v(H){if(!d())return;let st=c.currentTime+.002,nt=4+(Math.random()*6|0),ut=st;for(let dt=0;dt<nt;dt++)p(ut,r(.002,.007),"highpass",r(2500,6500),0,.7,r(.025,.07)*H),ut+=r(.004,.025);p(st,r(.05,.09),"bandpass",r(2800,4200),0,.6,.035*H,.01)}function w(H){if(!d())return;let st=c.currentTime+.002;p(st,.11,"lowpass",1600,260,1.1,.42*H,.003),p(st+.005,.05,"bandpass",r(600,900),0,2.2,.25*H);let nt=2+(Math.random()*4|0);for(let ut=0;ut<nt;ut++)y(st+r(.01,.12),r(.02,.045),"sine",r(260,480),r(700,1400),.05*H,.003)}let C=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,V=typeof navigator.vibrate=="function"||C,z=i("#hap"),U=0,O=-1e9,$=!0;try{localStorage.getItem("ayi-squish-hap")==="off"&&($=!1)}catch{}function ht(){for(let H of s.values())if(H.touch)return!0;return performance.now()-O<250}function xt(H,st){if(!$||!ht()||navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;let nt=performance.now();if(!(nt<U)){if(typeof navigator.vibrate=="function"){let ut=H==="burst"?[40,30,70]:H==="juice"?[18,24,34]:H==="crush"?[26,40,18]:Math.round(15+9*a(st,0,1));U=nt+(Array.isArray(ut)?ut.reduce((dt,E)=>dt+E,0):ut)+45;try{navigator.vibrate(ut)}catch{}}else if(C&&z){U=nt+70;try{z.click()}catch{}}}}let Q=0,et=0,Y=0,tt=0,k=0,ot=0;function Mt(H){let st=performance.now();Q+=H.cracks,et+=H.crush,Q&&st-Y>55&&(M(Math.min(1.4,.55+Q*.22)),Q=0,Y=st),et&&st-tt>70&&(T(Math.min(1.5,.8+et*.3)),et=0,tt=st),H.crush?xt("crush"):H.cracks&&xt("crack",(H.cracks-1)/3),H.land>.05&&S(H.land),H.ticks&&st-k>30&&(_(),k=st),H.squish>0&&st-ot>110&&(L(Math.min(1,H.squish)),ot=st),H.cracks=H.crush=H.land=H.ticks=H.squish=0}function Et(){if(!d())return;let H=c.currentTime+.002;y(H,.08,"sine",560,840,.06,.006)}let W=i("#soundBtn"),Z=()=>c&&c.state==="running";function Ct(){let H=Ti&&!Z();W.title=Ti?"关闭声音":"开启声音",W.setAttribute("aria-label",W.title),W.classList.toggle("wake",H),W.setAttribute("aria-pressed",Ti?"true":"false")}let At=!1;function Ft(){if(Ti){if(f(),c&&!At)try{let H=c.createBuffer(1,1,22050),st=c.createBufferSource();st.buffer=H,st.connect(c.destination),st.start(0),At=!0}catch{}Ct()}}for(let H of["pointerup","touchend","click","keydown"])e.addEventListener(H,Ft,{capture:!0,passive:!0,signal:n});W.addEventListener("click",()=>{Ti=!Ti,Ti?Ft():t(),h&&(h.gain.value=Ti?.9:0),Ct()}),Ct();let N=i("#hapBtn");function St(){N.title=$?"关闭震动":"开启震动",N.setAttribute("aria-label",N.title),N.setAttribute("aria-pressed",String($))}return l&&V&&(N.hidden=!1,St()),N.addEventListener("click",()=>{$=!$;try{localStorage.setItem("ayi-squish-hap",$?"on":"off")}catch{}if(St(),$&&typeof navigator.vibrate=="function")try{navigator.vibrate(20)}catch{}}),{unlock:Ft,pick:Et,snap:P,crush:T,splash:w,squish:L,crinkle:v,vibrate:xt,flush:Mt,touchEnded(){O=performance.now()},output(){return d()?{context:c,output:h}:null}}}function ib(s){return{r:.2,p:0,depth:0,excess:0,integrity:1,squish:0,c:new s.Vector3,cp:new s.Vector3,contact:new s.Vector3,dir:new s.Vector3(0,0,-1),vel:new s.Vector3}}function I0({THREE:s,camera:t,canvas:e,fingers:n,getModel:i,soft:r,feedback:a,nextId:o,root:l,signal:c,wake:h}){let{clamp:u}=s.MathUtils,f=l.querySelector("#rings"),d=new s.Raycaster,m=new s.Vector2,x=new s.Vector3;function g(S,L){let v=e.getBoundingClientRect();S.sx=L.clientX-v.left,S.sy=L.clientY-v.top,S.nx=S.sx/v.width*2-1,S.ny=-(S.sy/v.height)*2+1;let w=L.width||0,C=L.height||0;S.area=w*C,S.penPressure=L.pointerType==="pen"?L.pressure:0}function p(S){return m.set(S.nx,S.ny),d.setFromCamera(m,t),d.ray}function y(S,L){let v=Object.assign(ib(s),{pid:o(),sx:0,sy:0,area:0,hold:0,boost:0});L?[v.nx,v.ny]=L:g(v,S);let w=p(v),C=i();if(C===r){if(!r.beginPointer(v,d))return null}else{let V=C.hit(d);if(!V)return null;v.tableBody=V.body,v.sqx=V.point.x,v.sqy=V.point.y,v.sqTop=V.point.z,v.c.copy(V.point),v.dir.copy(w.direction)}return v.cp.copy(v.c),v.area0=v.area,v.ring=document.createElement("div"),v.ring.className="ring",f.appendChild(v.ring),v}function _(S){let L=n.get(S);L&&(L.touch&&a.touchEnded(),L.ring?.remove(),n.delete(S),h())}function M(S){for(let L of n.values()){L.cp.copy(L.c);let v=p(L);if(L.tableBody){L.hold+=S;let C=u(L.hold/.88,0,1);L.p=Math.max(C*C*(3-2*C),L.penPressure||0);let V=(L.sqTop-v.origin.z)/v.direction.z;L.sqx=v.origin.x+v.direction.x*V,L.sqy=v.origin.y+v.direction.y*V,L.depth=L.p*.16,L.c.set(L.sqx,L.sqy,L.sqTop-L.depth)}else r.advancePointer(L,v,S);L.vel.copy(L.c).sub(L.cp).divideScalar(Math.max(S,.001));let w=.75+L.p*.55;L.ring.style.transform="translate("+L.sx.toFixed(1)+"px,"+L.sy.toFixed(1)+"px) scale("+w.toFixed(3)+")",L.ring.style.opacity=(.25+.45*L.p).toFixed(2)}}e.addEventListener("pointerdown",S=>{if(a.unlock(),n.size>=6||S.pointerType==="mouse"&&S.button!==0)return;let L=y(S);if(L){L.touch=S.pointerType==="touch";try{e.setPointerCapture(S.pointerId)}catch{}n.set(S.pointerId,L),h()}}),e.addEventListener("pointermove",S=>{let L=n.get(S.pointerId);L&&g(L,S)});for(let S of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(S,L=>_(L.pointerId));e.addEventListener("contextmenu",S=>S.preventDefault());let P=-99;e.addEventListener("keydown",S=>{if(S.key===" "||S.key==="Enter"){if(S.preventDefault(),S.repeat||n.has(P))return;a.unlock();let L=i();L===r?r.keyboardPoint(x):x.set(0,0,L.surfaceZ(0,0)),x.project(t);let v=x.x,w=x.y,C=y(null,[v,w]);if(!C)return;let V=e.getBoundingClientRect();C.sx=(v+1)/2*V.width,C.sy=(1-w)/2*V.height,n.set(P,C),h()}}),e.addEventListener("keyup",S=>{(S.key===" "||S.key==="Enter")&&_(P)}),e.addEventListener("blur",()=>_(P));function T(){for(let S of n.keys())_(S)}return window.addEventListener("blur",T,{signal:c}),{update:M,clear:T}}var _d=class{constructor(t=21){this.size=t,this.extent=1.34,this.step=2*this.extent/(this.size-1);let e=this.size**2;this.dent=new Float32Array(e),this.plastic=new Float32Array(e),this.velocity=new Float32Array(e),this.load=new Float32Array(e),this.dx=new Float32Array(e),this.dy=new Float32Array(e)}bind(t,e){let n=Math.min(this.size-1.001,Math.max(0,(t+this.extent)/this.step)),i=Math.min(this.size-1.001,Math.max(0,(e+this.extent)/this.step));return{i:Math.floor(i)*this.size+Math.floor(n),x:n%1,y:i%1}}read(t,e){let n=e.i+this.size,i=t[e.i]+e.x*(t[e.i+1]-t[e.i]);return i+e.y*(t[n]+e.x*(t[n+1]-t[n])-i)}press(t,e,n,i){let r=.69*i,a=this.size,o=Math.max(1,Math.floor((t-r+this.extent)/this.step)),l=Math.min(a-2,Math.ceil((t+r+this.extent)/this.step)),c=Math.max(1,Math.floor((e-r+this.extent)/this.step)),h=Math.min(a-2,Math.ceil((e+r+this.extent)/this.step));for(let u=c;u<=h;u++)for(let f=o;f<=l;f++){let d=f*this.step-this.extent-t,m=u*this.step-this.extent-e,x=Math.max(0,1-(d*d+m*m)/(r*r)),g=u*a+f;this.load[g]=Math.min(1,this.load[g]+n*x*x)}}advance(t){let e=this.size,n=this.dent,i=this.velocity,r=this.plastic,a=!1;for(let o=1;o<e-1;o++)for(let l=1;l<e-1;l++){let c=o*e+l,h=this.load[c],u=Math.max(r[c],.045*h+.114*Math.max(0,h-.21)),f=(n[c-e]+n[c+e]+n[c-1]+n[c+1])*.25;i[c]+=t*(330*(u-n[c])+47*(f-n[c])-32*i[c]),h>.12&&n[c]>r[c]+.019&&(r[c]+=t*12*(n[c]-r[c]-.019)),Math.abs(i[c])>12e-5&&(a=!0)}for(let o=0;o<n.length;o++)n[o]=Math.max(0,n[o]+t*i[o]);return a}gradients(){let t=this.size,e=this.dent,n=.5/this.step;for(let i=t+1;i<e.length-t-1;i++)this.dx[i]=(e[i+1]-e[i-1])*n,this.dy[i]=(e[i+t]-e[i-t])*n}},ws={constrainEdges(s,t,e,n,i,r){for(let a=0;a<e.length;a++){let o=3*t[2*a],l=3*t[2*a+1],c=s[l]-s[o],h=s[l+1]-s[o+1],u=s[l+2]-s[o+2],f=Math.sqrt(c*c+h*h+u*u);if(f<1e-9)continue;let d=f-e[a],m=e[a]*.02;if(r&&Math.abs(d)>m){let g=e[a]+(d-Math.sign(d)*m)*.15;e[a]=Math.max(n[a]*.3,Math.min(n[a]*3.5,g)),d=f-e[a]}let x=-d/(2+i)/f;s[o]-=c*x,s[o+1]-=h*x,s[o+2]-=u*x,s[l]+=c*x,s[l+1]+=h*x,s[l+2]+=u*x}},conserveVolume(s,t,e,n,i){e.fill(0);let r=0;for(let l=0;l<t.length;l+=3){let c=3*t[l],h=3*t[l+1],u=3*t[l+2],f=s[c],d=s[c+1],m=s[c+2],x=s[h],g=s[h+1],p=s[h+2],y=s[u],_=s[u+1],M=s[u+2],P=g*M-p*_,T=p*y-x*M,S=x*_-g*y;r+=f*P+d*T+m*S,e[c]+=P,e[c+1]+=T,e[c+2]+=S,e[h]+=_*m-M*d,e[h+1]+=M*f-y*m,e[h+2]+=y*d-_*f,e[u]+=d*p-m*g,e[u+1]+=m*x-f*p,e[u+2]+=f*g-d*x}let a=0;for(let l=0;l<e.length;l+=3){let c=i?i[l/3]:1;a+=c*(e[l]**2+e[l+1]**2+e[l+2]**2)}let o=(n-r/6)/(a/36+1e-9)/6;for(let l=0;l<s.length;l+=3){let c=i?o*i[l/3]:o;s[l]+=c*e[l],s[l+1]+=c*e[l+1],s[l+2]+=c*e[l+2]}},matchClay(s,t,e,n){for(let i=0;i<s.length;i+=3){if(s[i]+=(t[i]-s[i])*e,s[i+1]+=(t[i+1]-s[i+1])*e,s[i+2]+=(t[i+2]-s[i+2])*e,!n)continue;let r=s[i]-t[i],a=s[i+1]-t[i+1],o=s[i+2]-t[i+2],l=Math.sqrt(r*r+a*a+o*o);if(l>.008){let c=.15*(l-.008)/l;t[i]+=r*c,t[i+1]+=a*c,t[i+2]+=o*c}}},fitShell(s,t,e,n){let i=t.verts,r=t.rq,a=0,o=0,l=0;for(let c of i){let h=c*3;a+=s[h],o+=s[h+1],l+=s[h+2]}a/=i.length,o/=i.length,l/=i.length,e.fill(0);for(let c=0;c<i.length;c++){let h=i[c]*3,u=s[h]-a,f=s[h+1]-o,d=s[h+2]-l;for(let m=0;m<3;m++){let x=r[3*c+m],g=3*m;e[g]+=u*x,e[g+1]+=f*x,e[g+2]+=d*x}}this.extractRotation(e,t.q,2),n&&(t.c[0]=a,t.c[1]=o,t.c[2]=l)},extractRotation(s,t,e){for(let n=0;n<e;n++){let i=t[0],r=t[1],a=t[2],o=t[3],l=1-2*(r*r+a*a),c=2*(i*r+o*a),h=2*(i*a-o*r),u=2*(i*r-o*a),f=1-2*(i*i+a*a),d=2*(r*a+o*i),m=2*(i*a+o*r),x=2*(r*a-o*i),g=1-2*(i*i+r*r),p=c*s[2]-h*s[1]+(f*s[5]-d*s[4])+(x*s[8]-g*s[7]),y=h*s[0]-l*s[2]+(d*s[3]-u*s[5])+(g*s[6]-m*s[8]),_=l*s[1]-c*s[0]+(u*s[4]-f*s[3])+(m*s[7]-x*s[6]),M=Math.abs(l*s[0]+c*s[1]+h*s[2]+u*s[3]+f*s[4]+d*s[5]+m*s[6]+x*s[7]+g*s[8])+1e-9;p/=M,y/=M,_/=M;let P=Math.hypot(p,y,_);if(P<1e-9)break;let T=Math.sin(P/2)/P,S=Math.cos(P/2),L=p*T,v=y*T,w=_*T,C=S*i+L*o+v*a-w*r,V=S*r-L*a+v*o+w*i,z=S*a+L*r-v*i+w*o,U=S*o-L*i-v*r-w*a,O=Math.hypot(C,V,z,U);t[0]=C/O,t[1]=V/O,t[2]=z/O,t[3]=U/O}},rotationMatrix(s,t){let e=s[0],n=s[1],i=s[2],r=s[3];t[0]=1-2*(n*n+i*i),t[1]=2*(e*n+r*i),t[2]=2*(e*i-r*n),t[3]=2*(e*n-r*i),t[4]=1-2*(e*e+i*i),t[5]=2*(n*i+r*e),t[6]=2*(e*i+r*n),t[7]=2*(n*i-r*e),t[8]=1-2*(e*e+n*n)}};function sb(s){let t=(1+Math.sqrt(5))/2,e=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(i=>{let r=Math.hypot(i[0],i[1],i[2]);return[i[0]/r,i[1]/r,i[2]/r]}),n=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let i=0;i<s;i++){let r=new Map,a=[],o=(l,c)=>{let h=l<c?l*65536+c:c*65536+l,u=r.get(h);if(u!==void 0)return u;let f=e[l],d=e[c],m=f[0]+d[0],x=f[1]+d[1],g=f[2]+d[2],p=Math.hypot(m,x,g);return e.push([m/p,x/p,g/p]),u=e.length-1,r.set(h,u),u};for(let[l,c,h]of n){let u=o(l,c),f=o(c,h),d=o(h,l);a.push([l,u,d],[c,f,u],[h,d,f],[u,f,d])}n=a}return{v:e,f:n}}function rb(s,t){let{clamp:e}=s.MathUtils,n=t.v.length,i=t.f.length,r=Uint16Array.from(t.f.flat()),a=new Float32Array(3*n),o=new Float32Array(3*n),l=new Float32Array(3*n),c=new Float32Array(3*n),h=new Float32Array(n),u=new Float32Array(n),f=new Map,d=Array.from({length:n},()=>[]),m=(C,V)=>C<V?C*n+V:V*n+C;for(let C=0;C<n;C++){let[V,z,U]=t.v[C];if(t.pitch){let O=.5+V/(3*t.pitch);h[C]=U<-.18?.002+.003*O:O,u[C]=.5+z/(2*t.pitch)}else h[C]=.5+Math.atan2(V,U)/(2*Math.PI),u[C]=.5+Math.asin(e(z,-1,1))/Math.PI}let x=[];for(let C=0;C<i;C++)for(let V=0;V<3;V++){let z=r[3*C+V],U=r[3*C+(V+1)%3],O=m(z,U),$=f.get(O);d[z].push(C),$?$[1]=C:(f.set(O,[C,-1]),x.push(Math.min(z,U),Math.max(z,U)))}let g=Uint16Array.from(x),p=g.length/2,y=new Float32Array(p),_=new Uint32Array(n+1),M=new Uint16Array(2*p);for(let C of g)_[C+1]++;for(let C=0;C<n;C++)_[C+1]+=_[C];let P=_.slice(0,n);for(let C=0;C<p;C++){let V=g[2*C],z=g[2*C+1];M[P[V]++]=z,M[P[z]++]=V}function T(C,V){for(let z=0;z<n;z++){let U=_[z],O=_[z+1],$=O-U,ht=0,xt=0,Q=0;for(let Y=U;Y<O;Y++){let tt=M[Y]*3;ht+=C[tt],xt+=C[tt+1],Q+=C[tt+2]}let et=z*3;c[et]=C[et]+(ht/$-C[et])*V,c[et+1]=C[et+1]+(xt/$-C[et+1])*V,c[et+2]=C[et+2]+(Q/$-C[et+2])*V}C.set(c)}let S=(C,V)=>f.get(m(C,V)),L=(C,V,z)=>{let U=S(V,z);return U[0]===C?U[1]:U[0]};function v(C){let V=0;for(let z=0;z<i;z++){let U=r[3*z]*3,O=r[3*z+1]*3,$=r[3*z+2]*3;V+=C[U]*(C[O+1]*C[$+2]-C[O+2]*C[$+1])+C[U+1]*(C[O+2]*C[$]-C[O]*C[$+2])+C[U+2]*(C[O]*C[$+1]-C[O+1]*C[$])}return V/6}function w(C){let V=[0,0,0];for(let z=0;z<n;z++){let U=t.v[z];a.set(C.shape?C.shape(...U):U,3*z)}for(let z=0;z<n;z++)V[0]+=a[3*z],V[1]+=a[3*z+1],V[2]+=a[3*z+2];V[0]/=n,V[1]/=n,V[2]/=n;for(let z=0;z<n;z++)o[3*z]=a[3*z]-V[0],o[3*z+1]=a[3*z+1]-V[1],o[3*z+2]=a[3*z+2]-V[2];l.fill(0);for(let z=0;z<i;z++){let U=r[3*z]*3,O=r[3*z+1]*3,$=r[3*z+2]*3,ht=a[O]-a[U],xt=a[O+1]-a[U+1],Q=a[O+2]-a[U+2],et=a[$]-a[U],Y=a[$+1]-a[U+1],tt=a[$+2]-a[U+2],k=xt*tt-Q*Y,ot=Q*et-ht*tt,Mt=ht*Y-xt*et;for(let Et of[U,O,$])l[Et]+=k,l[Et+1]+=ot,l[Et+2]+=Mt}for(let z=0;z<n;z++){let U=Math.hypot(l[3*z],l[3*z+1],l[3*z+2])||1;l[3*z]/=U,l[3*z+1]/=U,l[3*z+2]/=U}C.mold&&C.mold.frontNormals.forEach((z,U)=>l.set(z,3*U));for(let z=0;z<p;z++){let U=g[2*z]*3,O=g[2*z+1]*3;y[z]=Math.hypot(a[O]-a[U],a[O+1]-a[U+1],a[O+2]-a[U+2])}return v(a)}return{mesh:t,original:a,rest:o,normals:l,u:h,v:u,faces:r,edges:g,restLengths:y,vertexFaces:d,edgeFaces:S,otherFace:L,smooth:T,reshape:w}}function ab(s,t){let{clamp:e}=s.MathUtils,n=document.createElement("canvas");n.width=2048,n.height=1024;let i=null;function r(){let p=[[[.12,1.5,.008],[.138,1.455,.037],[.21,1.35,.032],[.4,1.21,.018],[.65,1.04,.021],[.84,.95,.035],[.97,.84,.023],[1.1,.75,.016],[1.48,.5,.015],[1.84,.28,.025],[1.96,.22,.039],[2.05,.16,.022],[2.17,.095,.018],[2.42,.035,.012],[2.57,.018,.001]],[[.39,1.9,.008],[.408,1.86,.039],[.45,1.79,.026],[.67,1.66,.014],[.83,1.56,.017],[.97,1.49,.029],[1.06,1.4,.018],[1.35,1.22,.017],[1.63,1.09,.012],[1.82,1.015,.0015]],[[2.13,.73,.002],[2.16,.69,.01],[2.35,.52,.006],[2.59,.3,.008],[2.8,.122,.014],[2.92,.04,.002]]],y=1024,_=512,M=y/3,P=_/2,T=.5/P,S=new Uint8Array(y*_*4);function L(w,C){let V=C.x-w.x,z=C.y-w.y,U=V*V+z*z,O=Math.max(0,w.z),$=Math.max(0,C.z),ht=Math.max(O,$)+T,xt=Math.max(0,Math.floor((Math.min(w.x,C.x)-ht)*M)),Q=Math.min(y-1,Math.ceil((Math.max(w.x,C.x)+ht)*M)),et=Math.max(0,Math.floor((Math.min(w.y,C.y)-ht)*P)),Y=Math.min(_-1,Math.ceil((Math.max(w.y,C.y)+ht)*P));for(let tt=et;tt<=Y;tt++)for(let k=xt;k<=Q;k++){let ot=(k+.5)/M-w.x,Mt=(tt+.5)/P-w.y,Et=e((ot*V+Mt*z)/U,0,1),W=O+($-O)*Et,Z=Math.hypot(ot-Et*V,Mt-Et*z);if(Z>=W+T)continue;let Ct=4*((_-1-tt)*y+k),At=Math.sqrt(Math.max(0,W*W-Z*Z))/.042;S[Ct]=Math.max(S[Ct],Math.round(255*Math.min(1,At))),S[Ct+3]=Math.max(S[Ct+3],Math.round(255*e(.5+(W-Z)*P,0,1)))}}for(let w of p){let C=new s.CatmullRomCurve3(w.map(([z,U,O])=>new s.Vector3(z,U,O))),V=C.getSpacedPoints(Math.ceil(C.getLength()*110));for(let z=1;z<V.length;z++)L(V[z-1],V[z])}let v=new s.DataTexture(S,y,_,s.RGBAFormat);return v.generateMipmaps=!0,v.minFilter=s.LinearMipmapLinearFilter,v.magFilter=s.LinearFilter,v.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy()),v.needsUpdate=!0,v}let a=new s.CanvasTexture(n);a.colorSpace=s.SRGBColorSpace,a.wrapS=s.RepeatWrapping,a.anisotropy=4;let o=`float hash3(vec3 p){p=fract(p*0.3183099+0.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vnoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);
return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}`,l=new s.MeshPhysicalMaterial({map:a,roughness:.5,clearcoat:.35,clearcoatRoughness:.45,sheen:.35,sheenRoughness:.7,sheenColor:new s.Color("#ffffff"),side:s.DoubleSide,envMapIntensity:.55}),c={uEdge:{value:new s.Vector3(.97,.95,.94)},uEdgeAmt:{value:1},uSpeck:{value:.55},uGrain:{value:1},uDrizzleColor:{value:new s.Color("#A79A3E")}};l.onBeforeCompile=p=>{Object.assign(p.uniforms,c),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float whiten;
attribute vec3 rest;
attribute float tint;
varying float vWhiten;
varying vec3 vRest;
varying float vTint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWhiten=whiten;vRest=rest;vTint=tint;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vWhiten;
varying vec3 vRest;
varying float vTint;
uniform vec3 uEdge;
uniform vec3 uDrizzleColor;
uniform float uEdgeAmt;
uniform float uSpeck;
uniform float uGrain;
`+o).replace("#include <map_fragment>",`#include <map_fragment>
      float mo=vnoise(vRest*4.5)*0.6+vnoise(vRest*11.0)*0.4;
      diffuseColor.rgb*=mix(0.9,1.07,mo)*(1.0+vTint);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,0.96,0.97),smoothstep(0.8,0.9,vnoise(vRest*95.0))*uSpeck);
      diffuseColor.rgb*=1.0-smoothstep(0.84,0.93,vnoise(vRest*70.0+7.3))*0.18*uGrain;
      #ifdef USE_BUMPMAP
        float cocoaGrain=vnoise(vRest*218.0);
        float grainDetail=1.0-smoothstep(0.95,2.5,length(fwidth(vRest))*170.0);
        diffuseColor.rgb*=1.0+(cocoaGrain-0.5)*0.48*grainDetail;
        vec4 icing=texture2D(bumpMap,vBumpMapUv);
        float glaze=icing.a*(1.0-smoothstep(0.52,0.76,vWhiten));
        float contact=texture2D(bumpMap,vBumpMapUv+vec2(-0.0015,0.0025)).a;
        diffuseColor.rgb*=1.0-0.18*contact*(1.0-glaze);
        diffuseColor.rgb=mix(diffuseColor.rgb,uDrizzleColor*(0.80+0.20*smoothstep(0.03,0.68,icing.r)),glaze);
      #endif
      float emb=step(0.999,vWhiten),ww=vWhiten-emb;
      diffuseColor.rgb=mix(diffuseColor.rgb,uEdge,clamp((ww+emb*0.3)*uEdgeAmt,0.0,1.0));
      // 压碎后嵌在黏土上的蜡发白，布满细碎的裂纹
      float cr1=1.0-smoothstep(0.0,0.05,abs(vnoise(vRest*15.0)-0.5));
      float cr2=1.0-smoothstep(0.0,0.045,abs(vnoise(vRest*29.0+3.1)-0.5));
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*0.7,emb*max(cr1,cr2*0.75));`).replace("#include <opaque_fragment>",`
      #ifdef USE_BUMPMAP
        vec2 cells=vBumpMapUv*vec2(3.0,2.0);
        float crease=min(min(abs(cells.x-1.0),abs(cells.x-2.0)),abs(cells.y-1.0));
        float cavity=1.0-smoothstep(0.004,0.09,crease);
        outgoingLight*=1.0-0.36*cavity*(1.0-0.6*glaze);
        outgoingLight+=uDrizzleColor*glaze*(0.13+0.10*cavity);
      #endif
      #include <opaque_fragment>`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      #ifdef USE_BUMPMAP
        roughnessFactor=mix(roughnessFactor,0.24,glaze);
      #endif`).replace("#include <normal_fragment_maps>",`
      #ifdef USE_BUMPMAP
        vec2 footprint=vec2(length(dFdx(vViewPosition)),length(dFdy(vViewPosition)));
        normal=perturbNormalArb(-vViewPosition,normal,glaze*dHdxy_fwd()/max(footprint,vec2(0.00001)),faceDirection);
      #else
        #include <normal_fragment_maps>
      #endif`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
      #if defined(USE_CLEARCOAT) && defined(USE_BUMPMAP)
        clearcoatNormal=normalize(mix(clearcoatNormal,normal,glaze));
      #endif`)};let h=new s.MeshPhysicalMaterial({color:"#EC6A86",roughness:.66,clearcoat:.06,clearcoatRoughness:.6,sheen:.55,sheenColor:new s.Color("#FFC4D2"),sheenRoughness:.55,envMapIntensity:.7}),u={uJuiceCol:{value:new s.Color("#C8141F")},uPowder:{value:.25},uPistachio:{value:0}},f=`float pastryStrands(vec2 p,float seed){
  vec3 cell=vec3(floor(p),seed);vec2 q=fract(p)-0.5;
  q-=0.30*(vec2(hash3(cell),hash3(cell+6.4))-0.5);
  float a=6.28318*hash3(cell+2.7),co=cos(a),si=sin(a);
  q=vec2(co*q.x+si*q.y,-si*q.x+co*q.y);
  q.y-=0.8*q.x*q.x*(hash3(cell+8.1)-0.5);
  float len=mix(0.16,0.36,hash3(cell+1.2));
  float d=length(vec2(max(abs(q.x)-len,0.0),q.y));
  return 1.0-smoothstep(0.033,0.033+max(fwidth(d),0.018),d);
}`;h.onBeforeCompile=p=>{Object.assign(p.uniforms,u),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rest;
attribute float juice;
varying vec3 vRest;
varying float vJuice;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=rest;vJuice=juice;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest;
varying float vJuice;
uniform vec3 uJuiceCol;
uniform float uPowder;
uniform float uPistachio;
`+o+f).replace("#include <map_fragment>",`#include <map_fragment>
      float mo=vnoise(vRest*3.2)*0.55+vnoise(vRest*9.0)*0.3+vnoise(vRest*40.0)*0.15;
      diffuseColor.rgb*=mix(0.9,1.08,mo);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,0.93,0.95),smoothstep(0.83,0.92,vnoise(vRest*120.0))*uPowder);
      if(uPistachio>0.5){
        float nut=vnoise(vRest*36.0);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.10,0.16,0.035),0.65*smoothstep(0.64,0.86,nut));
        vec2 p=(vRest.xy+vRest.z*vec2(0.41,0.23))*11.0;
        float strands=max(pastryStrands(p,2.0),0.78*pastryStrands(p.yx*1.47+3.4,7.0));
        vec3 toasted=mix(vec3(0.50,0.24,0.040),vec3(0.90,0.60,0.17),vnoise(vRest*54.0));
        diffuseColor.rgb=mix(diffuseColor.rgb,toasted,strands*0.92);
      }
      float jw=clamp(vJuice,0.0,1.0)*(0.75+0.25*vnoise(vRest*14.0));
      diffuseColor.rgb=mix(diffuseColor.rgb,uJuiceCol,jw*0.88);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor*=1.0-0.7*clamp(vJuice,0.0,1.0);`)};let d={uBagSize:{value:new s.Vector2(2.4,1.9)}},m=`
float ridgeN(vec3 p){return 1.0-abs(2.0*vnoise(p)-1.0);}
float wrinkle(vec2 q){
  float a=pow(ridgeN(vec3(q.x*0.9+q.y*0.35,q.y*2.2-q.x*0.6,0.0)),5.0);
  float b=pow(ridgeN(vec3(q.x*2.1-q.y*0.8,q.y*1.0+q.x*1.3,3.7)),7.0)*0.55;
  return a+b;}`;function x(p){let y=new s.MeshPhysicalMaterial({color:"#ffffff",map:p,roughness:.16,metalness:0,clearcoat:1,clearcoatRoughness:.1,transparent:!0,depthWrite:!1,side:s.DoubleSide,envMapIntensity:1.6});return y.onBeforeCompile=_=>{Object.assign(_.uniforms,d),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute float lift;
varying float vLift;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLift=lift;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uBagSize;
varying float vLift;
`+o+m).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);diffuseColor.rgb=mix(vec3(1.0),tx.rgb,smoothstep(0.0,0.04,tx.a));float texA=tx.a;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec2 wq=vMapUv*uBagSize;float we=0.006;
        // 真空包装：贴在番茄上的膜被吸得紧紧的，很光、很透，只有很浅的起伏；平躺在桌上那一圈（上下两层压在一起）褶子多、发白
        float flat0=1.0-smoothstep(0.03,0.14,vLift);
        float w0=wrinkle(wq),wgx=(wrinkle(wq+vec2(we,0.0))-w0)/we,wgy=(wrinkle(wq+vec2(0.0,we))-w0)/we;
        normal=normalize(normal+vec3(-wgx,-wgy,0.0)*mix(0.015,0.07,flat0));
        normal=normalize(normal+vec3(vnoise(vec3(wq*0.8,1.0))-0.5,vnoise(vec3(wq*0.8,5.0))-0.5,0.0)*mix(0.06,0.22,flat0));
        float crease=clamp(w0,0.0,1.0);
        // 袋子四边是折过来/封起来的：一圈发白的边
        vec2 bd=min(vMapUv,1.0-vMapUv);float edge=1.0-smoothstep(0.0,0.03,min(bd.x,bd.y));`).replace("#include <opaque_fragment>",`float fr=pow(1.0-clamp(abs(dot(normal,normalize(vViewPosition))),0.0,1.0),2.2);
        // 只有真的反光（高光）才让膜“亮起来”；漫反射的白不算（不然整张膜都是白蒙蒙的）——但膜有厚度，本身带一点雾白
        vec3 sp=totalSpecular+(clearcoatSpecularDirect+clearcoatSpecularIndirect)*material.clearcoat;
        float spk=clamp(dot(sp,vec3(0.3,0.59,0.11))*1.0-0.08,0.0,0.75);
        outgoingLight=mix(outgoingLight,vec3(1.0),max(spk,mix(0.1,0.35,flat0)*(1.0-texA)));   // 贴着番茄的地方几乎不雾；印字和汁的地方不加雾白
        diffuseColor.a=clamp(mix(0.03,0.12,flat0)+fr*mix(0.12,0.28,flat0)+crease*0.08*flat0+edge*0.35+spk+texA*0.92,0.0,0.97);
        #include <opaque_fragment>`)},y}function g(p){let y=n.getContext("2d");y.clearRect(0,0,n.width,n.height),p.draw(y,n.width,n.height),a.needsUpdate=!0;let _=p.shell;l.roughness=_.rough,l.clearcoat=_.coat,l.clearcoatRoughness=_.coatRough,l.sheen=_.sheen??.35,l.envMapIntensity=p.pistachio?.25:.55,l.specularIntensity=p.pistachio?.48:1,p.pistachio&&(i??(i=r()));let M=p.pistachio?i:null;l.bumpMap!==M&&(l.bumpMap=M,l.bumpScale=.012,l.needsUpdate=!0),c.uGrain.value=_.grain??1,c.uEdge.value.set(..._.edge),c.uEdgeAmt.value=_.edgeAmt,c.uSpeck.value=_.speck,h.color.set(p.core),h.sheenColor.set(p.coreSheen),u.uPowder.value=p.coreSpeck??.25,u.uPistachio.value=p.pistachio?1:0,p.juice&&u.uJuiceCol.value.set(p.juice.core)}return{shellMat:l,coreMat:h,makeFilmMat:x,drizzleColor:c.uDrizzleColor.value,bagSize:d.uBagSize.value,noiseGLSL:o,configure:g}}function ob(s,t,e,n,i,r){let{clamp:a,randFloat:o}=s.MathUtils,{mesh:l,original:c,rest:h,normals:u,u:f,v:d,faces:m,edges:x,vertexFaces:g,otherFace:p}=n,y=l.v.length,_=m.length/3,M=x.length/2,P=100,T=.011,S=[],L=[],v=new Map,w=new Int16Array(_),C=new Float32Array(3*y),V=Array.from({length:y},()=>[]),z=null,U=(et,Y)=>et<Y?et*1024+Y:Y*1024+et;function O(et){let Y=new Float32Array(3*et.length);for(let tt=0;tt<3;tt++){for(let k=0;k<et.length;k++){let[ot,Mt,Et]=et[k],W=3*ot,Z=3*Mt,Ct=3*Et,At=(C[Z]+C[Ct])/2,Ft=(C[Z+1]+C[Ct+1])/2,N=(C[Z+2]+C[Ct+2])/2,St=(h[W]-At)*u[W]+(h[W+1]-Ft)*u[W+1]+(h[W+2]-N)*u[W+2];At+=u[W]*St,Ft+=u[W+1]*St,N+=u[W+2]*St,Y[3*k]=C[W]+.75*(At-C[W]),Y[3*k+1]=C[W+1]+.75*(Ft-C[W+1]),Y[3*k+2]=C[W+2]+.75*(N-C[W+2])}for(let k=0;k<et.length;k++){let ot=3*et[k][0];C[ot]=Y[3*k],C[ot+1]=Y[3*k+1],C[ot+2]=Y[3*k+2]}}}function $(){let et=[],Y=[];for(et.push(Math.floor(Math.random()*y));et.length<P;){let W=0,Z=-1;for(let Ct=0;Ct<18;Ct++){let At=Math.floor(Math.random()*y),Ft=1e9;for(let N of et){let St=(c[3*At]-c[3*N])**2+(c[3*At+1]-c[3*N+1])**2+(c[3*At+2]-c[3*N+2])**2;St<Ft&&(Ft=St)}Ft>Z&&(Z=Ft,W=At)}et.push(W)}for(let W=0;W<et.length;W++)Y.push(o(.82,1.2)**2);for(let W=0;W<_;W++){let Z=m[3*W]*3,Ct=m[3*W+1]*3,At=m[3*W+2]*3,Ft=(c[Z]+c[Ct]+c[At])/3,N=(c[Z+1]+c[Ct+1]+c[At+1])/3,St=(c[Z+2]+c[Ct+2]+c[At+2])/3,H=0,st=1e9;for(let nt=0;nt<et.length;nt++){let ut=et[nt]*3,dt=((c[ut]-Ft)**2+(c[ut+1]-N)**2+(c[ut+2]-St)**2)*Y[nt];dt<st&&(st=dt,H=nt)}if(i.mold){let nt=a(Math.floor(Ft/i.mold.pitch+1.5),0,2),ut=N<0?0:1;H+=(ut*3+nt)*et.length}w[W]=H}let tt=new Int32Array(et.length*(i.mold?6:1));for(let W=0;W<_;W++)tt[w[W]]++;let k=new Int32Array(tt.length).fill(-1),ot=0;for(let W=0;W<tt.length;W++)tt[W]>0&&(k[W]=ot++);for(let W=0;W<_;W++)w[W]=k[w[W]];for(let W=0;W<ot;W++)S.push({idx:W,faces:[],crushed:!1,cf:0,bW:0,q:[0,0,0,1],c:[0,0,0],joints:[],dirty:!0,mesh:null});for(let W=0;W<_;W++)S[w[W]].faces.push(W);for(let W=0;W<y;W++)for(let Z of g[W]){let Ct=w[Z];V[W].includes(Ct)||V[W].push(Ct)}let Mt=Array.from({length:y},()=>[]);for(let W=0;W<M;W++){let Z=x[2*W],Ct=x[2*W+1],At=n.edgeFaces(Z,Ct);w[At[0]]!==w[At[1]]&&(Mt[Z].push(Ct),Mt[Ct].push(Z))}if(C.set(h),!i.mold){let W=[];for(let Z=0;Z<y;Z++)V[Z].length===2&&Mt[Z].length===2&&W.push([Z,...Mt[Z]]);O(W)}z=i.twistWrap?new vd(s,h,u,C,m,g,l.v):null;let Et=0;for(let W of S){let Z=new Set,Ct=0;for(let st of W.faces){let nt=m[3*st],ut=m[3*st+1],dt=m[3*st+2];Z.add(nt),Z.add(ut),Z.add(dt);let E=nt*3,A=ut*3,j=dt*3,gt=c[A]-c[E],lt=c[A+1]-c[E+1],pt=c[A+2]-c[E+2],It=c[j]-c[E],Pt=c[j+1]-c[E+1],zt=c[j+2]-c[E+2],qt=lt*zt-pt*Pt,le=pt*It-gt*zt,Tt=gt*Pt-lt*It;Ct+=Math.hypot(qt,le,Tt)/2}W.verts=Int32Array.from(Z);let At=W.verts.length,Ft=0,N=0,St=0;for(let st of W.verts)Ft+=h[3*st],N+=h[3*st+1],St+=h[3*st+2];W.c0=[Ft/At,N/At,St/At],W.rq=new Float32Array(3*At);let H=1e9;for(let st=0;st<At;st++){let nt=W.verts[st];W.rq[3*st]=h[3*nt]-W.c0[0],W.rq[3*st+1]=h[3*nt+1]-W.c0[1],W.rq[3*st+2]=h[3*nt+2]-W.c0[2];let ut=W.rq[3*st]**2+W.rq[3*st+1]**2+W.rq[3*st+2]**2;ut<H&&(H=ut,W.anchor=nt)}W.area0=Ct,Et+=Ct}ht=Et;for(let W=0;W<M;W++){let Z=x[2*W],Ct=x[2*W+1],At=n.edgeFaces(Z,Ct),Ft=w[At[0]],N=w[At[1]];if(Ft===N)continue;let St=U(Ft,N),H=v.get(St);H===void 0&&(H=L.length,v.set(St,H),L.push({a:Math.min(Ft,N),b:Math.max(Ft,N),w:0,anchor:Z,str:o(.75,1.25),dmg:0,cracked:!1,qr:[0,0,0,1],sep0:0}),S[Ft].joints.push(H),S[N].joints.push(H)),L[H].w++,S[Ft].bW++,S[N].bW++}for(let W of S)W.mesh=new s.Mesh(new s.BufferGeometry,e),W.mesh.castShadow=!0,W.mesh.receiveShadow=!0,t.add(W.mesh),Q(W)}let ht=1;function xt(et){let Y=0;for(let tt of et.joints){let k=L[tt],ot=S[k.a===et.idx?k.b:k.a];(k.cracked||ot.crushed)&&(Y+=k.w)}et.cf=et.bW?Y/et.bW:1}function Q(et){let Y=et.idx,tt=[],k=[],ot=[],Mt=[],Et=[],W=[],Z=[],Ct=new Map,At=et.c0,Ft=z?C:h,N=z?.restNormals||u,St=z?.u||f,H=z?.v||d;function st(E){let A=Ct.get(E);if(A)return A;let j=!1,gt=!1;for(let Xt of V[E]){if(Xt===Y)continue;if(S[Xt].crushed){gt=!0;continue}let Qt=L[v.get(U(Y,Xt))];Qt&&Qt.cracked&&(j=!0)}let lt=E*3,pt=N[lt],It=N[lt+1],Pt=N[lt+2],zt=C[lt]-At[0],qt=C[lt+1]-At[1],le=C[lt+2]-At[2],Tt=0,ge=0,Kt=0;if(j){let Xt=-zt,Qt=-qt,Zt=-le,ae=Xt*pt+Qt*It+Zt*Pt;Xt-=pt*ae,Qt-=It*ae,Zt-=Pt*ae;let xe=Math.hypot(Xt,Qt,Zt)||1;Tt=Xt/xe*T,ge=Qt/xe*T,Kt=Zt/xe*T}return A={ox:zt+pt*r+Tt,oy:qt+It*r+ge,oz:le+Pt*r+Kt,ix:zt+pt*.004+Tt,iy:qt+It*.004+ge,iz:le+Pt*.004+Kt,nx:pt,ny:It,nz:Pt,w:j?.5:gt?.32:0,u:St[E],v:H[E],rx:Ft[lt],ry:Ft[lt+1],rz:Ft[lt+2],i:E},Ct.set(E,A),A}let nt=null,ut=(E,A,j,gt,lt,pt,It,Pt,zt,qt)=>{tt.push(E,A,j),k.push(gt,lt,pt),ot.push(It,Pt),Mt.push(zt),Et.push(nt.rx,nt.ry,nt.rz),W.push(nt.i),Z.push(qt)};for(let E of et.faces){let A=m[3*E],j=m[3*E+1],gt=m[3*E+2],lt=st(A),pt=st(j),It=st(gt),Pt=lt.u,zt=pt.u,qt=It.u;Math.max(Pt,zt,qt)-Math.min(Pt,zt,qt)>.5&&(Pt<.5&&(Pt+=1),zt<.5&&(zt+=1),qt<.5&&(qt+=1)),nt=lt,ut(lt.ox,lt.oy,lt.oz,lt.nx,lt.ny,lt.nz,Pt,lt.v,lt.w,1),nt=pt,ut(pt.ox,pt.oy,pt.oz,pt.nx,pt.ny,pt.nz,zt,pt.v,pt.w,1),nt=It,ut(It.ox,It.oy,It.oz,It.nx,It.ny,It.nz,qt,It.v,It.w,1);let le=[[A,j,lt,pt,Pt,zt],[j,gt,pt,It,zt,qt],[gt,A,It,lt,qt,Pt]];for(let[Tt,ge,Kt,Xt,Qt,Zt]of le){let ae=p(E,Tt,ge),xe=w[ae];if(xe===Y||(i.mold||i.twistWrap)&&!et.crushed&&!S[xe].crushed&&!L[v.get(U(Y,xe))].cracked)continue;let Ve=Xt.ox-Kt.ox,Me=Xt.oy-Kt.oy,Ot=Xt.oz-Kt.oz,J=Kt.nx+Xt.nx,Gt=Kt.ny+Xt.ny,Bt=Kt.nz+Xt.nz,K=Me*Bt-Ot*Gt,at=Ot*J-Ve*Bt,ct=Ve*Gt-Me*J,vt=Math.hypot(K,at,ct)||1;K/=vt,at/=vt,ct/=vt,nt=Kt,ut(Kt.ox,Kt.oy,Kt.oz,K,at,ct,Qt,Kt.v,.8,1),ut(Kt.ix,Kt.iy,Kt.iz,K,at,ct,Qt,Kt.v,.8,0),nt=Xt,ut(Xt.ix,Xt.iy,Xt.iz,K,at,ct,Zt,Xt.v,.8,0),nt=Kt,ut(Kt.ox,Kt.oy,Kt.oz,K,at,ct,Qt,Kt.v,.8,1),nt=Xt,ut(Xt.ix,Xt.iy,Xt.iz,K,at,ct,Zt,Xt.v,.8,0),ut(Xt.ox,Xt.oy,Xt.oz,K,at,ct,Zt,Xt.v,.8,1)}}let dt=new s.BufferGeometry;dt.setAttribute("position",new s.Float32BufferAttribute(tt,3)),dt.setAttribute("normal",new s.Float32BufferAttribute(k,3)),dt.setAttribute("uv",new s.Float32BufferAttribute(ot,2)),dt.setAttribute("whiten",new s.Float32BufferAttribute(Mt,1)),dt.setAttribute("rest",new s.Float32BufferAttribute(Et,3)),z&&(dt.userData.waxPosition=dt.attributes.position.array.slice(),dt.userData.waxNormal=dt.attributes.normal.array.slice(),dt.attributes.position.setUsage(s.DynamicDrawUsage),dt.attributes.normal.setUsage(s.DynamicDrawUsage),et.mesh.frustumCulled=!1),dt.computeBoundingSphere(),et.mesh.geometry&&et.mesh.geometry.dispose(),et.mesh.geometry=dt,et.vi=Int32Array.from(W),et.vo=Uint8Array.from(Z),et.dirty=!1}return $(),{pieces:S,joints:L,facePieces:w,smoothed:C,skin:z,area:ht,smoothCrackEdges:O,rebuildPiece:Q,updateCrackFraction:xt,dispose(){for(let et of S)t.remove(et.mesh),et.mesh.geometry.dispose()}}}function U0({THREE:s,renderer:t,scene:e,sun:n,fingers:i,events:r,feedback:a,onCanRoll:o}){let{clamp:l}=s.MathUtils,c=s.MathUtils.randFloat,h=new s.Vector3,u,f=ab(s,t),{coreMat:d,shellMat:m}=f,x=5,g=.042,p=.6,y=.028,_=30,M=.014,P=.03,T=2e-5,S=1.25,L=.22,v=.05,w=6,C=g,V=sb(4),z,U,O,$,ht,xt,Q,et,Y,tt,k,ot,Mt;function Et(b){z?.mesh!==b&&(z=rb(s,b),{faces:ht,edges:xt,rest:Q,normals:et,u:Y,v:tt,restLengths:ot}=z,O=b.v.length,$=xt.length/2,k=new Float32Array($),Z=new Float32Array(3*O),Ct=new Float32Array(3*O),At=new Float32Array(3*O),Ft=new Float32Array(3*O),N=new Float32Array(3*O),St=new Float32Array(O),So=new Uint8Array(O),ia=new Float32Array(O),W.dispose(),W.setIndex(new s.BufferAttribute(ht,1)),W.setAttribute("position",new s.BufferAttribute(Z,3).setUsage(s.DynamicDrawUsage)),W.setAttribute("normal",new s.BufferAttribute(new Float32Array(3*O),3).setUsage(s.DynamicDrawUsage)),W.setAttribute("rest",new s.BufferAttribute(z.original,3)),W.setAttribute("juice",new s.BufferAttribute(St,1).setUsage(s.DynamicDrawUsage)))}let W=new s.BufferGeometry,Z,Ct,At,Ft,N,St,H=new s.Mesh(W,d);H.castShadow=!0,H.receiveShadow=!0,H.frustumCulled=!1,e.add(H);let st=0,nt=new Float64Array(9),ut=new Float64Array(9),dt={x:0,y:.6,z:0,ax:1,ay:.5,az:1},E=[],A=[],j,gt;function lt(b){let G=0,X=0;for(let B of E){let q=B.anchor*3,D=Z[q]-b.x,I=Z[q+1]-b.y,rt=Z[q+2]-b.z,yt=D*D+I*I+rt*rt;if(yt>.5)continue;let wt=Math.exp(-yt/.09);G+=wt,X+=wt*(B.crushed?0:1-.8*B.cf)}return G>.001?X/G:0}function pt(b){let G=u.flex??y;return G+(p+.04-G)*Math.pow(1-b,1.4)}function It(b,G){if(!b.some(X=>X.sq>0))return null;if(ia.fill(.15),u.bag){let X=W.attributes.normal.array;for(let B=0;B<O;B++){let q=3*B,D=Math.hypot(X[q],X[q+1]);D>=.5&&(ia[B]+=6*(D-.5)*l(bd(Z[q],Z[q+1])/.2,0,1))}}for(let X of b)if(X.sq>0)for(let B=0;B<O;B++){let D=(Math.hypot(Z[3*B]-X.sqx,Z[3*B+1]-X.sqy)-.95*G)/.36;ia[B]+=Math.exp(-D*D)}return ia}let Pt=1;function zt(b,G){let X=b/x,B=Math.exp(-14*X),q=T/(X*X),D=z0*X,I=st>0?.12:M+P*Pt,rt=G?[]:[...i.values()],yt=E.filter(Ut=>!Ut.crushed),wt=u.mold?.pitch??1;for(let Ut=0;Ut<x;Ut++){for(let Lt=0;Lt<3*O;Lt+=3)At[Lt]*=B,At[Lt+1]*=B,At[Lt+2]=At[Lt+2]*B-D,Ct[Lt]=Z[Lt],Ct[Lt+1]=Z[Lt+1],Ct[Lt+2]=Z[Lt+2],Z[Lt]+=At[Lt]*X,Z[Lt+1]+=At[Lt+1]*X,Z[Lt+2]+=At[Lt+2]*X;ws.constrainEdges(Z,xt,k,ot,q,st<=0),ws.conserveVolume(Z,ht,Ft,Mt,It(rt,wt)),ws.matchClay(Z,N,I,st<=0);for(let Lt of yt)ws.fitShell(Z,Lt,nt,Ut===x-1);let re=(Ut+1)/x;for(let Lt of rt){let Ue=Lt.cp.x+(Lt.c.x-Lt.cp.x)*re,ln=Lt.cp.y+(Lt.c.y-Lt.cp.y)*re,nn=Lt.cp.z+(Lt.c.z-Lt.cp.z)*re,Un=(Lt.c.x-Lt.cp.x)/x*.5,kn=(Lt.c.y-Lt.cp.y)/x*.5,li=(Lt.c.z-Lt.cp.z)/x*.5,sn=Lt.r,_i=sn*sn;for(let Tn=0;Tn<3*O;Tn+=3){let Vn=Z[Tn]-Ue;if(Vn>sn||Vn<-sn)continue;let Zn=Z[Tn+1]-ln;if(Zn>sn||Zn<-sn)continue;let En=Z[Tn+2]-nn,Cn=Vn*Vn+Zn*Zn+En*En;if(Cn<_i&&Cn>1e-12){let Ee=Math.sqrt(Cn),je=sn/Ee,we=Vn/Ee,be=Zn/Ee,mn=En/Ee,hn=Un*we+kn*be+li*mn;Z[Tn]=Ue+Vn*je+Un-we*hn,Z[Tn+1]=ln+Zn*je+kn-be*hn,Z[Tn+2]=nn+En*je+li-mn*hn}}}So.fill(0);for(let Lt of rt){if(!(Lt.sq>0))continue;let Ue=Lt.sqTop,ln=Lt.sq,nn=Lt.sqx,Un=Lt.sqy,kn=wt*wt,li=Lt.z0;for(let sn=0;sn<3*O;sn+=3){let _i=Z[sn]-nn,Tn=Z[sn+1]-Un,Vn=(_i*_i+Tn*Tn)/kn;if(Vn>=1)continue;let Zn=(1-Vn)*(1-Vn),En=(li?li[sn/3]:Ue)-ln*Zn;Z[sn+2]>En&&(Z[sn+2]=En,So[sn/3]=1)}}let pe=Ie-.06,ye=He+.06,me=Fe-.06;for(let Lt=0;Lt<3*O;Lt+=3){if(Z[Lt+2]<Pe&&(Z[Lt+2]=Pe,Z[Lt]=Ct[Lt],Z[Lt+1]=Ct[Lt+1]),!u.bag)continue;Mn?Mn.contain(Z,Lt,.06):(Z[Lt]=l(Z[Lt],-pe,pe),Z[Lt+1]=l(Z[Lt+1],ye,me));let Ue=Pe+or*uh(Z[Lt],Z[Lt+1]);Z[Lt+2]>Ue&&(Z[Lt+2]=Ue)}for(let Lt=0;Lt<3*O;Lt+=3){let Ue=(Z[Lt]-Ct[Lt])/X,ln=(Z[Lt+1]-Ct[Lt+1])/X,nn=(Z[Lt+2]-Ct[Lt+2])/X,Un=Ue*Ue+ln*ln+nn*nn;if(Un>625){let kn=25/Math.sqrt(Un);Ue*=kn,ln*=kn,nn*=kn}So[Lt/3]&&(Ue=ln=nn=0),At[Lt]=Ue,At[Lt+1]=ln,At[Lt+2]=nn}}}let qt=0,le=10,Tt=new Float64Array(9);function ge(b,G,X){let B=-b[0],q=-b[1],D=-b[2],I=b[3],rt=G[0],yt=G[1],wt=G[2],Ut=G[3];X[0]=I*rt+B*Ut+q*wt-D*yt,X[1]=I*yt-B*wt+q*Ut+D*rt,X[2]=I*wt+B*yt-q*rt+D*Ut,X[3]=I*Ut-B*rt-q*yt-D*wt}function Kt(b){let G=E[b.a],X=E[b.b],B=b.anchor*3;ws.rotationMatrix(G.q,ut),ws.rotationMatrix(X.q,Tt);let q=Q[B]-G.c0[0],D=Q[B+1]-G.c0[1],I=Q[B+2]-G.c0[2],rt=Q[B]-X.c0[0],yt=Q[B+1]-X.c0[1],wt=Q[B+2]-X.c0[2],Ut=G.c[0]+ut[0]*q+ut[3]*D+ut[6]*I-(X.c[0]+Tt[0]*rt+Tt[3]*yt+Tt[6]*wt),re=G.c[1]+ut[1]*q+ut[4]*D+ut[7]*I-(X.c[1]+Tt[1]*rt+Tt[4]*yt+Tt[7]*wt),pe=G.c[2]+ut[2]*q+ut[5]*D+ut[8]*I-(X.c[2]+Tt[2]*rt+Tt[5]*yt+Tt[8]*wt);return Math.hypot(Ut,re,pe)}function Xt(){for(let b of A)ge(E[b.a].q,E[b.b].q,b.qr),b.sep0=Kt(b)}function Qt(b){b.cracked=!0;let G=E[b.a],X=E[b.b];for(let B of[G,X]){U.updateCrackFraction(B),B.dirty=!0;for(let q of B.joints){let D=A[q];D.cracked||(D.str*=.97)}}r.cracks++}function Zt(b){for(let G of b.joints){let X=A[G],B=E[X.a===b.idx?X.b:X.a];B.crushed||(U.updateCrackFraction(B),B.dirty=!0)}}let ae=[],xe=!1,Ve=700,Me=.006,Ot=12e4,J=new Float32Array(Ot*3),Gt=new Float32Array(Ot*3),Bt=new s.BufferGeometry;Bt.setAttribute("position",new s.BufferAttribute(J,3).setUsage(s.DynamicDrawUsage)),Bt.setAttribute("normal",new s.BufferAttribute(Gt,3).setUsage(s.DynamicDrawUsage)),Bt.setAttribute("uv",new s.BufferAttribute(new Float32Array(Ot*2),2)),Bt.setAttribute("whiten",new s.BufferAttribute(new Float32Array(Ot),1)),Bt.setAttribute("rest",new s.BufferAttribute(new Float32Array(Ot*3),3)),Bt.setAttribute("tint",new s.BufferAttribute(new Float32Array(Ot),1)),Bt.setDrawRange(0,0);let K=new s.Mesh(Bt,m);K.frustumCulled=!1,K.castShadow=!0,K.receiveShadow=!0,e.add(K);function at(b){let G=ht[3*b]*3,X=ht[3*b+1]*3,B=ht[3*b+2]*3;return[(Q[G]+Q[X]+Q[B])/3,(Q[G+1]+Q[X+1]+Q[B+1])/3,(Q[G+2]+Q[X+2]+Q[B+2])/3]}function ct(b,G){let X=b.map(at),B=[Math.random()*b.length|0],q=(rt,yt)=>(rt[0]-yt[0])**2+(rt[1]-yt[1])**2+(rt[2]-yt[2])**2;for(;B.length<G&&B.length<b.length;){let rt=0,yt=-1;for(let wt=0;wt<b.length;wt++){let Ut=1e9;for(let re of B)Ut=Math.min(Ut,q(X[wt],X[re]));Ut*=c(.7,1),Ut>yt&&(yt=Ut,rt=wt)}B.push(rt)}let D=B.map(()=>[]);for(let rt=0;rt<b.length;rt++){let yt=0,wt=1e9;for(let Ut=0;Ut<B.length;Ut++){let re=q(X[rt],X[B[Ut]]);re<wt&&(wt=re,yt=Ut)}D[yt].push(b[rt])}let I=D.filter(rt=>rt.length);return gt&&I.length>1&&vt(I),I}function vt(b){let G=new Map,X=new Set,B=new Map;b.forEach((D,I)=>{for(let rt of D)G.set(rt,I)});for(let[D,I]of G)for(let rt=0;rt<3;rt++){let yt=ht[3*D+rt],wt=ht[3*D+(rt+1)%3],Ut=z.otherFace(D,yt,wt);if(!G.has(Ut)){X.add(yt),X.add(wt);continue}Ut<=D||G.get(Ut)===I||(B.has(yt)||B.set(yt,[]),B.has(wt)||B.set(wt,[]),B.get(yt).push(wt),B.get(wt).push(yt))}let q=[];for(let[D,I]of B)!X.has(D)&&I.length===2&&q.push([D,...I]);U.smoothCrackEdges(q);for(let[D]of q)gt.bind(D)}function bt(b,G,X){let B=new Set(b),q=new Set,D=gt?j:Q,I=gt?.restNormals||et,rt=gt?.u||Y,yt=gt?.v||tt;for(let Ee of b)q.add(ht[3*Ee]),q.add(ht[3*Ee+1]),q.add(ht[3*Ee+2]);let wt=Int32Array.from(q),Ut=wt.length,re=0,pe=0,ye=0;for(let Ee of wt)re+=Q[3*Ee],pe+=Q[3*Ee+1],ye+=Q[3*Ee+2];re/=Ut,pe/=Ut,ye/=Ut;let me=new Float32Array(3*Ut),Lt=0;for(let Ee=0;Ee<Ut;Ee++){let je=wt[Ee]*3;me[3*Ee]=Q[je]-re,me[3*Ee+1]=Q[je+1]-pe,me[3*Ee+2]=Q[je+2]-ye,Lt=Math.max(Lt,Math.hypot(me[3*Ee],me[3*Ee+1],me[3*Ee+2]))}let Ue=Math.max(.6,1-Me/Math.max(Lt,.02)),ln=c(-.07,.07),nn=C*.55,Un=.004,kn=[],li=[],sn=[],_i=[],Tn=[],Vn=[],Zn=[],En=(Ee,je)=>{let we=Ee*3;return[(D[we]+I[we]*je-re)*Ue,(D[we+1]+I[we+1]*je-pe)*Ue,(D[we+2]+I[we+2]*je-ye)*Ue]},Cn=(Ee,je,we,be,mn,hn,Rn,tn)=>{let $e=3*tn,Wn=D[$e],Ci=D[$e+1],bn=D[$e+2];kn.push(Ee[0],Ee[1],Ee[2]),li.push(je,we,be),sn.push(mn,hn),_i.push(Rn),Tn.push(Wn,Ci,bn),gt&&(Vn.push(tn),Zn.push((Ee[0]/Ue+re-Wn)*I[$e]+(Ee[1]/Ue+pe-Ci)*I[$e+1]+(Ee[2]/Ue+ye-bn)*I[$e+2]))};for(let Ee of b){let je=ht[3*Ee],we=ht[3*Ee+1],be=ht[3*Ee+2],mn=rt[je],hn=rt[we],Rn=rt[be];Math.max(mn,hn,Rn)-Math.min(mn,hn,Rn)>.5&&(mn<.5&&(mn+=1),hn<.5&&(hn+=1),Rn<.5&&(Rn+=1)),Cn(En(je,nn),I[3*je],I[3*je+1],I[3*je+2],mn,yt[je],0,je),Cn(En(we,nn),I[3*we],I[3*we+1],I[3*we+2],hn,yt[we],0,we),Cn(En(be,nn),I[3*be],I[3*be+1],I[3*be+2],Rn,yt[be],0,be);for(let[tn,$e,Wn,Ci]of[[je,we,mn,hn],[we,be,hn,Rn],[be,je,Rn,mn]]){if(B.has(z.otherFace(Ee,tn,$e)))continue;let bn=En(tn,nn),ji=En(tn,Un),Qi=En($e,nn),ha=En($e,Un),ko=Qi[0]-bn[0],Vo=Qi[1]-bn[1],Go=Qi[2]-bn[2],ua=I[3*tn]+I[3*$e],hr=I[3*tn+1]+I[3*$e+1],Nd=I[3*tn+2]+I[3*$e+2],ts=Vo*Nd-Go*hr,es=Go*ua-ko*Nd,ns=ko*hr-Vo*ua,yh=Math.hypot(ts,es,ns)||1;ts/=yh,es/=yh,ns/=yh,Cn(bn,ts,es,ns,Wn,yt[tn],.55,tn),Cn(ji,ts,es,ns,Wn,yt[tn],.55,tn),Cn(ha,ts,es,ns,Ci,yt[$e],.55,$e),Cn(bn,ts,es,ns,Wn,yt[tn],.55,tn),Cn(ha,ts,es,ns,Ci,yt[$e],.55,$e),Cn(Qi,ts,es,ns,Ci,yt[$e],.55,$e)}}return xe=!0,{faces:b,verts:wt,rq:me,q:[0,0,0,1],c:[re,pe,ye],n:[0,0,1],rad:Lt,sink:G||0,by:X||[],tint:ln,nv:kn.length/3,off:-1,skinIndex:gt?Uint16Array.from(Vn):null,skinOffset:gt?Float32Array.from(Zn):null,lp:Float32Array.from(kn),ln:Float32Array.from(li),uv:Float32Array.from(sn),wh:Float32Array.from(_i),rs:Float32Array.from(Tn)}}function kt(){ae=[],xe=!1,Bt.setDrawRange(0,0)}function Nt(){let b=Bt.attributes,G=0;for(let X of ae){if(G+X.nv>Ot){X.off=-1;continue}X.off=G,b.uv.array.set(X.uv,G*2),b.whiten.array.set(X.wh,G),b.rest.array.set(X.rs,G*3),b.tint.array.fill(X.tint,G,G+X.nv),G+=X.nv}Bt.setDrawRange(0,G),b.uv.needsUpdate=!0,b.whiten.needsUpdate=!0,b.rest.needsUpdate=!0,b.tint.needsUpdate=!0,xe=!1}function Vt(b){b.crushed=!0,b.mesh.visible=!1;let G=[];for(let B of i.values())B.pid&&G.push(B.pid);let X=l(Math.round(b.faces.length/22),1,3);for(let B of ct(b.faces,X)){let q=bt(B,0,G);q.q=[b.q[0],b.q[1],b.q[2],b.q[3]],ae.push(q)}Zt(b),r.crush++}function Wt(){let b=W.attributes.normal.array,G=0;for(let B of ae){let q=B.verts.length,D=0,I=0,rt=0,yt=0,wt=0,Ut=0;for(let we=0;we<q;we++){let be=B.verts[we]*3;D+=Z[be],I+=Z[be+1],rt+=Z[be+2],yt+=b[be],wt+=b[be+1],Ut+=b[be+2]}D/=q,I/=q,rt/=q;let re=Math.hypot(yt,wt,Ut)||1;yt/=re,wt/=re,Ut/=re,nt.fill(0);for(let we=0;we<q;we++){let be=B.verts[we]*3,mn=Z[be]-D,hn=Z[be+1]-I,Rn=Z[be+2]-rt,tn=B.rq[3*we],$e=B.rq[3*we+1],Wn=B.rq[3*we+2];nt[0]+=mn*tn,nt[1]+=hn*tn,nt[2]+=Rn*tn,nt[3]+=mn*$e,nt[4]+=hn*$e,nt[5]+=Rn*$e,nt[6]+=mn*Wn,nt[7]+=hn*Wn,nt[8]+=Rn*Wn}if(ws.extractRotation(nt,B.q,3),B.c[0]=D,B.c[1]=I,B.c[2]=rt,B.n[0]=yt,B.n[1]=wt,B.n[2]=Ut,B.off<0)continue;let pe=B.q[0],ye=B.q[1],me=B.q[2],Lt=B.q[3],Ue=1-2*(ye*ye+me*me),ln=2*(pe*ye-me*Lt),nn=2*(pe*me+ye*Lt),Un=2*(pe*ye+me*Lt),kn=1-2*(pe*pe+me*me),li=2*(ye*me-pe*Lt),sn=2*(pe*me-ye*Lt),_i=2*(ye*me+pe*Lt),Tn=1-2*(pe*pe+ye*ye),Vn=D-yt*B.sink,Zn=I-wt*B.sink,En=rt-Ut*B.sink,Cn=B.lp,Ee=B.ln,je=B.nv*3;for(let we=0,be=B.off*3;we<je;we+=3,be+=3){let mn=Cn[we],hn=Cn[we+1],Rn=Cn[we+2],tn=Ee[we],$e=Ee[we+1],Wn=Ee[we+2];if(J[be]=Vn+Ue*mn+ln*hn+nn*Rn,J[be+1]=Zn+Un*mn+kn*hn+li*Rn,J[be+2]=En+sn*mn+_i*hn+Tn*Rn,Gt[be]=Ue*tn+ln*$e+nn*Wn,Gt[be+1]=Un*tn+kn*$e+li*Wn,Gt[be+2]=sn*tn+_i*$e+Tn*Wn,gt){let Ci=we/3,bn=3*B.skinIndex[Ci],ji=gt.liveNormals,Qi=gt.live,ha=B.skinOffset[Ci]-B.sink,ko=J[be]-Qi[bn],Vo=J[be+1]-Qi[bn+1],Go=J[be+2]-Qi[bn+2],ua=ko*ji[bn]+Vo*ji[bn+1]+Go*ji[bn+2],hr=ua-l(ua,ha-.004,ha+.01);J[be]-=hr*ji[bn],J[be+1]-=hr*ji[bn+1],J[be+2]-=hr*ji[bn+2],Mn.contain(J,be,.015),J[be+2]=l(J[be+2],Pe+.002,Math.max(Pe+.002,ph(J[be],J[be+1])-.002))}}G=Math.max(G,B.off+B.nv)}let X=Bt.attributes;for(let B of[X.position,X.normal])B.clearUpdateRanges(),B.addUpdateRange(0,G*3),B.needsUpdate=!0}function Dt(b){if(!ae.length)return;let G=[];for(let q of i.values())q.dir.z<0&&q.sq>0&&G.push(q);if(!G.length)return;let X=[],B=0;for(let q=ae.length-1;q>=0;q--){let D=ae[q];for(let I of G){let rt=I.r*.85+D.rad*.5,yt=Math.hypot(D.c[0]-I.sqx,D.c[1]-I.sqy);if(yt>rt)continue;let wt=1-yt/rt,Ut=C*.42*wt*wt*(3-2*wt)*I.p;if(Ut>D.sink&&(D.sink+=(Ut-D.sink)*(1-Math.exp(-b*6))),I.p>.18&&yt<I.r*.6+D.rad*.4&&D.faces.length>=2&&!D.by.includes(I.pid)&&ae.length+X.length<Ve){let re=ct(D.faces,D.faces.length>=6?3:2);if(re.length>1){let pe=[...D.by.slice(-3),I.pid];ae.splice(q,1),B++,xe=!0;for(let ye of re){let me=bt(ye,D.sink,pe);me.q=[D.q[0],D.q[1],D.q[2],D.q[3]],me.c=[D.c[0],D.c[1],D.c[2]],X.push(me)}break}}}}for(let q of X)ae.push(q);B&&(r.cracks+=B*2,r.ticks+=B)}function te(b){if(u.bag){Vt(b);return}ws.rotationMatrix(b.q,ut),b.crushed=!0,b.mesh.visible=!1;let G=Math.round(l(b.area0*70,4,9)),X=Math.sqrt(b.area0/G/Math.PI)*1.25;for(let q=0;q<G;q++)Be(b.verts[Math.random()*b.verts.length|0],X*c(.8,1.1));let B=Math.round(l(b.area0*25,2,4));for(let q=0;q<B;q++){let D=b.faces[Math.random()*b.faces.length|0],I=ht[3*D+(Math.random()*3|0)]*3,rt=Q[I]-b.c0[0]+et[I]*C,yt=Q[I+1]-b.c0[1]+et[I+1]*C,wt=Q[I+2]-b.c0[2]+et[I+2]*C,Ut=b.c[0]+ut[0]*rt+ut[3]*yt+ut[6]*wt,re=b.c[1]+ut[1]*rt+ut[4]*yt+ut[7]*wt,pe=b.c[2]+ut[2]*rt+ut[5]*yt+ut[8]*wt,ye=ut[0]*et[I]+ut[3]*et[I+1]+ut[6]*et[I+2],me=ut[1]*et[I]+ut[4]*et[I+1]+ut[7]*et[I+2],Lt=ut[2]*et[I]+ut[5]*et[I+1]+ut[8]*et[I+2],Ue=c(.2,.7);mt(Ut,re,pe,ye*Ue+c(-.3,.3),me*Ue+c(0,.3),Lt*Ue+c(-.3,.3),c(.012,.024),.5)}Zt(b),r.crush++}function jt(b){let G=[...i.values()],X=G.length>0;for(let D of G){D.excess>0&&(qt+=D.excess*b*26);let I=D.integrity<.6?Math.max(0,D.depth-.12)*.9:0,rt=Math.max(0,D.excess-.05)+I;if(rt<=0)continue;let yt=D.spread||1,wt=(D.excess>0?.07:.14)*yt,Ut=(D.excess>0?.25:.4)*yt,re=D.contact.x,pe=D.contact.y,ye=D.contact.z;for(let me of A){if(me.cracked||E[me.a].crushed||E[me.b].crushed)continue;let Lt=me.anchor*3,Ue=(Z[Lt]-re)**2+(Z[Lt+1]-pe)**2+(Z[Lt+2]-ye)**2;Ue>Ut||(me.dmg+=b*rt*w*Math.exp(-Ue/wt)/(u.hardness??S))}}for(;qt>1;)r.ticks++,qt-=1;X?le=0:le+=b;let B=le>.6,q=[0,0,0,1];for(let D of A){if(D.cracked)continue;let I=E[D.a],rt=E[D.b];if(I.crushed||rt.crushed)continue;if(B){ge(I.q,rt.q,D.qr),D.sep0=Kt(D),D.dmg*=.98;continue}ge(I.q,rt.q,q);let yt=Math.abs(q[0]*D.qr[0]+q[1]*D.qr[1]+q[2]*D.qr[2]+q[3]*D.qr[3]),Ut=2*Math.acos(Math.min(1,yt))/L+Math.max(0,Kt(D)-D.sep0)/v;if(gt){let re=3*D.anchor,pe=0;for(let ye of G)if(ye.dir.z<0&&ye.p>.08&&et[re+2]>-.35){let me=.44+.6*ye.p,Lt=(Z[re]-ye.sqx)**2+(Z[re+1]-ye.sqy)**2;pe=Math.max(pe,ye.p*(1-Lt/(me*me)))}Ut*=Math.min(1,1.5*pe)}Ut+D.dmg>D.str&&Qt(D)}if(gt)for(let D of G)D.dir.z>=0||!(D.sq>hh*Math.max(.2,D.sqTop-Pe))||D.waxPress===D.pid&&Math.hypot(D.sqx-D.waxX,D.sqy-D.waxY)<.45||(Pd(D.sqx,D.sqy,!0),D.waxPress=D.pid,D.waxX=D.sqx,D.waxY=D.sqy);for(let D of E)if(!D.crushed)for(let I of G){if(I.depth<.16||D.cf<.6)continue;let rt=D.anchor*3;if((Z[rt]-I.contact.x)**2+(Z[rt+1]-I.contact.y)**2+(Z[rt+2]-I.contact.z)**2<(I.r+.06)**2*(I.spread||1)){te(D);break}}}let se=500,ee=new s.InstancedMesh(new s.IcosahedronGeometry(1,0),new s.MeshStandardMaterial({color:"#ffffff",roughness:.6}),se);ee.castShadow=!0,ee.frustumCulled=!1,e.add(ee);let ne=[],ue=0,Le=new s.Color("#F3C4D0"),Ye=new s.Color("#FBE6EC"),Ze=new s.Color,R=new s.Object3D,it=new s.Matrix4().makeScale(0,0,0);for(let b=0;b<se;b++)ne.push({on:!1}),ee.setMatrixAt(b,it),ee.setColorAt(b,Le);function mt(b,G,X,B,q,D,I,rt){let yt=ue;ue=(ue+1)%se;let wt=Math.random()<(rt===void 0?.35:rt)?ar(b,G,X):-1;ne[yt]={on:!0,p:new s.Vector3(b,G,X),v:new s.Vector3(B,q,D),s:I,stuck:wt,off:I*.25,q:new s.Quaternion().setFromEuler(new s.Euler(c(0,6),c(0,6),c(0,6))),spin:new s.Vector3(c(-12,12),c(-12,12),c(-12,12))},Ze.copy(Le).lerp(Ye,Math.random()),ee.setColorAt(yt,Ze),ee.instanceColor.needsUpdate=!0}function _t(b,G,X,B){let q=(b-dt.x)/dt.ax,D=(G-dt.y)/dt.ay,I=(X-dt.z)/dt.az,rt=q*q+D*D+I*I;if(rt>=1||rt<1e-6)return!1;let yt=1/Math.sqrt(rt)-1;B.x=(b-dt.x)*yt,B.y=(G-dt.y)*yt,B.z=(X-dt.z)*yt;let wt=q/dt.ax,Ut=D/dt.ay,re=I/dt.az,pe=Math.hypot(wt,Ut,re)||1;return B.nx=wt/pe,B.ny=Ut/pe,B.nz=re/pe,!0}let ft=700,Yt=(()=>{let b=new s.Shape,G=6;for(let B=0;B<G;B++){let q=B/G*Math.PI*2+c(-.25,.25),D=c(.7,1.05);B?b.lineTo(Math.cos(q)*D,Math.sin(q)*D):b.moveTo(Math.cos(q)*D,Math.sin(q)*D)}let X=new s.ExtrudeGeometry(b,{depth:1,bevelEnabled:!1});return X.translate(0,0,-.5),X.computeVertexNormals(),X})(),Jt=new s.InstancedMesh(Yt,new s.MeshStandardMaterial({color:"#ffffff",roughness:.5}),ft);Jt.castShadow=!0,Jt.frustumCulled=!1,e.add(Jt);let oe=[],he=0,ce=new s.Color("#EFA9BD"),fe=new s.Color("#F8DCE4"),de=new s.Vector3(0,0,1),ze=new s.Quaternion,Qe=new s.Quaternion,Oe=new s.Vector3;for(let b=0;b<ft;b++)oe.push({on:!1}),Jt.setMatrixAt(b,it),Jt.setColorAt(b,ce);let on=null;function Be(b,G){let X=he;he=(he+1)%ft;let B=C*c(.9,1.2);if(oe[X]={on:!0,vi:b,s:G,sx:c(.75,1.15),sy:c(.65,1),th:B,rot:c(0,6.28),off:-B*c(.15,.35),tilt:c(-.25,.25)},Ze.copy(ce).lerp(fe,c(.1,.7)),u.pistachio&&m.bumpMap){let{width:q,height:D,data:I}=m.bumpMap.image,rt=l(Math.floor(Y[b]*q),0,q-1),yt=l(Math.floor(tt[b]*D),0,D-1);Ze.lerp(f.drizzleColor,.82*I[4*(yt*q+rt)+3]/255)}Jt.setColorAt(X,Ze),Jt.instanceColor.needsUpdate=!0}function Se(b){let G=[...i.values()];if(G.length)for(let X=0;X<ft;X++){let B=oe[X];if(!B.on)continue;let q=B.vi*3;for(let D of G)if((Z[q]-D.contact.x)**2+(Z[q+1]-D.contact.y)**2+(Z[q+2]-D.contact.z)**2<D.r*D.r*1.4&&B.off>-B.th*.75){B.off-=b*.25,qt+=b*3;break}}}function na(){let b=W.attributes.normal.array,G=!1;for(let X=0;X<ft;X++){let B=oe[X];if(!B.on)continue;G=!0;let q=B.vi*3;Oe.set(b[q],b[q+1],b[q+2]),Oe.lengthSq()<1e-6&&Oe.set(0,1,0),ze.setFromUnitVectors(de,Oe.normalize()),Qe.setFromAxisAngle(de,B.rot),ze.multiply(Qe),Qe.setFromAxisAngle(Oe.set(1,0,0),B.tilt),ze.multiply(Qe),R.position.set(Z[q]+b[q]*B.off,Z[q+1]+b[q+1]*B.off,Z[q+2]+b[q+2]*B.off),R.quaternion.copy(ze),R.scale.set(B.s*B.sx,B.s*B.sy,B.th),R.updateMatrix(),Jt.setMatrixAt(X,R.matrix)}G&&(Jt.instanceMatrix.needsUpdate=!0)}let Ne={x:0,y:0,z:0,nx:0,ny:0,nz:0};function Ei(b){let G=W.attributes.normal.array,X=!1;for(let B=0;B<se;B++){let q=ne[B];if(q.on){if(q.stuck>=0){let D=q.stuck*3;q.p.set(Z[D]+G[D]*q.off,Z[D+1]+G[D+1]*q.off,Z[D+2]+G[D+2]*q.off);continue}if(q.v.z-=_*b,q.p.addScaledVector(q.v,b),_t(q.p.x,q.p.y,q.p.z,Ne)){if(Math.random()<.2){q.stuck=ar(q.p.x,q.p.y,q.p.z);continue}q.p.x+=Ne.x,q.p.y+=Ne.y,q.p.z+=Ne.z;let D=q.v.x*Ne.nx+q.v.y*Ne.ny+q.v.z*Ne.nz;D<0&&(q.v.x-=1.3*D*Ne.nx,q.v.y-=1.3*D*Ne.ny,q.v.z-=1.3*D*Ne.nz)}Y0(q.p,q.v,q.s),q.p.z<Pe+q.s*1.5&&q.spin.multiplyScalar(.9),h.copy(q.spin).multiplyScalar(b),q.q.premultiply(new s.Quaternion().setFromEuler(new s.Euler(h.x,h.y,h.z))),q.p.y<-8&&(q.on=!1,ee.setMatrixAt(B,it),X=!0)}}X&&(ee.instanceMatrix.needsUpdate=!0)}function ar(b,G,X){let B=0,q=1e9;for(let D=0;D<O;D++){let I=(Z[3*D]-b)**2+(Z[3*D+1]-G)**2+(Z[3*D+2]-X)**2;I<q&&(q=I,B=D)}return B}let _e=46,Je=42,cn=.17,Ie=1.2,He=-1,Fe=.9,As=-.6,bo=.6,Pe=-.7,lh=1.4,z0=.4,B0=.6,hh=.4,So,ia,or=2,k0=.4,Mn=null,bd=(b,G)=>Mn?Mn.clearance(b,G):Math.min(Ie-Math.abs(b),G-He,Fe-G),uh=(b,G)=>{let X=bd(b,G);return X<=0?0:Math.sqrt(Math.min(1,X/k0))},ci=new Float32Array(_e*Je),ni=new Float32Array(_e*Je),sa=new Float32Array(_e*Je),Sd=new Float32Array(_e*Je);function V0(){let b=new s.BufferGeometry,G=new Float32Array(_e*Je*2),X=[];for(let B=0;B<Je;B++)for(let q=0;q<_e;q++){let D=B*_e+q;G[2*D]=q/(_e-1),G[2*D+1]=B/(Je-1)}for(let B=0;B<Je-1;B++)for(let q=0;q<_e-1;q++){let D=B*_e+q,I=D+1,rt=D+_e,yt=rt+1;X.push(D,I,yt,D,yt,rt)}return b.setAttribute("position",new s.BufferAttribute(new Float32Array(_e*Je*3),3).setUsage(s.DynamicDrawUsage)),b.setAttribute("normal",new s.BufferAttribute(new Float32Array(_e*Je*3),3).setUsage(s.DynamicDrawUsage)),b.setAttribute("lift",new s.BufferAttribute(new Float32Array(_e*Je),1).setUsage(s.DynamicDrawUsage)),b.setAttribute("uv",new s.BufferAttribute(G,2)),b.setIndex(X),b}let wo=document.createElement("canvas");wo.width=wo.height=512;let ii=wo.getContext("2d"),Ao=document.createElement("canvas");Ao.width=Ao.height=512;let To=document.createElement("canvas");To.width=To.height=512;let fh=To.getContext("2d"),dh=new s.CanvasTexture(To);dh.colorSpace=s.SRGBColorSpace;let ra=!0,wd=0;function Ad(){fh.clearRect(0,0,512,512),fh.drawImage(wo,0,0),fh.drawImage(Ao,0,0),dh.needsUpdate=!0,ra=!1}let Eo=new s.Mesh(V0(),f.makeFilmMat(dh));Eo.renderOrder=3,Eo.frustumCulled=!1;let Co=new s.Mesh(new s.PlaneGeometry(30,30),new s.ShadowMaterial({opacity:.13}));Co.receiveShadow=!0;let G0=(()=>{let b=document.createElement("canvas");b.width=256,b.height=32;let G=b.getContext("2d");G.fillStyle="rgba(255,255,255,0.5)",G.fillRect(0,0,256,32),G.fillStyle="rgba(255,255,255,0.95)";for(let X=0;X<256;X+=4)G.fillRect(X,3,1.6,26);return b})(),Ro=new s.CanvasTexture(G0);Ro.wrapS=s.RepeatWrapping;let Td=new s.MeshPhysicalMaterial({color:"#ffffff",map:Ro,transparent:!0,depthWrite:!1,roughness:.35,clearcoat:.6,side:s.DoubleSide,opacity:.8}),Po=new s.Mesh(new s.PlaneGeometry(1,1),Td),Lo=new s.Mesh(new s.PlaneGeometry(1,1),Td);Po.renderOrder=Lo.renderOrder=4;let Io=new s.Group;Io.add(Eo,Po,Lo),e.add(Io,Co);let Ts=null,aa=b=>(b+Ie)/(2*Ie)*512,oa=b=>(Fe-b)/(Fe-He)*512;function H0(){let b=Ao.getContext("2d");b.clearRect(0,0,512,512);let G=2*Ie/(Fe-He),X='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',B=(yt,wt,Ut,re,pe)=>{b.beginPath(),b.roundRect?b.roundRect(yt,wt,Ut,re,pe):b.rect(yt,wt,Ut,re)};b.save(),b.translate(aa(0),oa(As+(bo-As)*.3)),b.scale(1/G,1),b.font="600 34px "+X;let q=u.name,D=b.measureText(q).width,I=D+44,rt=56;if(b.fillStyle="rgba(255,255,255,0.85)",B(-I/2,-rt/2,I,rt,10),b.fill(),b.fillStyle="#2B1D1A",b.textAlign="center",b.textBaseline="middle",b.fillText(q,0,1),b.fillStyle="#D8303A",b.fillRect(-I/2+14,rt/2-9,I-28,3),u.juice){b.font="700 22px "+X;let yt=b.measureText(u.juice.word).width+24;b.fillStyle="#D8303A",B(I/2-yt*.7,-rt/2-18,yt,30,15),b.fill(),b.fillStyle="#fff",b.fillText(u.juice.word,I/2-yt*.7+yt/2,-rt/2-2)}b.restore(),b.save(),b.translate(aa(0),oa(He+.1)),b.scale(1/G,1),b.font="500 18px "+X,b.fillStyle="rgba(60,40,35,0.5)",b.textAlign="center",b.textBaseline="middle",b.fillText("AYI  ·  SQUISH CLUB",0,0),b.restore(),ra=!0}function W0(){Mn=null,Io.visible=!!u.bag&&!u.twistWrap,Co.visible=!u.twistWrap,u.twistWrap&&!Ts&&(Ts=pb(s),e.add(Ts.group)),Ts&&(Ts.group.visible=!!u.twistWrap);let b=0,G=1e9,X=-1e9,B=1e9,q=-1e9;for(let D=0;D<O;D++)b=Math.max(b,Math.abs(Q[3*D])),G=Math.min(G,Q[3*D+1]),X=Math.max(X,Q[3*D+1]),B=Math.min(B,Q[3*D+2]),q=Math.max(q,Q[3*D+2]);if(Pe=B,lh=q-B,Co.position.set(0,0,Pe-(u.bag?.012:C+.004)),!!u.bag){if(Ie=b+.36,He=G-.36,Fe=X+.36,As=G,bo=X,u.twistWrap){let D=(G+X)*.5;Mn=new yd(Ie,D),He=D-Ie,Fe=D+Ie}or=.1;for(let D=0;D<O;D++){let I=uh(Q[3*D],Q[3*D+1]);I>.05&&(or=Math.max(or,(Q[3*D+2]-Pe+.02)/I))}if(or*=1.04,Mn)for(let D=0;D<Je;D++)for(let I=0;I<_e;I++){let rt=-Ie+2*Ie*I/(_e-1),yt=He+(Fe-He)*D/(Je-1);Sd[D*_e+I]=Pe+(or+C+.02)*uh(rt,yt)}f.bagSize.set(2*Ie,Fe-He),Po.scale.set(2*Ie,cn,1),Po.position.set(0,Fe+cn/2,Pe+.004),Lo.scale.set(2*Ie,cn,1),Lo.position.set(0,He-cn/2,Pe+.004),Ro.repeat.set(2*Ie*3,1),Ro.needsUpdate=!0,u.twistWrap||H0()}}function $i(b,G,X){let B=(G+Ie)/(2*Ie)*(_e-1),q=(X-He)/(Fe-He)*(Je-1);if(!(B>0&&q>0&&B<_e-1&&q<Je-1))return Pe;let D=B|0,I=q|0,rt=B-D,yt=q-I,wt=I*_e+D;return(b[wt]*(1-rt)+b[wt+1]*rt)*(1-yt)+(b[wt+_e]*(1-rt)+b[wt+_e+1]*rt)*yt}function ph(b,G){return $i(ci,b,G)}function q0(b,G,X,B){for(let q=0;q<B;q++)for(let D=1;D<Je-1;D++)for(let I=1;I<_e-1;I++){let rt=D*_e+I,yt=(b[rt-1]+b[rt+1]+b[rt-_e]+b[rt+_e])*.25-.006;yt<G[rt]&&(yt=G[rt]),yt>X[rt]&&(yt=X[rt]),b[rt]=yt}}function X0(b,G){let X=b.geometry.attributes.position.array,B=b.geometry.attributes.lift.array;for(let q=0;q<Je;q++){let D=He+(Fe-He)*q/(Je-1);for(let I=0;I<_e;I++){let rt=q*_e+I;X[3*rt]=-Ie+2*Ie*I/(_e-1),X[3*rt+1]=D,X[3*rt+2]=G[rt],B[rt]=G[rt]-Pe}}b.geometry.attributes.position.needsUpdate=!0,b.geometry.attributes.lift.needsUpdate=!0,b.geometry.computeVertexNormals()}function Ed(b){if(!u.bag)return;ni.fill(Pe+.008),Mn?sa.set(Sd):sa.fill(9);let G=(_e-1)/(2*Ie),X=(Je-1)/(Fe-He),B=C+.012;for(let D=0;D<O;D++){let I=Z[3*D],rt=Z[3*D+1],yt=Z[3*D+2];if(yt<Pe+.02)continue;let wt=(I+Ie)*G,Ut=(rt-He)*X,re=Math.round(wt),pe=Math.round(Ut);for(let ye=pe-1;ye<=pe+1;ye++)if(!(ye<1||ye>Je-2))for(let me=re-1;me<=re+1;me++){if(me<1||me>_e-2)continue;let Lt=((me-wt)/G)**2+((ye-Ut)/X)**2,Ue=ye*_e+me,ln=yt+B-3*Lt;ln>ni[Ue]&&(ni[Ue]=ln)}}let q=2.2/G;for(let D=0;D<2;D++){for(let I=1;I<Je-1;I++)for(let rt=1;rt<_e-1;rt++){let yt=I*_e+rt,wt=Math.max(ni[yt-1],ni[yt-_e])-q;wt>ni[yt]&&(ni[yt]=wt)}for(let I=Je-2;I>=1;I--)for(let rt=_e-2;rt>=1;rt--){let yt=I*_e+rt,wt=Math.max(ni[yt+1],ni[yt+_e])-q;wt>ni[yt]&&(ni[yt]=wt)}}for(let D of i.values()){if(D.dir.z>=0)continue;let I=D.r,rt=(D.c.x+Ie)*G,yt=(D.c.y-He)*X,wt=Math.ceil(I*G)+1,Ut=Math.ceil(I*X)+1,re=Math.round(rt),pe=Math.round(yt);for(let ye=pe-Ut;ye<=pe+Ut;ye++)if(!(ye<1||ye>Je-2))for(let me=re-wt;me<=re+wt;me++){if(me<1||me>_e-2)continue;let Lt=(me-rt)/G,Ue=(ye-yt)/X,ln=Lt*Lt+Ue*Ue;if(ln>=I*I)continue;let nn=D.c.z-Math.sqrt(I*I-ln)+.012,Un=ye*_e+me;nn<sa[Un]&&(sa[Un]=nn)}}q0(ci,ni,sa,b),Mn?Ts.update(Z,Pe,ph,i,Mn):X0(Eo,ci)}function Y0(b,G,X){if(b.z<Pe+X&&(b.z=Pe+X,G.z<0&&(G.z*=-.15),G.x*=.85,G.y*=.85),!u.bag)return;if(Mn){let q=b.y-Mn.centerY,D=Mn.scaleAt(b.x,b.y,X);if(D<1){let I=Math.hypot(b.x,q),rt=b.x/I,yt=q/I;b.x*=D,b.y=Mn.centerY+q*D;let wt=Math.max(0,G.x*rt+G.y*yt);G.x-=1.3*wt*rt,G.y-=1.3*wt*yt}}else b.x<-Ie+X?(b.x=-Ie+X,G.x<0&&(G.x*=-.3)):b.x>Ie-X&&(b.x=Ie-X,G.x>0&&(G.x*=-.3)),b.y<He+X?(b.y=He+X,G.y<0&&(G.y*=-.3)):b.y>Fe-X&&(b.y=Fe-X,G.y>0&&(G.y*=-.3));let B=$i(ci,b.x,b.y);B-Pe<2*X?(b.z=(B+Pe)/2,G.z>0&&(G.z=0)):b.z>B-X&&(b.z=B-X,G.z>0&&(G.z*=-.3))}let mh=[],ca=600,Cd=new s.MeshPhysicalMaterial({color:"#C8141F",roughness:.12,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1}),Ki=new s.InstancedMesh(new s.IcosahedronGeometry(1,2),Cd,ca);Ki.frustumCulled=!1,e.add(Ki);let Uo=[],gh=0,Es=0,la=!1,xh="200,20,31",Do=!1;for(let b=0;b<ca;b++)Uo.push({on:!1}),Ki.setMatrixAt(b,it);function cr(b,G,X,B){ii.fillStyle="rgba("+xh+","+B.toFixed(2)+")",ii.beginPath(),ii.ellipse(aa(b),oa(G),Math.max(.8,X/(2*Ie)*512),Math.max(.8,X/(Fe-He)*512),0,0,7),ii.fill(),ra=!0}function Z0(b,G,X,B,q,D){let I=512/(2*Ie),rt=512/(Fe-He);ii.strokeStyle="rgba("+xh+","+D.toFixed(2)+")",ii.lineWidth=Math.max(1,q*(I+rt)/2),ii.lineCap="round",ii.beginPath(),ii.moveTo(aa(b),oa(G)),ii.lineTo(aa(X),oa(B)),ii.stroke(),ra=!0}function J0(b,G,X){cr(b,G,X*c(1.6,2.4),c(.5,.66));let B=2+(Math.random()*4|0);for(let q=0;q<B;q++){let D=c(0,6.28),I=X*c(1.5,4);cr(b+Math.cos(D)*I,G+Math.sin(D)*I,X*c(.3,.8),c(.5,.7))}}function Rd(b,G){for(let X=0;X<3;X++)cr(b+c(-.04,.04),G+c(-.04,.04),c(.018,.04),.3)}function $0(b,G,X){return X.x=($i(ci,b+.04,G)-$i(ci,b-.04,G))/(2*.04),X.y=($i(ci,b,G+.04)-$i(ci,b,G-.04))/(2*.04),X}let Cs={x:0,y:0},_h=new s.Vector3;function Pd(b,G,X=!1){for(let B of A){if(B.cracked||E[B.a].crushed||E[B.b].crushed)continue;let q=B.anchor*3;(!X||et[q+2]>-.35)&&(Z[q]-b)**2+(Z[q+1]-G)**2<.36&&Qt(B)}for(let B of E){if(B.crushed)continue;let q=B.anchor*3;(!X||et[q+2]>-.35)&&(Z[q]-b)**2+(Z[q+1]-G)**2<.08&&te(B)}}function K0(b,G){let X=Pe;for(let I=0;I<O;I++){let rt=Z[3*I]-b,yt=Z[3*I+1]-G;rt*rt+yt*yt<.04&&Z[3*I+2]>X&&(X=Z[3*I+2])}Pd(b,G);let B=u.juice,q=4+(Math.random()*3|0),D=Math.min(1,Es/30);for(let I=0;I<q;I++){let rt=c(0,6.28)+I*6.28/q,yt=Math.cos(rt),wt=Math.sin(rt);for(let Ut=0;Ut<Math.round(14*D)+4;Ut++){let re=c(1.2,3.4);Ld(b+yt*.05,G+wt*.05,X+.01,yt*re+c(-.5,.5),wt*re+c(-.5,.5),c(.3,1.6),c(B.size[0],B.size[1])*1.2)}for(let Ut=.03;Ut<.45*D+.1;Ut+=.025)cr(b+yt*Ut+c(-.02,.02),G+wt*Ut+c(-.02,.02),.05*(1-Ut)+.012,.38)}for(let I=0;I<8;I++){let rt=c(0,6.28),yt=c(0,.13)*(.5+D*.5);cr(b+Math.cos(rt)*yt,G+Math.sin(rt)*yt*.8,c(.03,.08)*(.6+D*.5),c(.3,.42))}for(let I=0;I<O;I++){let rt=Math.hypot(Z[3*I]-b,Z[3*I+1]-G);rt<.75&&(St[I]=Math.min(1,St[I]+1.1*D*(1-rt/.75)))}la=!0,Es-=26*D,mh.push({x:b,y:G,z:X}),a.snap(3),a.crush(1.5),a.splash(1.3),a.vibrate("burst")}function Ld(b,G,X,B,q,D,I){let rt=gh;gh=(gh+1)%ca,Uo[rt]={on:!0,st:0,p:new s.Vector3(b,G,X),v:new s.Vector3(B,q,D),s:I,vi:-1,life:c(4,9),sp:0,trail:0},Do=!0}function j0(b,G,X,B,q,D,I){if(!u.juice||Es<=0)return;let rt=u.juice;I=l(I,.15,1.2)*Math.min(1,Es/12);let yt=Math.round(6+20*I);for(let Ut=0;Ut<yt;Ut++){let re=c(.8,2.6)*(.5+I);Ld(b+B*.03,G+q*.03,X+D*.03,B*re+c(-.9,.9),q*re+c(-.4,1),D*re+c(-.9,.9),c(rt.size[0],rt.size[1]))}let wt=.42;for(let Ut=0;Ut<O;Ut++){let re=Math.hypot(Z[3*Ut]-b,Z[3*Ut+1]-G,Z[3*Ut+2]-X);re<wt&&(St[Ut]=Math.min(1,St[Ut]+.95*I*(1-re/wt)))}la=!0,Es-=4*I,a.splash(I*.8),a.vibrate("juice")}function Q0(b){if(!u.juice)return;let G=u.juice;for(let D of i.values()){if(!(D.sq>0))continue;let I=D.sq/Math.max(.2,D.sqTop-Pe),rt=null;for(let yt of mh)if(Math.hypot(yt.x-D.sqx,yt.y-D.sqy)<.5){rt=yt;break}if(!rt){I>hh&&Es>0&&K0(D.sqx,D.sqy);continue}D.oozeS===void 0&&(D.oozeS=I),I>hh*.7&&I>D.oozeS+.06&&(D.oozeS=I,j0(rt.x+c(-.08,.08),rt.y+c(-.08,.08),rt.z,c(-.6,.6),c(-.6,.6),.7,.3+.4*I))}let X=performance.now();if(ra&&X-wd>50&&(Ad(),wd=X),la&&(W.attributes.juice.needsUpdate=!0,la=!1),!Do)return;ag(_h);let B=W.attributes.normal.array,q=0;for(let D=0;D<ca;D++){let I=Uo[D];if(I.on)if(q++,I.st===0)if(I.v.z-=7*b,I.v.multiplyScalar(1-1.5*b),I.p.addScaledVector(I.v,b),_t(I.p.x,I.p.y,I.p.z,Ne)&&I.v.z<0&&Math.random()<.5)I.st=2,I.vi=ar(I.p.x,I.p.y,I.p.z),St[I.vi]=Math.min(1,St[I.vi]+.3),la=!0;else{Math.abs(I.p.x)>Ie-I.s&&(I.p.x=Math.sign(I.p.x)*(Ie-I.s),I.v.x*=-.3),I.p.y>Fe-I.s?(I.p.y=Fe-I.s,I.v.y*=-.3):I.p.y<He+I.s&&(I.p.y=He+I.s,I.v.y*=-.3);let rt=$i(ci,I.p.x,I.p.y);I.p.z<Pe+I.s?(Rd(I.p.x,I.p.y),I.on=!1):I.p.z>rt-I.s&&(J0(I.p.x,I.p.y,I.s),Math.random()<.65?(I.st=1,I.sp=c(G.drip[0],G.drip[1])):I.on=!1)}else if(I.st===1){$0(I.p.x,I.p.y,Cs);let rt=Math.hypot(Cs.x,Cs.y);if(I.p.z<Pe+.06)Rd(I.p.x,I.p.y),I.on=!1;else{if(rt<.15){let wt=I.p.x-_h.x,Ut=I.p.y-_h.y,re=Math.hypot(wt,Ut)||1;Cs.x=-wt/re*.15,Cs.y=-Ut/re*.15,rt=.15}let yt=I.sp*(.4+Math.min(2,rt));I.p.x-=Cs.x/rt*yt*b,I.p.y-=Cs.y/rt*yt*b,Math.random()<b*.25&&(I.sp*=.6),I.lx===void 0&&(I.lx=I.p.x,I.ly=I.p.y),I.trail+=yt*b,I.trail>.03&&(I.trail=0,Z0(I.lx,I.ly,I.p.x,I.p.y,I.s*1.3,.22),I.lx=I.p.x,I.ly=I.p.y,I.s*=.99),I.p.z=$i(ci,I.p.x,I.p.y)-I.s*.55,(I.s<.006||I.sp<.004)&&(cr(I.p.x,I.p.y,I.s,.5),I.on=!1)}}else I.life-=b,I.life<0&&(I.on=!1);if(!I.on){Ki.setMatrixAt(D,it);continue}if(I.st===2){let rt=I.vi*3;R.position.set(Z[rt]+B[rt]*I.s*.25,Z[rt+1]+B[rt+1]*I.s*.25,Z[rt+2]+B[rt+2]*I.s*.25),R.scale.setScalar(I.s*.85)}else R.position.copy(I.p),I.st===1?R.scale.set(I.s*.95,I.s*1.3,I.s*.28):R.scale.setScalar(I.s);R.quaternion.identity(),R.updateMatrix(),Ki.setMatrixAt(D,R.matrix)}Ki.instanceMatrix.needsUpdate=!0,Do=q>0}let Rs=0,Id=0,No=new Set;function tg(b){if(!u.bag){No.clear();return}for(let[X,B]of i)No.has(X)||(Rs+=.9),Rs+=Math.min(3,B.vel.length())*b*1.5;No=new Set(i.keys()),Rs*=Math.exp(-b*.5);let G=performance.now();Rs>=1&&G-Id>70&&(a.crinkle(Math.min(1,.4+Rs*.3)),Rs=0,Id=G)}let Ud=0;function Dd(){W.attributes.position.needsUpdate=!0,W.computeVertexNormals(),gt&&!lr&&gt.sample(Z,W.attributes.normal.array);let b=1e9,G=-1e9,X=1e9,B=-1e9,q=1e9,D=-1e9;for(let wt=0;wt<3*O;wt+=3){let Ut=Z[wt],re=Z[wt+1],pe=Z[wt+2];Ut<b&&(b=Ut),Ut>G&&(G=Ut),re<X&&(X=re),re>B&&(B=re),pe<q&&(q=pe),pe>D&&(D=pe)}dt.x=(b+G)/2,dt.y=(X+B)/2,dt.z=(q+D)/2,dt.ax=(G-b)/2*.88,dt.ay=(B-X)/2*.88,dt.az=(D-q)/2*.88;let I=0,rt=0;u.bag&&ae.length&&(!lr||xe)&&(xe&&Nt(),Wt());for(let wt of E)wt.dirty&&!wt.crushed&&U.rebuildPiece(wt),wt.crushed||(gt?(lr||gt.fitPiece(wt,C,Mn,Pe,ph),wt.cf>0&&(rt+=wt.area0)):(wt.mesh.position.set(wt.c[0],wt.c[1],wt.c[2]),wt.mesh.quaternion.set(wt.q[0],wt.q[1],wt.q[2],wt.q[3])),I+=wt.area0);u.pistachio&&on.sync(z,U,Z,W.attributes.normal.array,C),na(),Pt=l(I/U.area,0,1);let yt=!1;for(let wt=0;wt<se;wt++){let Ut=ne[wt];Ut.on&&(yt=!0,R.position.copy(Ut.p),R.quaternion.copy(Ut.q),R.scale.set(Ut.s,Ut.s*.45,Ut.s*.8),R.updateMatrix(),ee.setMatrixAt(wt,R.matrix))}yt&&(ee.instanceMatrix.needsUpdate=!0),++Ud%8===0&&(gt?l((I-rt)/U.area,0,1):Pt)<.6&&o()}let Fo=new s.Vector3(0,0,0),Oo=null;function eg(b,G,X){if(!Oo){let B=s.MathUtils.degToRad(u.camTilt??(u.bag?16:8)),q=6.5;Fo.set(0,u.bag?(He+Fe)/2:0,u.bag?Pe+lh*.35:0),b.up.set(u.twistWrap?.135:0,1,0),b.position.set(0,Fo.y-Math.sin(B)*q,Fo.z+Math.cos(B)*q),b.lookAt(Fo),b.updateMatrixWorld();let D=u.twistWrap?[Ts.film]:u.bag?Io.children:E.map(I=>I.mesh);Oo=oh.fromMeshes(b,D),u.twistWrap?n.position.set(-3,2.9,Pe+5.9):u.bag?n.position.set(-1.8,2.2,Pe+6.5):n.position.set(-2.4,3,5.5),n.target.position.set(0,0,Pe)}Oo.fitCamera(b,G,X,u.displayScale)}function ng(b){b.z0?.length!==O&&(b.z0=new Float32Array(O));for(let G=0;G<O;G++)b.z0[G]=Z[3*G+2]}function ig(b,G){W.computeBoundingSphere();let X=G.intersectObject(H,!1)[0];if(!X)return!1;let B=G.ray;return b.t0=X.distance-C*1.15,b.dir.copy(B.direction).normalize(),b.c.copy(B.origin).addScaledVector(B.direction,b.t0).addScaledVector(b.dir,-b.r),b.sqTop=X.point.z,b.sqx=X.point.x,b.sqy=X.point.y,b.sq=0,ng(b),!0}function sg(b,G,X,B){let q=lt(b.contact),D=pt(q),I=Math.min(G,D,u.pressDepth??1/0),rt=b.depth;b.depth+=(I-rt)*(1-Math.exp(-X*B)),b.integrity=q,b.excess=q>.04?Math.max(0,G-D):0,q<.35&&(b.squish+=Math.max(0,b.depth-rt))}function rg(b,G,X){b.hold+=X,b.area0>0&&b.area>0&&(b.boost=l((b.area/b.area0-1)*.8,0,.5));let B=l(b.hold/1.1,0,1),q=B*B*(3-2*B),D=l(q+b.boost,0,1);b.p=D;let I=.04+D*p;b.contact.copy(b.c).addScaledVector(b.dir,b.r),sg(b,I,X,22),h.copy(G.origin).addScaledVector(G.direction,b.t0).addScaledVector(b.dir,b.depth-b.r),h.z<Pe+b.r+.04&&(h.z=Pe+b.r+.04);let rt=b.p*B0*Math.max(0,b.sqTop-Pe);b.ax===void 0&&(b.ax=b.sx,b.ay=b.sy);let yt=Math.hypot(b.sx-b.ax,b.sy-b.ay);b.steady=yt<4&&Math.abs(rt-(b.tgt0??-1))<.0015&&Math.abs(rt-b.sq)<.004,b.tgt0=rt,b.steady||(b.ax=b.sx,b.ay=b.sy),b.sq+=(rt-b.sq)*(1-Math.exp(-X*5));let wt=(b.sqTop-G.origin.z)/G.direction.z;wt>0&&(b.sqx=G.origin.x+G.direction.x*wt,b.sqy=G.origin.y+G.direction.y*wt),b.c.copy(h)}function ag(b){b.set(0,0,0);for(let G=0;G<Z.length;G+=3)b.x+=Z[G],b.y+=Z[G+1],b.z+=Z[G+2];return b.divideScalar(O)}function og(b){return u.bag?b.set(0,0,Pe+lh):b.set(0,u.mold.pitch/2,.25)}function cg(b){if(u=b,Oo=null,Et(u.mold||V),Mt=z.reshape(u),W.attributes.rest.needsUpdate=!0,f.configure(u),C=u.shell.thickness??g,u.pistachio&&!on&&(on=fb(s,u.mold,f.noiseGLSL),e.add(on.group)),on&&(on.group.visible=!!u.pistachio),n.shadow.normalBias=u.pistachio?.004:.025,ce.set(u.chip[0]),fe.set(u.chip[1]),Le.set(u.crumb[0]),Ye.set(u.crumb[1]),u.juice){Cd.color.set(u.juice.color);let G=new s.Color(u.juice.color);xh=[G.r,G.g,G.b].map(X=>Math.round(X*255)).join(",")}W0()}let zo=0,lr=!1,Bo=0;function lg(){zo=0,lr=!1,Bo=0,qt=0,Z.set(Q),At.fill(0),N.set(Q),k.set(ot),st=0;for(let b=0;b<se;b++)ne[b].on=!1,ee.setMatrixAt(b,it);ee.instanceMatrix.needsUpdate=!0;for(let b=0;b<ft;b++)oe[b].on=!1,Jt.setMatrixAt(b,it);Jt.instanceMatrix.needsUpdate=!0,kt(),U?.dispose(),U=ob(s,e,m,z,u,C),{pieces:E,joints:A,smoothed:j,skin:gt}=U;for(let b of E)b.c[0]=b.c0[0],b.c[1]=b.c0[1],b.c[2]=b.c0[2];if(Pt=1,!u.mold&&!u.twistWrap)for(let b=0;b<45;b++)zt(1/60,!0);Xt(),le=10;for(let b=0;b<ca;b++)Uo[b].on=!1,Ki.setMatrixAt(b,it);Ki.instanceMatrix.needsUpdate=!0,Do=!1,St.fill(0),W.attributes.juice.needsUpdate=!0,Es=u.juice?140:0,ii.clearRect(0,0,512,512),Rs=0,No.clear(),mh=[],u.bag&&(ci.fill(Pe),Ed(300),Ad()),Ud=7,Dd()}function hg(){N.set(Z);for(let b=0;b<$;b++){let G=xt[2*b]*3,X=xt[2*b+1]*3;k[b]=Math.hypot(Z[X]-Z[G],Z[X+1]-Z[G+1],Z[X+2]-Z[G+2])}At.fill(0)}function ug(){i.size<Bo&&hg(),Bo=i.size;let b=i.size>0;if(b){for(let X of i.values())if(!X.steady){b=!1;break}}zo=b?zo+1:0;let G=zo>=12||(u.mold||u.twistWrap)&&i.size===0&&st<=0;return G&&!lr&&At.fill(0),lr=G,G}function fg(b){let G=Bo,X=ug();if(!X){if(zt(b,!1),st>0){st-=b;let B=1-Math.exp(-b*5);for(let q=0;q<3*O;q++)N[q]+=(Q[q]-N[q])*B;for(let q=0;q<$;q++)k[q]+=(ot[q]-k[q])*B}if((i.size>0||st>0)&&(z.smooth(Z,.33),z.smooth(Z,-.34),z.smooth(N,.33),z.smooth(N,-.34),Mn))for(let B=0;B<3*O;B+=3)Mn.contain(Z,B,.06);jt(b),u.bag&&Dt(b);for(let B of i.values())B.squish>.06&&(r.squish=Math.max(r.squish,Math.min(1,B.squish*4)),B.squish=0)}return(!u.twistWrap||!X||G!==i.size)&&Ed(12),Ei(b),X||Se(b),Q0(b),tg(b),Dd(),!0}return{scene:e,select:cg,reset:lg,advance:fg,fit:eg,beginPointer:ig,advancePointer:rg,keyboardPoint:og,get shellThickness(){return C},round(){st=.9}}}function cb(s,t,e){let n=Math.atan2(e,s),i=.93*(1+.03*Math.cos(5*n)*(1-t*t)),r=(t>=0?.8*t:.66*t)-.09*Math.exp(-(1-t)/.035)+.05*Math.exp(-(1+t)/.05),a=32*Math.PI/180,o=r*Math.sin(a)+e*i*Math.cos(a);return[s*i,r*Math.cos(a)-e*i*Math.sin(a),o<-.72?-.72+(o+.72)*.35:o]}function lb(s,t,e){let n=s.createLinearGradient(0,0,0,e);n.addColorStop(0,"#B92224"),n.addColorStop(.35,"#DE3B2C"),n.addColorStop(.7,"#E5492F"),n.addColorStop(1,"#CF3029"),s.fillStyle=n,s.fillRect(0,0,t,e);for(let i=0;i<6;i++){let r=i/5*t,a=s.createLinearGradient(r-90,0,r+90,0);a.addColorStop(0,"rgba(255,150,100,0)"),a.addColorStop(.5,"rgba(255,150,100,0.16)"),a.addColorStop(1,"rgba(255,150,100,0)"),s.fillStyle=a,s.fillRect(r-90,0,180,e)}s.fillStyle="#3F8B3B",s.beginPath(),s.moveTo(0,0);for(let i=0;i<=t;i+=4){let r=i/t*5%1,a=Math.abs(r-.5)*2;s.lineTo(i,40+230*Math.pow(1-a,2.4))}s.lineTo(t,0),s.closePath(),s.fill(),s.fillStyle="#2E6A2B",s.fillRect(0,0,t,26)}function hb(){let s=(M,P,T)=>Math.max(P,Math.min(T,M)),i=[0,.035,.075,.125,.18,.3,.4,.5,.6,.7,.82,.875,.925,.965];function r(M){let P=[];for(let T=0;T<M;T++)for(let S of i)P.push((T+S-M/2)*.82);return P.push(M/2*.82),P}function a(M,P){let T=s(Math.round(M/.82),-1,1)*.82,S=(P<0?-.5:.5)*.82,L=Math.abs(M-T),v=Math.abs(P-S),w=.07,C=Math.max(0,w-Math.abs(L-v)),V=.82/2-Math.max(L,v)-C*C/(4*w),z=s((V-.008)/.106,0,1),U=.35;return-.025+.195*(z<U?z*z/(2*U):z>1-U?1-U-(1-z)*(1-z)/(2*U):z-U/2)/(1-U)}let o=r(3),l=r(2),c=o.length-1,h=l.length-1,u=o.length,f=[],d=[],m=[];function x(M,P,T,S,L){L?d.push([M,P,S],[P,T,S]):d.push([M,P,T],[M,T,S])}for(let M of l)for(let P of o){let S=s(P,-1.186,1.186),L=s(M,-.82+.044,.82-.044),v=P-S,w=M-L,C=.044/Math.max(.044,Math.hypot(v,w));if(f.push([S+v*C,L+w*C,a(P,M)]),Math.abs(P)<1.23-1e-6&&Math.abs(M)<.82-1e-6){let z=a(P-.002,M)-a(P+.002,M),U=a(P,M-.002)-a(P,M+.002),O=2*.002,$=Math.hypot(z,U,O);m.push([z/$,U/$,O/$])}else{let V=Math.hypot(v,w);m.push([.6*v/V,.6*w/V,.8])}}let g=f.length;for(let M=0;M<g;M++)f.push([f[M][0]*(1-.015/1.23),f[M][1]*(1-.015/.82),-.195]);for(let M=0;M<h;M++)for(let P=0;P<c;P++){let T=M*u+P,S=T+1,L=T+u,v=L+1,w=(M+P)%2;x(T,S,v,L,w),x(g+T,g+L,g+v,g+S,w)}let p=[];for(let M=0;M<c;M++)p.push(M);for(let M=0;M<h;M++)p.push(M*u+c);for(let M=c;M>0;M--)p.push(h*u+M);for(let M=h;M>0;M--)p.push(M*u);let y=p;for(let M of[-.052,-.168,-.195]){let P=p.map(T=>M===-.195?T+g:f.push([f[T][0],f[T][1],M])-1);for(let T=0;T<p.length;T++){let S=(T+1)%p.length;x(y[T],P[T],P[S],y[S],!1)}y=P}function _(M,P){let T=(M-1.5)*.82,S=(1-P)*.82,L=s(o.findIndex(z=>z>=T)-1,0,c-1),v=s(l.findIndex(z=>z>=S)-1,0,h-1),w=(T-o[L])/(o[L+1]-o[L]),C=(S-l[v])/(l[v+1]-l[v]),V=4*(v*c+L);return(v+L)%2?w+C<=1?{face:V,weights:[1-w-C,w,C]}:{face:V+1,weights:[1-C,w+C-1,1-w]}:C<=w?{face:V,weights:[1-w,w-C,C]}:{face:V+1,weights:[1-C,w,C-w]}}return{v:f,f:d,frontNormals:m,frontAnchor:_,pitch:.82}}function ub(s,t,e){let n=s.createLinearGradient(0,0,t,e);n.addColorStop(0,"#713921"),n.addColorStop(.55,"#6D351E"),n.addColorStop(1,"#713C23"),s.fillStyle=n,s.fillRect(0,0,t,e)}function fb(s,t,e){let{clamp:n}=s.MathUtils,i=new s.Vector3(0,0,1),r=new s.Vector3,a=new s.Vector3,o=new s.Object3D;function l(g,p){let y=["#C5B635","#D3A333","#D29A45","#AAB42B"],_=["#806421","#A46729","#773B24","#686321"],M=new s.Color(y[g]),P=new s.Color(_[g]),T=M.clone().lerp(new s.Color("#DCC059"),.23),S=[],L=[],v=[],w=[],C=[],V=[],z=[],U=[],O=[],$=11+g,ht=[-.18,.08,.85],xt=p()*2*Math.PI;for(let Y=0;Y<$;Y++){let tt=(Y+.24*(p()-.5))*2*Math.PI/$,k=.97+.09*Math.cos(3*tt+xt)+.065*(p()-.5),ot=k*Math.sin(tt)*(.66+.09*g),Mt=Math.min(k*Math.cos(tt),.58+.19*ot),Et=n(1.8*Math.cos(tt-2.6)+.25+.22*(p()-.5),0,1),W=.91-.19*Et+.06*(p()-.5);S.push([.75*Mt,.76*ot,0]),L.push([Mt,ot,.29+.12*p()]);let Z=[W*Mt-.04,W*ot+.04,.72+.18*Mt-.25*ot+.1*(p()-.5)];v.push(Z);let Ct=.91-Et*(g===2?.53:.29);w.push(ht.map((Ft,N)=>Ft+(Z[N]-Ft)*Ct+(N===2?.045:0)));let At=.9+.17*p();C.push(M.clone().lerp(P,.23+.77*Et).multiplyScalar(.72*At)),V.push(M.clone().lerp(P,.94*Et).multiplyScalar(At)),z.push(M.clone().lerp(P,(g===2?.68:.38)*Et).multiplyScalar(At))}function Q(Y,tt,k,ot,Mt,Et){U.push(...Y,...tt,...k);for(let W of[ot,Mt,Et])O.push(W.r,W.g,W.b)}for(let Y=0;Y<$;Y++){let tt=(Y+1)%$,k=C[Y],ot=C[tt],Mt=V[Y],Et=V[tt],W=z[Y],Z=z[tt];Q(S[Y],S[tt],L[tt],k,ot,ot),Q(S[Y],L[tt],L[Y],k,ot,k),Q(L[Y],L[tt],v[tt],k,ot,Et),Q(L[Y],v[tt],v[Y],k,Et,Mt),Q(v[Y],v[tt],w[tt],Mt,Et,Z),Q(v[Y],w[tt],w[Y],Mt,Z,W),Q(ht,w[Y],w[tt],T,W,Z),Q([0,0,0],S[tt],S[Y],k,ot,k)}let et=new s.BufferGeometry;return et.setAttribute("position",new s.Float32BufferAttribute(U,3)),et.setAttribute("color",new s.Float32BufferAttribute(O,3)),et.computeVertexNormals(),et}let c=5355642,h=()=>(c=Math.imul(1664525,c)+1013904223>>>0,c/4294967296),u=[[.35,.55,.088,3],[.3,.28,.075,0],[.49,.38,.068,2],[.43,.145,.052,2],[.62,.14,.053,1],[.205,.435,.047,1],[.56,.265,.036,3],[.49,.67,.034,1],[.29,.77,.029,1],[.83,.225,.038,1],[.24,.165,.031,0],[.64,.37,.026,1],[.74,.085,.025,2],[.69,.59,.027,2],[.315,.171,.031,1],[.17,.12,.03,3],[.57,.54,.028,2],[.75,.36,.027,0],[.46,.49,.022,3]];for(let g=0;u.length<61&&g<340;g++){let p=2*Math.PI*h(),y=Math.sqrt(h()),_=.44+.395*y*Math.cos(p),M=.35+.395*y*Math.sin(p),P=.006+.024*h()**1.6;_<.11||M<.06||u.some(([T,S,L])=>Math.hypot(T-_,S-M)<.76*(L+P))||u.push([_,M,P,Math.floor(h()*4)])}let f=new s.MeshStandardMaterial({vertexColors:!0,roughness:.8,envMapIntensity:.38});f.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vKernel;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKernel=position;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vKernel;
`+e).replace("#include <color_fragment>",`#include <color_fragment>
      float fiber=vnoise(vKernel*vec3(6.0,11.0,8.0));
      diffuseColor.rgb*=0.76+0.39*fiber+0.09*vnoise(vKernel*29.0);
    `)};let d=new s.Group,m=[];d.name="开心果碎";for(let g=0;g<4;g++){let p=u.filter(_=>_[3]===g),y=new s.InstancedMesh(l(g,h),f,p.length);y.castShadow=!0,y.receiveShadow=!0,y.frustumCulled=!1,y.instanceMatrix.setUsage(s.DynamicDrawUsage),d.add(y),p.forEach(([_,M,P],T)=>{let S=P*t.pitch,L=2*Math.PI*h(),v=.83+.23*h();y.setColorAt(T,new s.Color(v,v*(.94+.08*h()),v*.93)),m.push({...t.frontAnchor(_+.015,M+.025),mesh:y,index:T,radius:S,scale:new s.Vector3(S*(.9+.26*h()),S,S*(.8+.41*h())),twist:new s.Quaternion().setFromAxisAngle(i,L)})})}function x(g,p,y,_,M){let{rest:P,normals:T,faces:S}=g;for(let L of m){let v=p.pieces[p.facePieces[L.face]],w=!v.crushed,C=w?P:y,V=w?T:_;o.position.set(0,0,0),a.set(0,0,0);for(let z=0;z<3;z++){let U=3*S[3*L.face+z],O=L.weights[z];o.position.addScaledVector(r.fromArray(C,U),O),a.addScaledVector(r.fromArray(V,U),O)}o.position.addScaledVector(a,(w?M:.004)-.04*L.radius),o.quaternion.setFromUnitVectors(i,a.normalize()).multiply(L.twist),w&&(o.position.sub(r.fromArray(v.c0)).applyQuaternion(v.mesh.quaternion).add(v.mesh.position),o.quaternion.premultiply(v.mesh.quaternion)),o.scale.copy(L.scale),o.updateMatrix(),L.mesh.setMatrixAt(L.index,o.matrix)}for(let L of d.children)L.instanceMatrix.needsUpdate=!0}return{group:d,sync:x}}function D0(s,t,e){let n=2*Math.PI,i=-.024,r=-.048,a=(K,at,ct)=>Math.min(ct,Math.max(at,K));function o(K,at,ct){let vt=a((ct-K)/(at-K),0,1);return vt*vt*(3-2*vt)}let l=14183;function c(){return l=Math.imul(l,1664525)+1013904223>>>0,l/4294967296}function h(K,at,ct,vt){return(Math.abs(Math.cos(K)/at)**vt+Math.abs(Math.sin(K)/ct)**vt)**(-1/vt)}function u(K){return h(K,1.08,1.005,3.55)*(1+.017*Math.sin(3*K+.8)+.012*Math.sin(5*K-.55)+.007*Math.cos(9*K))}function f(K){return h(K,.625,.602,2.25)*(1+.029*Math.cos(3*K-.7)-.015*Math.sin(5*K+.4)+.012*Math.cos(7*K+1.2))}function d(K,at){let ct=Math.atan2(at,K),vt=Math.hypot(K,at)/u(ct),bt=Math.exp(-(((vt-.765)/.265)**2));return .261+(.089+.013*Math.sin(3*ct)-.009*Math.cos(7*ct))*bt-.053*o(.89,.987,vt)+.008*Math.sin(4.1*K+2.8*at)}function m(K,at){let ct=K-i,vt=at-r;return Math.hypot(ct,vt)/f(Math.atan2(vt,ct))}function x(K){if(K<=.9)return .385*(1-K**2.55)**.67;let at=a((K-.9)/.145,0,1),ct=.385*(1-.9**2.55)**.67,vt=-.385*.67*2.55*.9**1.55*(1-.9**2.55)**-.33;return(1-at)**2*(ct*(1+2*at)+.145*vt*at)}function g(K,at){let ct=m(K,at);return d(K,at)+.029+x(ct)*(1+.07*K-.04*at)}function p(){let at=document.createElement("canvas");at.width=at.height=1024;let ct=at.getContext("2d");ct.fillStyle="#fff",ct.fillRect(0,0,1024,1024);let vt=["#344c0f","#4d6515","#647b1c","#768427","#365918","#7c9134","#294614"];function bt(Vt,Wt,Dt,te,jt){ct.save(),ct.translate((.5+Vt/2.8)*1024,(.5-Wt/2.8)*1024),ct.rotate(jt),ct.scale(1024/2.8*Dt,1024/2.8*te);let se=c()*1.7-.85,ee=ue=>se*Math.sin(Math.PI*ue)+.18*Math.sin(5.8*ue),ne=Array.from({length:8},(ue,Le)=>Math.sin(Math.PI*Le/7)**.65*(.18+.43*c()));ct.fillStyle=vt[Math.floor(c()*vt.length)],ct.beginPath();for(let ue=0;ue<=7;ue++){let Le=ue/7;ct.lineTo(Le-.5,ee(Le)+ne[ue])}for(let ue=7;ue>=0;ue--){let Le=ue/7;ct.lineTo(Le-.5,ee(Le)-ne[ue]*(.55+c()))}ct.closePath(),ct.fill(),ct.beginPath(),ct.moveTo(-.44,.02),ct.quadraticCurveTo(-.02,se*1.75+.08,.4,ee(.9)),ct.strokeStyle="rgba(170,174,68,.65)",ct.lineWidth=.11,ct.stroke(),ct.restore()}let kt=[[-.67,.23],[-.49,.53],[.6,.36],[.49,-.53],[-.29,-.67],[.07,.73],[-.82,-.21],[.79,.04],[-.15,.11],[-.34,-.21],[.19,-.43],[.25,.32],[.43,.73]];for(let[Vt,Wt]of kt){let Dt=16+Math.floor(c()*20),te=c()*n;for(let jt=0;jt<Dt;jt++){let se=(c()+c()-1)*.18,ee=(c()+c()-1)*.095,ne=.009+c()**1.7*.053;bt(Vt+se*Math.cos(te)-ee*Math.sin(te),Wt+se*Math.sin(te)+ee*Math.cos(te),ne,ne*(.19+.41*c()),te+3.8*c())}}for(let Vt=0;Vt<145;Vt++){let Wt=c()*n,Dt=Math.sqrt(c())*u(Wt)*.96,te=.008+.032*c()**2;bt(Dt*Math.cos(Wt),Dt*Math.sin(Wt),te,te*(.18+.28*c()),c()*n)}let Nt=new s.CanvasTexture(at);return Nt.colorSpace=s.SRGBColorSpace,Nt.anisotropy=4,Nt}let y=new s.Scene;y.background=new s.Color("#f5f4f0"),y.environment=t;let _=new s.DirectionalLight("#fff9ee",1.05);_.position.set(-3.2,3.4,6.2),y.add(_);let M=p(),P=new s.MeshPhysicalMaterial({vertexColors:!0,roughness:.5,clearcoat:.13,clearcoatRoughness:.28,envMapIntensity:.55}),T=new s.MeshPhysicalMaterial({map:M,vertexColors:!0,color:"#fff8cf",transmission:.51,thickness:.03,ior:1.43,attenuationColor:"#fff1bd",attenuationDistance:.48,roughness:.29,clearcoat:.34,clearcoatRoughness:.19,envMapIntensity:.6});T.onBeforeCompile=K=>{K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
attribute float waxRim; varying float vWaxRim;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWaxRim = waxRim;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying float vWaxRim;`).replace("#include <transmission_fragment>",s.ShaderChunk.transmission_fragment.replace("material.transmission = transmission;","material.transmission = (transmission + .23 * vWaxRim) * mix(.12, 1., smoothstep(.06,.62,diffuseColor.g));"))};let S=new s.MeshPhysicalMaterial({vertexColors:!0,roughness:.24,clearcoat:.74,clearcoatRoughness:.13,ior:1.38,specularIntensity:.55,envMapIntensity:.44,toneMapped:!1});S.onBeforeCompile=K=>{K.fragmentShader=K.fragmentShader.replace("#include <opaque_fragment>",`
      float pigment = 1.0 - smoothstep(.055, .33, outgoingLight.b);
      outgoingLight *= mix(vec3(1.), vec3(1.20, 1.19, .035), pigment);
      #include <opaque_fragment>`)};function L(){let at=document.createElement("canvas");at.width=at.height=256;let ct=at.getContext("2d"),vt=ct.createImageData(256,256);for(let Nt=0;Nt<256;Nt++)for(let Vt=0;Vt<256;Vt++){let Wt=(Vt/256-.5)*3.75,Dt=(.5-Nt/256)*3.75,te=Math.atan2(Dt,Wt),jt=Math.hypot(Wt,Dt)-u(te),se=.21*Math.exp(-(Math.max(0,jt+.012)**2)/.006),ee=.18*Math.exp(-(Math.max(0,jt+.1+.055*Dt-.045*Wt)**2)/.085),ne=4*(Nt*256+Vt);vt.data[ne]=66,vt.data[ne+1]=50,vt.data[ne+2]=78,vt.data[ne+3]=255*(se+ee)}ct.putImageData(vt,0,0);let bt=new s.CanvasTexture(at);bt.colorSpace=s.SRGBColorSpace;let kt=new s.Mesh(new s.PlaneGeometry(3.75,3.75),new s.MeshBasicMaterial({map:bt,transparent:!0,depthWrite:!1,toneMapped:!1}));kt.position.set(.035,-.053,-.012),kt.renderOrder=-1,y.add(kt)}L();let v=new _d,w=new s.Color;function C(K,at){let ct=[],vt=[],bt=[],kt=[],Nt=[];function Vt(jt,se,ee,ne,ue){let Le=ct.length;return ct.push({x:jt,y:se,z:ee,bind:v.bind(jt,se),...ue}),vt.push(jt,se,ee),kt.push(.5+jt/2.8,.5+se/2.8),ne&&bt.push(ne.r,ne.g,ne.b),Le}function Wt(jt,se){for(let ee=0;ee<se.length;ee++){let ne=(ee+1)%se.length;typeof jt=="number"?Nt.push(jt,se[ee],se[ne]):Nt.push(jt[ee],se[ee],se[ne],jt[ee],se[ne],jt[ne])}}function Dt(jt,se){for(let ee=0;ee<jt.length-1;ee++)Nt.push(jt[ee],se[ee],se[ee+1],jt[ee],se[ee+1],jt[ee+1])}function te(){let jt=new s.BufferGeometry;jt.setAttribute("position",new s.Float32BufferAttribute(vt,3).setUsage(s.DynamicDrawUsage)),bt.length&&jt.setAttribute("color",new s.Float32BufferAttribute(bt,3)),jt.setAttribute("uv",new s.Float32BufferAttribute(kt,2)),jt.setIndex(Nt),jt.computeVertexNormals(),jt.computeBoundingSphere(),jt.boundingSphere.radius+=.55;let se=new s.Mesh(jt,K);return se.name=at,y.add(se),{vertices:ct,mesh:se,geo:jt,pos:jt.attributes.position}}return{add:Vt,stitch:Wt,strip:Dt,finish:te}}function V(K,at){return Array.from({length:K},(ct,vt)=>at(n*vt/K,vt))}let z=new s.Color("#f5d75d"),U=new s.Color("#ecac84");function O(){let K=C(P,"奶黄色蛋白"),at=K.add(0,0,d(0,0),z,{height:1}),ct=Array.from({length:25},(bt,kt)=>[(kt+1)*.967/25,null,0]);ct.push([.982,.229,.1],[.996,.196,.3],[1.003,.151,.78],[1,.105,.91],[.991,.069,.75],[.971,.04,.5],[.935,.022,.21],[.86,.016,.05]);for(let[bt,kt,Nt]of ct){let Vt=V(112,Wt=>{let Dt=bt*u(Wt),te=Dt*Math.cos(Wt),jt=Dt*Math.sin(Wt),se=kt===null?d(te,jt):kt+.006*Math.sin(3*Wt+.5),ee=Math.exp(-(((m(te,jt)-1)/.11)**2));return w.copy(z).lerp(U,Nt).multiplyScalar(1-.14*ee+.021*Math.sin(te*8+jt*4)),K.add(te,jt,se,w,{height:a(se/.28,0,1)})});K.stitch(at,Vt),at=Vt}let vt=K.add(0,0,.016,z,{height:0});return K.stitch(vt,at.slice().reverse()),K.finish()}let $=O(),ht=[[-.52,.49],[-.08,.62],[.39,.46],[-.66,-.08],[-.19,.1],[.44,.24],[-.45,-.48],[.085,-.43],[.55,-.42],[.12,-.065]].map(([K,at])=>{let ct=f(Math.atan2(at,K));return[i+K*ct,r+at*ct]}),xt=[5,29,54,75,100,123,145,163,183,205,227,249,268,291,315,341].map(K=>K*Math.PI/180),Q=ht.length,et=[1.12,.91,1.24,1.08,.93,1.26,1.1,.87,1.2,1.05,.89,1.17,1.28,1.07,.92,1.24];xt.forEach((K,at)=>{let ct=f(K)*et[at];ht.push([i+ct*Math.cos(K),r+ct*Math.sin(K)])});let Y=ht.length;for(let K of xt){let at=.967*u(K);ht.push([at*Math.cos(K),at*Math.sin(K)])}let tt=[],k=new Map;function ot(K,at){let ct=Math.min(K,at)+":"+Math.max(K,at);if(!k.has(ct)){let bt=Math.min(K,at),kt=Math.max(K,at),Nt=ht[bt],Vt=ht[kt],Wt=Vt[0]-Nt[0],Dt=Vt[1]-Nt[1],te=0;bt>=Y&&(te=xt[kt-Y]-xt[bt-Y],te>Math.PI&&(te-=n));let jt=Math.max(3,Math.ceil((te?1.2*Math.abs(te):Math.hypot(Wt,Dt))/.031)),se=(c()-.5)*.16,ee=(c()-.5)*.05,ne=Array.from({length:jt+1},(ue,Le)=>{let Ye=Le/jt;if(te){let R=xt[bt-Y]+te*Ye,it=.967*u(R);return[it*Math.cos(R),it*Math.sin(R)]}let Ze=Math.sin(Math.PI*Ye)*(se+ee*Math.sin(2*Math.PI*Ye));return[Nt[0]+Wt*Ye-Dt*Ze,Nt[1]+Dt*Ye+Wt*Ze]});k.set(ct,ne)}let vt=k.get(ct);return K<at?vt:vt.slice().reverse()}function Mt(K){let at=[];for(let ct=0;ct<K.length;ct++)at.push(...ot(K[ct],K[(ct+1)%K.length]).slice(0,-1));return at}function Et(){let K=C(T,"整颗包覆的极浅黄半透明蜡壳"),at=[[3,4,1,0],[4,9,5,2,1],[6,7,9,4,3],[7,8,5,9]],ct=[5,2,1,0,3,6,7,8];ct.forEach((bt,kt)=>{let Nt=ct[(kt+1)%8],Vt=Q+2*kt,Wt=Vt+1,Dt=Q+(2*kt+2)%16;kt===1||kt===5?at.push([bt,Vt,Wt],[bt,Wt,Dt,Nt]):at.push([bt,Vt,Wt,Dt,Nt])});let vt=[0,1,3,5,6,8,9,11,12,14,15,16];for(let bt=1;bt<vt.length;bt++){let kt=vt[bt-1],Nt=vt[bt],Vt=[Q+kt%16];for(let Wt=kt;Wt<=Nt;Wt++)Vt.push(Y+Wt%16);for(let Wt=Nt;Wt>kt;Wt--)Vt.push(Q+Wt%16);at.push(Vt)}for(let bt of at){let jt=function(ne,ue,Le,Ye,Ze,R=!1){let it=m(ne,ue);return{cell:Dt,bevel:Le,side:Ye,height:Ze,wrap:R,cap:1-o(.75,1.54,it),bulge:x(it)/.385}},se=function(ne,ue,Le,Ye){let Ze=g(ne,ue),R=.002,it=(g(ne-R,ue)-g(ne+R,ue))/(2*R),mt=(g(ne,ue-R)-g(ne,ue+R))/(2*R);return w.setRGB(1,1,1).multiplyScalar(1+.016*Math.sin(4*ne+5*ue)-(Ye?.08:0)),K.add(ne,ue,Ze,w,{...jt(ne,ue,Le,Ye,1),nx:it,ny:mt})},kt=Mt(bt),Nt=0,Vt=0,Wt=0;kt.forEach(([ne,ue],Le)=>{let Ye=kt[(Le+1)%kt.length],Ze=ne*Ye[1]-ue*Ye[0];Nt+=Ze,Vt+=(ne+Ye[0])*Ze,Wt+=(ue+Ye[1])*Ze});let Dt={x:Vt/(3*Nt),y:Wt/(3*Nt),area:Nt*.5,threshold:.44+.13*c(),maxOpen:0,open:0,broken:!1,dx:0,dy:0,tiltX:(c()-.5)*.55,tiltY:(c()-.5)*.52,dip:.009+.025*c()},te=o(.69,1.48,m(Dt.x,Dt.y));Dt.yolkWeight=1-te,Dt.dip*=1-.83*te,Dt.tiltX*=1-.5*te,Dt.tiltY*=1-.5*te,tt.push(Dt);let ee=se(Dt.x,Dt.y,0,0);for(let[ne,ue,Le]of[[.14,0,0],[.29,0,0],[.44,0,0],[.58,0,0],[.71,0,0],[.82,0,0],[.91,0,0],[.965,.14,0],[.992,.58,0],[1,1,0],[1,1,1]]){let Ye=kt.map(([Ze,R])=>se(Dt.x+(Ze-Dt.x)*ne,Dt.y+(R-Dt.y)*ne,ue,Le));K.stitch(ee,Ye),ee=Ye}for(let ne=0;ne<bt.length;ne++){let ue=bt[ne],Le=bt[(ne+1)%bt.length];if(ue<Y||Le<Y)continue;let Ye=ot(ue,Le),Ze=Ye.map(([R,it])=>se(R,it,0,0));for(let[R,it]of[[.982,.261],[1,.233],[1.016,.188],[1.02,.125],[1.01,.076],[.986,.038],[.95,.01],[.81,.004],[.56,.004],[.3,.004],[0,.004]]){let mt=Ye.map(([_t,ft])=>{let Yt=Math.atan2(ft,_t),Jt=u(Yt)*R,oe=Jt*Math.cos(Yt),he=Jt*Math.sin(Yt),ce=a((it-.004)/.258,0,1);return w.setRGB(1,1,1),K.add(oe,he,it+(it>.075?.005*Math.sin(3*Yt+.5):0),w,jt(oe,he,0,0,ce,!0))});K.strip(Ze,mt),Ze=mt}}}return K.finish()}let W=Et(),Z=tt.reduce((K,at)=>K+at.area*at.yolkWeight,0),Ct=new s.Float32BufferAttribute(new Float32Array(W.vertices.length),1);W.geo.setAttribute("waxRim",Ct.setUsage(s.DynamicDrawUsage));let At=112,Ft=new Float32Array(At),N=new Float32Array(At),St=V(At,K=>{let at=(ct,vt)=>Math.exp((Math.cos(K-ct)-1)/vt);return .045+.38*at(.76,.054)+.34*at(-1.71,.095)+.19*at(-.2,.045)+.19*at(2.9,.068)}),H=V(At,K=>{let at=f(K)*.9,ct=i+Math.cos(K)*at,vt=r+Math.sin(K)*at;return tt.map(bt=>Math.exp(-((ct-bt.x)**2+(vt-bt.y)**2)/.16))}),st=new s.Color("#ff6500"),nt=new s.Color("#ed4e00");function ut(){let K=C(S,"浓橙色流心蛋黄");function at(vt,bt,kt){let Nt=Math.cos(vt),Vt=Math.sin(vt),Wt=.986*f(vt)*kt,Dt=i+Wt*Nt,te=r+Wt*Vt,jt=x(m(Dt,te))/.385,se=d(Dt,te),ee=o(.77,1,kt),ne=se+.008+jt*.385*(1+.07*Dt-.04*te)-.055-.014*ee;return w.copy(st).lerp(nt,.46*ee+.1*(1+Math.sin(9*Dt-3*te))),K.add(Dt,te,ne,w,{t:kt,i:bt,dx:Nt,dy:Vt,bulge:jt})}let ct=at(0,0,0);for(let vt=1;vt<=35;vt++){let bt=V(At,(kt,Nt)=>at(kt,Nt,vt/35));K.stitch(ct,bt),ct=bt}return K.finish()}let dt=ut(),E=new s.ShaderMaterial({transparent:!0,depthWrite:!1,side:s.DoubleSide,forceSinglePass:!0,vertexShader:`
      attribute float skirt;
      varying vec3 eye, surfaceNormal;
      varying float loose;
      void main(){
        vec4 p = modelViewMatrix * vec4(position, 1.);
        eye = -p.xyz; surfaceNormal = normalMatrix * normal; loose = skirt;
        gl_Position = projectionMatrix * p;
      }`,fragmentShader:`
      varying vec3 eye, surfaceNormal;
      varying float loose;
      float panel(vec3 r, vec3 axis, vec3 across, vec2 halfSize){
        vec3 u = normalize(across - axis * dot(across, axis)), v = cross(axis,u);
        float f = dot(r,axis);
        vec2 p = abs(vec2(dot(r,u),dot(r,v))) / max(.02,f) - halfSize;
        return (1.-smoothstep(-.022,.028,max(p.x,p.y))) * step(.01,f);
      }
      void main(){
        vec3 n = normalize(surfaceNormal), v = normalize(eye);
        if(dot(v,n)<0.) n=-n;
        vec3 r=reflect(-v,n);
        float strip=panel(r,normalize(vec3(-.62,.42,.75)),normalize(vec3(.90,.27,0.)),vec2(.60,.076));
        float windowLight=panel(r,normalize(vec3(.54,.58,.65)),normalize(vec3(.53,-.79,0.)),vec2(.36,.15));
        float low=panel(r,normalize(vec3(.17,-.83,.43)),vec3(1.,0.,0.),vec2(.61,.054));
        float glint=max(strip,max(.85*windowLight,.73*low));
        float fres=pow(1.-max(0.,dot(n,v)),2.7);
        float dark=(.43+.57*smoothstep(-.18,.67,-r.y))*(.025+.038*loose+.54*fres);
        float bright=glint*(.22+.49*loose+.20*fres);
        float alpha=clamp(dark*(.30+.70*loose)+bright+.07*fres,0.,.86);
        vec3 c=mix(vec3(.20,.22,.23),vec3(1.,.995,.97),clamp((bright+.07*fres)/max(.001,alpha),0.,1.));
        gl_FragColor=vec4(c,alpha);
        #include <colorspace_fragment>
      }`});function A(){let K=C(E,"包住蛋黄的透明薄膜"),at=[],ct=Array.from({length:24},(Vt,Wt)=>({angle:n*(Wt+.68*c())/24,start:.49+.48*c(),bend:(c()-.5)*1.03,width:.017+.039*c(),lift:.038+.17*c(),curl:(c()-.5)*.19})),vt=[[-.99,.68,-.18,.1,.017],[-.87,-.48,-.31,-.16,.01],[.88,.83,.35,.13,.024],[.63,-.85,.35,-.38,.012],[-.31,1.01,-.06,.63,.018]];function bt(Vt,Wt){let Dt=Math.cos(Vt),te=Math.sin(Vt),jt=u(Vt),se=.148+.15*Math.max(0,te)+.04*Math.sin(3*Vt+.7)+.048*Math.cos(5*Vt-.9)+.019*Math.sin(11*Vt+.4),ee=Wt*(jt+se),ne=ee/jt,ue=ee*Dt,Le=ee*te,Ye=o(.8,1.12,ne),Ze=0,R=0;for(let ce of ct){let fe=o(ce.start,1.24,ne),de=Vt-ce.angle-ce.bend*(1.13-ne)-ce.curl*Math.sin(4*ne+.4),ze=Math.atan2(Math.sin(de),Math.cos(de))*Math.max(.2,ee),Qe=ce.width*(.51+.65*Wt),Oe=Math.exp(-(Math.abs(ze/Qe)**1.37));Ze+=ce.lift*fe*(Oe-.27*Math.exp(-(((ze-1.4*Qe)/(1.6*Qe))**2))),R+=.036*fe*Oe*Math.sign(ce.bend)}for(let[ce,fe,de,ze,Qe]of vt){let Oe=de-ce,on=ze-fe,Be=((ue-ce)*Oe+(Le-fe)*on)/(Oe*Oe+on*on);if(Be<=0||Be>=1)continue;let Se=Math.hypot(ue-ce-Be*Oe,Le-fe-Be*on);Ze+=Qe*Math.sin(Math.PI*Be)**.6*Math.exp(-((Se/.021)**2))}let it=o(.967,1.13,ne),mt=.022+.105*Math.max(0,te)+.11*(.5+.5*Math.sin(5*Vt+1.1))**3+.07*(.5+.5*Math.cos(9*Vt-.6))**4,_t=m(ue,Le),ft=.022*Math.exp(-(((_t-.99)/.18)**2)),Yt=(d(ue,Le)+.034+ft)*(1-it)+mt*it,Jt=x(_t)*(1+.07*ue-.04*Le),oe=x(_t/1.25)*(1+.07*ue-.04*Le),he=Yt+.012+Jt+Ze;return at.push(Ye),K.add(ue+R*-te,Le+R*Dt,he,null,{base:Yt,rise:Jt,extended:oe,wrinkle:Ze,flex:1-it})}let kt=bt(0,0);for(let Vt=1;Vt<=48;Vt++){let Wt=V(168,Dt=>bt(Dt,Vt/48));K.stitch(kt,Wt),kt=Wt}let Nt=K.finish();return Nt.geo.setAttribute("skirt",new s.Float32BufferAttribute(at,1)),Nt.mesh.renderOrder=5,Nt}let j=A(),gt={width:1.08,depth:1.005},lt=0,pt=0,It=0,Pt=0,zt=!0,qt=W.geo.attributes.normal;function le(){for(let K=0;K<$.vertices.length;K++){let at=$.vertices[K],ct=at.height,vt=v.read(v.dent,at.bind),bt=1+ct*(.033*lt+.018*pt);$.pos.setXYZ(K,at.x*bt-.052*ct*v.read(v.dx,at.bind),at.y*bt-.052*ct*v.read(v.dy,at.bind),at.z-ct*(.031*lt+1*vt))}$.pos.needsUpdate=!0,$.geo.computeVertexNormals()}function Tt(){let K=ge(),at=Kt(),ct=1+.033*lt+.018*pt;for(let vt=0;vt<W.vertices.length;vt++){let bt=W.vertices[vt],kt=bt.cell,Nt=kt.open,Vt=bt.x-kt.x,Wt=bt.y-kt.y,Dt=v.read(v.dx,bt.bind),te=v.read(v.dy,bt.bind),jt=bt.height,se=1+jt*(ct-1),ee=bt.cap*(K-ct),ne=bt.x*se+jt*((bt.x-i)*ee+Nt*(kt.dx-.19*Vt)-.048*Dt),ue=bt.y*se+jt*((bt.y-r)*ee+Nt*(kt.dy-.19*Wt)-.048*te),Le=bt.z+jt*(-.031*lt-at*bt.bulge-(1+.13*bt.cap)*v.read(v.dent,bt.bind)+Nt*(Vt*kt.tiltX+Wt*kt.tiltY-kt.dip-.02*bt.bevel))-.028*bt.side;W.pos.setXYZ(vt,ne,ue,Math.max(.003,Le)),Ct.setX(vt,Nt*(bt.side?1:bt.bevel))}Ct.needsUpdate=!0,W.pos.needsUpdate=!0,W.geo.computeVertexNormals();for(let vt=0;vt<W.vertices.length;vt++){let bt=W.vertices[vt];if(bt.side||bt.wrap)continue;let kt=bt.cell.open,Nt=1-Math.min(1,kt*(.24+1.3*bt.bevel)),Vt=(1-bt.cap*at/.385)/(ct+bt.cap*(K-ct)),Wt=bt.nx*Vt+1.13*v.read(v.dx,bt.bind)-kt*bt.cell.tiltX,Dt=bt.ny*Vt+1.13*v.read(v.dy,bt.bind)-kt*bt.cell.tiltY,te=1/Math.hypot(Wt,Dt,1);qt.setXYZ(vt,qt.getX(vt)*(1-Nt)+Wt*te*Nt,qt.getY(vt)*(1-Nt)+Dt*te*Nt,qt.getZ(vt)*(1-Nt)+te*Nt)}qt.needsUpdate=!0}function ge(){return 1+.23*pt+.044*lt}function Kt(){return .192*pt+.065*lt}function Xt(){let K=ge(),at=Kt(),ct=1+.033*lt+.018*pt;for(let vt=0;vt<dt.vertices.length;vt++){let bt=dt.vertices[vt],kt=Ft[bt.i],Nt=o(.67,1,bt.t),Vt=i+(bt.x-i)*K+kt*Nt*bt.dx,Wt=r+(bt.y-r)*K+kt*Nt*bt.dy,Dt=o(.004,.07,kt)*o(.7,.975,bt.t),te=bt.z-bt.bulge*at-.031*lt-1.13*v.read(v.dent,bt.bind);if(Dt>0){let jt=Vt/ct,se=Wt/ct,ee=d(jt,se)-.031*lt-v.read(v.dent,v.bind(jt,se)),ne=.059*Math.sin(Math.PI*a((bt.t-.71)/.29,0,1))+.008;te+=(ee+ne-te)*Dt}dt.pos.setXYZ(vt,Vt-.046*v.read(v.dx,bt.bind),Wt-.046*v.read(v.dy,bt.bind),te)}dt.pos.needsUpdate=!0,dt.geo.computeVertexNormals()}function Qt(){let K=Math.min(1,1.1*pt+.16*lt),at=Kt();for(let ct=0;ct<j.vertices.length;ct++){let vt=j.vertices[ct],bt=v.read(v.dent,vt.bind),kt=vt.flex,Nt=1+kt*(.028*lt+.013*pt),Vt=vt.rise+(vt.extended-vt.rise)*K,Wt=vt.base+.012+Vt*(1-at/.385)+vt.wrinkle*(1-.23*lt*kt)-kt*(.03*lt+1.08*bt)+pt*kt*.012;j.pos.setXYZ(ct,vt.x*Nt-kt*.045*v.read(v.dx,vt.bind),vt.y*Nt-kt*.045*v.read(v.dy,vt.bind),Wt)}j.pos.needsUpdate=!0,j.geo.computeVertexNormals()}function Zt(){le(),Xt(),Tt(),Qt()}function ae(){for(let K of[v.dent,v.plastic,v.velocity,v.load,v.dx,v.dy])K.fill(0);for(let K of tt)K.open=K.maxOpen=K.dx=K.dy=0,K.broken=!1;Ft.fill(0),N.fill(0),lt=pt=It=Pt=0,Zt(),zt=!0}function xe(K,at){let ct=v.bind(K,at),vt=ge(),bt=m(i+(K-i)/vt,r+(at-r)/vt);return d(K,at)+.029+x(bt)*(1+.07*K-.04*at)*(1-Kt()/.385)-.031*lt-1.1*v.read(v.dent,ct)}function Ve(K,at){return Math.hypot(K,at)<=u(Math.atan2(at,K))*(1+.033*lt+.018*pt)?$.mesh:null}function Me(K){let at=K.intersectObjects([W.mesh,$.mesh,dt.mesh],!1)[0];return at&&{body:$.mesh,point:at.point}}function Ot(K,at){for(let ct of tt){let vt=ct.x+ct.dx*ct.open-K.sqx,bt=ct.y+ct.dy*ct.open-K.sqy,kt=vt*vt+bt*bt,Nt=K.p*Math.exp(-kt/(.25+.23*at));if(!(Nt<ct.threshold)){if(!ct.broken){ct.broken=!0,e.cracks++;let Vt=Math.sqrt(kt)+.18,Wt=1-.86*o(.52,.97,Math.hypot(ct.x,ct.y)/u(Math.atan2(ct.y,ct.x)));ct.dx=Wt*(.2*(ct.x-i)+.049*vt/Vt),ct.dy=Wt*(.2*(ct.y-r)+.049*bt/Vt)}ct.maxOpen=Math.max(ct.maxOpen,Math.min(1,.37+(Nt-ct.threshold)*1.95))}}}function J(K,at){let ct=0,vt=0;v.load.fill(0);for(let Dt of at){if(!Dt.tableBody||!Ve(Dt.sqx,Dt.sqy)||Dt.p<=.001)continue;ct=Math.min(1,ct+Dt.p*.92),v.press(Dt.sqx,Dt.sqy,Dt.p,1.06);let te=1-o(.91,1.22,m(i+(Dt.sqx-i)/ge(),r+(Dt.sqy-r)/ge()));vt=Math.min(1,vt+Dt.p*te),Ot(Dt,te)}if(ct&&(Pt=1.55),Pt<=0&&!ct){let Dt=zt;return zt=!1,Dt}Pt=Math.max(0,Pt-K);let bt=lt,kt=1-Math.exp(-K*11);lt+=(ct-lt)*kt,ct&&lt-bt>.012&&(e.squish=Math.max(e.squish,ct*.58));let Nt=Math.max(1,Math.ceil(K/.012)),Vt=zt||Math.abs(lt-bt)>4e-5;for(let Dt=0;Dt<Nt;Dt++)Vt=v.advance(K/Nt)||Vt;let Wt=0;for(let Dt of tt){let te=(Dt.maxOpen-Dt.open)*(1-Math.exp(-K*8));Dt.open+=te,te>2e-5&&(Vt=!0),Wt+=Dt.open*Dt.area*Dt.yolkWeight}if(Wt>0&&(It=Math.max(It,o(.44,.91,vt))),pt=It*Wt/Z,pt>0)for(let Dt=0;Dt<At;Dt++){let te=0;for(let se=0;se<tt.length;se++)te=Math.max(te,tt[se].open*H[Dt][se]);N[Dt]=Math.max(N[Dt],St[Dt]*te*It*(.76+.24*ct));let jt=(N[Dt]-Ft[Dt])*(1-Math.exp(-K*3.4));Ft[Dt]+=jt,jt>1e-5&&(Vt=!0)}return Vt&&(v.gradients(),Zt()),zt=!1,Vt}let Gt=null;function Bt(K,at,ct){let kt=new s.Vector3(0,.025,.19);K.up.set(.07,1,0),K.position.set(0,kt.y-Math.sin(.3)*6.5,kt.z+Math.cos(.3)*6.5),K.lookAt(kt),K.updateMatrixWorld(),Gt??(Gt=oh.fromMeshes(K,[$.mesh,W.mesh,j.mesh])),Gt.fitCamera(K,at,ct),y.updateMatrixWorld(!0),zt=!0}return{kit:gt,scene:y,reset:ae,fit:Bt,hit:Me,topAt:Ve,surfaceZ:xe,advance:J}}var db={name:"小海豹奶糖",bag:!0,twistWrap:!0,camTilt:21,coreSpeck:.035,shell:{thickness:.027,rough:.39,coat:.33,coatRough:.29,sheen:.06,edge:[.92,.79,.65],edgeAmt:.44,speck:.012,grain:.12},core:"#e4c7a8",coreSheen:"#fff2dc",chip:["#f5e3c8","#fff6e7"],crumb:["#ead3b9","#fff0db"],shape(s,t,e){let n=1.045-.14*t-.032*e*e+.013*s*t,i=Math.max(0,-t-.52),r=Math.max(0,-e-.72),a=1;if(e>0&&t<-.18){let o=(Math.atan2(Math.abs(s),e)-.8)*.76,l=Math.asin(t)+.7,c=(.82*o+.57*l)/.19,h=(.57*o-.82*l)/.12;a+=.13*Math.exp(-.85*(c*c+h*h)**1.35)}return[a*(1.135*s*n+.024*t*t),a*(.985*t+.44*i*i),a*((e>=0?1.015:.79)*e+.86*r*r)]},draw(s,t,e){let n=s.createLinearGradient(0,0,0,e);n.addColorStop(0,"#fff4e1"),n.addColorStop(.51,"#fff0d9"),n.addColorStop(1,"#eed6b9"),s.fillStyle=n,s.fillRect(0,0,t,e),s.save(),s.translate(t/2,e*.605),s.scale(t/(2*Math.PI),e/Math.PI);function i(a,o,l,c,h,u=0){s.fillStyle=h,s.beginPath(),s.ellipse(a,o,l,c,u,0,2*Math.PI),s.fill()}function r(a,o,l,c,h,u,f,d){s.save(),s.translate(a,o),s.rotate(h),s.scale(l,c);let m=s.createRadialGradient(-.34,-.48,.04,0,0,1.14);m.addColorStop(0,u),m.addColorStop(.52,f),m.addColorStop(1,d),i(0,0,1,1,m),s.restore()}for(let a of[-1,1]){s.save(),s.translate(a*.8,.7-.105*Math.PI),s.rotate(-a*.49),s.scale(.247,.127);let o=s.createRadialGradient(-.11,-.31,.16,0,.13,1.14);o.addColorStop(0,"rgba(255,249,230,.65)"),o.addColorStop(.66,"rgba(255,245,223,.22)"),o.addColorStop(.87,"rgba(188,145,112,.15)"),o.addColorStop(1,"rgba(188,145,112,0)"),s.fillStyle=o,s.fillRect(-1.3,-1.3,2.6,2.7),s.restore(),r(a*.207,-.056,.043,.052,0,"#544746","#292529","#17161a"),i(a*.207-.012,-.074,.009,.01,"#f6eee4");for(let l=0;l<2;l++)r(a*(.341+l*.052),.04-l*.007,.014,.036,-.31,"#f9c4bd","#edb0ab","#e1a19d")}r(-.055,.048,.064,.069,.27,"#d5dfe4","#b5c2cc","#8d9da9"),r(.055,.048,.063,.068,-.28,"#dce4e8","#bbc7ce","#919fac"),r(0,-.01,.036,.029,0,"#747c89","#464d58","#31353e"),s.restore()}},yd=class{constructor(t,e){this.radius=t,this.centerY=e}clearance(t,e){return this.radius-Math.hypot(t,e-this.centerY)}scaleAt(t,e,n){let i=e-this.centerY,r=t*t+i*i,a=this.radius-n;return r>a*a?a/Math.sqrt(r):1}contain(t,e,n){let i=this.scaleAt(t[e],t[e+1],n);i<1&&(t[e]*=i,t[e+1]=this.centerY+(t[e+1]-this.centerY)*i)}},vd=class{constructor(t,e,n,i,r,a,o){this.rest=e,this.normals=n,this.seam=i,this.triangles=r,this.incident=a,this.directions=o,this.indices=new Uint16Array(e.length),this.weights=new Float32Array(e.length),this.restNormals=new Float32Array(e.length),this.live=new Float32Array(e.length),this.liveNormals=new Float32Array(e.length),this.u=new Float32Array(e.length/3),this.v=new Float32Array(e.length/3),this.triangle=new t.Triangle,this.query=new t.Vector3,this.closest=new t.Vector3,this.bary=new t.Vector3;for(let l=0;l<this.u.length;l++)this.bind(l)}bind(t){let e=3*t,n=this.triangle,i=this.indices,r=this.weights,a=this.query.fromArray(this.seam,e);if(i.fill(t,e,e+3),r.set([1,0,0],e),Math.abs(a.x-this.rest[e])+Math.abs(a.y-this.rest[e+1])+Math.abs(a.z-this.rest[e+2])>1e-7){let u=1/0;for(let f of this.incident[t]){let d=3*f,m=this.triangles[d],x=this.triangles[d+1],g=this.triangles[d+2];n.a.fromArray(this.rest,3*m),n.b.fromArray(this.rest,3*x),n.c.fromArray(this.rest,3*g),n.closestPointToPoint(a,this.closest);let p=a.distanceToSquared(this.closest);p>=u||(u=p,n.getBarycoord(this.closest,this.bary),i.set([m,x,g],e),this.bary.toArray(r,e))}}let o=0,l=0,c=0;for(let u=0;u<3;u++){let f=0,d=0;for(let m=0;m<3;m++){let x=3*i[e+m]+u,g=r[e+m];f+=g*this.rest[x],d+=g*this.normals[x]}this.seam[e+u]=f,this.restNormals[e+u]=d}for(let u=0;u<3;u++){let f=this.directions[i[e+u]],d=r[e+u];o+=d*f[0],l+=d*f[1],c+=d*f[2]}this.u[t]=.5+Math.atan2(o,c)/(2*Math.PI),this.v[t]=.5+Math.asin(Math.max(-1,Math.min(1,l/Math.hypot(o,l,c))))/Math.PI;let h=Math.hypot(this.restNormals[e],this.restNormals[e+1],this.restNormals[e+2])||1;for(let u=0;u<3;u++)this.restNormals[e+u]/=h}sample(t,e){for(let n=0;n<this.live.length;n+=3){let i=3*this.indices[n],r=3*this.indices[n+1],a=3*this.indices[n+2],o=this.weights[n],l=this.weights[n+1],c=this.weights[n+2];for(let u=0;u<3;u++)this.live[n+u]=o*t[i+u]+l*t[r+u]+c*t[a+u],this.liveNormals[n+u]=o*e[i+u]+l*e[r+u]+c*e[a+u];let h=Math.hypot(this.liveNormals[n],this.liveNormals[n+1],this.liveNormals[n+2])||1;for(let u=0;u<3;u++)this.liveNormals[n+u]/=h}}fitPiece(t,e,n,i,r){let a=t.mesh.geometry,o=a.attributes.position,l=a.attributes.normal,c=a.userData.waxPosition,h=a.userData.waxNormal,u=a.attributes.whiten.array,[f,d,m,x]=t.q,g=t.cf>=.999?.42:0;for(let p=0;p<t.vi.length;p++){let y=3*p,_=3*t.vi[p],M=t.vo[p]?e:.004,P=this.liveNormals[_],T=this.liveNormals[_+1],S=this.liveNormals[_+2],L=this.live[_]+c[y]+t.c0[0]-this.seam[_]+(P-this.restNormals[_])*M,v=this.live[_+1]+c[y+1]+t.c0[1]-this.seam[_+1]+(T-this.restNormals[_+1])*M,w=this.live[_+2]+c[y+2]+t.c0[2]-this.seam[_+2]+(S-this.restNormals[_+2])*M;if(g){let C=c[y],V=c[y+1],z=c[y+2],U=2*(d*z-m*V),O=2*(m*C-f*z),$=2*(f*V-d*C),ht=t.c[0]+C+x*U+d*$-m*O-L,xt=t.c[1]+V+x*O+m*U-f*$-v,Q=t.c[2]+z+x*$+f*O-d*U-w,et=ht*P+xt*T+Q*S,Y=et-Math.max(-.012,Math.min(.012,et));L+=g*(ht-P*Y),v+=g*(xt-T*Y),w+=g*(Q-S*Y)}if(o.setXYZ(p,L,v,Math.max(i+.002,w)),n.contain(o.array,y,.015),g&&(o.array[y+2]=Math.min(o.array[y+2],Math.max(i+.002,r(o.array[y],o.array[y+1])-.002))),u[p]<.7)l.setXYZ(p,P,T,S);else{let C=h[y],V=h[y+1],z=h[y+2],U=2*(d*z-m*V),O=2*(m*C-f*z),$=2*(f*V-d*C);l.setXYZ(p,C+x*U+d*$-m*O,V+x*O+m*U-f*$,z+x*$+f*O-d*U)}}o.needsUpdate=!0,l.needsUpdate=!0,t.mesh.position.set(0,0,0),t.mesh.quaternion.identity()}};function pb(s){let o=Math.PI*2,l=Array.from({length:72},(C,V)=>V*o/72),c=new s.BufferAttribute(new Float32Array(6408*3),3).setUsage(s.DynamicDrawUsage),h=new Float32Array(6408),u=[];for(let C=0;C<89;C++){let V=Math.abs((C-20)*2/48-1);for(let z=0;z<72;z++){let U=C*72+z,O=C*72+(z+1)%72;h[U]=Math.min(1,.12+.83*V*V),C+1<89&&u.push(U,O,U+72,O,O+72,U+72)}}let f=new s.BufferGeometry;f.setIndex(u),f.setAttribute("position",c),f.setAttribute("gather",new s.BufferAttribute(h,1));let d=new s.ShaderMaterial({transparent:!0,depthWrite:!1,side:s.DoubleSide,toneMapped:!1,extensions:{derivatives:!0},vertexShader:`
      attribute float gather;
      varying float vGather;
      varying vec3 vNormal, vEye;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        vNormal = normalMatrix * normal; vEye = -eye.xyz; vGather = gather;
        gl_Position = projectionMatrix * eye;
      }`,fragmentShader:`
      varying float vGather;
      varying vec3 vNormal, vEye;
      float stripLight(vec3 reflection, vec3 direction, vec2 size) {
        vec3 axis = normalize(direction);
        vec3 right = normalize(cross(vec3(0., 1., 0.), axis));
        vec2 d = abs(vec2(dot(reflection, right), dot(reflection, cross(axis, right))));
        return step(0., dot(reflection, axis)) *
          (1. - smoothstep(size.x * .74, size.x, d.x)) * (1. - smoothstep(size.y * .75, size.y, d.y));
      }
      void main() {
        vec3 eye = normalize(vEye), smoothN = normalize(vNormal);
        vec3 facet = normalize(cross(dFdx(vEye), dFdy(vEye)));
        if (dot(smoothN, facet) < 0.) facet = -facet;
        vec3 n = normalize(mix(smoothN, facet, .02 + .44 * smoothstep(.45, 1., vGather)));
        vec3 ray = reflect(-eye, n);
        float rim = pow(1. - abs(dot(n, eye)), 2.2);
        float white = max(stripLight(ray, vec3(-.70,.50,.70), vec2(.17,.74)),
          .91 * stripLight(ray, vec3(.82,.35,.50), vec2(.22,.47)));
        white = max(white, .73 * stripLight(ray, vec3(.06,.93,-.23), vec2(.70,.12)));
        float dark = stripLight(ray, vec3(.34,-.68,.45), vec2(.32,.64));
        float glass = .004 + .026 * vGather + rim * (.07 + .19 * vGather) + dark * (.05 + .20 * vGather);
        float light = white * (.14 + .52 * vGather + .16 * rim);
        vec3 reflected = mix(vec3(.41,.37,.34), vec3(.995,.99,.98), light / max(.001, glass + light));
        gl_FragColor = vec4(reflected, min(.90, glass + light));
        #include <colorspace_fragment>
      }`}),m=new s.Mesh(f,d);m.renderOrder=3,m.frustumCulled=!1;let x=new s.Group;x.add(m);let g=document.createElement("canvas");g.width=320,g.height=144;let p=g.getContext("2d"),y="58,88,102";function _(C,V,z,U,O){p.save(),p.translate(C,V),p.scale(z,U);let $=p.createRadialGradient(0,0,0,0,0,1);$.addColorStop(0,"rgba("+y+","+O+")"),$.addColorStop(.62,"rgba("+y+","+O*.55+")"),$.addColorStop(1,"rgba("+y+",0)"),p.fillStyle=$,p.fillRect(-1,-1,2,2),p.restore()}_(167,79,106,64,.33),_(53,73,38,23,.1),_(268,75,38,23,.1);let M=new s.CanvasTexture(g);M.colorSpace=s.SRGBColorSpace;let P=new s.Mesh(new s.PlaneGeometry(4.54,2.5),new s.MeshBasicMaterial({map:M,transparent:!0,depthWrite:!1,toneMapped:!1}));x.add(P);let T=new Float32Array(49),S=new Float32Array(49),L=new Float32Array(49),v=c.array;function w(C,V,z,U,O){let $=1/0,ht=-1/0;for(let Y=0;Y<C.length;Y+=3)$=Math.min($,C[Y]),ht=Math.max(ht,C[Y]);let xt=ht-$;T.fill(1/0),S.fill(-1/0),L.fill(V);for(let Y=0;Y<C.length;Y+=3){let tt=(C[Y]-$)/xt*48,k=C[Y+1],ot=C[Y+2],Mt=Math.floor(tt),Et=Math.min(48,Mt+1);T[Mt]=Math.min(T[Mt],k),S[Mt]=Math.max(S[Mt],k),L[Mt]=Math.max(L[Mt],ot),T[Et]=Math.min(T[Et],k),S[Et]=Math.max(S[Et],k),L[Et]=Math.max(L[Et],ot)}for(let Y=1;Y<48;Y++){if(Number.isFinite(T[Y]))continue;let tt=Y+1;for(;!Number.isFinite(T[tt]);)tt++;let k=Y-1;for(;Y<tt;Y++){let ot=(Y-k)/(tt-k);T[Y]=T[k]+ot*(T[tt]-T[k]),S[Y]=S[k]+ot*(S[tt]-S[k]),L[Y]=L[k]+ot*(L[tt]-L[k])}}let Q=[...U.values()].filter(Y=>Y.p>0&&Y.dir.z<0);for(let Y=0;Y<=48;Y++){let tt=Y/48,k=2*tt-1,ot=Math.abs(k),Mt=$+xt*tt+k*.032,Et=Math.sqrt(Math.max(0,O.radius*O.radius-Mt*Mt)),W=Math.min(S[Y]+.028,O.centerY+Et),Z=Math.max(T[Y]-.028,O.centerY-Et),Ct=(Z+W)*.5,At=(W-Z)*.5,Ft=V+(L[Y]-V)*.39;for(let N=0;N<72;N++){let St=l[N],H=Math.sin(St),st=Math.cos(St),nt=8*St+k*2.9+.63*Math.sin(3*St-k*3.7)+.48*Math.sin(St+k*5),ut=(1-Math.abs(Math.sin(nt*.5)))**2,dt=.007+ot**2.6*.063,E=Math.max(O.centerY-Et,Math.min(O.centerY+Et,Ct+st*(At+dt*ut))),A=V+.004+(Ft-V)*(1+H);if(H>=0){let j=Math.min(1,H*4.4);A=Ft+(Math.max(Ft,z(Mt,E))-Ft)*j;for(let gt of Q){let lt=Mt-gt.sqx,pt=E-gt.sqy,It=lt*lt+pt*pt;dt+=.046*gt.p*Math.exp(-6*It)*Math.min(1,It*28)}A+=.01+H*dt*ut}c.setXYZ((Y+20)*72+N,Mt,E,A)}}let et=Math.max(...L)-V;for(let Y of[-1,1]){let tt=20+(Y>0?48:0),k=(Y>0?ht:$)+Y*.032,ot=(T[Y>0?48:0]+S[Y>0?48:0])*.5,Mt=V+Math.max(.16,et*.4),Et=k+Y*.185,W=Y>0?.42:-.27;for(let Z=0;Z<72;Z++){let Ct=l[Z],At=(tt*72+Z)*3,Ft=v[At+1],N=v[At+2];for(let St=1;St<=20;St++){let H,st,nt;if(St<=7){let ut=St/7,dt=Ct+Y*1.45*ut,E=Math.cos(10*Ct+.9*Math.sin(3*Ct+W)),A=ut*(2-ut);H=k+(Et-k)*ut,st=Ft+(ot+(.067+.016*E)*Math.cos(dt)-Ft)*A,nt=N+(Mt+(.056+.014*E)*Math.sin(dt)-N)*A}else{let ut=(St-7)/13,dt=Ct+Y*(1.45+.64*ut),E=Math.cos(10*Ct+.9*Math.sin(3*Ct+W)+ut*(.5+.5*Math.sin(Ct))),A=ut*(1.18-.18*ut),j=.045*Math.cos(3*Ct+W)+.025*Math.sin(8*Ct-W);H=Et+Y*(.6*ut+j*ut*ut),st=ot+Y*.052*ut+(.067+.445*A+(.016+.055*A)*E)*Math.cos(dt),nt=Mt+.04*ut+(.056+.09*A+(.014+.09*A)*E)*Math.sin(dt)}c.setXYZ((tt+St*Y)*72+Z,H,st,Math.max(V+.005,nt))}}}c.needsUpdate=!0,f.computeVertexNormals(),P.position.set(($+ht)/2+.025,-.02,V-.006)}return{group:x,film:m,update:w}}function N0(){return{tomato:{name:"小番茄",label:"袋装小番茄",background:"#DCEBE0",resetLabel:"换一颗",help:"隔着袋子按住小番茄，等它噗地爆汁。",bag:!0,camTilt:-6,shape:cb,draw:lb,shell:{rough:.32,coat:.9,coatRough:.15,edge:[.97,.72,.64],edgeAmt:.3,speck:.08},core:"#EE9C8A",coreSheen:"#FFD6CC",chip:["#D8372D","#F07A55"],crumb:["#E8553E","#FAD0C0"],juice:{word:"爆汁",color:"#CF2A1A",core:"#D93A2A",size:[.018,.042],drip:[.25,.6]}},chocolate:{name:"开心果脆巧",background:"#F2E6D5",resetLabel:"换一板",help:"按住一格，捏开脆壳，露出开心果夹心。",mold:hb(),displayScale:1,pressDepth:.27,flex:.075,hardness:.48,coreSpeck:.045,draw:ub,shell:{thickness:.024,rough:.43,coat:.28,coatRough:.3,sheen:.025,edge:[.28,.12,.06],edgeAmt:.45,speck:.003,grain:.5},core:"#97AE51",coreSheen:"#D2DE90",pistachio:!0,chip:["#502818","#74442D"],crumb:["#643921","#986449"]},egg:{name:"爆浆鸡蛋",background:"#E8DCEE",resetLabel:"换一颗",help:"按住蛋白捏碎薄壳，按住中间挤出蛋黄。"},seal:{...db,background:"#D3E8EE",resetLabel:"换一颗",help:"隔着糖纸捏碎薄壳，揉一揉软软的奶糖。"}}}function ch(s){return'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+s+"</svg>"}var mb=ch('<path d="M7 10a6 6 0 0 0-3.2 3.6L2.5 17c-.8 2.2 1 3.6 3.1 3.6h12.8c2.1 0 3.9-1.4 3.1-3.6l-1.3-3.4A6 6 0 0 0 17 10"/><path d="M9.8 3.5V9a2.2 2.2 0 0 0 4.4 0V3.5M8.2 15v.6m7.6-.6v.6M5.6 6 4 4.6M18.4 6 20 4.6"/>'),gb=ch('<path d="M3.5 11a8.5 8.5 0 1 1 1.7 6M3.5 5.5V11H9"/>'),xb=ch('<path d="M3 9h3l6-5v16l-6-5H3Z"/><path class="on" d="M16 8.5a5 5 0 0 1 0 7M18.5 5a9.5 9.5 0 0 1 0 14"/><path class="off" d="m16 10 5 5m0-5-5 5"/>'),_b=ch('<rect x="8" y="4" width="8" height="16" rx="2"/><path class="on" d="M4.5 8v8m15-8v8M1.5 10v4m21-4v4"/><path class="off" d="M3 3l18 18"/>'),yb={tomato:`<g transform="rotate(-11 18 18)" stroke="#854735" stroke-width="1.25">
  <path fill="#e96046" d="M17 9C11 6 3 11 4 21 5 29 12 33 19 31 28 32 33 23 31 15 29 10 24 7 17 9Z"/>
  <path fill="#ad3328" stroke="none" opacity=".45" d="M6 24Q19 34 31 18Q30 31 19 31Q10 32 6 24Z"/>
  <path fill="#63954e" stroke="#46713c" d="M16 9 12 4Q17 5 19 8L20 2 22 3 21 8 29 7 22 11 24 15 18 12 11 14 14 10 8 8Z"/>
  <path stroke="#ffdcc4" stroke-width="2.6" d="M9 20q0-3 2.6-4.5"/><circle cx="9.7" cy="24" r=".9" fill="#ffe5cd" stroke="none"/></g>`,chocolate:`<g transform="rotate(-18 18 18)">
  <rect x="2" y="7" width="32" height="23" rx="3.5" fill="#613824" stroke="#562e23" stroke-width="1.4"/>
  <g fill="#985a3c" stroke="#c4815a" stroke-width=".9">${[5,14,23].map(s=>[9.5,18.5].map(t=>`<rect x="${s}" y="${t}" width="7.4" height="7.4" rx="1.6"/>`).join("")).join("")}</g>
  <path fill="#a6b94c" stroke="#727434" d="M21 7h9a4 4 0 0 1 4 4v5l-5-1-1-3-4-1Z"/><path fill="#fff9aa" d="M25 8l3 1-2 2zm4 4 3-2v4z"/>
  <path stroke="#bdcb6d" stroke-width="1.7" d="m6 18 16-9m-10 15 12-8"/></g>`,egg:`<g transform="rotate(-9 18 18)">
  <path fill="#fffdf1" stroke="#bc955d" stroke-width="1.3" d="M2 18Q2 10 10 9C14 8 14 2 22 4S27 10 31 14C37 21 29 29 25 29C18 34 14 28 9 28Q2 28 2 18Z"/>
  <circle cx="18" cy="17" r="8.1" fill="#ef9a1f"/><circle cx="18" cy="16" r="7" fill="#ffc53e"/>
  <path stroke="#fff3c7" stroke-width="2.4" d="M13.5 16q0-3 3.2-4"/></g>`,seal:`<g transform="rotate(5 18 18)">
  <path fill="#8ac3df" stroke="#4987a9" d="M1 12l9 4v5l-9 3 1-6zm34 0-9 4v5l9 3-1-6z"/>
  <path fill="#fffaf2" stroke="#738d9c" stroke-width="1.2" d="M5 20C5 12 11 6 18 6S31 12 31 20Q31 30 18 30T5 20Z"/>
  <g fill="#424650"><circle cx="11" cy="17" r="1.65"/><circle cx="25" cy="17" r="1.65"/><path d="M15.6 18q2.4-1.5 4.8 0L18 21Z"/></g>
  <path stroke="#62544d" stroke-width="1.1" d="M18 20q-1.8 3-3.5 1m3.5-1q1.8 3 3.5 1"/><path stroke="#eea396" stroke-width="2.5" d="M9 21h2m14 0h2"/></g>`};function F0(s,t){let e=Object.entries(t).map(([n,i])=>`
    <button type="button" data-flavor="${n}" aria-pressed="false">
      <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke-linecap="round" stroke-linejoin="round">${yb[n]}</svg>
      <span>${i.label??i.name}</span>
    </button>`).join("");return`<style>${s}</style>
   <div class="tile">
     <h4><span class="badge">${mb}</span>脆皮捏捏 <small lang="en">squish!</small></h4>
     <p id="tip" aria-live="polite" aria-atomic="true"></p>
     <div class="flavors" role="group" aria-label="选择捏捏">${e}</div>
     <div class="surface">
       <canvas tabindex="0" aria-describedby="tip" aria-keyshortcuts="Space Enter"></canvas>
       <div id="rings" aria-hidden="true"></div>
     </div>
     <div class="actions">
       <button type="button" id="reset">${gb}<span></span></button>
       <button type="button" id="roll" hidden></button>
       <button type="button" class="round" id="soundBtn">${xb}</button>
       <button type="button" class="round" id="hapBtn" hidden>${_b}</button>
     </div>
     <label id="hap" aria-hidden="true"><input type="checkbox" switch tabindex="-1"></label>
   </div>`}var O0=`:host{display:block;min-width:0;width:100%;container-type:inline-size;--ink:#3e392f;--paper:#f2e6d5;--serif:"Noto Serif SC","Songti SC","STSong",Georgia,serif;color:var(--ink);font:15px/1.55 "Instrument Sans","Noto Sans SC",system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color-scheme:light}
*,*:before,*:after{box-sizing:border-box}
[hidden]{display:none!important}
.tile{display:grid;position:relative;grid-template-columns:minmax(300px,40%) 1fr;grid-template-rows:34px auto 1fr auto;gap:10px 12px;min-height:277px;align-items:center;background:var(--paper);text-align:left;isolation:isolate}
h4,p{margin:0;padding:0}
h4,.actions,.badge,button{display:flex;align-items:center}
h4{gap:10px;font:800 19px/1.1 var(--serif);letter-spacing:.01em}
h4 small{font:700 21px/1 "Caveat","Ayi Squish Ink","Bradley Hand","Segoe Print",cursive;color:#8b5141;transform:rotate(-5deg);letter-spacing:0}
.badge{height:34px;width:34px;justify-content:center;border-radius:11px;background:#fffcf5d9}
.badge svg{width:21px}
p{font-size:15px;line-height:1.6;color:#534e45;min-height:24px}
.flavors{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;align-content:center}
.actions{gap:8px;flex-wrap:wrap;min-height:38px}
button{justify-content:center;gap:7px;border:1px solid #6347371c;border-radius:30px;height:38px;min-width:38px;padding:0 15px;background:#fffbf1e0;color:var(--ink);font:inherit;font-weight:650;font-size:14px;white-space:nowrap;cursor:pointer;appearance:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:background .18s,transform .18s}
button.round{padding:0}
.flavors button{justify-content:flex-start;gap:9px;border-radius:15px;height:53px;padding:0 8px 0 12px;background:rgba(255,255,255,.48);border:1px solid #54352013;font-weight:550;letter-spacing:.015em}
.flavors button svg{width:31px;height:31px;flex-shrink:0;transition:transform .19s}
.flavors button[aria-pressed=true]{border-color:var(--ink);box-shadow:inset 0 0 0 .65px var(--ink),0 2px 0 var(--ink);background:#fffdf7;font-weight:700}
.flavors button[aria-pressed=true] svg{transform:rotate(-5deg) scale(1.07)}
.flavors button:hover svg{transform:rotate(6deg) scale(1.08)}

button svg{width:18px;height:18px}
button[aria-pressed=true] .off,button[aria-pressed=false] .on{display:none}
button:focus-visible,canvas:focus-visible{outline:2.5px solid #81502d;outline-offset:2px}
#reset{background:var(--ink);color:#fffdf6;border:0;padding:0 19px}
#roll{background:#dde6b7}
@media(hover:hover){button:hover{transform:translateY(-2px);background:#fffdf7}#reset:hover{background:#593922}#roll:hover{background:#ceda9d}}
button:active{transform:scale(.96)}
.surface{position:relative;grid-area:1/2/5/3;min-height:277px;align-self:stretch;min-width:0;isolation:isolate;overflow:hidden;border-radius:12px}
canvas,#rings{position:absolute;inset:0;display:block;width:100%;height:100%}
canvas{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;outline:none}
canvas:active{cursor:grabbing}
canvas:focus-visible{outline-offset:-3px;border-radius:12px}
#rings{pointer-events:none;z-index:1}
.ring{position:absolute;left:-16px;top:-16px;height:32px;width:32px;border:1.5px solid white;box-shadow:0 0 2px #65371780,0 0 10px #fff6;opacity:0;background:#fff1;border-radius:50%}
#hap{position:absolute;opacity:0;pointer-events:none;overflow:hidden;width:1px;height:1px}
@container (max-width:660px){
 .tile{grid-template-columns:100%;grid-template-rows:auto auto auto auto auto;gap:13px;min-height:0}
 .surface{grid-area:4/1;min-height:0;width:100%;height:clamp(178px,78cqw,300px)}
 p{font-size:14px;min-height:22px;line-height:1.55}
 .actions{align-self:center;gap:7px}button,#reset{padding:0 13px;height:40px}
 button.round{padding:0;width:40px}
 .flavors button{height:46px;padding:0 7px;justify-content:center}
 .flavors button svg{height:27px;width:27px}
}
@container (max-width:315px){
 h4{gap:7px;font-size:18px}h4 small{font-size:18px}
 button,#reset{font-size:13px;padding:0 9px}
 .flavors{gap:7px}
 .flavors button{padding:0 2px;gap:4px;letter-spacing:0}
 .flavors button svg{height:23px;width:23px}
 p{min-height:40px}
 .actions{gap:5px}.actions button{min-width:34px}.actions button.round{width:34px}
}
@container (max-width:222px){.flavors{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){button,button svg{transition:none!important;transform:none!important}}
`;function Mb(s,t,e,n){let i=tt=>s.querySelector(tt),r=i("canvas"),a=i("#roll"),o=new Xr({canvas:r,antialias:!0,powerPreference:"high-performance"}),l=new _s,c=new pn(30,1,.1,80),h=new jr(16777215,1.5),u,f,d,m,x,g,p=0,y=0,_=0,M=!0,P=new Map,T={cracks:0,crush:0,land:0,ticks:0,squish:0};t.addEventListener("abort",()=>{cancelAnimationFrame(p),f?.disconnect(),d?.disconnect(),P.clear();let tt=new Set;for(let k of[l,m?.scene])k?.traverse(ot=>{ot.shadow&&tt.add(ot.shadow),ot.geometry&&tt.add(ot.geometry),ot.isInstancedMesh&&tt.add(ot);for(let Mt of[ot.material].flat())if(Mt){tt.add(Mt);for(let Et of Object.values(Mt))Et?.isTexture&&tt.add(Et)}});for(let k of tt)k.dispose();u?.dispose(),o.dispose(),o.getContext().isContextLost()||o.forceContextLoss()},{once:!0}),o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.toneMapping=Ql,o.toneMappingExposure=1.05,o.shadowMap.enabled=!0,o.shadowMap.type=jl;let S=new Ks(o),L=new ah(o);try{u=S.fromScene(L,.04),l.environment=u.texture}finally{L.dispose(),S.dispose()}h.position.set(-2.4,6,3.2),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-3.2,right:3.2,top:3.2,bottom:-3.2,near:1,far:16}),h.shadow.bias=-6e-4,l.add(h,h.target),l.background=new $t;let v=L0(P,()=>{},s,t),w=U0({THREE:Mo,renderer:o,scene:l,sun:h,fingers:P,events:T,feedback:v,onCanRoll(){a.hidden=!1}}),C=0,V=I0({THREE:Mo,camera:c,canvas:r,fingers:P,getModel:()=>x,soft:w,feedback:v,nextId:()=>++C,root:s,signal:t,wake:U}),z=()=>M&&!document.hidden&&!t.aborted&&!o.getContext().isContextLost();function U(){_=performance.now()+1950,!p&&z()&&(y=performance.now(),p=requestAnimationFrame(O))}function O(tt){if(p=0,!!z())try{let k=Math.min((tt-y)/1e3,x===w?.03333333333333333:.1);if(y=tt,k>0){V.update(k);let ot=x===w?w.advance(k):x.advance(k,[...P.values()]);v.flush(T),ot&&o.render(x.scene,c)}(P.size||tt<_)&&(p=requestAnimationFrame(O))}catch(k){e(k)}}function $(){let tt=r.clientWidth,k=r.clientHeight;if(!(!tt||!k||!z()))try{o.setSize(tt,k,!1),c.aspect=tt/k,x.fit(c,tt,k),o.render(x.scene,c)}catch(ot){e(ot)}}function ht(){V.clear(),cancelAnimationFrame(p),p=0}function xt(){z()?($(),performance.now()<_&&U()):ht()}let Q=[...s.querySelectorAll("[data-flavor]")];function et(){ht(),a.hidden=!0;for(let tt in T)T[tt]=0;x.reset(),$()}function Y(tt){if(tt===g)return;let k=n[tt],ot=k.label??k.name;ht(),g=tt,tt==="egg"?(m??(m=D0(Mo,l.environment,T)),x=m):(x=w,w.select(k));let Mt=k.background;x.scene.background.set(Mt),o.toneMappingExposure=k.twistWrap?1.26:1.05,s.host.dataset.toy=tt,s.host.style.setProperty("--paper",Mt);let Et=s.host.parentElement;Et?.matches("section[data-squish-tile], .hb section.wide")&&(Et.style.setProperty("--hbg",Mt),Et.style.setProperty("background-color",Mt));for(let W of Q)W.setAttribute("aria-pressed",String(W.dataset.flavor===tt));i("#tip").textContent=k.help,r.setAttribute("aria-label",ot+"，长按或按住空格键捏一捏"),i("#reset span").textContent=k.resetLabel,a.textContent=k.mold?"压回方形":"揉圆",et()}for(let tt of Q)tt.addEventListener("click",()=>{v.unlock();try{Y(tt.dataset.flavor)}catch(k){e(k)}},{signal:t});if(Y("chocolate"),!t.aborted){i("#reset").addEventListener("click",()=>{v.unlock();try{et()}catch(tt){e(tt)}},{signal:t}),a.addEventListener("click",()=>{x!==w||a.hidden||(V.clear(),v.unlock(),v.squish(.8),w.round(),U())},{signal:t});for(let tt of["pointerdown","pointermove","pointerup","pointercancel","click","dblclick","touchstart","touchmove","touchend","mousedown","mouseup"])s.addEventListener(tt,k=>k.stopPropagation(),{signal:t});for(let tt of["keydown","keyup"])s.addEventListener(tt,k=>{(k.key===" "||k.key==="Enter")&&k.stopPropagation()},{signal:t});document.addEventListener("visibilitychange",xt,{signal:t}),r.addEventListener("webglcontextlost",tt=>{tt.preventDefault(),ht()},{signal:t}),r.addEventListener("webglcontextrestored",xt,{signal:t}),window.ResizeObserver?(f=new ResizeObserver($),f.observe(r)):window.addEventListener("resize",$,{signal:t}),window.IntersectionObserver&&(d=new IntersectionObserver(tt=>{M=tt[tt.length-1].isIntersecting,xt()}),d.observe(r))}}var Md=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}connectedCallback(){if(this.session)return;let t=this.session=new AbortController;this.dataset.state="loading";let e=n=>{t.signal.aborted||(t.abort(),this.dataset.state="failed",console.error("[ayi-squish]",n),this.shadowRoot.innerHTML='<p role="alert">暂时无法显示捏捏。请在支持 WebGL 的浏览器中开启硬件加速后重试。</p>',this.dispatchEvent(new CustomEvent("squish-error")))};try{let n=N0();this.shadowRoot.innerHTML=F0(O0,n),Mb(this.shadowRoot,t.signal,e,n),t.signal.aborted||(this.dataset.state="ready")}catch(n){e(n)}}disconnectedCallback(){this.session?.abort(),this.session=null,this.shadowRoot.replaceChildren()}};customElements.get("ayi-squish")||customElements.define("ayi-squish",Md);})();
