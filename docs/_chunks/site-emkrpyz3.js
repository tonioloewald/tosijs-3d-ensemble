import{Ya,ca}from"./site-tbtswrn5.js";import{h,o,_,e,I,f,a,u,x,r,t,s,Nt,v,U,ai}from"./site-hckmh010.js";import{Er}from"./site-xf6xyr8m.js";import{zs}from"./site-x0qk3tqf.js";import{ua,rc,ha}from"./site-tgybmqbb.js";import{Rt}from"./site-sdr5y55w.js";import{cr}from"./site-xq0hmgcb.js";import{qe}from"./site-m98k7yce.js";import{et}from"./site-6pmcvqcn.js";import{ic}from"./site-abqpkp0x.js";import{Tt}from"./site-8b5061m4.js";import{$i}from"./site-nbw8tmm6.js";import{L}from"./site-q5enan9n.js";import{Ss}from"./site-9r50zje0.js";import{gf,xf,vf,bf}from"./site-kchj3312.js";import{pe,$p}from"./site-0ja7qnpt.js";import{he}from"./site-764pf11z.js";import{Nr,Yr}from"./site-0knnw9az.js";import{P,X,Ju,jc,p}from"./site-z275g9p3.js";import{Ke}from"./site-7qqywy9x.js";import{fe}from"./site-8f875c2p.js";import{B}from"./site-bn7326xq.js";import{g}from"./site-dbvp65bz.js";import{Ei,Un,Ws,it,Lm,gr,ou,Sr,An,JE,Gm,ns,Um}from"./site-1jyavnqq.js";import{C}from"./site-snk4rnyc.js";import{ds}from"./site-c7328h2j.js";import{n,jt}from"./site-95k6y27y.js";import{c}from"./site-h3pwfkan.js";import{i}from"./site-1yf4ncc8.js";var Ge="gaussianPointSplattingBlitVertexShader",_t=`attribute position: vec3f;varying vScreenUv: vec2f;
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.position=vec4f(vertexInputs.position.xy,0.0,1.0);vertexOutputs.vScreenUv=vertexInputs.position.xy*0.5+vec2f(0.5,0.5);
#define CUSTOM_VERTEX_MAIN_END
}
`;if(!i.ShadersStoreWGSL[Ge])i.ShadersStoreWGSL[Ge]=_t;var jO={name:Ge,shader:_t};var ke="gaussianPointSplattingBlitPixelShader",mt=`uniform resolution: vec2f;uniform projZ: vec4f;uniform inverseProjection: mat4x4f;uniform useInverseProjection: f32;uniform logarithmicDepthConstant: f32;varying vScreenUv: vec2f;var<storage,read> accumBuffer : array<vec4f>;var<storage,read> accumDepth : array<f32>;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
let res=uniforms.resolution;let uv=clamp(fragmentInputs.vScreenUv,vec2f(0.0,0.0),vec2f(0.99999,0.99999));let pixel=vec2u(uv*res);let idx=pixel.y*u32(res.x)+pixel.x;let accumulated=accumBuffer[idx];if (accumulated.w<0.0015) {discard;}
fragmentOutputs.color=vec4f(accumulated.rgb,accumulated.w);var depth=accumDepth[idx];if (uniforms.logarithmicDepthConstant>0.0) {var clipW : f32;if (uniforms.useInverseProjection>0.5) {let ndcXY=(vec2f(pixel)+0.5)/res*2.0-1.0;let unprojected=uniforms.inverseProjection*vec4f(ndcXY,depth,1.0);clipW=1.0/unprojected.w;} else {let vz=(depth*uniforms.projZ.w-uniforms.projZ.z)/(uniforms.projZ.x-depth*uniforms.projZ.y);clipW=uniforms.projZ.y*vz+uniforms.projZ.w;}
depth=log2(max(0.000001,1.0+clipW))*uniforms.logarithmicDepthConstant*0.5;}
fragmentOutputs.fragDepth=depth;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;if(!i.ShadersStoreWGSL[ke])i.ShadersStoreWGSL[ke]=mt;var QO={name:ke,shader:mt};var ze="gaussianPointSplattingDepthBlitPixelShader",gt=`uniform resolution: vec2f;uniform depthValues: vec2f;uniform projZ: vec4f;uniform inverseProjection: mat4x4f;uniform useInverseProjection: f32;uniform reverseDepth: f32;varying vScreenUv: vec2f;var<storage,read> accumBuffer : array<vec4f>;var<storage,read> accumDepth : array<f32>;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
let res=uniforms.resolution;let uv=clamp(fragmentInputs.vScreenUv,vec2f(0.0,0.0),vec2f(0.99999,0.99999));let pixel=vec2u(uv*res);let idx=pixel.y*u32(res.x)+pixel.x;if (accumBuffer[idx].w<0.0015) {discard;}
let ndc=accumDepth[idx];var clipZ : f32;if (uniforms.useInverseProjection>0.5) {let ndcXY=(vec2f(pixel)+0.5)/res*2.0-1.0;let unprojected=uniforms.inverseProjection*vec4f(ndcXY,ndc,1.0);clipZ=ndc/unprojected.w;} else {let denom=uniforms.projZ.x-ndc*uniforms.projZ.y;let vz=(ndc*uniforms.projZ.w-uniforms.projZ.z)/denom;clipZ=uniforms.projZ.x*vz+uniforms.projZ.z;}
let signedClipZ=select(clipZ,-clipZ,uniforms.reverseDepth>0.5);let metric=(signedClipZ+uniforms.depthValues.x)/uniforms.depthValues.y;fragmentOutputs.color=vec4f(metric,0.0,0.0,1.0);fragmentOutputs.fragDepth=ndc;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;if(!i.ShadersStoreWGSL[ze])i.ShadersStoreWGSL[ze]=gt;var qO={name:ze,shader:gt};var Ie="gaussianPointSplatting",St=`const GPS_DEPTH_CLEAR : u32=0xFFFFFFFFu;const GPS_DEPTH_MAX_CODE : u32=65534u;const GPS_TWO_PI : f32=6.2831853071795864;const GPS_U32_TO_UNIT : f32=2.3283064365386963e-10; 
const GPS_PARTITION_BUCKETS : u32=65536u;struct GpsUniforms {view : mat4x4f,
viewProjection : mat4x4f,
resNearFar : vec4f,
params0 : vec4f, 
focal : vec4f, 
camPosDeg : vec4f, 
depthNorm : vec4f, 
hiZInfo : vec4f, 
misc : vec4f, 
pixelMap : vec4f, 
projection : mat4x4f,
inverseProjection : mat4x4f,
projectedDepth : vec4f,};fn gpsProjectedDepth(inverseProjection : mat4x4f,ndcXY : vec2f,viewZ : f32)->vec2f {let origin=inverseProjection*vec4f(ndcXY,0.0,1.0);let direction=inverseProjection[2];let depth=(viewZ*origin.w-origin.z)/(direction.z-viewZ*direction.w);return vec2f(depth,1.0/(origin.w+depth*direction.w));}
fn gpsCov2D(covA : vec3f,covB : vec3f,modelView : mat4x4f,projection : mat4x4f,clip : vec4f,pixelScale : vec2f)->mat3x3f {let rowW=vec3f(projection[0].w,projection[1].w,projection[2].w);let rowX=vec3f(projection[0].x,projection[1].x,projection[2].x);let rowY=vec3f(projection[0].y,projection[1].y,projection[2].y);let jx=(rowX-clip.x/clip.w*rowW)*(0.5*pixelScale.x/clip.w);let jy=(rowY-clip.y/clip.w*rowW)*(0.5*pixelScale.y/clip.w);let J=mat3x3f(jx,jy,vec3f(0.0));let T=transpose(mat3x3f(modelView[0].xyz,modelView[1].xyz,modelView[2].xyz))*J;let covariance=mat3x3f(covA.x,covA.y,covA.z,covA.y,covB.x,covB.y,covA.z,covB.y,covB.z);return transpose(T)*covariance*T;}
struct GpsPart {world : mat4x4f,
vis : vec4f, 
dbg0 : vec4f, 
dbg1 : vec4f, 
dbg2 : vec4f, 
dbg3 : vec4f, 
dbg4 : vec4f, };fn gpsInverseMat3(inMatrix : mat3x3f)->mat3x3f {let a00=inMatrix[0][0]; let a01=inMatrix[0][1]; let a02=inMatrix[0][2];let a10=inMatrix[1][0]; let a11=inMatrix[1][1]; let a12=inMatrix[1][2];let a20=inMatrix[2][0]; let a21=inMatrix[2][1]; let a22=inMatrix[2][2];let b01=a22*a11-a12*a21;let b11=-a22*a10+a12*a20;let b21=a21*a10-a11*a20;let det=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,
b11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,
b21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}
struct GpsScreen {pmConicXY : vec4f,
conicZChol : vec4f,
colorOp : vec4f, 
depth : vec4u, };const GPS_FLAG_SATURATE : u32=1u; 
const GPS_FLAG_SCREEN_RECT : u32=2u;const GPS_MAX_ALPHA : f32=0.999;fn gpsPointIntensity(alpha : f32)->f32 {return -log(1.0-min(alpha,GPS_MAX_ALPHA));}
fn gpsGetPixelMean(s : GpsScreen)->vec2f { return s.pmConicXY.xy; }
fn gpsGetConic(s : GpsScreen)->vec3f { return vec3f(s.pmConicXY.z,s.pmConicXY.w,s.conicZChol.x); }
fn gpsGetChol(s : GpsScreen)->vec3f { return s.conicZChol.yzw; }
fn gpsPackRGB565(c : vec3f)->u32 {let r=u32(clamp(c.r,0.0,1.0)*31.0+0.5);let g=u32(clamp(c.g,0.0,1.0)*63.0+0.5);let b=u32(clamp(c.b,0.0,1.0)*31.0+0.5);return (r<<11u) | (g<<5u) | b;}
fn gpsUnpackRGB565(v : u32)->vec3f {return vec3f(
f32((v>>11u) & 31u)/31.0,
f32((v>>5u) & 63u)/63.0,
f32(v & 31u)/31.0
);}
fn gpsPackKey(depthKey : u32,colorKey : u32)->u32 {return (depthKey<<16u) | (colorKey & 0xFFFFu);}
fn gpsKeyColor(key : u32,mask : u32)->vec3f {return gpsUnpackRGB565((key ^ mask) & 0xFFFFu);}
fn gpsPcg(vIn : u32)->u32 {let state=vIn*747796405u+2891336453u;let word=((state>>((state>>28u)+4u)) ^ state)*277803737u;return (word>>22u) ^ word;}
fn gpsHash2(a : u32,b : u32)->u32 {return gpsPcg(a ^ gpsPcg(b));}
fn gpsUnit(state : u32)->f32 {return f32(state)*GPS_U32_TO_UNIT;}
fn gpsBoxMuller(u1 : f32,u2 : f32)->vec2f {let r=sqrt(-2.0*log(max(1e-7,u1)));let theta=GPS_TWO_PI*u2;return vec2f(r*cos(theta),r*sin(theta));}
const GPS_LI2_MAX : f32=1.6449340668482264; 
fn gpsDilog(x : f32)->f32 {var y=-6.09201442e-01;y=y*x+1.79126616e+00;y=y*x+-2.14953223e+00;y=y*x+1.26304372e+00;y=y*x+-4.59069895e-01;y=y*x+-1.87417414e-01;y=y*x+1.99603130e+00;y=y*x+5.99669467e-05;let s=1.0-x;if (s>0.0) {y+=s*log(max(s,1e-37));}
return y;}
fn gpsInvDilog(x : f32)->f32 {let t=min(x/GPS_LI2_MAX,1.0);var y=-1.27463503e+01;y=y*t+5.88993459e+01;y=y*t+-1.16025780e+02;y=y*t+1.26945827e+02;y=y*t+-8.43108826e+01;y=y*t+3.48799862e+01;y=y*t+-8.89606235e+00;y=y*t+1.38640936e+00;y=y*t+-7.80640876e-01;y=y*t+1.64841888e+00;y=y*t+-2.82836687e-05;return y;}
fn gpsCorrectedBoxMuller(u1 : f32,u2 : f32,alpha : f32)->vec2f {var a=(1.0/max(alpha,1e-37))*gpsInvDilog((1.0-u1)*gpsDilog(alpha));a=clamp(a,1e-37,1.0);let r=sqrt(max(-2.0*log(a),0.0));let theta=GPS_TWO_PI*u2;return vec2f(r*cos(theta),r*sin(theta));}
const GPS_POISSON_SMALL_MEAN : f32=12.0;fn gpsPoisson(seed : u32,lambda : f32)->u32 {let st1=gpsPcg(seed);if (lambda<GPS_POISSON_SMALL_MEAN) {let u=gpsUnit(st1);var p=exp(-lambda);var cdf=p;var k=0u;loop {if (u<cdf || (f32(k)>lambda && p<1e-7)) {break;}
k=k+1u;p=p*lambda/f32(k);cdf=cdf+p;}
return k;}
let st2=gpsPcg(st1);let w=gpsBoxMuller(gpsUnit(st1),gpsUnit(st2)).x;let w2=w*w;let w3=w2*w;let w4=w2*w2;let s=sqrt(lambda);let invS=1.0/s;let invL=1.0/lambda;var kf=lambda+s*w+(w2-1.0)/6.0;kf+=invS*(-(1.0/36.0)*w-(1.0/72.0)*w3);kf+=invL*(-(8.0/405.0)+(7.0/810.0)*w2+(1.0/270.0)*w4);return u32(max(i32(round(kf)),0));}
fn gpsGaussianValue(conic : vec3f,d : vec2f)->f32 {let power=-0.5*(conic.x*d.x*d.x+conic.z*d.y*d.y)-conic.y*d.x*d.y;return exp(power);}
`;if(!i.IncludesShadersStoreWGSL[Ie])i.IncludesShadersStoreWGSL[Ie]=St;var de={name:Ie,shader:St};var We="gpsPreprocessComputeShader",xt=`#include<gaussianPointSplatting>
#include<gaussianSplattingShared>
@group(0) @binding(0) var<storage,read> means : array<vec4f>;@group(0) @binding(1) var<storage,read> colorOpacity : array<u32>;@group(0) @binding(2) var<storage,read_write> weights : array<u32>;@group(0) @binding(3) var<storage,read_write> gsData : array<GpsScreen>;@group(0) @binding(4) var<uniform> uniforms : GpsUniforms;@group(0) @binding(5) var<storage,read> cov3d : array<u32>; 
@group(0) @binding(6) var<storage,read> sh : array<u32>; 
@group(0) @binding(7) var<storage,read> parts : array<GpsPart>; 
@group(0) @binding(8) var<storage,read> hiZ : array<f32>; 
fn gpsHiZLevelOffset(l : u32,baseW : u32,baseH : u32)->u32 {var off=0u;for (var i=0u; i<l; i=i+1u) {off+=max(1u,baseW>>i)*max(1u,baseH>>i);}
return off;}
fn gpsHiZOccluded(center : vec2f,footR : f32,viewDepth : f32)->bool {let baseW=u32(uniforms.hiZInfo.x);let baseH=u32(uniforms.hiZInfo.y);let numLevels=u32(uniforms.hiZInfo.z);let minx=i32(floor(center.x-footR));let maxx=i32(ceil(center.x+footR));let miny=i32(floor(center.y-footR));let maxy=i32(ceil(center.y+footR));let d=f32(max(maxx-minx,maxy-miny)+1);var lod=i32(ceil(log2(max(d,1.0)*0.5)));lod=clamp(lod,0,i32(numLevels)-1);let L=u32(lod);let lw=max(1u,baseW>>L);let lh=max(1u,baseH>>L);let tile=1u<<L;let off=gpsHiZLevelOffset(L,baseW,baseH);let tx0=min(u32(max(minx,0))/tile,lw-1u);let tx1=min(u32(max(maxx,0))/tile,lw-1u);let ty0=min(u32(max(miny,0))/tile,lh-1u);let ty1=min(u32(max(maxy,0))/tile,lh-1u);var zMax=0.0;for (var ty=ty0; ty<=ty1; ty=ty+1u) {let row=off+ty*lw;for (var tx=tx0; tx<=tx1; tx=tx+1u) {zMax=max(zMax,hiZ[row+tx]);}}
return zMax<viewDepth;}
#if SH_DEGREE>0
#if SH_DEGREE==1
const GPS_SH_WORDS : u32=3u; 
#elif SH_DEGREE==2
const GPS_SH_WORDS : u32=6u; 
#elif SH_DEGREE==3
const GPS_SH_WORDS : u32=12u; 
#else
const GPS_SH_WORDS : u32=18u; 
#endif
fn gpsShByte(baseWord : u32,s : u32)->f32 {let w=sh[baseWord+(s>>2u)];let b=(w>>(8u*(s & 3u))) & 0xFFu;return f32(b)*(2.0/255.0)-1.0;}
fn gpsShCoeff(baseWord : u32,j : u32)->vec3f {let s=j*3u;return vec3f(gpsShByte(baseWord,s),gpsShByte(baseWord,s+1u),gpsShByte(baseWord,s+2u));}
#if SH_DEGREE==1
const GPS_SH_DIM : u32=3u;
#elif SH_DEGREE==2
const GPS_SH_DIM : u32=8u;
#elif SH_DEGREE==3
const GPS_SH_DIM : u32=15u;
#else
const GPS_SH_DIM : u32=24u;
#endif
fn gpsEvalShDelta(g : u32,dir : vec3f,so1 : f32,so2 : f32,so3 : f32,so4 : f32)->vec3f {let base=g*GPS_SH_WORDS;var coeffs : array<vec3<f32>,25>;for (var j=0u; j<GPS_SH_DIM; j=j+1u) {coeffs[1u+j]=gpsShCoeff(base,j);}
return computeColorFromSHDegree(dir,coeffs,so1,so2,so3,so4);}
#endif
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let g=gid.y*65535u*256u+gid.x;let count=u32(uniforms.params0.x);if (g>=count) {return;}
weights[g]=0u;let mean=means[g].xyz;let partIndex=u32(means[g].w);let pdata=parts[partIndex];let partWorld=pdata.world;let near=uniforms.resNearFar.z;let far=uniforms.resNearFar.w;let worldPos=(partWorld*vec4f(mean,1.0)).xyz;let camspace=uniforms.view*vec4f(worldPos,1.0);let clip=uniforms.viewProjection*vec4f(worldPos,1.0);if (clip.w<=0.0) {return;}
let viewDepth=select(camspace.z,-camspace.z,uniforms.focal.z>0.5);let projectedDepth=(u32(uniforms.misc.w) & 2u) != 0u;if (!projectedDepth && (viewDepth<=near || (far>0.0 && viewDepth>=far))) {return;}
let ndc=clip.xyz/clip.w;if (ndc.x<-1.3 || ndc.x>1.3 || ndc.y<-1.3 || ndc.y>1.3) {return;}
let px=(ndc.x*0.5+0.5)*uniforms.pixelMap.x+uniforms.pixelMap.z;let py=(ndc.y*0.5+0.5)*uniforms.pixelMap.y+uniforms.pixelMap.w;let covFactor=bitcast<f32>(cov3d[4u*g+3u]);let p0=unpack2x16float(cov3d[4u*g+0u])*covFactor; 
let p1=unpack2x16float(cov3d[4u*g+1u])*covFactor; 
let p2=unpack2x16float(cov3d[4u*g+2u])*covFactor; 
let covA=vec3f(p0.x,p0.y,p1.x); 
let covB=vec3f(p1.y,p2.x,p2.y); 
let isOrtho=uniforms.focal.w>0.5;let modelView=uniforms.view*partWorld;var cov2d : mat3x3f;if ((u32(uniforms.misc.w) & 1u) != 0u) {cov2d=gpsCov2D(covA,covB,modelView,uniforms.projection,clip,uniforms.pixelMap.xy);} else {cov2d=computeCov2D(covA,covB,modelView,camspace.xyz,uniforms.focal.xy,isOrtho);}
cov2d=cov2d*0.25;let detOrig=cov2d[0][0]*cov2d[1][1]-cov2d[0][1]*cov2d[0][1];let kernelSize=uniforms.params0.y;cov2d[0][0]+=kernelSize;cov2d[1][1]+=kernelSize;let a=cov2d[0][0];let b=cov2d[0][1];let cc=cov2d[1][1];let det=a*cc-b*b;if (det<=0.0) {return;}
let lambda1=(a+cc)*0.5+length(vec2f((a-cc)*0.5,b));let minPixelSize=uniforms.misc.y;if (minPixelSize>0.0 && 4.0*uniforms.misc.x*sqrt(2.0*lambda1)<minPixelSize) {return;}
if (uniforms.hiZInfo.w>0.5) {let footR=3.0*sqrt(max(lambda1,0.0)); 
var nearestDepth=viewDepth;if (projectedDepth) {let low=((vec2f(px,py)-footR-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;let high=((vec2f(px,py)+footR-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;var depths=vec4f(
gpsProjectedDepth(uniforms.inverseProjection,low,camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,high,camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,vec2f(low.x,high.y),camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,vec2f(high.x,low.y),camspace.z).x);if ((u32(uniforms.misc.w) & 4u) != 0u) {depths=vec4f(1.0)-depths;}
nearestDepth=min(min(depths.x,depths.y),min(depths.z,depths.w));}
if (gpsHiZOccluded(vec2f(px,py),footR,nearestDepth)) {return;}}
let compensation=select(1.0,sqrt(max(0.0,detOrig/det)),uniforms.depthNorm.w>0.5);let invDet=1.0/det;let conic=vec3f(cc*invDet,-b*invDet,a*invDet);let chol0=sqrt(a);let chol1=b/chol0;let chol2=sqrt(max(0.0,cc-chol1*chol1));let rgba=colorOpacity[g];let baseColor=vec3f(f32(rgba & 0xFFu),f32((rgba>>8u) & 0xFFu),f32((rgba>>16u) & 0xFFu))/255.0;let baseOpacity=f32((rgba>>24u) & 0xFFu)/255.0;if (baseOpacity==0.0) {return;}
if (uniforms.depthNorm.z>0.5) {let clipMin=pdata.dbg0.xyz;let clipMax=vec3f(pdata.dbg0.w,pdata.dbg1.x,pdata.dbg1.y);if (any(worldPos<clipMin) || any(worldPos>clipMax)) {return;}
if (baseOpacity<pdata.dbg1.z || baseOpacity>pdata.dbg1.w) {return;}
let det3d=p0.x*(p1.y*p2.y-p2.x*p2.x)-p0.y*(p0.y*p2.y-p2.x*p1.x)+p1.x*(p0.y*p2.x-p1.y*p1.x);let splatSize=pow(abs(det3d),1.0/6.0);if (splatSize<pdata.dbg2.x || splatSize>pdata.dbg2.y) {return;}}
var color=baseColor*pdata.dbg3.x;var opacity=clamp(baseOpacity*pdata.vis.x*pdata.dbg2.z*compensation,0.0,1.0);let saturate=pdata.dbg2.w>0.5;
#if SH_DEGREE>0
{let worldRot=mat3x3f(partWorld[0].xyz,partWorld[1].xyz,partWorld[2].xyz);let dir=normalize(gpsInverseMat3(worldRot)*(worldPos-uniforms.camPosDeg.xyz));color+=gpsEvalShDelta(g,dir,pdata.dbg3.y,pdata.dbg3.z,pdata.dbg3.w,pdata.dbg4.x);}
#endif
let lambdaMax=gpsPointIntensity(opacity);var importance : f32;if (saturate) {importance=4.0*GPS_TWO_PI*sqrt(det)*lambdaMax*uniforms.params0.z;} else {importance=GPS_TWO_PI*sqrt(det)*gpsDilog(opacity)*uniforms.params0.z;}
let res=uniforms.resNearFar.xy;let halfExtent=sqrt(8.0*vec2f(a,cc));let rectMin=clamp(floor(vec2f(px,py)-halfExtent),vec2f(0.0),res);let rectMax=clamp(ceil(vec2f(px,py)+halfExtent),vec2f(0.0),res);let rectSize=rectMax-rectMin;let rectImportance=lambdaMax*rectSize.x*rectSize.y*uniforms.params0.z;let useRect=rectImportance<importance;let chosen=select(importance,rectImportance,useRect);if (chosen<1e-4) {return;}
let seed=gpsHash2(g,u32(uniforms.params0.w));let numPoints=gpsPoisson(gpsPcg(seed),chosen);if (numPoints==0u) {return;}
var s : GpsScreen;s.pmConicXY=vec4f(px,py,conic.x,conic.y);s.conicZChol=vec4f(conic.z,chol0,chol1,chol2);s.colorOp=vec4f(color,opacity);let dmin=uniforms.depthNorm.x;let dmax=uniforms.depthNorm.y;let dord=clamp((viewDepth-dmin)/max(dmax-dmin,1e-6),0.0,1.0);let flags=select(0u,GPS_FLAG_SATURATE,saturate) | select(0u,GPS_FLAG_SCREEN_RECT,useRect);let rmin=vec2u(rectMin);let rmax=vec2u(rectMax);let depthKey=select(u32(dord*f32(GPS_DEPTH_MAX_CODE)),bitcast<u32>(camspace.z),projectedDepth);s.depth=vec4u(depthKey,flags,rmin.x | (rmin.y<<16u),rmax.x | (rmax.y<<16u));gsData[g]=s;weights[g]=numPoints;}
`;if(!i.ShadersStoreWGSL[We])i.ShadersStoreWGSL[We]=xt;var Ds=[de,Ya];for(let l of Ds)if(!i.IncludesShadersStoreWGSL[l.name])i.IncludesShadersStoreWGSL[l.name]=l.shader;var ZO={name:We,shader:xt};var Ne="gaussianPointSplattingScan",vt=`const GpsMaxPointCount : u32=0xFFFFFF00u;fn gpsSaturatingAdd(a : u32,b : u32)->u32 {let sum=a+b;return select(GpsMaxPointCount,sum,sum>=a && sum<=GpsMaxPointCount);}
var<workgroup> gpsScanTemp : array<u32,512>;fn gpsScanExclusive512(t : u32)->u32 {var offset=1u;for (var d=256u; d>0u; d=d>>1u) {workgroupBarrier();if (t<d) {let ai=offset*(2u*t+1u)-1u;let bi=offset*(2u*t+2u)-1u;gpsScanTemp[bi]=gpsSaturatingAdd(gpsScanTemp[bi],gpsScanTemp[ai]);}
offset=offset<<1u;}
var total=0u;if (t==0u) {total=gpsScanTemp[511];gpsScanTemp[511]=0u; }
for (var d=1u; d<512u; d=d<<1u) {offset=offset>>1u;workgroupBarrier();if (t<d) {let ai=offset*(2u*t+1u)-1u;let bi=offset*(2u*t+2u)-1u;let s=gpsScanTemp[ai];gpsScanTemp[ai]=gpsScanTemp[bi];gpsScanTemp[bi]=gpsSaturatingAdd(gpsScanTemp[bi],s);}}
workgroupBarrier();return total;}
`;if(!i.IncludesShadersStoreWGSL[Ne])i.IncludesShadersStoreWGSL[Ne]=vt;var ve={name:Ne,shader:vt};var Ue="gpsScanBlocksComputeShader",yt=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read> weights : array<u32>;@group(0) @binding(1) var<storage,read_write> cdf : array<u32>;@group(0) @binding(2) var<storage,read_write> blockSums : array<u32>;@compute @workgroup_size(256,1,1)
fn main(@builtin(local_invocation_id) lid : vec3u,@builtin(workgroup_id) wid : vec3u) {let t=lid.x;let block=wid.y*65535u+wid.x;let base=block*512u;let n=arrayLength(&weights);let i0=base+2u*t;let i1=base+2u*t+1u;gpsScanTemp[2u*t]=select(0u,weights[i0],i0<n);gpsScanTemp[2u*t+1u]=select(0u,weights[i1],i1<n);let total=gpsScanExclusive512(t);if (t==0u) {blockSums[block]=total;}
if (i0<n) {cdf[i0]=gpsScanTemp[2u*t];}
if (i1<n) {cdf[i1]=gpsScanTemp[2u*t+1u];}}
`;if(!i.ShadersStoreWGSL[Ue])i.ShadersStoreWGSL[Ue]=yt;var Rs=[ve];for(let l of Rs)if(!i.IncludesShadersStoreWGSL[l.name])i.IncludesShadersStoreWGSL[l.name]=l.shader;var KO={name:Ue,shader:yt};var je="gpsScanSumsComputeShader",bt=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read_write> blockSums : array<u32>;@group(0) @binding(1) var<storage,read_write> pointCount : array<u32>;@group(0) @binding(2) var<storage,read_write> indirectArgs : array<u32>;var<workgroup> wgCarry : u32;var<workgroup> wgChunkTotal : u32;@compute @workgroup_size(256,1,1)
fn main(@builtin(local_invocation_id) lid : vec3u) {let t=lid.x;let n=arrayLength(&blockSums);if (t==0u) {wgCarry=0u;}
workgroupBarrier();var chunk=0u;loop {if (chunk>=n) {break;}
let i0=chunk+2u*t;let i1=chunk+2u*t+1u;gpsScanTemp[2u*t]=select(0u,blockSums[i0],i0<n);gpsScanTemp[2u*t+1u]=select(0u,blockSums[i1],i1<n);let total=gpsScanExclusive512(t);if (t==0u) {wgChunkTotal=total;}
workgroupBarrier();if (i0<n) {blockSums[i0]=gpsSaturatingAdd(gpsScanTemp[2u*t],wgCarry);}
if (i1<n) {blockSums[i1]=gpsSaturatingAdd(gpsScanTemp[2u*t+1u],wgCarry);}
workgroupBarrier();if (t==0u) {wgCarry=gpsSaturatingAdd(wgCarry,wgChunkTotal);}
workgroupBarrier();chunk=chunk+512u;}
if (t==0u) {let totalGroups=wgCarry/256u+select(0u,1u,(wgCarry % 256u) != 0u);let gx=min(totalGroups,65535u);let gy=totalGroups/65535u+select(0u,1u,(totalGroups % 65535u) != 0u);pointCount[0]=wgCarry; 
pointCount[1]=totalGroups; 
indirectArgs[0]=gx;indirectArgs[1]=gy;indirectArgs[2]=1u;}}
`;if(!i.ShadersStoreWGSL[je])i.ShadersStoreWGSL[je]=bt;var Ts=[ve];for(let l of Ts)if(!i.IncludesShadersStoreWGSL[l.name])i.IncludesShadersStoreWGSL[l.name]=l.shader;var JO={name:je,shader:bt};var Ve="gpsScanAddComputeShader",Mt=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read_write> cdf : array<u32>;@group(0) @binding(1) var<storage,read> blockSums : array<u32>;@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let i=gid.y*65535u*256u+gid.x;if (i>=arrayLength(&cdf)) {return;}
cdf[i]=gpsSaturatingAdd(cdf[i],blockSums[i/512u]);}
`;if(!i.ShadersStoreWGSL[Ve])i.ShadersStoreWGSL[Ve]=Mt;var Es=[ve];for(let l of Es)if(!i.IncludesShadersStoreWGSL[l.name])i.IncludesShadersStoreWGSL[l.name]=l.shader;var e2={name:Ve,shader:Mt};var He="gpsPartitionComputeShader",Ct=`#include<gaussianPointSplatting>
@group(0) @binding(0) var<storage,read> cdf : array<u32>;@group(0) @binding(1) var<storage,read> pointCount : array<u32>;@group(0) @binding(2) var<storage,read_write> partTable : array<u32>;fn gpsFindGaussian(p : u32,count : u32)->u32 {var lo=0u;var hi=count;loop {if (lo+1u>=hi) {break;}
let mid=(lo+hi)>>1u;if (cdf[mid]<=p) {lo=mid;} else {hi=mid;}}
return lo;}
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let k=gid.x;if (k>GPS_PARTITION_BUCKETS) {return;}
let total=pointCount[0];let count=arrayLength(&cdf);if (total==0u || count==0u) {partTable[k]=0u;return;}
var pk=u32(f32(k)/f32(GPS_PARTITION_BUCKETS)*f32(total));if (pk>total-1u) {pk=total-1u;}
partTable[k]=gpsFindGaussian(pk,count);}
`;if(!i.ShadersStoreWGSL[He])i.ShadersStoreWGSL[He]=Ct;var As=[de];for(let l of As)if(!i.IncludesShadersStoreWGSL[l.name])i.IncludesShadersStoreWGSL[l.name]=l.shader;var t2={name:He,shader:Ct};var Ze="gpsSplatComputeShader",wt=`#include<gaussianPointSplatting>
@group(0) @binding(0) var<storage,read> cdf : array<u32>;@group(0) @binding(1) var<storage,read> gsData : array<GpsScreen>;@group(0) @binding(2) var<storage,read_write> imageBuffer : array<atomic<u32>>;@group(0) @binding(3) var<uniform> uniforms : GpsUniforms;@group(0) @binding(4) var<storage,read> pointCount : array<u32>;@group(0) @binding(5) var<storage,read> partTable : array<u32>; 
fn gpsFindGaussian(p : u32,loInit : u32,hiInit : u32)->u32 {var lo=loInit;var hi=hiInit;loop {if (lo+1u>=hi) {break;}
let mid=(lo+hi)>>1u;if (cdf[mid]<=p) {lo=mid;} else {hi=mid;}}
return lo;}
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let p=gid.y*65535u*256u+gid.x;let total=pointCount[0];if (p>=total) {return;}
let count=u32(uniforms.params0.x);let bucket=min(u32(max(f32(p)/f32(total)*f32(GPS_PARTITION_BUCKETS),0.0)),GPS_PARTITION_BUCKETS-1u);let loB=select(bucket-1u,0u,bucket==0u);let hiB=min(bucket+2u,GPS_PARTITION_BUCKETS);let g=gpsFindGaussian(p,partTable[loB],min(partTable[hiB]+1u,count));let s=gsData[g];let pixelMean=gpsGetPixelMean(s);let conic=gpsGetConic(s);let chol=gpsGetChol(s);let opacity=s.colorOp.w;let saturate=(s.depth.y & GPS_FLAG_SATURATE) != 0u;var st=gpsHash2(p,u32(uniforms.params0.w));st=gpsPcg(st);let u1=gpsUnit(st);st=gpsPcg(st);let u2=gpsUnit(st);var offset : vec2f;if ((s.depth.y & GPS_FLAG_SCREEN_RECT) != 0u) {let rectMin=vec2f(f32(s.depth.z & 0xFFFFu),f32(s.depth.z>>16u));let rectMax=vec2f(f32(s.depth.w & 0xFFFFu),f32(s.depth.w>>16u));offset=mix(rectMin,rectMax,vec2f(u1,u2))-pixelMean;} else {var z : vec2f;if (saturate) {let r=sqrt(u1)*2.8284271; 
let ang=GPS_TWO_PI*u2;z=vec2f(r*cos(ang),r*sin(ang));} else {z=gpsCorrectedBoxMuller(u1,u2,opacity);}
offset=vec2f(chol.x*z.x,chol.y*z.x+chol.z*z.y);}
let mahalanobis2=conic.x*offset.x*offset.x+2.0*conic.y*offset.x*offset.y+conic.z*offset.y*offset.y;if (mahalanobis2>8.0) {return;}
let pixel=floor(pixelMean+offset);let x=i32(pixel.x);let y=i32(pixel.y);let res=vec2i(vec2u(uniforms.resNearFar.xy));if (x<0 || y<0 || x>=res.x || y>=res.y) {return;}
let alpha=select(opacity*exp(-0.5*mahalanobis2),opacity,saturate);if (alpha<0.00392) { 
return;}
if ((s.depth.y & GPS_FLAG_SCREEN_RECT) != 0u) {st=gpsPcg(st);if (gpsUnit(st)*gpsPointIntensity(opacity)>=gpsPointIntensity(alpha)) {return;}}
st=gpsPcg(st);let dr=gpsUnit(st)-0.5;st=gpsPcg(st);let dg=gpsUnit(st)-0.5;st=gpsPcg(st);let db=gpsUnit(st)-0.5;let dithered=s.colorOp.rgb/uniforms.projectedDepth.z+vec3f(dr/31.0,dg/63.0,db/31.0);var depthKey=s.depth.x;if ((u32(uniforms.misc.w) & 2u) != 0u) {let ndcXY=((pixel+0.5-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;let projected=gpsProjectedDepth(uniforms.inverseProjection,ndcXY,bitcast<f32>(s.depth.x));if (!(projected.x>=0.0 && projected.x<=1.0 && projected.y>0.0)) {return;}
let ordered=select(projected.x,1.0-projected.x,(u32(uniforms.misc.w) & 4u) != 0u);let normalized=clamp((ordered-uniforms.projectedDepth.x)/max(uniforms.projectedDepth.y-uniforms.projectedDepth.x,1e-6),0.0,1.0);depthKey=u32(normalized*f32(GPS_DEPTH_MAX_CODE));}
let key=gpsPackKey(depthKey,gpsPackRGB565(dithered) ^ u32(uniforms.misc.z));let idx=u32(y)*u32(res.x)+u32(x);if (atomicLoad(&imageBuffer[idx])<=key) {return;}
atomicMin(&imageBuffer[idx],key);}
`;if(!i.ShadersStoreWGSL[Ze])i.ShadersStoreWGSL[Ze]=wt;var Os=[de];for(let l of Os)if(!i.IncludesShadersStoreWGSL[l.name])i.IncludesShadersStoreWGSL[l.name]=l.shader;var i2={name:Ze,shader:wt};var Xe="gpsResolveComputeShader",Pt=`#include<gaussianPointSplatting>
struct GpsResolveParams {resolution : vec2f, 
outResolution : vec2f,
depthNorm : vec2f, 
colorMask : vec2f, 
upsample : vec4f, 
misc2 : vec4f, 
projZ : vec4f, 
inverseProjection : mat4x4f,
occlusion : vec4f, };@group(0) @binding(0) var<storage,read_write> accumBuffer : array<vec4f>;@group(0) @binding(1) var<uniform> params : GpsResolveParams;@group(0) @binding(2) var<storage,read_write> imageBuffer : array<atomic<u32>>;@group(0) @binding(3) var<storage,read_write> accumDepth : array<f32>;@group(0) @binding(4) var<storage,read_write> hiZ : array<f32>; 
@group(0) @binding(5) var<storage,read_write> accumCount : array<u32>; 
const GPS_HIZ_FAR : f32=1e30; 
@compute @workgroup_size(8,8,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let res=vec2u(params.resolution); 
if (gid.x>=res.x || gid.y>=res.y) {return;}
let idx=gid.y*res.x+gid.x; 
let raw=atomicLoad(&imageBuffer[idx]);var hitColor=vec3f(0.0,0.0,0.0);var hit=0.0;var depth=1.0;var occlVz=GPS_HIZ_FAR;var viewZ=0.0;if (raw != GPS_DEPTH_CLEAR) {hitColor=gpsKeyColor(raw,u32(params.colorMask.x))*params.colorMask.y;hit=1.0;let dq=f32(raw>>16u)/f32(GPS_DEPTH_MAX_CODE);let vz=params.depthNorm.x+dq*(params.depthNorm.y-params.depthNorm.x);occlVz=vz+(params.depthNorm.y-params.depthNorm.x)/f32(GPS_DEPTH_MAX_CODE);depth=(params.projZ.x*vz+params.projZ.z)/(params.projZ.y*vz+params.projZ.w);if (params.misc2.w>0.5) {depth=select(vz,1.0-vz,params.misc2.z>0.5);let outputPixel=vec2f(gid.xy)*params.upsample.x+params.upsample.yz+0.5;let ndcXY=outputPixel/params.outResolution*2.0-1.0;let unprojected=params.inverseProjection*vec4f(ndcXY,depth,1.0);viewZ=unprojected.z/unprojected.w;}}
if (params.occlusion.x>0.5) {hiZ[idx]=occlVz;}
atomicStore(&imageBuffer[idx],GPS_DEPTH_CLEAR);let n=u32(params.upsample.x);let outRes=vec2u(params.outResolution);let gen=u32(params.upsample.w);let premult=hitColor*hit;if (params.misc2.y>0.5) {for (var dy=0u; dy<n; dy=dy+1u) {for (var dx=0u; dx<n; dx=dx+1u) {let ox2=gid.x*n+dx;let oy2=gid.y*n+dy;if (ox2<outRes.x && oy2<outRes.y) {let oi=oy2*outRes.x+ox2;var outputDepth=depth;var outputHit=hit;if (params.misc2.w>0.5 && hit>0.5) {let ndcXY=(vec2f(f32(ox2),f32(oy2))+0.5)/params.outResolution*2.0-1.0;let projected=gpsProjectedDepth(params.inverseProjection,ndcXY,viewZ);outputDepth=projected.x;outputHit=select(0.0,hit,projected.x>=0.0 && projected.x<=1.0 && projected.y>0.0);}
accumBuffer[oi]=vec4f(hitColor*outputHit,outputHit);accumCount[oi]=(gen<<16u) | 1u;accumDepth[oi]=select(1.0,outputDepth,outputHit>0.5);}}}
return;}
let ox=select(0u,u32(params.upsample.y),n>1u);let oy=select(0u,u32(params.upsample.z),n>1u);let outX=gid.x*n+ox;let outY=gid.y*n+oy;if (outX>=outRes.x || outY>=outRes.y) {return;}
let outIdx=outY*outRes.x+outX;let packed=accumCount[outIdx];let count=select(0u,packed & 0xFFFFu,(packed>>16u)==gen);let t=select(1.0/(f32(count)+1.0),1.0,count==0u);let prev=accumBuffer[outIdx];let newRgb=mix(prev.rgb,premult,t);let newCov=mix(prev.w,hit,t);accumBuffer[outIdx]=vec4f(newRgb,newCov);accumCount[outIdx]=(gen<<16u) | min(count+1u,u32(params.misc2.x));if (hit>0.5) {accumDepth[outIdx]=depth;} else if (count==0u) {accumDepth[outIdx]=1.0;}}
`;if(!i.ShadersStoreWGSL[Xe])i.ShadersStoreWGSL[Xe]=Pt;var Bs=[de];for(let l of Bs)if(!i.IncludesShadersStoreWGSL[l.name])i.IncludesShadersStoreWGSL[l.name]=l.shader;var r2={name:Xe,shader:Pt};var Ye="gpsHiZBuildComputeShader",Dt=`struct GpsHiZParams {src : vec4u,
dst : vec4u,};@group(0) @binding(0) var<storage,read_write> hiZ : array<f32>;@group(0) @binding(1) var<uniform> params : GpsHiZParams;@compute @workgroup_size(8,8,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let dstW=params.dst.y;let dstH=params.dst.z;if (gid.x>=dstW || gid.y>=dstH) {return;}
let srcW=params.src.y;let srcH=params.src.z;let sx=gid.x*2u;let sy=gid.y*2u;let sxEnd=select(min(sx+1u,srcW-1u),srcW-1u,gid.x==dstW-1u);let syEnd=select(min(sy+1u,srcH-1u),srcH-1u,gid.y==dstH-1u);let base=params.src.x;var m=0.0;for (var y=sy; y<=syEnd; y=y+1u) {let row=base+y*srcW;for (var x=sx; x<=sxEnd; x=x+1u) {m=max(m,hiZ[row+x]);}}
hiZ[params.dst.x+gid.y*dstW+gid.x]=m;}
`;if(!i.ShadersStoreWGSL[Ye])i.ShadersStoreWGSL[Ye]=Dt;var s2={name:Ye,shader:Dt};var Pe={name:"splat",extensions:{".splat":{isBinary:!0},".ply":{isBinary:!0},".spz":{isBinary:!0},".json":{isBinary:!1},".sog":{isBinary:!0}}};zs();JE();var Et=256,Ls=512,ye=65535,Fs=4294967295,At=65536;function af(l){let d=l.m;return d[2]!==0||d[6]!==0||d[3]!==0||d[7]!==0}function Fp(l){if(l<1)return 0;return Math.ceil((l===1?3:l===2?8:l===3?15:24)*3/4)*4}class kp{_getMaxStorageBufferSize(){let d=this._engine.currentLimits;if(!d)return 134217728;return Math.min(d.maxStorageBufferBindingSize||134217728,d.maxBufferSize||134217728)}supportsWorkload(l,d,m,S){let y=this._getMaxStorageBufferSize(),M=Math.max(64,Fp(d));return l*M<=y&&m*S*4*Float32Array.BYTES_PER_ELEMENT<=y}constructor(l){this._preprocessShDegree=-1,this._means=null,this._colorOpacity=null,this._cov3d=null,this._sh=null,this._shDegree=0,this._weights=null,this._gsData=null,this._cdf=null,this._blockSums=null,this._gaussianCount=0,this._numBlocks=0,this.pointScale=1,this.kernelSize=0.3,this.minPixelSize=0,this.rightHandedSystem=!1,this.debugActive=0,this.isOrthographic=!1,this.compensation=!1,this.occlusionCulling=!1,this._imageBuffer=null,this._accumBuffer=null,this._accumDepth=null,this._accumCount=null,this._hiZ=null,this._hiZLevels=[],this._hiZBuildParams=[],this._boundHiZParams=null,this._width=0,this._height=0,this._outWidth=0,this._outHeight=0,this._upsampleN=1,this._jitterX=0,this._jitterY=0,this._view=null,this._viewProjection=null,this._projection=null,this._inverseProjection=null,this._projectedDepth=!1,this._reverseDepth=!1,this._projectedDepthSpan=new Float32Array([0,1]),this._near=0.1,this._far=1000,this._focalX=1000,this._focalY=1000,this._camX=0,this._camY=0,this._camZ=0,this._viewZMin=0.1,this._viewZMax=1000,this._projZ=new Float32Array([0,1,0,0]),this._frameIndex=0,this._parts=null,this._partBuffers=[],this._partUseFrames=[],this._partSlot=0,this._partCount=0,this._prevPartData=new Float32Array(0),this._accumGeneration=0,this._lastRenderedGeneration=-1,this._prevVp=new Float32Array(16),this._hasPrevVp=!1,this.maxAccumFrames=255,this._engine=l,this._preprocessBindings={means:{group:0,binding:0},colorOpacity:{group:0,binding:1},weights:{group:0,binding:2},gsData:{group:0,binding:3},uniforms:{group:0,binding:4},cov3d:{group:0,binding:5},sh:{group:0,binding:6},parts:{group:0,binding:7},hiZ:{group:0,binding:8}},this._scanBlocksCs=new gr("gpsScanBlocks",l,"gpsScanBlocks",{bindingsMapping:{weights:{group:0,binding:0},cdf:{group:0,binding:1},blockSums:{group:0,binding:2}}}),this._scanSumsCs=new gr("gpsScanSums",l,"gpsScanSums",{bindingsMapping:{blockSums:{group:0,binding:0},pointCount:{group:0,binding:1},indirectArgs:{group:0,binding:2}}}),this._scanAddCs=new gr("gpsScanAdd",l,"gpsScanAdd",{bindingsMapping:{cdf:{group:0,binding:0},blockSums:{group:0,binding:1}}}),this._partitionCs=new gr("gpsPartition",l,"gpsPartition",{bindingsMapping:{cdf:{group:0,binding:0},pointCount:{group:0,binding:1},partTable:{group:0,binding:2}}}),this._hiZBuildCs=new gr("gpsHiZBuild",l,"gpsHiZBuild",{bindingsMapping:{hiZ:{group:0,binding:0},params:{group:0,binding:1}}});let d={cdf:{group:0,binding:0},gsData:{group:0,binding:1},imageBuffer:{group:0,binding:2},uniforms:{group:0,binding:3},pointCount:{group:0,binding:4},partTable:{group:0,binding:5}};this._splatCs=new gr("gpsSplat",l,"gpsSplat",{bindingsMapping:d});let m={accumBuffer:{group:0,binding:0},params:{group:0,binding:1},imageBuffer:{group:0,binding:2},accumDepth:{group:0,binding:3},hiZ:{group:0,binding:4},accumCount:{group:0,binding:5}};this._resolveCs=new gr("gpsResolve",l,"gpsResolve",{bindingsMapping:m}),this._uniforms=new U(l),this._uniforms.addUniform("view",16),this._uniforms.addUniform("viewProjection",16),this._uniforms.addUniform("resNearFar",4),this._uniforms.addUniform("params0",4),this._uniforms.addUniform("focal",4),this._uniforms.addUniform("camPosDeg",4),this._uniforms.addUniform("depthNorm",4),this._uniforms.addUniform("hiZInfo",4),this._uniforms.addUniform("misc",4),this._uniforms.addUniform("pixelMap",4),this._uniforms.addUniform("projection",16),this._uniforms.addUniform("inverseProjection",16),this._uniforms.addUniform("projectedDepth",4),this._resolveParams=new U(l),this._resolveParams.addUniform("resolution",2),this._resolveParams.addUniform("outResolution",2),this._resolveParams.addUniform("depthNorm",2),this._resolveParams.addUniform("colorMask",2),this._resolveParams.addUniform("upsample",4),this._resolveParams.addUniform("misc2",4),this._resolveParams.addUniform("projZ",4),this._resolveParams.addUniform("inverseProjection",16),this._resolveParams.addUniform("occlusion",4),this._pointCount=new Ei(l,4*Uint32Array.BYTES_PER_ELEMENT),this._indirectArgs=new Ei(l,3*Uint32Array.BYTES_PER_ELEMENT,98),this._partition=new Ei(l,(At+1)*Uint32Array.BYTES_PER_ELEMENT),this._createPreprocessCs(0),this._splatCs.setUniformBuffer("uniforms",this._uniforms),this._resolveCs.setUniformBuffer("params",this._resolveParams),this._scanSumsCs.setStorageBuffer("pointCount",this._pointCount),this._scanSumsCs.setStorageBuffer("indirectArgs",this._indirectArgs),this._partitionCs.setStorageBuffer("pointCount",this._pointCount),this._partitionCs.setStorageBuffer("partTable",this._partition),this._splatCs.setStorageBuffer("pointCount",this._pointCount),this._splatCs.setStorageBuffer("partTable",this._partition)}_createPreprocessCs(l){this._preprocessShDegree=l;let d={...this._preprocessBindings};if(l<=0)delete d.sh;if(this._preprocessCs=new gr("gpsPreprocess",this._engine,"gpsPreprocess",{bindingsMapping:d,defines:["#define SH_DEGREE "+l]}),this._preprocessCs.setUniformBuffer("uniforms",this._uniforms),this._parts)this._preprocessCs.setStorageBuffer("parts",this._parts);if(this._hiZ)this._preprocessCs.setStorageBuffer("hiZ",this._hiZ)}get accumBuffer(){return this._accumBuffer}get accumDepthBuffer(){return this._accumDepth}get renderedFrameCount(){return this._frameIndex}get accumulationVersion(){return this._accumGeneration}get pixelCycleLength(){return this._upsampleN*this._upsampleN}async readPointCountAsync(){let l=await this._pointCount.read(0,Uint32Array.BYTES_PER_ELEMENT);return new Uint32Array(l.buffer,l.byteOffset,1)[0]}get width(){return this._width}get height(){return this._height}get outputWidth(){return this._outWidth}get outputHeight(){return this._outHeight}get gaussianCount(){return this._gaussianCount}isReady(){return this._preprocessCs.isReady()&&this._scanBlocksCs.isReady()&&this._scanSumsCs.isReady()&&this._scanAddCs.isReady()&&this._partitionCs.isReady()&&this._splatCs.isReady()&&this._resolveCs.isReady()&&(!this.occlusionCulling||this._hiZBuildCs.isReady())}updateSplats(l,d,m,S,y,M){if(this._disposeGaussianBuffers(),this._gaussianCount=M,this._shDegree=S?y:0,this._shDegree!==this._preprocessShDegree)this._createPreprocessCs(this._shDegree);if(M===0)return;this._numBlocks=Math.ceil(M/Ls);let b=this._engine;if(this._means=new Ei(b,M*4*Float32Array.BYTES_PER_ELEMENT),this._means.update(l),this._cov3d=new Ei(b,M*4*Uint32Array.BYTES_PER_ELEMENT),this._cov3d.update(d),S&&this._shDegree>0)this._sh=new Ei(b,S.byteLength),this._sh.update(S);else this._sh=new Ei(b,Float32Array.BYTES_PER_ELEMENT);if(this._colorOpacity=new Ei(b,M*Uint32Array.BYTES_PER_ELEMENT),this._colorOpacity.update(m),this._weights=new Ei(b,M*Uint32Array.BYTES_PER_ELEMENT),this._cdf=new Ei(b,M*Uint32Array.BYTES_PER_ELEMENT),this._blockSums=new Ei(b,this._numBlocks*Uint32Array.BYTES_PER_ELEMENT),this._gsData=new Ei(b,M*64),this._preprocessCs.setStorageBuffer("means",this._means),this._preprocessCs.setStorageBuffer("colorOpacity",this._colorOpacity),this._preprocessCs.setStorageBuffer("weights",this._weights),this._preprocessCs.setStorageBuffer("gsData",this._gsData),this._preprocessCs.setStorageBuffer("cov3d",this._cov3d),this._shDegree>0)this._preprocessCs.setStorageBuffer("sh",this._sh);this._scanBlocksCs.setStorageBuffer("weights",this._weights),this._scanBlocksCs.setStorageBuffer("cdf",this._cdf),this._scanBlocksCs.setStorageBuffer("blockSums",this._blockSums),this._scanSumsCs.setStorageBuffer("blockSums",this._blockSums),this._scanAddCs.setStorageBuffer("cdf",this._cdf),this._scanAddCs.setStorageBuffer("blockSums",this._blockSums),this._partitionCs.setStorageBuffer("cdf",this._cdf),this._splatCs.setStorageBuffer("cdf",this._cdf),this._splatCs.setStorageBuffer("gsData",this._gsData),this.resetAccumulation()}resetAccumulation(){this._accumGeneration=this._accumGeneration+1&65535}setCamera(l,d,m,S,y,M,b,w,D,R,T){this._view=l,this._viewProjection=d,this._near=m,this._far=S,this._focalX=y,this._focalY=M,this._camX=b,this._camY=w,this._camZ=D,this._viewZMin=R,this._viewZMax=T}setProjectionZ(l,d,m,S){this._projZ[0]=l,this._projZ[1]=d,this._projZ[2]=m,this._projZ[3]=S,this._projection=null,this._inverseProjection=null,this._projectedDepth=!1}setProjectionMatrix(l,d,m=!1){let S=l.m;this.setProjectionZ(S[10],S[11],S[14],S[15]),this._projection=l,this._inverseProjection=d,this._projectedDepth=af(l),this._reverseDepth=m}_getProjectedDepthSpan(l=1,d=1){let m=this._inverseProjection.m,S=this.rightHandedSystem?-1:1,y=S*this._viewZMin,M=S*this._viewZMax,b=m[10]-y*m[11],w=m[10]-M*m[11];if(b*w<=0)return this._projectedDepthSpan[0]=0,this._projectedDepthSpan[1]=1,this._projectedDepthSpan;let D=1,R=0;for(let T=0;T<8;T++){let A=T&1?l:-1,E=T&2?d:-1,O=T&4?M:y,F=(O*(m[3]*A+m[7]*E+m[15])-(m[2]*A+m[6]*E+m[14]))/(m[10]-O*m[11]),V=Math.max(0,Math.min(1,this._reverseDepth?1-F:F));D=Math.min(D,V),R=Math.max(R,V)}return this._projectedDepthSpan[0]=D,this._projectedDepthSpan[1]=Math.max(D+0.000001,R),this._projectedDepthSpan}_matchesPartData(l,d){let m=d*40;if(!this._parts||this._partCount!==d||this._prevPartData.length!==m)return!1;for(let S=0;S<m;S++)if(this._prevPartData[S]!==l[S])return!1;return!0}setPartData(l,d){let m=this._engine,S=d*40,y=!this._matchesPartData(l,d);if(this._partCount!==d)this._disposePartBuffers(),this._partCount=d;let M=m.frameId;if(!y){if(this._parts)this._partUseFrames[this._partSlot]=M;return}if(this._prevPartData.length!==S)this._prevPartData=new Float32Array(S);if(this._prevPartData.set(l),this.resetAccumulation(),!this._parts||this._partUseFrames[this._partSlot]===M){let b=0;while(b<this._partBuffers.length&&this._partUseFrames[b]===M)b++;if(b===this._partBuffers.length)this._partBuffers.push(new Ei(m,S*Float32Array.BYTES_PER_ELEMENT)),this._partUseFrames.push(-1);this._partSlot=b,this._parts=this._partBuffers[b],this._preprocessCs.setStorageBuffer("parts",this._parts)}this._partUseFrames[this._partSlot]=M,this._parts.update(l)}_disposePartBuffers(){for(let l of this._partBuffers)l.dispose();this._partBuffers.length=0,this._partUseFrames.length=0,this._partSlot=0,this._parts=null}_ensurePixelBuffers(l,d,m,S){let y=this._engine,M=l!==this._width||d!==this._height||!this._imageBuffer,b=m!==this._outWidth||S!==this._outHeight||!this._accumBuffer;if(M){this._width=l,this._height=d;let w=l*d;this._imageBuffer?.dispose(),this._imageBuffer=new Ei(y,w*Uint32Array.BYTES_PER_ELEMENT);let D=new Uint32Array(w);D.fill(Fs),this._imageBuffer.update(D),this._splatCs.setStorageBuffer("imageBuffer",this._imageBuffer),this._resolveCs.setStorageBuffer("imageBuffer",this._imageBuffer)}if(!this._hiZ||this.occlusionCulling!==this._hiZLevels.length>0||this.occlusionCulling&&M){this._hiZLevels=[];let w=1;if(this.occlusionCulling){w=0;let D=Math.floor(Math.log2(Math.max(l,d)))+1;for(let R=0;R<D;R++){let T=Math.max(1,l>>R),A=Math.max(1,d>>R);this._hiZLevels.push({offset:w,w:T,h:A}),w+=T*A}}this._hiZ?.dispose(),this._hiZ=new Ei(y,w*Float32Array.BYTES_PER_ELEMENT),this._hiZ.update(new Float32Array(w).fill(1000000000000000000000000000000)),this._preprocessCs.setStorageBuffer("hiZ",this._hiZ),this._resolveCs.setStorageBuffer("hiZ",this._hiZ),this._hiZBuildCs.setStorageBuffer("hiZ",this._hiZ);for(let D of this._hiZBuildParams)D.dispose();this._hiZBuildParams=[],this._boundHiZParams=null;for(let D=1;D<this._hiZLevels.length;D++){let R=this._hiZLevels[D-1],T=this._hiZLevels[D],A=new U(y);A.addUniform("src",4),A.addUniform("dst",4),A.updateUInt4("src",R.offset,R.w,R.h,0),A.updateUInt4("dst",T.offset,T.w,T.h,0),A.update(),this._hiZBuildParams.push(A)}}if(b){this._outWidth=m,this._outHeight=S;let w=m*S;this._accumBuffer?.dispose(),this._accumBuffer=new Ei(y,w*4*Float32Array.BYTES_PER_ELEMENT),this._accumDepth?.dispose(),this._accumDepth=new Ei(y,w*Float32Array.BYTES_PER_ELEMENT),this._accumCount?.dispose(),this._accumCount=new Ei(y,w*Uint32Array.BYTES_PER_ELEMENT),this._resolveCs.setStorageBuffer("accumBuffer",this._accumBuffer),this._resolveCs.setStorageBuffer("accumDepth",this._accumDepth),this._resolveCs.setStorageBuffer("accumCount",this._accumCount),this.resetAccumulation()}}renderToBuffer(l,d,m=l,S=d,y=1,M=0,b=0){if(l<=0||d<=0||m<=0||S<=0)return!1;if(this._upsampleN=Math.max(1,Math.round(y)),this._jitterX=M,this._jitterY=b,this._ensurePixelBuffers(l,d,m,S),this._gaussianCount===0||!this._parts||!this._view||!this._viewProjection||!this.isReady())return!1;let w=this._viewProjection.m,D=!this._hasPrevVp;for(let N=0;N<16;N++)if(Math.abs(w[N]-this._prevVp[N])>0.00001){D=!0;break}if(D)this.resetAccumulation(),this._prevVp.set(w),this._hasPrevVp=!0;let R=this._accumGeneration!==this._lastRenderedGeneration;this._lastRenderedGeneration=this._accumGeneration;let T=this._upsampleN,A=(T/2-this._jitterX-0.5)/T,E=(T/2-this._jitterY-0.5)/T,O=Math.imul(this._frameIndex+1,2654435761)>>>16&65535,F=this._shDegree>0?8:1;this._uniforms.updateMatrix("view",this._view),this._uniforms.updateMatrix("viewProjection",this._viewProjection),this._uniforms.updateFloat4("resNearFar",l,d,this._near,this._far),this._uniforms.updateFloat4("params0",this._gaussianCount,this.kernelSize*0.25/(T*T),this.pointScale,this._frameIndex%65536),this._uniforms.updateFloat4("focal",this._focalX,this._focalY,this.rightHandedSystem?1:0,this.isOrthographic?1:0),this._uniforms.updateFloat4("camPosDeg",this._camX,this._camY,this._camZ,this._shDegree),this._uniforms.updateFloat4("depthNorm",this._viewZMin,this._viewZMax,this.debugActive,this.compensation?1:0),this._uniforms.updateFloat4("hiZInfo",l,d,this._hiZLevels.length,this.occlusionCulling&&!R?1:0);let V=(this._projection?1:0)|(this._projectedDepth?2:0)|(this._reverseDepth?4:0),H=this._projectedDepth?this._getProjectedDepthSpan(Math.max(1,2*l*T/this._outWidth-1),Math.max(1,2*d*T/this._outHeight-1)):null;if(this._uniforms.updateFloat4("misc",T,this.minPixelSize,O,V),this._uniforms.updateFloat4("pixelMap",this._outWidth/T,this._outHeight/T,A,E),this._projection&&this._inverseProjection)this._uniforms.updateMatrix("projection",this._projection),this._uniforms.updateMatrix("inverseProjection",this._inverseProjection);this._uniforms.updateFloat4("projectedDepth",H?.[0]??0,H?.[1]??1,F,0),this._uniforms.update(),this._resolveParams.updateFloat2("resolution",l,d),this._resolveParams.updateFloat2("outResolution",this._outWidth,this._outHeight),this._resolveParams.updateFloat2("depthNorm",H?.[0]??this._viewZMin,H?.[1]??this._viewZMax),this._resolveParams.updateFloat2("colorMask",O,F),this._resolveParams.updateFloat4("upsample",T,this._jitterX,this._jitterY,this._accumGeneration),this._resolveParams.updateFloat4("misc2",Math.max(1,Math.min(65535,Math.floor(this.maxAccumFrames))),R?1:0,this._reverseDepth?1:0,this._projectedDepth?1:0);let G=this.rightHandedSystem?-1:1;if(this._resolveParams.updateFloat4("projZ",this._projZ[0]*G,this._projZ[1]*G,this._projZ[2],this._projZ[3]),this._inverseProjection)this._resolveParams.updateMatrix("inverseProjection",this._inverseProjection);this._resolveParams.updateFloat4("occlusion",this.occlusionCulling?1:0,0,0,0),this._resolveParams.update();let z=Math.ceil(this._gaussianCount/Et);if(this._partUseFrames[this._partSlot]=this._engine.frameId,this._preprocessCs.dispatch(Math.min(z,ye),Math.ceil(z/ye),1),this._scanBlocksCs.dispatch(Math.min(this._numBlocks,ye),Math.ceil(this._numBlocks/ye),1),this._scanSumsCs.dispatch(1,1,1),this._scanAddCs.dispatch(Math.min(z,ye),Math.ceil(z/ye),1),this._partitionCs.dispatch(Math.ceil((At+1)/Et),1,1),this._splatCs.dispatchIndirect(this._indirectArgs),this._resolveCs.dispatch(Math.ceil(l/8),Math.ceil(d/8),1),this.occlusionCulling)for(let N=1;N<this._hiZLevels.length;N++){let k=this._hiZLevels[N],W=this._hiZBuildParams[N-1];if(W!==this._boundHiZParams)this._hiZBuildCs.setUniformBuffer("params",W),this._boundHiZParams=W;this._hiZBuildCs.dispatch(Math.ceil(k.w/8),Math.ceil(k.h/8),1)}return this._frameIndex++,!0}_disposeGaussianBuffers(){this._means?.dispose(),this._colorOpacity?.dispose(),this._cov3d?.dispose(),this._sh?.dispose(),this._weights?.dispose(),this._gsData?.dispose(),this._cdf?.dispose(),this._blockSums?.dispose(),this._means=null,this._colorOpacity=null,this._cov3d=null,this._sh=null,this._weights=null,this._gsData=null,this._cdf=null,this._blockSums=null,this._gaussianCount=0,this._numBlocks=0}dispose(){this._disposeGaussianBuffers(),this._imageBuffer?.dispose(),this._accumBuffer?.dispose(),this._accumDepth?.dispose(),this._accumCount?.dispose(),this._accumDepth=null,this._imageBuffer=null,this._accumBuffer=null,this._accumCount=null,this._hiZ?.dispose(),this._hiZ=null,this._hiZLevels=[];for(let l of this._hiZBuildParams)l.dispose();this._hiZBuildParams=[],this._boundHiZParams=null,this._disposePartBuffers(),this._partCount=0,this._pointCount.dispose(),this._indirectArgs.dispose(),this._partition.dispose(),this._uniforms.dispose(),this._resolveParams.dispose(),this._width=0,this._height=0,this._outWidth=0,this._outHeight=0}}class Np extends pe{constructor(l,d){super(l,d,{vertex:"gaussianPointSplattingBlit",fragment:"gaussianPointSplattingBlit"},{attributes:["position"],uniforms:["resolution","projZ","inverseProjection","useInverseProjection","logarithmicDepthConstant"],storageBuffers:["accumBuffer","accumDepth"],shaderLanguage:1,needAlphaBlending:!0});this._resolution=new _,this._projZ=new I,this.backFaceCulling=!1,this.alphaMode=7,this.setFloat("logarithmicDepthConstant",0),this.setFloat("useInverseProjection",0)}setAccumBuffer(l){this.setStorageBuffer("accumBuffer",l)}setAccumDepthBuffer(l){this.setStorageBuffer("accumDepth",l)}setResolution(l,d){this.setVector2("resolution",this._resolution.set(l,d))}setProjectionZ(l,d,m,S){this.setVector4("projZ",this._projZ.set(l,d,m,S)),this.setFloat("useInverseProjection",0)}setInverseProjection(l){this.setMatrix("inverseProjection",l),this.setFloat("useInverseProjection",1)}setLogarithmicDepthConstant(l){this.setFloat("logarithmicDepthConstant",l)}}class Bp extends pe{constructor(l,d){super(l,d,{vertex:"gaussianPointSplattingBlit",fragment:"gaussianPointSplattingDepthBlit"},{attributes:["position"],uniforms:["resolution","depthValues","projZ","inverseProjection","useInverseProjection","reverseDepth"],storageBuffers:["accumBuffer","accumDepth"],shaderLanguage:1,needAlphaBlending:!1});this._resolution=new _,this._projZ=new I,this._depthValues=new _,this.backFaceCulling=!1,this.alphaMode=0,this.forceDepthWrite=!0,this.setFloat("useInverseProjection",0)}setAccumBuffer(l){this.setStorageBuffer("accumBuffer",l)}setAccumDepthBuffer(l){this.setStorageBuffer("accumDepth",l)}setResolution(l,d){this.setVector2("resolution",this._resolution.set(l,d))}setProjectionZ(l,d,m,S){this.setVector4("projZ",this._projZ.set(l,d,m,S)),this.setFloat("useInverseProjection",0)}setInverseProjection(l){this.setMatrix("inverseProjection",l),this.setFloat("useInverseProjection",1)}setDepthValues(l,d){this.setVector2("depthValues",this._depthValues.set(l,d))}setReverseDepth(l){this.setFloat("reverseDepth",l?1:0)}}class Bt extends fe{constructor(){super(...arguments);this.GS_DBG_ENABLED=!1,this.GS_DBG_CLIP=0,this.GS_DBG_CULL_OPACITY=0,this.GS_DBG_CULL_SIZE=0,this.GS_DBG_OPACITY_SCALE=0,this.GS_DBG_OPACITY_SATURATE=0,this.GS_DBG_SH_DC=1,this.GS_DBG_SH_ORDER1=1,this.GS_DBG_SH_ORDER2=1,this.GS_DBG_SH_ORDER3=1,this.GS_DBG_SH_ORDER4=1}}var $e=10;class Da extends Ke{constructor(l){super(l,"GaussianSplattingDebug",200,new Bt,!0,!0);this._clippingBox=null,this._opacityCulling=null,this._sizeCulling=null,this._opacityScale=1,this._opacitySaturate=!1,this._shDc=!0,this._shOrder1=!0,this._shOrder2=!0,this._shOrder3=!0,this._shOrder4=!0,this._partCount=0,this._partClippingBoxes=[],this._partOpacityCullings=[],this._partSizeCullings=[],this._partOpacityScales=[],this._partOpacitySaturates=[],this._partShDcs=[],this._partShOrder1s=[],this._partShOrder2s=[],this._partShOrder3s=[],this._partShOrder4s=[],this._dbgPartDataTexture=null,this._partOpacityRangeScales=[],this._textureDirty=!1,this._maxPartCount=0,this._resolvedPartData=null,this._mutableValuesSnapshot=null,this._partArrays=[this._partClippingBoxes,this._partOpacityCullings,this._partSizeCullings,this._partOpacityScales,this._partOpacitySaturates,this._partShDcs,this._partShOrder1s,this._partShOrder2s,this._partShOrder3s,this._partShOrder4s]}get isDebugActive(){return this._isAnyFeatureActive()}getResolvedPartData(l,d,m){if(!this._maxPartCount)this._maxPartCount=Un(d);this._syncPartOpacityRangeScales(m??null,l);let S=this._refreshMutableValuesSnapshot(l);if(!this._resolvedPartData||this._resolvedPartData.partCount!==l||S)this._resolvedPartData={partCount:l,data:this._buildTextureData(l),maxPartCount:this._maxPartCount};return this._resolvedPartData}_refreshMutableValuesSnapshot(l){let d=l+1,m=this._mutableValuesSnapshot,S=!1;if(!m||m.length!==d*$e)m=new Float64Array(d*$e),this._mutableValuesSnapshot=m,S=!0;for(let y=0;y<d;y++){let M=y*$e,b=y<l?this._partClippingBoxes[y]??this._clippingBox:this._clippingBox;if(this._diffMutableValue(m,M,b?b.min.x:0))S=!0;if(this._diffMutableValue(m,M+1,b?b.min.y:0))S=!0;if(this._diffMutableValue(m,M+2,b?b.min.z:0))S=!0;if(this._diffMutableValue(m,M+3,b?b.max.x:0))S=!0;if(this._diffMutableValue(m,M+4,b?b.max.y:0))S=!0;if(this._diffMutableValue(m,M+5,b?b.max.z:0))S=!0;let w=y<l?this._partOpacityCullings[y]??this._opacityCulling:this._opacityCulling;if(this._diffMutableValue(m,M+6,w?w.min:0))S=!0;if(this._diffMutableValue(m,M+7,w?w.max:0))S=!0;let D=y<l?this._partSizeCullings[y]??this._sizeCulling:this._sizeCulling;if(this._diffMutableValue(m,M+8,D?D.min:0))S=!0;if(this._diffMutableValue(m,M+9,D?D.max:0))S=!0}return S}_diffMutableValue(l,d,m){if(l[d]===m)return!1;return l[d]=m,!0}_isAnyFeatureActive(){return this._clippingBox!==null||this._opacityCulling!==null||this._sizeCulling!==null||this._opacityScale!==1||this._opacitySaturate||!this._shDc||!this._shOrder1||!this._shOrder2||!this._shOrder3||!this._shOrder4||this._partClippingBoxes.some((l)=>l!==null)||this._partOpacityCullings.some((l)=>l!==null)||this._partSizeCullings.some((l)=>l!==null)||this._partOpacityScales.some((l)=>l!==null)||this._partOpacitySaturates.some((l)=>l!==null)||this._partShDcs.some((l)=>l!==null)||this._partShOrder1s.some((l)=>l!==null)||this._partShOrder2s.some((l)=>l!==null)||this._partShOrder3s.some((l)=>l!==null)||this._partShOrder4s.some((l)=>l!==null)}_markDirty(){this.markAllDefinesAsDirty(),this._textureDirty=!0,this._resolvedPartData=null}get partCount(){return this._partCount}set partCount(l){if(this._partCount!==l)this._partCount=l,this._markDirty()}setPartOptions(l,d){if(this._partCount===0){c.Error("GaussianSplattingDebugMaterialPlugin.setPartOptions: called on a non-compound mesh. partCount is 0.");return}if(d.clippingBox!==void 0)this._partClippingBoxes[l]=d.clippingBox;if(d.opacityCulling!==void 0)this._partOpacityCullings[l]=d.opacityCulling;if(d.sizeCulling!==void 0)this._partSizeCullings[l]=d.sizeCulling;if(d.opacityScale!==void 0)this._partOpacityScales[l]=d.opacityScale;if(d.opacitySaturate!==void 0)this._partOpacitySaturates[l]=d.opacitySaturate;if(d.shDc!==void 0)this._partShDcs[l]=d.shDc;if(d.shOrder1!==void 0)this._partShOrder1s[l]=d.shOrder1;if(d.shOrder2!==void 0)this._partShOrder2s[l]=d.shOrder2;if(d.shOrder3!==void 0)this._partShOrder3s[l]=d.shOrder3;if(d.shOrder4!==void 0)this._partShOrder4s[l]=d.shOrder4;this._markDirty()}clearPartOptions(l){this._partClippingBoxes[l]=null,this._partOpacityCullings[l]=null,this._partSizeCullings[l]=null,this._partOpacityScales[l]=null,this._partOpacitySaturates[l]=null,this._partShDcs[l]=null,this._partShOrder1s[l]=null,this._partShOrder2s[l]=null,this._partShOrder3s[l]=null,this._partShOrder4s[l]=null,this._markDirty()}shiftPartOptions(l){for(let d of this._partArrays)if(l<d.length)d.splice(l,1);this._markDirty()}get clippingBox(){return this._clippingBox}set clippingBox(l){this._clippingBox=l,this._markDirty()}get opacityCulling(){return this._opacityCulling}set opacityCulling(l){this._opacityCulling=l,this._markDirty()}get sizeCulling(){return this._sizeCulling}set sizeCulling(l){this._sizeCulling=l,this._markDirty()}get opacityScale(){return this._opacityScale}set opacityScale(l){this._opacityScale=l,this._markDirty()}get opacitySaturate(){return this._opacitySaturate}set opacitySaturate(l){this._opacitySaturate=l,this._markDirty()}get shDc(){return this._shDc}set shDc(l){this._shDc=l,this._markDirty()}get shOrder1(){return this._shOrder1}set shOrder1(l){this._shOrder1=l,this._markDirty()}get shOrder2(){return this._shOrder2}set shOrder2(l){this._shOrder2=l,this._markDirty()}get shOrder3(){return this._shOrder3}set shOrder3(l){this._shOrder3=l,this._markDirty()}get shOrder4(){return this._shOrder4}set shOrder4(l){this._shOrder4=l,this._markDirty()}getSamplers(l){l.push("dbgPartData")}getClassName(){return"GaussianSplattingDebugMaterialPlugin"}isCompatible(l){switch(l){case 0:case 1:return!0;default:return!1}}isReadyForSubMesh(l,d,m,S){return!0}prepareDefines(l){l.GS_DBG_ENABLED=this._isAnyFeatureActive(),l.GS_DBG_CLIP=this._clippingBox!==null||this._partClippingBoxes.some((d)=>d!==null)?1:0,l.GS_DBG_CULL_OPACITY=this._opacityCulling!==null||this._partOpacityCullings.some((d)=>d!==null)?1:0,l.GS_DBG_CULL_SIZE=this._sizeCulling!==null||this._partSizeCullings.some((d)=>d!==null)?1:0,l.GS_DBG_OPACITY_SCALE=this._opacityScale!==1||this._partOpacityScales.some((d)=>d!==null)?1:0,l.GS_DBG_OPACITY_SATURATE=this._opacitySaturate||this._partOpacitySaturates.some((d)=>d!==null)?1:0,l.GS_DBG_SH_DC=!this._shDc||this._partShDcs.some((d)=>d!==null)?0:1,l.GS_DBG_SH_ORDER1=!this._shOrder1||this._partShOrder1s.some((d)=>d!==null)?0:1,l.GS_DBG_SH_ORDER2=!this._shOrder2||this._partShOrder2s.some((d)=>d!==null)?0:1,l.GS_DBG_SH_ORDER3=!this._shOrder3||this._partShOrder3s.some((d)=>d!==null)?0:1,l.GS_DBG_SH_ORDER4=!this._shOrder4||this._partShOrder4s.some((d)=>d!==null)?0:1}getCustomCode(l,d=0){if(d===1)return this._getCustomCodeWGSL(l);return this._getCustomCodeGLSL(l)}_getCustomCodeGLSL(l){if(l==="vertex")return{CUSTOM_VERTEX_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
uniform vec3 dbgClipMin;
uniform vec3 dbgClipMax;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
uniform float dbgMinOpacity;
uniform float dbgMaxOpacity;
 uniform float dbgSplatOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
uniform float dbgMinSize;
uniform float dbgMaxSize;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
uniform float dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
uniform sampler2D dbgPartData;
${Ws(0)}
#endif
`,CUSTOM_VERTEX_UPDATE:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
    if (worldPos.x < dbgClipMin.x || worldPos.x > dbgClipMax.x ||
        worldPos.y < dbgClipMin.y || worldPos.y > dbgClipMax.y ||
        worldPos.z < dbgClipMin.z || worldPos.z > dbgClipMax.z) {
        scale = vec2(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
    if (splat.color.w * dbgSplatOpacityScale < dbgMinOpacity || splat.color.w * dbgSplatOpacityScale > dbgMaxOpacity) {
        scale = vec2(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
    {
        float _d0 = splat.covA.x; float _d1 = splat.covA.y; float _d2 = splat.covA.z;
        float _d3 = splat.covA.w; float _d4 = splat.covB.x; float _d5 = splat.covB.y;
        float _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
        float _sz = pow(abs(_det), 1.0/6.0);
        if (_sz < dbgMinSize || _sz > dbgMaxSize) {
            scale = vec2(0.0);
        }
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
    vColor.w *= dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    {
        int _pIdx = int(splat.partIndex);
        vPartIndex = float(splat.partIndex);
        vec4 _row0 = texelFetch(dbgPartData, ivec2(_pIdx, 0), 0);
        vec4 _row1 = texelFetch(dbgPartData, ivec2(_pIdx, 1), 0);
        vec4 _row2 = texelFetch(dbgPartData, ivec2(_pIdx, 2), 0);
        vec3 _clipMin = _row0.xyz;
        vec3 _clipMax = vec3(_row0.w, _row1.xy);
        float _minOp = _row1.z;
        float _maxOp = _row1.w;
        float _minSz = _row2.x;
        float _maxSz = _row2.y;
        float _opSc  = _row2.z;
        #if GS_DBG_CLIP == 1
        if (worldPos.x < _clipMin.x || worldPos.x > _clipMax.x ||
            worldPos.y < _clipMin.y || worldPos.y > _clipMax.y ||
            worldPos.z < _clipMin.z || worldPos.z > _clipMax.z) {
            scale = vec2(0.0);
        }
        #endif
        #if GS_DBG_CULL_OPACITY == 1
        if (splat.color.w < _minOp || splat.color.w > _maxOp) {
            scale = vec2(0.0);
        }
        #endif
        #if GS_DBG_CULL_SIZE == 1
        {
            float _d0 = splat.covA.x; float _d1 = splat.covA.y; float _d2 = splat.covA.z;
            float _d3 = splat.covA.w; float _d4 = splat.covB.x; float _d5 = splat.covB.y;
            float _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
            float _sz = pow(abs(_det), 1.0/6.0);
            if (_sz < _minSz || _sz > _maxSz) {
                scale = vec2(0.0);
            }
        }
        #endif
        #if GS_DBG_OPACITY_SCALE == 1
        vColor.w *= _opSc;
        #endif
    }
#endif
`};else if(l==="fragment")return{CUSTOM_FRAGMENT_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
uniform sampler2D dbgPartData;
${Ws(0)}
#endif
`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    if (texelFetch(dbgPartData, ivec2(int(vPartIndex + 0.5), 2), 0).w > 0.5) { finalColor.a = min(vColor.a, 1.0); }
#elif defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SATURATE == 1
    finalColor.a = min(vColor.a, 1.0);
#endif
`};return null}_getCustomCodeWGSL(l){if(l==="vertex")return{CUSTOM_VERTEX_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
uniform dbgClipMin: vec3f;
uniform dbgClipMax: vec3f;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
uniform dbgMinOpacity: f32;
uniform dbgMaxOpacity: f32;
 uniform dbgSplatOpacityScale: f32;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
uniform dbgMinSize: f32;
uniform dbgMaxSize: f32;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
uniform dbgOpacityScale: f32;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
var dbgPartData: texture_2d<f32>;
${Ws(1)}
#endif
`,CUSTOM_VERTEX_UPDATE:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
    if (worldPos.x < uniforms.dbgClipMin.x || worldPos.x > uniforms.dbgClipMax.x ||
        worldPos.y < uniforms.dbgClipMin.y || worldPos.y > uniforms.dbgClipMax.y ||
        worldPos.z < uniforms.dbgClipMin.z || worldPos.z > uniforms.dbgClipMax.z) {
        scale = vec2f(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
    if (splat.color.w * uniforms.dbgSplatOpacityScale < uniforms.dbgMinOpacity || splat.color.w * uniforms.dbgSplatOpacityScale > uniforms.dbgMaxOpacity) {
        scale = vec2f(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
    {
        let _d0 = splat.covA.x; let _d1 = splat.covA.y; let _d2 = splat.covA.z;
        let _d3 = splat.covA.w; let _d4 = splat.covB.x; let _d5 = splat.covB.y;
        let _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
        let _sz = pow(abs(_det), 1.0/6.0);
        if (_sz < uniforms.dbgMinSize || _sz > uniforms.dbgMaxSize) {
            scale = vec2f(0.0);
        }
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
    vertexOutputs.vColor.w *= uniforms.dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    {
        let _pIdx = i32(splat.partIndex);
        vertexOutputs.vPartIndex = f32(splat.partIndex);
        let _row0 = textureLoad(dbgPartData, vec2i(_pIdx, 0), 0);
        let _row1 = textureLoad(dbgPartData, vec2i(_pIdx, 1), 0);
        let _row2 = textureLoad(dbgPartData, vec2i(_pIdx, 2), 0);
        let _clipMin = _row0.xyz;
        let _clipMax = vec3f(_row0.w, _row1.xy);
        let _minOp = _row1.z;
        let _maxOp = _row1.w;
        let _minSz = _row2.x;
        let _maxSz = _row2.y;
        let _opSc  = _row2.z;
        #if GS_DBG_CLIP == 1
        if (worldPos.x < _clipMin.x || worldPos.x > _clipMax.x ||
            worldPos.y < _clipMin.y || worldPos.y > _clipMax.y ||
            worldPos.z < _clipMin.z || worldPos.z > _clipMax.z) {
            scale = vec2f(0.0);
        }
        #endif
        #if GS_DBG_CULL_OPACITY == 1
        if (splat.color.w < _minOp || splat.color.w > _maxOp) {
            scale = vec2f(0.0);
        }
        #endif
        #if GS_DBG_CULL_SIZE == 1
        {
            let _d0 = splat.covA.x; let _d1 = splat.covA.y; let _d2 = splat.covA.z;
            let _d3 = splat.covA.w; let _d4 = splat.covB.x; let _d5 = splat.covB.y;
            let _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
            let _sz = pow(abs(_det), 1.0/6.0);
            if (_sz < _minSz || _sz > _maxSz) {
                scale = vec2f(0.0);
            }
        }
        #endif
        #if GS_DBG_OPACITY_SCALE == 1
        vertexOutputs.vColor.w *= _opSc;
        #endif
    }
#endif
`};else if(l==="fragment")return{CUSTOM_FRAGMENT_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
var dbgPartData: texture_2d<f32>;
${Ws(1)}
#endif
`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    if (textureLoad(dbgPartData, vec2i(i32(fragmentInputs.vPartIndex + 0.5), 2), 0).w > 0.5) {
        let _gsdbgA: f32 = -dot(fragmentInputs.vPosition, fragmentInputs.vPosition);
        if (_gsdbgA > -4.0) { finalColor.a = min(fragmentInputs.vColor.a, 1.0); }
    }
#elif defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SATURATE == 1
    {
        let _gsdbgA: f32 = -dot(fragmentInputs.vPosition, fragmentInputs.vPosition);
        if (_gsdbgA > -4.0) {
            finalColor.a = min(fragmentInputs.vColor.a, 1.0);
        }
    }
#endif
`};return null}getUniforms(){return{externalUniforms:["dbgClipMin","dbgClipMax","dbgMinOpacity","dbgMaxOpacity","dbgMinSize","dbgMaxSize","dbgOpacityScale","dbgSplatOpacityScale"]}}_syncPartOpacityRangeScales(l,d){let m=this._partOpacityRangeScales,S=!1;if(m.length!==d)m.length=d,S=!0;for(let y=0;y<d;y++){let M=!!(this._partOpacityCullings[y]??this._opacityCulling),b=l&&M?l.isCompound?l.getPartOpacityScale(y):l.opacityScale:1;if(m[y]!==b)m[y]=b,S=!0}if(S)this._textureDirty=!0,this._resolvedPartData=null;return S}_buildTextureData(l){let d=this._maxPartCount,m=new Float32Array(d*5*4);for(let S=0;S<d;S++){let y=S*4,M=(d+S)*4,b=(d*2+S)*4,w=(d*3+S)*4,D=(d*4+S)*4,R=S<l?this._partClippingBoxes[S]??this._clippingBox:this._clippingBox;if(R)m[y]=R.min.x,m[y+1]=R.min.y,m[y+2]=R.min.z,m[y+3]=R.max.x,m[M]=R.max.y,m[M+1]=R.max.z;else m[y]=-1e9,m[y+1]=-1e9,m[y+2]=-1e9,m[y+3]=1e9,m[M]=1e9,m[M+1]=1e9;let T=S<l?this._partOpacityCullings[S]??this._opacityCulling:this._opacityCulling,A=S<l?this._partOpacityRangeScales[S]??1:1;if(!T)m[M+2]=-1e9,m[M+3]=1e9;else if(A>0)m[M+2]=T.min/A,m[M+3]=T.max/A;else if(T.min<=0&&T.max>=0)m[M+2]=-1e9,m[M+3]=1e9;else m[M+2]=1e9,m[M+3]=-1e9;let E=S<l?this._partSizeCullings[S]??this._sizeCulling:this._sizeCulling;m[b]=E?E.min:0,m[b+1]=E?E.max:1e9,m[b+2]=S<l?this._partOpacityScales[S]??this._opacityScale:this._opacityScale;let O=S<l?this._partOpacitySaturates[S]??this._opacitySaturate:this._opacitySaturate;m[b+3]=O?1:0,m[w]=(S<l?this._partShDcs[S]??this._shDc:this._shDc)?1:0,m[w+1]=(S<l?this._partShOrder1s[S]??this._shOrder1:this._shOrder1)?1:0,m[w+2]=(S<l?this._partShOrder2s[S]??this._shOrder2:this._shOrder2)?1:0,m[w+3]=(S<l?this._partShOrder3s[S]??this._shOrder3:this._shOrder3)?1:0,m[D]=(S<l?this._partShOrder4s[S]??this._shOrder4:this._shOrder4)?1:0}return m}_updateOrCreateTexture(l){if(!this._maxPartCount)this._maxPartCount=Un(l.getEngine());let d=this._buildTextureData(this._partCount);if(!this._dbgPartDataTexture)this._dbgPartDataTexture=he.CreateRGBATexture(d,this._maxPartCount,5,l,!1,!1,1,1);else this._dbgPartDataTexture.update(d);this._textureDirty=!1}bindForSubMesh(l,d,m,S){let y=S.effect;if(!y)return;let M=S.getMesh(),b=M.material?._sourceMesh??M.reservedDataStore?._gaussianSplattingSourceMesh;if(this._partCount>0&&this._isAnyFeatureActive()){if(b&&this._syncPartOpacityRangeScales(b,this._partCount))this._textureDirty=!0;if(this._textureDirty||!this._dbgPartDataTexture)this._updateOrCreateTexture(d);if(this._dbgPartDataTexture)y.setTexture("dbgPartData",this._dbgPartDataTexture)}else if(this._partCount===0){if(this._clippingBox)y.setVector3("dbgClipMin",this._clippingBox.min),y.setVector3("dbgClipMax",this._clippingBox.max);if(this._opacityCulling)y.setFloat("dbgSplatOpacityScale",b?.opacityScale??1),y.setFloat("dbgMinOpacity",this._opacityCulling.min),y.setFloat("dbgMaxOpacity",this._opacityCulling.max);if(this._sizeCulling)y.setFloat("dbgMinSize",this._sizeCulling.min),y.setFloat("dbgMaxSize",this._sizeCulling.max);if(this._opacityScale!==1)y.setFloat("dbgOpacityScale",this._opacityScale)}}dispose(l){this._dbgPartDataTexture?.dispose(),this._dbgPartDataTexture=null}}var Ot=!1;function Bb(){if(Ot)return;Ot=!0,o("BABYLON.GaussianSplattingDebugMaterialPlugin",Da)}var sf=(()=>{var l;let d=Ke,m=[],S;return l=class extends d{get isEnabled(){return this._isEnabled}set isEnabled(M){if(this._isEnabled===M)return;this._isEnabled=M,this._onIsEnabledChanged()}_onIsEnabledChanged(){}constructor(M,b,w){super(M,"GaussianSplatSolidColor",200);this._partColors=t(this,m),this._isEnabled=!0,this._partColorArray=[],this._partColors=b,this._maxPartCount=w??Un(M.getScene().getEngine()),this._enable(!0)}updatePartColors(M){this._partColors=M}getClassName(){return"GaussianSplattingSolidColorMaterialPlugin"}isCompatible(M){switch(M){case 0:case 1:return!0;default:return!1}}isReadyForSubMesh(M,b,w,D){return!0}getCustomCode(M,b=0){let w=this._maxPartCount;if(b===1)return this._getCustomCodeWGSL(M,w);return this._getCustomCodeGLSL(M,w)}_getCustomCodeGLSL(M,b){if(M==="vertex")return{CUSTOM_VERTEX_DEFINITIONS:Ws(0),CUSTOM_VERTEX_UPDATE:`
#if IS_COMPOUND
    vPartIndex = float(splat.partIndex);
#else
    vPartIndex = 0.0;
#endif
                `};else if(M==="fragment")return{CUSTOM_FRAGMENT_DEFINITIONS:`
${Ws(0)}
uniform float solidColorEnabled;
uniform vec3 partColors[${b}];
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
if (solidColorEnabled > 0.5) {
    int partIdx = int(vPartIndex + 0.5);
    finalColor = vec4(partColors[partIdx], finalColor.w);
}
                `};return null}_getCustomCodeWGSL(M,b){if(M==="vertex")return{CUSTOM_VERTEX_DEFINITIONS:Ws(1),CUSTOM_VERTEX_UPDATE:`
#if IS_COMPOUND
    vertexOutputs.vPartIndex = f32(splat.partIndex);
#else
    vertexOutputs.vPartIndex = 0.0;
#endif
                `};else if(M==="fragment")return{CUSTOM_FRAGMENT_DEFINITIONS:`
${Ws(1)}
uniform solidColorEnabled: f32;
uniform partColors: array<vec3f, ${b}>;
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
if (uniforms.solidColorEnabled > 0.5) {
    var partIdx: i32 = i32(fragmentInputs.vPartIndex + 0.5);
    finalColor = vec4f(uniforms.partColors[partIdx], finalColor.w);
}
                `};return null}getUniforms(){return{externalUniforms:["partColors","solidColorEnabled"]}}bindForSubMesh(M,b,w,D){let R=D.effect;if(!R)return;R.setFloat("solidColorEnabled",this._isEnabled?1:0);let T=this._partColorArray;T.length=0;for(let A=0;A<this._maxPartCount;A++){let E=this._partColors[A];if(E)T.push(E.r,E.g,E.b);else T.push(0,0,0)}R.setArray3("partColors",T)}},(()=>{let y=typeof Symbol==="function"&&Symbol.metadata?Object.create(d[Symbol.metadata]??null):void 0;if(S=[s()],r(l,null,S,{kind:"getter",name:"isEnabled",static:!1,private:!1,access:{has:(M)=>("isEnabled"in M),get:(M)=>M.isEnabled},metadata:y},null,m),y)Object.defineProperty(l,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:y})})(),l})();var Lt=!1;function Db(){if(Lt)return;Lt=!0,o("BABYLON.GaussianSplattingSolidColorMaterialPlugin",sf)}var nf=(()=>{var l;let d=Ke,m=[],S,y;return l=class extends d{get isEnabled(){return this._isEnabled}set isEnabled(b){this._isEnabled=b}get sizeScale(){return this._sizeScale}set sizeScale(b){if(!Number.isFinite(b)||b<=0)throw RangeError("sizeScale must be a positive finite number of pixels.");this._sizeScale=b}constructor(b){super(b,"GaussianSplattingSize",210);this._isEnabled=(t(this,m),!0),this._sizeScale=16,this._enable(!0)}getClassName(){return"GaussianSplattingSizeMaterialPlugin"}isCompatible(b){return b===0||b===1}getCustomCode(b,w=0){let D=w===1;if(b==="vertex")return{CUSTOM_VERTEX_DEFINITIONS:D?`varying vSplatSizeBrightness: f32;
uniform splatSizeScale: f32;`:`varying float vSplatSizeBrightness;
uniform float splatSizeScale;`,CUSTOM_VERTEX_UPDATE:D?"vertexOutputs.vSplatSizeBrightness = 0.0;":"vSplatSizeBrightness = 0.0;",CUSTOM_GAUSSIAN_SPLAT_PROJECTED_SIZE:D?"vertexOutputs.vSplatSizeBrightness = uniforms.splatSizeScale / (uniforms.splatSizeScale + 2.0 * max(length(majorAxis * scale), length(minorAxis * scale)));":"vSplatSizeBrightness = splatSizeScale / (splatSizeScale + 2.0 * max(length(majorAxis * scale), length(minorAxis * scale)));"};if(b==="fragment")return{CUSTOM_FRAGMENT_DEFINITIONS:D?`varying vSplatSizeBrightness: f32;
uniform splatSizeEnabled: f32;`:`varying float vSplatSizeBrightness;
uniform float splatSizeEnabled;`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:D?"if (uniforms.splatSizeEnabled > 0.5) { finalColor = vec4f(vec3f(fragmentInputs.vSplatSizeBrightness), finalColor.a); }":"if (splatSizeEnabled > 0.5) { finalColor = vec4(vec3(vSplatSizeBrightness), finalColor.a); }"};return null}getUniforms(){return{externalUniforms:["splatSizeScale","splatSizeEnabled"]}}bindForSubMesh(b,w,D,R){R.effect?.setFloat("splatSizeScale",this._sizeScale),R.effect?.setFloat("splatSizeEnabled",this._isEnabled?1:0)}},(()=>{let M=typeof Symbol==="function"&&Symbol.metadata?Object.create(d[Symbol.metadata]??null):void 0;if(S=[s()],y=[s()],r(l,null,S,{kind:"getter",name:"isEnabled",static:!1,private:!1,access:{has:(b)=>("isEnabled"in b),get:(b)=>b.isEnabled},metadata:M},null,m),r(l,null,y,{kind:"getter",name:"sizeScale",static:!1,private:!1,access:{has:(b)=>("sizeScale"in b),get:(b)=>b.sizeScale},metadata:M},null,m),M)Object.defineProperty(l,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:M})})(),l})();var Ft=!1;function Lb(){if(!Ft)Ft=!0,o("BABYLON.GaussianSplattingSizeMaterialPlugin",nf)}var of=(()=>{var l;let d=Ke,m=[],S,y;return l=class extends d{get isEnabled(){return this._isEnabled}set isEnabled(b){if(b===this._isEnabled)return;if(this._isEnabled=b,b)this._originalAlphaMode=this._material.alphaMode,this._originalDisableDepthWrite=this._material.disableDepthWrite,this._originalForceDepthWrite=this._material.forceDepthWrite;this._applyBlendState()}get intensity(){return this._intensity}set intensity(b){if(!Number.isFinite(b)||b<=0)throw RangeError("intensity must be a positive finite number.");this._intensity=b}constructor(b){super(b,"GaussianSplattingOverdraw",220);this._isEnabled=(t(this,m),!0),this._intensity=0.00390625,this._originalAlphaMode=b.alphaMode,this._originalDisableDepthWrite=b.disableDepthWrite,this._originalForceDepthWrite=b.forceDepthWrite,this._applyBlendState(),this._enable(!0)}_applyBlendState(){if(this._isEnabled)this._material.alphaMode=6,this._material.disableDepthWrite=!0,this._material.forceDepthWrite=!1;else{if(this._material.alphaMode===6)this._material.alphaMode=this._originalAlphaMode;if(this._material.disableDepthWrite)this._material.disableDepthWrite=this._originalDisableDepthWrite;if(!this._material.forceDepthWrite)this._material.forceDepthWrite=this._originalForceDepthWrite}}getClassName(){return"GaussianSplattingOverdrawMaterialPlugin"}isCompatible(b){return b===0||b===1}getCustomCode(b,w=0){if(b!=="fragment")return null;let D=w===1;return{CUSTOM_FRAGMENT_DEFINITIONS:D?`uniform splatOverdrawEnabled: f32;
uniform splatOverdrawIntensity: f32;`:`uniform float splatOverdrawEnabled;
uniform float splatOverdrawIntensity;`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:D?"if (uniforms.splatOverdrawEnabled > 0.5) { if (finalColor.a <= 0.0) { discard; } finalColor = vec4f(vec3f(uniforms.splatOverdrawIntensity), 1.0); }":"if (splatOverdrawEnabled > 0.5) { if (finalColor.a <= 0.0) discard; finalColor = vec4(vec3(splatOverdrawIntensity), 1.0); }"}}getUniforms(){return{externalUniforms:["splatOverdrawEnabled","splatOverdrawIntensity"]}}bindForSubMesh(b,w,D,R){R.effect?.setFloat("splatOverdrawEnabled",this._isEnabled?1:0),R.effect?.setFloat("splatOverdrawIntensity",this._intensity)}dispose(){this.isEnabled=!1}serialize(){return{...super.serialize(),originalAlphaMode:this._originalAlphaMode,originalDisableDepthWrite:this._originalDisableDepthWrite,originalForceDepthWrite:this._originalForceDepthWrite}}parse(b,w,D){if(super.parse(b,w,D),!this._isEnabled)return;this._originalAlphaMode=b.originalAlphaMode??this._originalAlphaMode,this._originalDisableDepthWrite=b.originalDisableDepthWrite??this._originalDisableDepthWrite,this._originalForceDepthWrite=b.originalForceDepthWrite??this._originalForceDepthWrite,this._applyBlendState()}copyTo(b){let w=b;if(super.copyTo(b),!w._isEnabled)return;w._originalAlphaMode=this._originalAlphaMode,w._originalDisableDepthWrite=this._originalDisableDepthWrite,w._originalForceDepthWrite=this._originalForceDepthWrite,w._applyBlendState()}},(()=>{let M=typeof Symbol==="function"&&Symbol.metadata?Object.create(d[Symbol.metadata]??null):void 0;if(S=[s()],y=[s()],r(l,null,S,{kind:"getter",name:"isEnabled",static:!1,private:!1,access:{has:(b)=>("isEnabled"in b),get:(b)=>b.isEnabled},metadata:M},null,m),r(l,null,y,{kind:"getter",name:"intensity",static:!1,private:!1,access:{has:(b)=>("intensity"in b),get:(b)=>b.intensity},metadata:M},null,m),M)Object.defineProperty(l,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:M})})(),l})();var Gt=!1;function Nb(){if(!Gt)Gt=!0,o("BABYLON.GaussianSplattingOverdrawMaterialPlugin",of)}var we=32,tt=!1,Je=null,st=!1;async function Gs(){try{await Promise.all([(h("3j50zwtj"),import("./gpsPreprocess.compute-3j50zwtj.js")),(h("gnd0461q"),import("./gpsScanBlocks.compute-gnd0461q.js")),(h("wktfdqz9"),import("./gpsScanSums.compute-wktfdqz9.js")),(h("yg53g7fm"),import("./gpsScanAdd.compute-yg53g7fm.js")),(h("4z7phc8w"),import("./gpsPartition.compute-4z7phc8w.js")),(h("4qvgdgsg"),import("./gpsSplat.compute-4qvgdgsg.js")),(h("dxt9t4dw"),import("./gpsResolve.compute-dxt9t4dw.js")),(h("v47z73ff"),import("./gpsHiZBuild.compute-v47z73ff.js")),(h("68gq24h4"),import("./gaussianPointSplattingBlit.vertex-68gq24h4.js")),(h("wpxp8cb5"),import("./gaussianPointSplattingBlit.fragment-wpxp8cb5.js")),(h("tq1bkbhh"),import("./gaussianPointSplattingDepthBlit.fragment-tq1bkbhh.js"))]),tt=!0}catch(l){st=!0,Je=null,c.Error(`GaussianSplattingMesh: failed to load point-splatting shaders: ${String(l)}`)}}function ks(){if(!tt&&!Je)st=!1,Je=Gs()}var zt=new Float32Array(1),Is=new Uint32Array(zt.buffer);function Qe(l,d){return(Nt(l)|Nt(d)<<16)>>>0}class It{constructor(l){this._colorMode=!1,this._depthMode=!1,this._projectionClipRange=new Float64Array(2),this._scale=1,this._renderScale="auto",this._occlusionCulling=!1,this._autoN=2,this._autoMeasuredGeneration=-1,this._lastRenderedGeneration=-1,this._autoRequestId=0,this._budgetReadPending=!1,this._resultReady=!1,this._colorHistoryReady=!1,this._colorUsesCameraTransform=!1,this._cameraFrameId=-1,this._cameraId=-1,this._progressReady=!1,this._computedWidth=0,this._computedHeight=0,this._progressFrameCount=0,this._progressGeneration=-1,this._progressCycleLength=0,this._streamingWarned=!1,this._sourceWarned=!1,this._opacityWarned=!1,this._workloadWarned=!1,this._invalidProjectionWarned=!1,this._renderer=null,this._blit=null,this._blitMesh=null,this._depthBlit=null,this._depthBlitMesh=null,this._computeObserver=null,this._cameraObserver=null,this._restoreObserver=null,this._splatCount=0,this._partCount=1,this._decodedPartCount=0,this._decodedRevision=-1,this._decodedShDegree=-1,this._partLocalMin=new Float32Array(3),this._partLocalMax=new Float32Array(3),this._partScratch=new Float32Array(40),this._decodedSplatsData=null,this._vpMatrix=new a,this._cameraVpMatrix=new a,this._inverseProjection=new a,this._outputSize={width:1,height:1},this._depthSpan=[0,0],this._mesh=l,this._scene=l.getScene()}get colorRenderMode(){return this._colorMode}set colorRenderMode(l){if(l===this._colorMode)return;if(l&&!this._scene.getEngine().isWebGPU){c.Warn("GaussianSplattingMesh: point-splatting render mode requires a WebGPU engine; ignoring.");return}if(this._colorMode=l,!l)this._colorHistoryReady=!1;if(l)this._ensureCompute(),this._enableColorBlit();else this._blitMesh?.setEnabled(!1),this._releaseComputeIfIdle()}get depthRenderMode(){return this._depthMode}set depthRenderMode(l){if(l===this._depthMode)return;if(l&&!this._scene.getEngine().isWebGPU){c.Warn("GaussianSplattingMesh: point-splatting depth render mode requires a WebGPU engine; ignoring.");return}if(this._depthMode=l,l)this._ensureCompute(),this._enableDepthBlit();else this._depthBlitMesh?.setEnabled(!1),this._releaseComputeIfIdle()}get progress(){if(!this._computeActive||!this._progressReady||!this._renderer)return null;return{renderedFrameCount:this._progressFrameCount,accumulationVersion:this._progressGeneration,pixelCycleLength:this._progressCycleLength}}get _computeActive(){return(this._colorMode||this._depthMode)&&!st&&!this._mesh._pointStreamingUnsupported&&!this._hasUnsupportedSource&&!this._mesh._pointOpacityUnsupported}get _hasUnsupportedSource(){return this._mesh.useSog||!this._mesh._splatsData&&this._mesh.getTotalVertices()>0}get pointScale(){return this._scale}set pointScale(l){if(l===this._scale)return;if(this._scale=l,this._renderer)this._renderer.pointScale=l,this._renderer.resetAccumulation()}get occlusionCulling(){return this._occlusionCulling}set occlusionCulling(l){if(l===this._occlusionCulling)return;if(this._occlusionCulling=l,this._renderer)this._renderer.occlusionCulling=l,this._renderer.resetAccumulation()}_ensureCompute(){let l=this._scene.getEngine();if(ks(),!this._renderer)ou(),this._renderer=new kp(l),this._renderer.pointScale=this._scale,this._renderer.occlusionCulling=this._occlusionCulling,this._decodedSplatsData=null;if(!this._mesh._pointStreamingUnsupported&&!this._hasUnsupportedSource&&this._isWorkloadSupported())this._syncData();if(!this._computeObserver)this._computeObserver=this._scene.onBeforeRenderObservable.add(()=>{this._resultReady=!1});if(!this._cameraObserver)this._cameraObserver=this._scene.onBeforeCameraRenderObservable.add((d)=>{this._cameraFrameId=this._scene.getFrameId(),this._cameraId=d.uniqueId,this._cameraVpMatrix.copyFrom(this._scene.getTransformMatrix())});if(!this._restoreObserver)this._restoreObserver=l.onContextRestoredObservable.add(()=>{if(this._releaseComputeResources(),this._releaseBlitResources(),this._ensureCompute(),this._colorMode)this._enableColorBlit();if(this._depthMode)this._enableDepthBlit()})}_releaseComputeIfIdle(){if(this._colorMode||this._depthMode)return;if(this._computeObserver)this._scene.onBeforeRenderObservable.remove(this._computeObserver),this._computeObserver=null;if(this._cameraObserver)this._scene.onBeforeCameraRenderObservable.remove(this._cameraObserver),this._cameraObserver=null;if(this._restoreObserver)this._scene.getEngine().onContextRestoredObservable.remove(this._restoreObserver),this._restoreObserver=null;this._releaseComputeResources()}_releaseComputeResources(){this._autoRequestId++,this._renderer?.dispose(),this._renderer=null,this._decodedSplatsData=null,this._resultReady=!1,this._colorHistoryReady=!1,this._cameraFrameId=-1,this._progressReady=!1,this._budgetReadPending=!1,this._autoN=2,this._autoMeasuredGeneration=-1,this._lastRenderedGeneration=-1}_releaseBlitResources(){this._blit?.dispose(),this._blitMesh?.dispose(),this._depthBlit?.dispose(),this._depthBlitMesh?.dispose(),this._blit=null,this._blitMesh=null,this._depthBlit=null,this._depthBlitMesh=null}_createBlitMesh(l,d){let m=new p(l,this._scene),S=new P;return S.positions=[-1,-1,0,3,-1,0,-1,3,0],S.indices=[0,1,2],S.applyToMesh(m),m.material=d,m.doNotSerialize=!0,m.isPickable=!1,m.doNotSyncBoundingInfo=!0,m.setEnabled(!1),m.reservedDataStore={hidden:!0},m.computeWorldMatrix(!0),m._internalAbstractMeshDataInfo._pipelineWaitOwner=this._mesh._internalAbstractMeshDataInfo,m}_enableColorBlit(){if(!this._blit)this._blit=new Np(this._mesh.name+"_blit",this._scene),this._blit.doNotSerialize=!0;if(!this._blitMesh)this._blitMesh=this._createBlitMesh(this._mesh.name+"_blitMesh",this._blit)}_enableDepthBlit(){if(!this._depthBlit)this._depthBlit=new Bp(this._mesh.name+"_depthBlit",this._scene),this._depthBlit.doNotSerialize=!0;if(!this._depthBlitMesh)this._depthBlitMesh=this._createBlitMesh(this._mesh.name+"_depthBlitMesh",this._depthBlit)}_isWorkloadSupported(){let l=this._mesh._splatsData,d=l?l.byteLength/we|0:0,m=this._mesh._shData?.length?this._mesh._shDegree:0,{width:S,height:y}=this._getOutputSize();if(this._renderer.supportsWorkload(d,m,S,y))return!0;if(!this._workloadWarned)this._workloadWarned=!0,c.Warn(`GaussianSplattingMesh: point splatting needs storage buffers larger than this device allows (${d} splats at ${S}x${y}); falling back to the classic renderer.`);return!1}_syncData(){if(this._mesh._splatDataPending)return;let l=this._mesh._splatsData,d=l?l.byteLength/we|0:0,m=this._mesh.isCompound?this._mesh.partCount:1,S=this._mesh._splatDataRevision,y=this._mesh._shDegree;if(l===this._decodedSplatsData&&d===this._splatCount&&m===this._decodedPartCount&&S===this._decodedRevision&&y===this._decodedShDegree)return;if(this._decodedSplatsData=l,this._decodedPartCount=m,this._decodedRevision=S,this._decodedShDegree=y,!l||d===0){this._splatCount=0;return}this._decode(l)}_decode(l){let d=new Uint8Array(l),m=new Float32Array(l),S=d.length/we|0,y=this._mesh._getPointDecodeInputs(),M=y.positions,b=y.flipY?-1:1,w=this._mesh.isCompound?y.partIndices:null,D=this._mesh.isCompound?this._mesh.partCount:1;if(w){for(let W=0;W<S;W++)if(w[W]+1>D)D=w[W]+1}let R=new Float32Array(S*4),T=new Uint32Array(S*4),A=new Uint32Array(S),E=this._packSh(this._mesh._shData??void 0,this._mesh._shDegree,S),O=new f,F=new a,V=new a,H=new a,G=new Float32Array(D*3).fill(1/0),z=new Float32Array(D*3).fill(-1/0),N=y.activeRanges,k=N?new Uint8Array(S):null;if(N&&k)for(let W=0;W<N.length;W+=2)k.fill(1,N[W],Math.min(S,N[W]+N[W+1]));for(let W=0;W<S;W++){let q=!k||k[W]!==0,Q=M?M[4*W]:m[8*W],Y=M?M[4*W+1]:m[8*W+1]*b,K=M?M[4*W+2]:m[8*W+2],J=we*W+28;O.set((d[J+1]-127.5)/127.5,(d[J+2]-127.5)/127.5,(d[J+3]-127.5)/127.5,-(d[J+0]-127.5)/127.5),O.normalize(),O.toRotationMatrix(F),a.ScalingToRef(m[8*W+3]*2,m[8*W+4]*2,m[8*W+5]*2,V),F.multiplyToRef(V,H);let Z=H.m,ie=w?w[W]:0;R[4*W+0]=Q,R[4*W+1]=Y,R[4*W+2]=K,R[4*W+3]=ie;let ee=ie*3;if(q&&Q<G[ee])G[ee]=Q;if(q&&Y<G[ee+1])G[ee+1]=Y;if(q&&K<G[ee+2])G[ee+2]=K;if(q&&Q>z[ee])z[ee]=Q;if(q&&Y>z[ee+1])z[ee+1]=Y;if(q&&K>z[ee+2])z[ee+2]=K;let re=Z[0]*Z[0]+Z[1]*Z[1]+Z[2]*Z[2],j=Z[0]*Z[4]+Z[1]*Z[5]+Z[2]*Z[6],te=Z[0]*Z[8]+Z[1]*Z[9]+Z[2]*Z[10],ne=Z[4]*Z[4]+Z[5]*Z[5]+Z[6]*Z[6],oe=Z[4]*Z[8]+Z[5]*Z[9]+Z[6]*Z[10],le=Z[8]*Z[8]+Z[9]*Z[9]+Z[10]*Z[10],ue=Math.max(Math.abs(re),Math.abs(j),Math.abs(te),Math.abs(ne),Math.abs(oe),Math.abs(le));if(!(ue>0))ue=1;let ae=1/ue;T[4*W+0]=Qe(re*ae,j*ae),T[4*W+1]=Qe(te*ae,ne*ae),T[4*W+2]=Qe(oe*ae,le*ae),zt[0]=ue,T[4*W+3]=Is[0];let ce=we*W+24;A[W]=d[ce]|d[ce+1]<<8|d[ce+2]<<16|(q?d[ce+3]:0)<<24}if(this._splatCount=S,this._partCount=D,this._partLocalMin=G,this._partLocalMax=z,this._partScratch.length!==D*40)this._partScratch=new Float32Array(D*40);this._renderer.updateSplats(R,T,A,E,this._mesh._shDegree,S)}_packSh(l,d,m){if(!l||l.length===0||d<1)return null;let S=Fp(d),y=(d===1?3:d===2?8:d===3?15:24)*3,M=new Uint8Array(m*S);for(let b=0;b<m;b++){let w=b*S;for(let D=0;D<y;D++){let R=l[D/16|0];M[w+D]=R[b*16+D%16]}}return new Uint32Array(M.buffer)}_uploadParts(){this._renderer.debugActive=this._packParts()?1:0,this._renderer.setPartData(this._partScratch,this._partCount)}_packParts(){let l=this._partCount;if(this._partScratch.length!==l*40)this._partScratch=new Float32Array(l*40);let d=this._partScratch,m=this._mesh.isCompound,S=this._mesh.computeWorldMatrix(!0);if(m)this._mesh._syncPartProxyWorldMatrices();let y=(this._mesh.material?.alpha??1)*this._mesh.opacityScale,M=this._mesh.material?.pluginManager?.getPlugin("GaussianSplattingDebug"),b=M?.constructor,w=M instanceof Da&&b===Da&&M.isDebugActive,D=null,R=0;if(M&&w){let T=M.getResolvedPartData(l,this._scene.getEngine(),this._mesh);D=T.data,R=T.maxPartCount}for(let T=0;T<l;T++){let A=(m?this._mesh.getWorldMatrixForPart(T):S).m,E=m?this._mesh.getPartVisibility(T):this._mesh.visibility,O=T*40;if(d.set(A,O),d[O+16]=E*y*(m?this._mesh.getPartOpacityScale(T):1),d[O+17]=0,d[O+18]=0,d[O+19]=0,D)for(let F=0;F<5;F++){let V=(R*F+T)*4,H=O+20+F*4;d[H]=D[V],d[H+1]=D[V+1],d[H+2]=D[V+2],d[H+3]=D[V+3]}else d[O+20]=-1e9,d[O+21]=-1e9,d[O+22]=-1e9,d[O+23]=1e9,d[O+24]=1e9,d[O+25]=1e9,d[O+26]=0,d[O+27]=1,d[O+28]=0,d[O+29]=1e9,d[O+30]=1,d[O+31]=0,d[O+32]=1,d[O+33]=1,d[O+34]=1,d[O+35]=1,d[O+36]=1,d[O+37]=0,d[O+38]=0,d[O+39]=0}return w}_depthInputsMatchColorHistory(){let l=this._renderer;if(!this._colorHistoryReady||!l)return!0;let d=this._mesh.material,m=this._colorUsesCameraTransform?this._getCameraTransform():this._vpMatrix;if(this._decodedSplatsData!==this._mesh._splatsData||this._decodedRevision!==this._mesh._splatDataRevision||this._decodedShDegree!==this._mesh._shDegree||!m?.equalsWithEpsilon(this._scene.getTransformMatrix(),0.00001)||l.kernelSize!==(d.kernelSize||it.KernelSize)||l.minPixelSize!==d.minPixelSize||l.compensation!==d.compensation)return!1;let S=this._packParts()?1:0;return l.debugActive===S&&l._matchesPartData(this._partScratch,this._partCount)}_getCameraTransform(){if(this._cameraFrameId===this._scene.getFrameId())return this._cameraId===this._scene.activeCamera?.uniqueId?this._cameraVpMatrix:null;return this._scene.activeCamera?.getTransformationMatrix()??null}_getProjectionClipRange(l){let d=this._scene.getEngine(),m=l.m,S=d.useReverseDepthBuffer?1:d.isNDCHalfZRange?0:-1,y=d.useReverseDepthBuffer?d.isNDCHalfZRange?0:-1:1,M=this._scene.useRightHandedSystem?-1:1,b=M*(m[14]-S*m[15])/(S*m[11]-m[10]),w=y*m[11]-m[10],D=w===0?1/0:M*(m[14]-y*m[15])/w;if(!Number.isFinite(b)||!(D>b)||!(D>0))return null;return this._projectionClipRange[0]=b,this._projectionClipRange[1]=D===1/0?0:D,this._projectionClipRange}_viewZSpan(l,d,m,S=!0){let y=1/0,M=-1/0,b=this._partScratch;for(let R=0;R<this._partCount;R++){let T=R*40,A=R*3,E=this._partLocalMin[A];if(!isFinite(E))continue;let O=this._partLocalMin[A+1],F=this._partLocalMin[A+2],V=this._partLocalMax[A],H=this._partLocalMax[A+1],G=this._partLocalMax[A+2];for(let z=0;z<8;z++){let N=z&1?V:E,k=z&2?H:O,W=z&4?G:F,q=b[T+0]*N+b[T+4]*k+b[T+8]*W+b[T+12],Q=b[T+1]*N+b[T+5]*k+b[T+9]*W+b[T+13],Y=b[T+2]*N+b[T+6]*k+b[T+10]*W+b[T+14],K=l[2]*q+l[6]*Q+l[10]*Y+l[14],J=this._scene.useRightHandedSystem?-K:K;if(J<y)y=J;if(J>M)M=J}}let w=S?d:-1/0,D=S&&m>0?m:1/0;if(y=Math.max(w,y),M=Math.min(D,M),!isFinite(y)||M<y)this._depthSpan[0]=d,this._depthSpan[1]=m>d?m:d+1;else if(M===y){let R=Math.max(Math.abs(y)*0.001,0.0001);this._depthSpan[0]=Math.max(w,y-R),this._depthSpan[1]=M+R}else this._depthSpan[0]=y,this._depthSpan[1]=M;return this._depthSpan}_coprimeStride(l){if(l<=2)return 1;let d=Math.max(1,Math.round(l*0.6180339887)),m=d,S=l;while(S!==0){let y=m%S;m=S,S=y}while(m!==1){d++,m=d,S=l;while(S!==0){let y=m%S;m=S,S=y}}return d}_budget(){if(!this._scene.getEngine().hostInformation?.isMobile)return 15000000;if(typeof navigator<"u"&&navigator.userAgent&&/iPad|iPhone|iPod/.test(navigator.userAgent))return 9000000;return 6000000}_updateAutoScale(l,d,m){if(this._budgetReadPending||!this._renderer)return;this._budgetReadPending=!0,this._convergeAutoScaleAsync(l,d,m,this._autoRequestId)}async _convergeAutoScaleAsync(l,d,m,S){let y=this._renderer;if(!y)return;try{let M=await y.readPointCountAsync();if(y!==this._renderer||!this._computeActive||S!==this._autoRequestId||this._renderScale!=="auto")return;if(M>0){let b=M*l*l,w=Math.max(1,Math.min(8,Math.ceil(Math.sqrt(b/this._budget())))),D=!m||y.accumulationVersion!==d,R=w!==this._autoN;if(this._autoN=w,R)y.resetAccumulation();if(D)return;this._autoMeasuredGeneration=y.accumulationVersion}}catch(M){if(y===this._renderer&&this._computeActive)c.Error(`GaussianSplattingMesh: point-splatting budget readback failed: ${String(M)}`)}finally{if(y===this._renderer)this._budgetReadPending=!1}}_getOutputSize(l=!1){let d=this._scene.getEngine(),m=this._scene.activeCamera,S=this._scene.postProcessesEnabled?m?._getFirstPostProcess():null,y=m?.outputRenderTarget,M,b,w=this._depthMode&&!l?this._getCurrentDepthRenderer()?.getDepthMap():null;if(w)M=w.getRenderWidth(),b=w.getRenderHeight();else if(S&&S.width>0&&S.height>0)M=S.width,b=S.height;else if(y)M=y.getRenderWidth(),b=y.getRenderHeight();else M=d.getRenderWidth(!0),b=d.getRenderHeight(!0);return this._outputSize.width=Math.max(1,M),this._outputSize.height=Math.max(1,b),this._outputSize}_syncRenderInputs(){if(this._syncData(),this._splatCount===0)return;let l=this._mesh.material,d=l?.kernelSize||it.KernelSize,m=l?l.minPixelSize:it.MinPixelSize,S=l?.compensation??it.Compensation,y=this._renderer;if(y.kernelSize!==d||y.minPixelSize!==m||y.compensation!==S)y.kernelSize=d,y.minPixelSize=m,y.compensation=S,y.resetAccumulation();this._uploadParts()}_runCompute(){if(this._resultReady=!1,this._progressReady=!1,(this._colorMode||this._depthMode)&&this._mesh._pointStreamingUnsupported&&!this._streamingWarned)this._streamingWarned=!0,c.Warn("GaussianSplattingMesh: point splatting does not support streamed parts (their splats are GPU-decoded and never reach the retained CPU splat data); falling back to the classic renderer.");if((this._colorMode||this._depthMode)&&this._mesh._pointOpacityUnsupported&&!this._opacityWarned)this._opacityWarned=!0,c.Warn("GaussianSplattingMesh: point splatting does not support opacity above 1 (SOG v3); falling back to the classic renderer.");if((this._colorMode||this._depthMode)&&this._hasUnsupportedSource&&!this._sourceWarned)this._sourceWarned=!0,c.Warn("GaussianSplattingMesh: point splatting requires retained CPU splat data; GPU-only SOG textures and streams use the classic renderer.");if(!this._computeActive||!this._mesh.isEnabled()||!this._renderer||!tt||this._hasUnsupportedView())return;if(!this._isWorkloadSupported())return;if(this._syncRenderInputs(),this._splatCount===0)return;let l=this._scene.activeCamera,d=this._scene.getEngine(),{width:m,height:S}=this._getOutputSize(),y=this._renderScale,M=y==="auto"?this._autoN:Math.max(1,Math.min(8,Math.round(1/Math.max(y,0.001)))),b=Math.max(1,Math.ceil(m/M)),w=Math.max(1,Math.ceil(S/M)),D=M*M,R=this._renderer.renderedFrameCount%D*this._coprimeStride(D)%D,T=R%M,A=Math.floor(R/M),E=this._scene.getViewMatrix(),O=this._scene.getProjectionMatrix(),F=O.determinant();if(!Number.isFinite(F)||F===0){if(!this._invalidProjectionWarned)this._invalidProjectionWarned=!0,c.Error("GaussianSplattingMesh: the camera projection matrix is not finite and invertible; point splatting skips the mesh.");return}this._invalidProjectionWarned=!1,O.invertToRef(this._inverseProjection),this._vpMatrix.copyFrom(this._scene.getTransformMatrix());let V=m*O.m[0]/(2*M),H=S*O.m[5]/(2*M),G=l.globalPosition;this._renderer.rightHandedSystem=this._scene.useRightHandedSystem,this._renderer.isOrthographic=Math.abs(O.m[15]-1)<0.001;let z=this._mesh.material,N=af(O),k=N?null:this._getProjectionClipRange(O),W=k?.[0]??l.minZ,q=k?.[1]??(l.ignoreCameraMaxZ?0:l.maxZ),[Q,Y]=this._viewZSpan(E.m,W,q,!N);if(this._renderer.setCamera(E,this._vpMatrix,W,q,V,H,G.x,G.y,G.z,Q,Y),this._renderer.setProjectionMatrix(O,this._inverseProjection,d.useReverseDepthBuffer),!this._renderer.renderToBuffer(b,w,m,S,M,T,A))return;this._resultReady=!0,this._progressReady=!0,this._computedWidth=m,this._computedHeight=S,this._progressFrameCount=this._renderer.renderedFrameCount,this._progressGeneration=this._renderer.accumulationVersion,this._progressCycleLength=this._renderer.pixelCycleLength;let K=this._renderer.accumulationVersion,J=K!==this._lastRenderedGeneration;if(this._lastRenderedGeneration=K,y==="auto"&&this._autoMeasuredGeneration!==K)this._updateAutoScale(M,K,!J);let Z=this._renderer.accumBuffer,ie=this._renderer.accumDepthBuffer;if(Z&&ie){if(this._colorMode&&this._blit)this._blit.setAccumBuffer(Z),this._blit.setAccumDepthBuffer(ie),this._blit.setResolution(this._renderer.outputWidth,this._renderer.outputHeight),this._blit.setInverseProjection(this._inverseProjection),this._blit.setLogarithmicDepthConstant(z?.useLogarithmicDepth?2/(Math.log(l.maxZ+1)/Math.LN2):0);if(this._depthMode&&this._depthBlit){this._depthBlit.setAccumBuffer(Z),this._depthBlit.setAccumDepthBuffer(ie),this._depthBlit.setResolution(this._renderer.outputWidth,this._renderer.outputHeight),this._depthBlit.setInverseProjection(this._inverseProjection);let ee,re;if(l.mode===1)ee=!d.useReverseDepthBuffer&&d.isNDCHalfZRange?0:1,re=d.useReverseDepthBuffer&&d.isNDCHalfZRange?0:1;else ee=d.useReverseDepthBuffer&&d.isNDCHalfZRange?l.minZ:d.isNDCHalfZRange?0:l.minZ,re=d.useReverseDepthBuffer&&d.isNDCHalfZRange?0:l.maxZ;this._depthBlit.setDepthValues(ee,ee+re),this._depthBlit.setReverseDepth(d.useReverseDepthBuffer)}}}_hasUnsupportedView(){let l=this._scene,d=l.activeCamera;if(!d||l.floatingOriginMode)return!0;let m=d.getProjectionMatrix();if(!af(m)&&!this._getProjectionClipRange(m))return!0;let S=this._mesh.material;return(l.activeCameras?.length??0)>1||d._rigCameras.length>0||!!(S?.clipPlane||S?.clipPlane2||S?.clipPlane3||S?.clipPlane4||S?.clipPlane5||S?.clipPlane6)||!!(l.clipPlane||l.clipPlane2||l.clipPlane3||l.clipPlane4||l.clipPlane5||l.clipPlane6)}_isMainColorPass(){let l=this._scene.getEngine(),d=this._scene.activeCamera,m=d?.outputRenderTarget?.renderPassId??d?.renderPassId??0;return l.currentRenderPassId===m&&!this._mesh.getMaterialForRenderPass(l.currentRenderPassId)}_getCurrentDepthRenderer(){let l=this._scene._depthRenderer,d=this._scene.activeCamera;if(!l||!d)return null;let m=l[d.uniqueId];if(!m||!m.enabled)return null;return m.getDepthMap().renderPassIds.indexOf(this._scene.getEngine().currentRenderPassId)!==-1?m:null}_isDepthPass(){return!!this._getCurrentDepthRenderer()}dispose(){if(this._computeObserver)this._scene.onBeforeRenderObservable.remove(this._computeObserver),this._computeObserver=null;if(this._cameraObserver)this._scene.onBeforeCameraRenderObservable.remove(this._cameraObserver),this._cameraObserver=null;if(this._restoreObserver)this._scene.getEngine().onContextRestoredObservable.remove(this._restoreObserver),this._restoreObserver=null;this._releaseComputeResources(),this._releaseBlitResources(),this._colorMode=!1,this._depthMode=!1}get renderScale(){return this._renderScale}set renderScale(l){if(l===this._renderScale)return;this._renderScale=l,this._autoRequestId++,this._autoMeasuredGeneration=-1,this._renderer?.resetAccumulation()}invalidateDecodedSplats(){this._decodedSplatsData=null,this._renderer?.resetAccumulation()}_supportsSourceMaterialPlugins(){let l=this._mesh.material?.pluginManager?._plugins;if(!l)return!0;for(let d of l){let m=d.constructor;if(m===Da&&d instanceof Da||m===sf&&d instanceof sf&&!d.isEnabled||m===nf&&d instanceof nf&&!d.isEnabled||m===of&&d instanceof of&&!d.isEnabled)continue;return!1}return!0}get handlesCurrentPass(){let l=this._mesh.getMaterialForRenderPass(this._scene.getEngine().currentRenderPassId),d=this._depthMode?this._getCurrentDepthRenderer():null,m=this._scene.activeCamera?.viewport,S=!!m&&m.x===0&&m.y===0&&m.width===1&&m.height===1,y=!!d&&(S||d.getDepthMap().ignoreCameraViewport)&&!this._scene.forceWireframe&&!this._scene.forcePointsCloud;if(l&&!d?._isGaussianSplattingDepthMaterial(l))return!1;let M=this._scene.fogEnabled&&this._scene.fogMode!==C.FOGMODE_NONE&&this._mesh.applyFog&&!!this._mesh.material?.fogEnabled,b=this._colorMode&&S&&this._mesh.material?.alphaMode===2&&this._mesh.material.needAlphaBlendingForMesh(this._mesh)&&!this._mesh.material.needAlphaTestingForMesh(this._mesh)&&this._mesh._getRenderingFillMode(this._mesh.material.fillMode)===B.TriangleFillMode&&this._mesh.material.constructor===it&&this._supportsSourceMaterialPlugins()&&!M;if(y&&d&&b){let D=d.getDepthMap(),R=this._getOutputSize(!0);y=D.getRenderWidth()===R.width&&D.getRenderHeight()===R.height&&this._depthInputsMatchColorHistory()}return(b&&this._isMainColorPass()||y)&&this._computeActive&&!this._hasUnsupportedView()&&(!this._renderer||this._isWorkloadSupported())}drawColorPass(l){if(!this.handlesCurrentPass){if(!this._computeActive)this._runCompute();return!1}let d=this._colorMode&&this._isMainColorPass(),m=this._depthMode&&this._isDepthPass(),{width:S,height:y}=this._getOutputSize();if(this._resultReady&&this._renderer){if(this._syncRenderInputs(),this._renderer.accumulationVersion!==this._progressGeneration)this._resultReady=!1}if(!this._resultReady||!this._vpMatrix.equalsWithEpsilon(this._scene.getTransformMatrix(),0.00001)||this._computedWidth!==S||this._computedHeight!==y)this._runCompute();if(!this._resultReady)return!0;if(d)this._colorHistoryReady=!0,this._colorUsesCameraTransform=this._getCameraTransform()?.equalsWithEpsilon(this._vpMatrix,0.00001)??!1;if(d&&this._blitMesh&&this._blitMesh.subMeshes.length>0&&this._blit?.isReady(this._blitMesh,!1,this._blitMesh.subMeshes[0])){let M=this._blitMesh,b=this._mesh.material;if(b){this._blit.disableColorWrite=b.disableColorWrite,this._blit.disableDepthWrite=b.disableDepthWrite,this._blit.forceDepthWrite=b.forceDepthWrite,this._blit.depthFunction=b.depthFunction,this._blit.zOffset=b.zOffset,this._blit.zOffsetUnits=b.zOffsetUnits;let w=b.stencil,D=this._blit.stencil;D.enabled=w.enabled,D.mask=w.mask,D.func=w.func,D.funcRef=w.funcRef,D.funcMask=w.funcMask,D.opStencilFail=w.opStencilFail,D.opDepthFail=w.opDepthFail,D.opStencilDepthPass=w.opStencilDepthPass,D.backFunc=w.backFunc,D.backOpStencilFail=w.backOpStencilFail,D.backOpDepthFail=w.backOpDepthFail,D.backOpStencilDepthPass=w.backOpStencilDepthPass}return M.render(M.subMeshes[0],l,M),!0}if(m&&this._depthBlitMesh){let M=this._depthBlitMesh;if(M.subMeshes.length>0&&this._depthBlit?.isReady(M,!1,M.subMeshes[0]))return this._scene.getEngine().setAlphaMode(0),M.render(M.subMeshes[0],!1,M),!0}return!0}}var kt=!1;function qt(){if(kt)return;kt=!0,Gm((l)=>new It(l))}ou();qt();Um();Ju();function Pb(l){let d=[],m=[],{lines:S,colors:y}=l,M=[],b=0;for(let D=0;D<S.length;D++){let R=S[D];for(let T=0;T<R.length;T++){let{x:A,y:E,z:O}=R[T];if(m.push(A,E,O),y){let F=y[D],{r:V,g:H,b:G,a:z}=F[T];M.push(V,H,G,z)}if(T>0)d.push(b-1),d.push(b);b++}}let w=new P;if(w.indices=d,w.positions=m,y)w.colors=M;return w}function Mb(l){let d=l.dashSize||3,m=l.gapSize||1,S=l.dashNb||200,y=l.points,M=[],b=[],w=e.Zero(),D=0,R,T,A=0,E;for(E=0;E<y.length-1;E++)y[E+1].subtractToRef(y[E],w),D+=w.length();let O=D/S,F=d*O/(d+m);for(E=0;E<y.length-1;E++){y[E+1].subtractToRef(y[E],w),R=Math.floor(w.length()/O),w.normalize();for(let H=0;H<R;H++)T=O*H,M.push(y[E].x+T*w.x,y[E].y+T*w.y,y[E].z+T*w.z),M.push(y[E].x+(T+F)*w.x,y[E].y+(T+F)*w.y,y[E].z+(T+F)*w.z),b.push(A,A+1),A+=2}let V=new P;return V.positions=M,V.indices=b,V}function xn(l,d,m=null){let{instance:S,lines:y,colors:M}=d;if(S){let R=S.getVerticesData(n.PositionKind),T,A;if(M)T=S.getVerticesData(n.ColorKind);let E=0,O=0;for(let F=0;F<y.length;F++){let V=y[F];for(let H=0;H<V.length;H++){if(R[E]=V[H].x,R[E+1]=V[H].y,R[E+2]=V[H].z,M&&T)A=M[F],T[O]=A[H].r,T[O+1]=A[H].g,T[O+2]=A[H].b,T[O+3]=A[H].a,O+=4;E+=3}}if(S.updateVerticesData(n.PositionKind,R,!1,!1),M&&T)S.updateVerticesData(n.ColorKind,T,!1,!1);return S.refreshBoundingInfo(),S}let w=new Ss(l,m,null,void 0,void 0,M?!0:!1,d.useVertexAlpha,d.material);return Pb(d).applyToMesh(w,d.updatable),w}function Jr(l,d,m=null){let S=d.colors?[d.colors]:null;return xn(l,{lines:[d.points],updatable:d.updatable,instance:d.instance,colors:S,useVertexAlpha:d.useVertexAlpha,material:d.material},m)}function rf(l,d,m=null){let{points:S,instance:y}=d,M=d.gapSize||1,b=d.dashSize||3;if(y){let R=(T)=>{let A=e.Zero(),E=T.length/6,O=0,F,V,H=0,G,z;for(G=0;G<S.length-1;G++)S[G+1].subtractToRef(S[G],A),O+=A.length();let N=O/E,k=y._creationDataStorage.dashSize,W=y._creationDataStorage.gapSize,q=k*N/(k+W);for(G=0;G<S.length-1;G++){S[G+1].subtractToRef(S[G],A),F=Math.floor(A.length()/N),A.normalize(),z=0;while(z<F&&H<T.length)V=N*z,T[H]=S[G].x+V*A.x,T[H+1]=S[G].y+V*A.y,T[H+2]=S[G].z+V*A.z,T[H+3]=S[G].x+(V+q)*A.x,T[H+4]=S[G].y+(V+q)*A.y,T[H+5]=S[G].z+(V+q)*A.z,H+=6,z++}while(H<T.length)T[H]=S[G].x,T[H+1]=S[G].y,T[H+2]=S[G].z,H+=3};if(d.dashNb||d.dashSize||d.gapSize||d.useVertexAlpha||d.material)c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored.");return y.updateMeshPositions(R,!1),y}let w=new Ss(l,m,null,void 0,void 0,void 0,d.useVertexAlpha,d.material);return Mb(d).applyToMesh(w,d.updatable),w._creationDataStorage=new jc,w._creationDataStorage.dashSize=b,w._creationDataStorage.gapSize=M,w}var KP={CreateDashedLines:rf,CreateLineSystem:xn,CreateLines:Jr},Wt=!1;function Ob(){if(Wt)return;Wt=!0,P.CreateLineSystem=Pb,P.CreateDashedLines=Mb,p.CreateLines=(l,d,m=null,S=!1,y=null)=>Jr(l,{points:d,updatable:S,instance:y},m),p.CreateDashedLines=(l,d,m,S,y,M=null,b,w)=>rf(l,{points:d,dashSize:m,gapSize:S,dashNb:y,updatable:b,instance:w},M)}Ob();var Ut=0.28209479177387814,Vt=3,Ht=1.5625;function _e(l){let d=l.version??1;if(typeof d!=="number"||!Number.isInteger(d)||d<1||d>Vt)throw Error(`Unsupported SOG version ${String(d)}. Supported versions are integers from 1 to ${Vt}.`);return d}function rt(l,d,m,S){if(!d?.codebook){if(S||d)throw Error(`Missing codebook in SOG version ${m} ${l} data.`);return}let y=d.codebook;if(m<3)return;if(!Array.isArray(y)||y.length<256||!y.slice(0,256).every((M)=>typeof M==="number"&&Number.isFinite(M)))throw Error(`Invalid SOG ${l} codebook: 256 finite entries are required.`)}function ge(l,d=_e(l)){if(d<2)return;rt("scales",l.scales,d,!0),rt("sh0",l.sh0,d,!0),rt("shN",l.shN,d,!1)}function qs(l,d,m,S){let y=(l-128)/127,M=(d-128)/127,b=(m-128)/127,w=Math.hypot(y,M,b),D=Math.PI/2*w,R=w>0?Math.sin(D)/w:0;S[0]=Math.cos(D),S[1]=y*R,S[2]=M*R,S[3]=b*R}async function be(l,d,m){return await new Promise((y,M)=>{let b=m.createCanvasImage();if(!b)throw Error("Failed to create ImageBitmap");b.onload=()=>{try{let D=m.createCanvas(b.width,b.height);if(!D)throw Error("Failed to create canvas");let R=D.getContext("2d");if(!R)throw Error("Failed to get 2D context");R.drawImage(b,0,0);let T=R.getImageData(0,0,D.width,D.height);y({bits:new Uint8Array(T.data.buffer),width:T.width,height:T.height})}catch(D){M(`Error loading image ${b.src} with exception: ${D}`)}},b.onerror=(D)=>{M(`Error loading image ${b.src} with exception: ${D}`)},b.crossOrigin="anonymous";let w;if(typeof l==="string"){if(!d)throw Error("filename is required when using a URL");b.src=l+d}else{let D=new Blob([l],{type:"image/webp"});w=URL.createObjectURL(D),b.src=w}})}async function Ns(l,d,m){let S=_e(l);ge(l,S);let y=l.count?l.count:l.means.shape[0],M=S>=3?Ht:void 0,w=new ArrayBuffer(32*y),D=new Float32Array(w),R=new Float32Array(w),T=new Uint8ClampedArray(w),A=new Uint8ClampedArray(w),E=(k)=>Math.sign(k)*(Math.exp(Math.abs(k))-1),O=d[0].bits,F=d[1].bits;if(!Array.isArray(l.means.mins)||!Array.isArray(l.means.maxs))throw Error("Missing arrays in SOG data.");for(let k=0;k<y;k++){let W=k*4;for(let q=0;q<3;q++){let Q=l.means.mins[q],Y=l.means.maxs[q],K=F[W+q],J=O[W+q],Z=K<<8|J,ie=Sr.Lerp(Q,Y,Z/65535);D[k*8+q]=E(ie)}}let V=d[2].bits;if(S>=2){if(!l.scales.codebook)throw Error(`Missing codebook in SOG version ${S} scales data.`);for(let k=0;k<y;k++){let W=k*4;for(let q=0;q<3;q++){let Q=l.scales.codebook[V[W+q]],Y=Math.exp(Q);R[k*8+3+q]=Y}}}else{if(!Array.isArray(l.scales.mins)||!Array.isArray(l.scales.maxs))throw Error("Missing arrays in SOG scales data.");for(let k=0;k<y;k++){let W=k*4;for(let q=0;q<3;q++){let Q=V[W+q],Y=Sr.Lerp(l.scales.mins[q],l.scales.maxs[q],Q/255),K=Math.exp(Y);R[k*8+3+q]=K}}}let H=d[4].bits;if(S>=2){if(!l.sh0.codebook)throw Error(`Missing codebook in SOG version ${S} sh0 data.`);for(let k=0;k<y;k++){let W=k*4;for(let q=0;q<3;q++){let Q=0.5+l.sh0.codebook[H[W+q]]*Ut;T[k*32+24+q]=Math.max(0,Math.min(255,Math.round(255*Q)))}if(S>=3){let q=H[W+3]/204;T[k*32+24+3]=Math.round(255*q*q/Ht)}else T[k*32+24+3]=H[W+3]}}else{if(!Array.isArray(l.sh0.mins)||!Array.isArray(l.sh0.maxs))throw Error("Missing arrays in SOG sh0 data.");for(let k=0;k<y;k++){let W=k*4;for(let q=0;q<4;q++){let Q=l.sh0.mins[q],Y=l.sh0.maxs[q],K=H[W+q],J=Sr.Lerp(Q,Y,K/255),Z;if(q<3)Z=0.5+J*Ut;else Z=1/(1+Math.exp(-J));T[k*32+24+q]=Math.max(0,Math.min(255,Math.round(255*Z)))}}}let G=(k)=>(k/255-0.5)*2/Math.SQRT2,z=d[3].bits,N=[0,0,0,0];for(let k=0;k<y;k++){if(S>=3){qs(z[k*4+0],z[k*4+1],z[k*4+2],N),A[k*32+28+0]=N[0]*127.5+127.5,A[k*32+28+1]=N[1]*127.5+127.5,A[k*32+28+2]=N[2]*127.5+127.5,A[k*32+28+3]=N[3]*127.5+127.5;continue}let W=z[k*4+0],q=z[k*4+1],Q=z[k*4+2],Y=z[k*4+3],K=G(W),J=G(q),Z=G(Q),ie=Y-252,ee=K*K+J*J+Z*Z,re=Math.sqrt(Math.max(0,1-ee)),j;switch(ie){case 0:j=[re,K,J,Z];break;case 1:j=[K,re,J,Z];break;case 2:j=[K,J,re,Z];break;case 3:j=[K,J,Z,re];break;default:throw Error("Invalid quaternion mode")}A[k*32+28+0]=j[0]*127.5+127.5,A[k*32+28+1]=j[1]*127.5+127.5,A[k*32+28+2]=j[2]*127.5+127.5,A[k*32+28+3]=j[3]*127.5+127.5}if(l.shN){let k=l.shN.bands?(l.shN.bands+1)**2-1:l.shN.shape[1]/3,W=l.shN.bands!==void 0&&l.shN.bands!==null?l.shN.bands:Math.round(Math.sqrt(k+1)-1),q=d[5].bits,Q=d[6].bits,Y=d[5].width,K=k*3,J=Math.ceil(K/16),ie=m.getEngine().getCaps().maxTextureSize,ee=Math.ceil(y/ie),re=An(J,ee*ie*4*4);if(S>=2){if(!l.shN.codebook)throw Error(`Missing codebook in SOG version ${S} shN data.`);for(let j=0;j<y;j++){let te=Q[j*4+0]+(Q[j*4+1]<<8);if(S>=3)te+=Q[j*4+2]<<16;let ne=te%64*k,oe=Math.floor(te/64);for(let le=0;le<k;le++)for(let ue=0;ue<3;ue++){let ae=le*3+ue,ce=Math.floor(ae/16),me=re[ce],Be=ae%16,Le=j*16,Fe=l.shN.codebook[q[(ne+le)*4+ue+oe*Y*4]]*127.5+127.5;me[Be+Le]=Math.max(0,Math.min(255,Fe))}}}else for(let j=0;j<y;j++){let te=Q[j*4+0]+(Q[j*4+1]<<8),ne=te%64*k,oe=Math.floor(te/64),le=l.shN.mins,ue=l.shN.maxs;for(let ae=0;ae<3;ae++)for(let ce=0;ce<k/3;ce++){let me=ce*3+ae,Be=Math.floor(me/16),Le=re[Be],Fe=me%16,ws=j*16,Ps=Sr.Lerp(le,ue,q[(ne+ce)*4+ae+oe*Y*4]/255)*127.5+127.5;Le[Fe+ws]=Math.max(0,Math.min(255,Ps))}}return await new Promise((j)=>{j({mode:0,data:w,hasVertexColors:!1,sh:re,shDegree:W,trainedWithAntialiasing:l.model==="antialiased",opacityScale:M})})}return await new Promise((k)=>{k({mode:0,data:w,hasVertexColors:!1,trainedWithAntialiasing:l.model==="antialiased",opacityScale:M})})}async function Zt(l,d,m){let S,y;if(l instanceof Map){y=l;let w=y.get("meta.json");if(!w)throw Error("meta.json not found in files Map");S=JSON.parse(new TextDecoder().decode(w))}else S=l;ge(S,_e(S));let M=[...S.means.files,...S.scales.files,...S.quats.files,...S.sh0.files];if(S.shN)M.push(...S.shN.files);let b=await Promise.all(M.map(async(w)=>{if(y&&y.has(w)){let D=y.get(w);return await be(D,w,m.getEngine())}else return await be(d,w,m.getEngine())}));return await Ns(S,b,m)}function Us(l,d,m,S){let y=new he(d,m,S,g.TEXTUREFORMAT_RGBA,l,!1,!1,g.TEXTURE_NEAREST_SAMPLINGMODE,g.TEXTURETYPE_UNSIGNED_BYTE,g.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY);return y.wrapU=g.TEXTURE_CLAMP_ADDRESSMODE,y.wrapV=g.TEXTURE_CLAMP_ADDRESSMODE,y}function nt(l,d){return Us(l,d.bits,d.width,d.height)}async function at(l,d,m){let S=m.getEngine();if(typeof createImageBitmap==="function")try{let M=d.toLowerCase().endsWith(".png")?"image/png":"image/webp",b;if(typeof l==="string"){let D=await v.LoadFileAsync(l+d,!0);b=new Blob([D],{type:M})}else b=new Blob([l],{type:M});let w=await createImageBitmap(b,{premultiplyAlpha:"none",colorSpaceConversion:"none"});try{let D=new he(null,w.width,w.height,g.TEXTUREFORMAT_RGBA,m,!1,!1,g.TEXTURE_NEAREST_SAMPLINGMODE,g.TEXTURETYPE_UNSIGNED_BYTE);D.wrapU=g.TEXTURE_CLAMP_ADDRESSMODE,D.wrapV=g.TEXTURE_CLAMP_ADDRESSMODE;let R=D.getInternalTexture();if(R)S.updateDynamicTexture(R,w,!1,!1);return D}finally{w.close()}}catch{}let y=await be(l,d,S);return nt(m,y)}function js(l,d,m,S){let y=(b)=>Math.sign(b)*(Math.exp(Math.abs(b))-1);if(!Array.isArray(l.means.mins)||!Array.isArray(l.means.maxs))throw Error("Missing arrays in SOG data.");let M=new Float32Array(S*4);for(let b=0;b<S;b++){let w=b*4;for(let D=0;D<3;D++){let R=m[w+D]<<8|d[w+D],T=Sr.Lerp(l.means.mins[D],l.means.maxs[D],R/65535);M[b*4+D]=y(T)}M[b*4+3]=1}return M}async function Me(l,d,m,S=!0,y,M){let b,w;if(l instanceof Map){w=l;let j=w.get("meta.json");if(!j)throw Error("meta.json not found in files Map");b=JSON.parse(new TextDecoder().decode(j))}else b=l;let D=_e(b);ge(b,D);let R=async(j)=>{if(w&&w.has(j))return await be(w.get(j),j,m.getEngine());if(y){let te=new Uint8Array(await y.loadFileAsync(d+j,M));return await be(te,j,m.getEngine())}return await be(d,j,m.getEngine())},T=async(j)=>{if(w&&w.has(j))return await at(w.get(j),j,m);if(y){let te=new Uint8Array(await y.loadFileAsync(d+j,M));return await at(te,j,m)}return await at(d,j,m)},A=[...b.scales.files,...b.quats.files,...b.sh0.files,...b.shN?.files??[]],E,O,F,V,H=null,G;if(S){let[j,te]=await Promise.all([Promise.all(b.means.files.map(R)),Promise.all(A.map(T))]);H=[j[0],j[1]],G=te,E=nt(m,j[0]),O=nt(m,j[1]),F=j[0].width,V=j[0].height}else{let[j,te]=await Promise.all([Promise.all(b.means.files.map(T)),Promise.all(A.map(T))]);G=te,E=j[0],O=j[1];let ne=E.getSize();F=ne.width,V=ne.height}let z=b.count??b.means.shape[0],N=F*V;if(N<z)throw Error(`SOG texture contains ${N} texels, but metadata references ${z} splats.`);let k=G[0],W=G[1],q=G[2],Q,Y,K=0,J=0;if(b.shN&&G.length>=5)Q=G[3],Y=G[4],K=b.shN.bands?(b.shN.bands+1)**2-1:b.shN.shape[1]/3,J=b.shN.bands??Math.round(Math.sqrt(K+1)-1);let Z;if(D>=2){let te=new Float32Array(768);if(b.scales.codebook)te.set(b.scales.codebook.slice(0,256),0);if(b.sh0.codebook)te.set(b.sh0.codebook.slice(0,256),256);if(b.shN?.codebook)te.set(b.shN.codebook.slice(0,256),512);Z=new he(te,768,1,g.TEXTUREFORMAT_R,m,!1,!1,g.TEXTURE_NEAREST_SAMPLINGMODE,g.TEXTURETYPE_FLOAT,g.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY),Z.wrapU=g.TEXTURE_CLAMP_ADDRESSMODE,Z.wrapV=g.TEXTURE_CLAMP_ADDRESSMODE}let ie=b.means.mins,ee=b.means.maxs,re={version:D>=3?3:D===2?2:1,splatCount:z,shDegree:J,meansTextureL:E,meansTextureU:O,scalesTexture:k,quatsTexture:W,sh0Texture:q,shCentroidsTexture:Q,shLabelsTexture:Y,codebookTexture:Z,meansMin:[ie[0],ie[1],ie[2]],meansMax:[ee[0],ee[1],ee[2]],scalesMin:Array.isArray(b.scales.mins)?[b.scales.mins[0],b.scales.mins[1],b.scales.mins[2]]:void 0,scalesMax:Array.isArray(b.scales.maxs)?[b.scales.maxs[0],b.scales.maxs[1],b.scales.maxs[2]]:void 0,sh0Min:Array.isArray(b.sh0.mins)?[b.sh0.mins[0],b.sh0.mins[1],b.sh0.mins[2],b.sh0.mins[3]]:void 0,sh0Max:Array.isArray(b.sh0.maxs)?[b.sh0.maxs[0],b.sh0.maxs[1],b.sh0.maxs[2],b.sh0.maxs[3]]:void 0,shnMin:typeof b.shN?.mins==="number"?b.shN.mins:void 0,shnMax:typeof b.shN?.maxs==="number"?b.shN.maxs:void 0,shCoeffCount:K,positions:H?js(b,H[0].bits,H[1].bits,z):new Float32Array(0)};return{mode:0,data:new ArrayBuffer(0),hasVertexColors:!1,shDegree:J,sogTextures:re,trainedWithAntialiasing:b.model==="antialiased"}}$p();var Se=`precision highp float;
attribute vec3 position;
void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Xt=`precision highp float;
precision highp int;

uniform sampler2D sogMeansLTex;
uniform sampler2D sogMeansUTex;
uniform sampler2D sogScalesTex;
uniform sampler2D sogQuatsTex;
uniform sampler2D sogSh0Tex;
uniform sampler2D sogCodebookTex;

uniform vec3 sogMeansMin;
uniform vec3 sogMeansMax;
uniform vec3 sogScalesMin;
uniform vec3 sogScalesMax;
uniform vec4 sogSh0Min;
uniform vec4 sogSh0Max;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;

layout(location = 0) out vec4 glFragData[4];

mat3 transposeM(mat3 m) {
    return mat3(m[0][0], m[1][0], m[2][0], m[0][1], m[1][1], m[2][1], m[0][2], m[1][2], m[2][2]);
}

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int k = global - uOffset + uSourceOffset;
    ivec2 src = ivec2(k - (k / uSrcWidth) * uSrcWidth, k / uSrcWidth);

    vec3 mL = texelFetch(sogMeansLTex, src, 0).xyz;
    vec3 mU = texelFetch(sogMeansUTex, src, 0).xyz;
    vec3 sRaw = texelFetch(sogScalesTex, src, 0).xyz;
    vec4 qRaw = texelFetch(sogQuatsTex, src, 0);
    vec4 c0 = texelFetch(sogSh0Tex, src, 0);

    // Position: q16 = (u<<8)|l normalized; n = lerp(min,max,q16); pos = sign(n)*(exp(|n|)-1)
    vec3 q16 = (mU * 256.0 + mL) * (255.0 / 65535.0);
    vec3 nPos = mix(sogMeansMin, sogMeansMax, q16);
    vec3 center = sign(nPos) * (exp(abs(nPos)) - vec3(1.0));

    // Scale (v1: lerp+exp ; v2+: codebook lookup)
    vec3 splatScale;
    if (uVersion >= 2) {
        vec3 sIdx = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.x), 0), 0).r);
        splatScale.y = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.y), 0), 0).r);
        splatScale.z = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(sogScalesMin, sogScalesMax, sRaw));
    }

    // Quaternion (v1/v2: largest-omitted, mode in alpha as 252 + omitted-index ; v3: 24-bit exponential map in RGB)
    vec4 quat;
    if (uVersion >= 3) {
        vec3 qp = (floor(qRaw.xyz * 255.0 + 0.5) - vec3(128.0)) / 127.0;
        float qr = length(qp);
        float qTheta = 1.5707963267948966 * qr;
        float qk = qr > 0.0 ? sin(qTheta) / qr : 0.0;
        quat = vec4(cos(qTheta), qp * qk);
    } else {
        const float invSqrt2 = 0.70710678118;
        vec3 qabc = (qRaw.xyz - vec3(0.5)) * 2.0 * invSqrt2;
        int qMode = int(qRaw.w * 255.0 + 0.5) - 252;
        float qd = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    float qw = quat.x, qx = quat.y, qy = quat.z, qz = quat.w;
    mat3 R = mat3(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );
    mat3 S2 = mat3(
        4.0 * splatScale.x * splatScale.x, 0.0, 0.0,
        0.0, 4.0 * splatScale.y * splatScale.y, 0.0,
        0.0, 0.0, 4.0 * splatScale.z * splatScale.z
    );
    mat3 Sigma = R * S2 * transposeM(R);

    // Color (sh0)
    const float SH_C0 = 0.28209479177387814;
    vec3 colRgb;
    float colA;
    if (uVersion >= 2) {
        vec3 c3;
        c3.x = texelFetch(sogCodebookTex, ivec2(256 + int(c0.x * 255.0 + 0.5), 0), 0).r;
        c3.y = texelFetch(sogCodebookTex, ivec2(256 + int(c0.y * 255.0 + 0.5), 0), 0).r;
        c3.z = texelFetch(sogCodebookTex, ivec2(256 + int(c0.z * 255.0 + 0.5), 0), 0).r;
        colRgb = vec3(0.5) + c3 * SH_C0;
        if (uVersion >= 3) {
            // v3 opacity is (a / 204)^2 and can reach 1.5625: kept unclamped (half-float color target), the final blend alpha is clamped when drawing
            float a3 = c0.w * 255.0 / 204.0;
            colA = a3 * a3;
        } else {
            colA = c0.w;
        }
    } else {
        vec4 cLerp = mix(sogSh0Min, sogSh0Max, c0);
        colRgb = vec3(0.5) + cLerp.xyz * SH_C0;
        colA = 1.0 / (1.0 + exp(-cLerp.w));
    }

    glFragData[0] = vec4(center, 1.0);
    glFragData[1] = vec4(Sigma[0][0], Sigma[0][1], Sigma[0][2], Sigma[1][1]);
    glFragData[2] = vec4(Sigma[1][2], Sigma[2][2], 0.0, 0.0);
    glFragData[3] = vec4(clamp(colRgb, 0.0, 1.0), colA);
}
`,xe=`
attribute position : vec3<f32>;
@vertex
fn main(input : VertexInputs) -> FragmentInputs {
    vertexOutputs.position = vec4<f32>(input.position.xy, 0.0, 1.0);
}
`,Yt=`
var sogMeansLTexSampler : sampler;
var sogMeansLTex : texture_2d<f32>;
var sogMeansUTexSampler : sampler;
var sogMeansUTex : texture_2d<f32>;
var sogScalesTexSampler : sampler;
var sogScalesTex : texture_2d<f32>;
var sogQuatsTexSampler : sampler;
var sogQuatsTex : texture_2d<f32>;
var sogSh0TexSampler : sampler;
var sogSh0Tex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogMeansMin : vec3<f32>;
uniform sogMeansMax : vec3<f32>;
uniform sogScalesMin : vec3<f32>;
uniform sogScalesMax : vec3<f32>;
uniform sogSh0Min : vec4<f32>;
uniform sogSh0Max : vec4<f32>;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let k : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;
    let src : vec2<i32> = vec2<i32>(k - (k / uniforms.uSrcWidth) * uniforms.uSrcWidth, k / uniforms.uSrcWidth);

    let mL : vec3<f32> = textureLoad(sogMeansLTex, src, 0).xyz;
    let mU : vec3<f32> = textureLoad(sogMeansUTex, src, 0).xyz;
    let sRaw : vec3<f32> = textureLoad(sogScalesTex, src, 0).xyz;
    let qRaw : vec4<f32> = textureLoad(sogQuatsTex, src, 0);
    let c0 : vec4<f32> = textureLoad(sogSh0Tex, src, 0);

    let q16 : vec3<f32> = (mU * 256.0 + mL) * (255.0 / 65535.0);
    let nPos : vec3<f32> = mix(uniforms.sogMeansMin, uniforms.sogMeansMax, q16);
    let center : vec3<f32> = sign(nPos) * (exp(abs(nPos)) - vec3<f32>(1.0));

    var splatScale : vec3<f32>;
    if (uniforms.uVersion >= 2) {
        let sIdx : vec3<f32> = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.x), 0), 0).r);
        splatScale.y = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.y), 0), 0).r);
        splatScale.z = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(uniforms.sogScalesMin, uniforms.sogScalesMax, sRaw));
    }

    var quat : vec4<f32>;
    if (uniforms.uVersion >= 3) {
        let qp : vec3<f32> = (floor(qRaw.xyz * 255.0 + 0.5) - vec3<f32>(128.0)) / 127.0;
        let qr : f32 = length(qp);
        let qTheta : f32 = 1.5707963267948966 * qr;
        var qk : f32 = 0.0;
        if (qr > 0.0) {
            qk = sin(qTheta) / qr;
        }
        quat = vec4<f32>(cos(qTheta), qp * qk);
    } else {
        let invSqrt2 : f32 = 0.70710678118;
        let qabc : vec3<f32> = (qRaw.xyz - vec3<f32>(0.5)) * 2.0 * invSqrt2;
        let qMode : i32 = i32(qRaw.w * 255.0 + 0.5) - 252;
        let qd : f32 = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4<f32>(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4<f32>(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4<f32>(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4<f32>(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    let qw : f32 = quat.x;
    let qx : f32 = quat.y;
    let qy : f32 = quat.z;
    let qz : f32 = quat.w;
    let R : mat3x3<f32> = mat3x3<f32>(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );
    let S2 : mat3x3<f32> = mat3x3<f32>(
        4.0 * splatScale.x * splatScale.x, 0.0, 0.0,
        0.0, 4.0 * splatScale.y * splatScale.y, 0.0,
        0.0, 0.0, 4.0 * splatScale.z * splatScale.z
    );
    let Sigma : mat3x3<f32> = R * S2 * transpose(R);

    let SH_C0 : f32 = 0.28209479177387814;
    var colRgb : vec3<f32>;
    var colA : f32;
    if (uniforms.uVersion >= 2) {
        var c3 : vec3<f32>;
        c3.x = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.x * 255.0 + 0.5), 0), 0).r;
        c3.y = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.y * 255.0 + 0.5), 0), 0).r;
        c3.z = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.z * 255.0 + 0.5), 0), 0).r;
        colRgb = vec3<f32>(0.5) + c3 * SH_C0;
        if (uniforms.uVersion >= 3) {
            // v3 opacity is (a / 204)^2 and can reach 1.5625: kept unclamped (half-float color target), the final blend alpha is clamped when drawing
            let a3 : f32 = c0.w * 255.0 / 204.0;
            colA = a3 * a3;
        } else {
            colA = c0.w;
        }
    } else {
        let cLerp : vec4<f32> = mix(uniforms.sogSh0Min, uniforms.sogSh0Max, c0);
        colRgb = vec3<f32>(0.5) + cLerp.xyz * SH_C0;
        colA = 1.0 / (1.0 + exp(-cLerp.w));
    }

    fragmentOutputs.fragData0 = vec4<f32>(center, 1.0);
    fragmentOutputs.fragData1 = vec4<f32>(Sigma[0][0], Sigma[0][1], Sigma[0][2], Sigma[1][1]);
    fragmentOutputs.fragData2 = vec4<f32>(Sigma[1][2], Sigma[2][2], 0.0, 0.0);
    fragmentOutputs.fragData3 = vec4<f32>(clamp(colRgb, vec3<f32>(0.0), vec3<f32>(1.0)), colA);
}
`,$t="gsSogRotDecodeToWorkBuffer",Qt=`precision highp float;
precision highp int;

uniform sampler2D sogScalesTex;
uniform sampler2D sogQuatsTex;
uniform sampler2D sogCodebookTex;

uniform vec3 sogScalesMin;
uniform vec3 sogScalesMax;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;

layout(location = 0) out vec4 glFragData[3];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int k = global - uOffset + uSourceOffset;
    ivec2 src = ivec2(k - (k / uSrcWidth) * uSrcWidth, k / uSrcWidth);

    vec3 sRaw = texelFetch(sogScalesTex, src, 0).xyz;
    vec4 qRaw = texelFetch(sogQuatsTex, src, 0);

    vec3 splatScale;
    if (uVersion >= 2) {
        vec3 sIdx = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.x), 0), 0).r);
        splatScale.y = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.y), 0), 0).r);
        splatScale.z = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(sogScalesMin, sogScalesMax, sRaw));
    }

    vec4 quat;
    if (uVersion >= 3) {
        vec3 qp = (floor(qRaw.xyz * 255.0 + 0.5) - vec3(128.0)) / 127.0;
        float qr = length(qp);
        float qTheta = 1.5707963267948966 * qr;
        float qk = qr > 0.0 ? sin(qTheta) / qr : 0.0;
        quat = vec4(cos(qTheta), qp * qk);
    } else {
        const float invSqrt2 = 0.70710678118;
        vec3 qabc = (qRaw.xyz - vec3(0.5)) * 2.0 * invSqrt2;
        int qMode = int(qRaw.w * 255.0 + 0.5) - 252;
        float qd = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    float qw = quat.x, qx = quat.y, qy = quat.z, qz = quat.w;
    mat3 R = mat3(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );

    glFragData[0] = vec4(R[0], R[1].x);
    glFragData[1] = vec4(R[1].y, R[1].z, R[2].x, R[2].y);
    glFragData[2] = vec4(R[2].z, 2.0 * splatScale.x, 2.0 * splatScale.y, 2.0 * splatScale.z);
}
`,Kt=`
var sogScalesTexSampler : sampler;
var sogScalesTex : texture_2d<f32>;
var sogQuatsTexSampler : sampler;
var sogQuatsTex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogScalesMin : vec3<f32>;
uniform sogScalesMax : vec3<f32>;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let k : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;
    let src : vec2<i32> = vec2<i32>(k - (k / uniforms.uSrcWidth) * uniforms.uSrcWidth, k / uniforms.uSrcWidth);

    let sRaw : vec3<f32> = textureLoad(sogScalesTex, src, 0).xyz;
    let qRaw : vec4<f32> = textureLoad(sogQuatsTex, src, 0);

    var splatScale : vec3<f32>;
    if (uniforms.uVersion >= 2) {
        let sIdx : vec3<f32> = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.x), 0), 0).r);
        splatScale.y = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.y), 0), 0).r);
        splatScale.z = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(uniforms.sogScalesMin, uniforms.sogScalesMax, sRaw));
    }

    var quat : vec4<f32>;
    if (uniforms.uVersion >= 3) {
        let qp : vec3<f32> = (floor(qRaw.xyz * 255.0 + 0.5) - vec3<f32>(128.0)) / 127.0;
        let qr : f32 = length(qp);
        let qTheta : f32 = 1.5707963267948966 * qr;
        var qk : f32 = 0.0;
        if (qr > 0.0) {
            qk = sin(qTheta) / qr;
        }
        quat = vec4<f32>(cos(qTheta), qp * qk);
    } else {
        let invSqrt2 : f32 = 0.70710678118;
        let qabc : vec3<f32> = (qRaw.xyz - vec3<f32>(0.5)) * 2.0 * invSqrt2;
        let qMode : i32 = i32(qRaw.w * 255.0 + 0.5) - 252;
        let qd : f32 = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4<f32>(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4<f32>(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4<f32>(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4<f32>(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    let qw : f32 = quat.x;
    let qx : f32 = quat.y;
    let qy : f32 = quat.z;
    let qz : f32 = quat.w;
    let R : mat3x3<f32> = mat3x3<f32>(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );

    fragmentOutputs.fragData0 = vec4<f32>(R[0], R[1].x);
    fragmentOutputs.fragData1 = vec4<f32>(R[1].y, R[1].z, R[2].x, R[2].y);
    fragmentOutputs.fragData2 = vec4<f32>(R[2].z, 2.0 * splatScale.x, 2.0 * splatScale.y, 2.0 * splatScale.z);
}
`,Jt="gsSogShDecodeToWorkBuffer",es=`precision highp float;
precision highp int;

uniform sampler2D sogShLabelsTex;
uniform sampler2D sogShCentroidsTex;
uniform sampler2D sogCodebookTex;
uniform float sogShnMin;
uniform float sogShnMax;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;
uniform int uCoeffs;
uniform int uShTextureIndex;

layout(location = 0) out uvec4 outSh;

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int kLocal = global - uOffset + uSourceOffset;

    // Label for this source splat (16-bit in r,g for v2 ; 24-bit in r,g,b for v3), indexed over the labels texture's own width.
    ivec2 lsz = textureSize(sogShLabelsTex, 0);
    ivec2 lsrc = ivec2(kLocal - (kLocal / lsz.x) * lsz.x, kLocal / lsz.x);
    vec4 labelRaw = texelFetch(sogShLabelsTex, lsrc, 0);
    int n = int(labelRaw.r * 255.0 + 0.5) + int(labelRaw.g * 255.0 + 0.5) * 256;
    if (uVersion >= 3) {
        n += int(labelRaw.b * 255.0 + 0.5) * 65536;
    }
    int u = (n - (n / 64) * 64) * uCoeffs;
    int v = n / 64;

    uint packed0 = 0u;
    uint packed1 = 0u;
    uint packed2 = 0u;
    uint packed3 = 0u;

    for (int b = 0; b < 16; b++) {
        int s = uShTextureIndex * 16 + b; // flat SH scalar index
        int kc = s / 3;                    // higher-order coefficient (0-based)
        int j = s - kc * 3;                // channel (0=r,1=g,2=b)
        float byteVal = 128.0;             // neutral (decompose(128) ~= 0)
        if (kc < uCoeffs) {
            vec4 centroidRaw = texelFetch(sogShCentroidsTex, ivec2(u + kc, v), 0);
            float ch = (j == 0) ? centroidRaw.r : ((j == 1) ? centroidRaw.g : centroidRaw.b);
            float coeff;
            if (uVersion >= 2) {
                int cidx = int(ch * 255.0 + 0.5);
                coeff = texelFetch(sogCodebookTex, ivec2(512 + cidx, 0), 0).r;
            } else {
                coeff = mix(sogShnMin, sogShnMax, ch);
            }
            byteVal = clamp(coeff * 127.5 + 127.5, 0.0, 255.0);
        }
        uint bv = uint(byteVal + 0.5);
        int comp = b / 4;
        uint contrib = bv << uint((b - comp * 4) * 8);
        if (comp == 0) { packed0 |= contrib; }
        else if (comp == 1) { packed1 |= contrib; }
        else if (comp == 2) { packed2 |= contrib; }
        else { packed3 |= contrib; }
    }
    outSh = uvec4(packed0, packed1, packed2, packed3);
}
`,ts=`
var sogShLabelsTexSampler : sampler;
var sogShLabelsTex : texture_2d<f32>;
var sogShCentroidsTexSampler : sampler;
var sogShCentroidsTex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogShnMin : f32;
uniform sogShnMax : f32;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;
uniform uCoeffs : i32;
uniform uShTextureIndex : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let kLocal : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;

    let lsz : vec2<i32> = vec2<i32>(textureDimensions(sogShLabelsTex, 0));
    let lsrc : vec2<i32> = vec2<i32>(kLocal - (kLocal / lsz.x) * lsz.x, kLocal / lsz.x);
    let labelRaw : vec4<f32> = textureLoad(sogShLabelsTex, lsrc, 0);
    var n : i32 = i32(labelRaw.r * 255.0 + 0.5) + i32(labelRaw.g * 255.0 + 0.5) * 256;
    if (uniforms.uVersion >= 3) {
        n = n + i32(labelRaw.b * 255.0 + 0.5) * 65536;
    }
    let u : i32 = (n - (n / 64) * 64) * uniforms.uCoeffs;
    let v : i32 = n / 64;

    var packed : array<u32, 4> = array<u32, 4>(0u, 0u, 0u, 0u);

    for (var b : i32 = 0; b < 16; b = b + 1) {
        let s : i32 = uniforms.uShTextureIndex * 16 + b;
        let kc : i32 = s / 3;
        let j : i32 = s - kc * 3;
        var byteVal : f32 = 128.0;
        if (kc < uniforms.uCoeffs) {
            let centroidRaw : vec4<f32> = textureLoad(sogShCentroidsTex, vec2<i32>(u + kc, v), 0);
            var ch : f32 = centroidRaw.b;
            if (j == 0) { ch = centroidRaw.r; } else if (j == 1) { ch = centroidRaw.g; }
            var coeff : f32;
            if (uniforms.uVersion >= 2) {
                let cidx : i32 = i32(ch * 255.0 + 0.5);
                coeff = textureLoad(sogCodebookTex, vec2<i32>(512 + cidx, 0), 0).r;
            } else {
                coeff = mix(uniforms.sogShnMin, uniforms.sogShnMax, ch);
            }
            byteVal = clamp(coeff * 127.5 + 127.5, 0.0, 255.0);
        }
        let bv : u32 = u32(byteVal + 0.5);
        let comp : i32 = b / 4;
        packed[comp] = packed[comp] | (bv << u32((b - comp * 4) * 8));
    }
    fragmentOutputs.fragData0 = vec4<u32>(packed[0], packed[1], packed[2], packed[3]);
}
`,ss="gsWorkBufferRelayout",is=`precision highp float;
precision highp int;

uniform sampler2D uMapTex;
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uSrc2;
uniform sampler2D uSrc3;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
// Region-scoped relayout (hosted compound atlas), both default 0 (standalone square path unchanged):
//   uSrcBaseOffset — added to the map's (region-local) source index so pass 1 reads the correct GLOBAL atlas texel.
//   uDstBaseRow    — subtracted from the atlas destination row so pass 2's identity copy reads the region-local temp.
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out vec4 glFragData[4];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    glFragData[0] = texelFetch(uSrc0, s, 0);
    glFragData[1] = texelFetch(uSrc1, s, 0);
    glFragData[2] = texelFetch(uSrc2, s, 0);
    glFragData[3] = texelFetch(uSrc3, s, 0);
}
`,rs="gsWorkBufferShCopy",as=`precision highp float;
precision highp int;
precision highp usampler2D;

uniform sampler2D uMapTex;
uniform usampler2D uSrcSh;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out uvec4 outSh;

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    outSh = texelFetch(uSrcSh, s, 0);
}
`,os=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
// Integer source sampled via textureLoad only — NO paired sampler (a sampler on a Uint texture fails WebGPU
// validation: "None of the supported sample types (Uint)"). Mirrors the draw shader's shTexture0 declaration.
var uSrcSh : texture_2d<u32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    // Wrap in an explicit vec4<u32> so the WGSL processor emits an integer fragData location (its detection keys
    // off a literal vec4<u32>/vec4u in the assignment; a bare textureLoad(...) would default to vec4<f32>).
    fragmentOutputs.fragData0 = vec4<u32>(textureLoad(uSrcSh, s, 0));
}
`,ls="gsWorkBufferRotCopy",us=`precision highp float;
precision highp int;

uniform sampler2D uMapTex;
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uSrc2;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out vec4 glFragData[3];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    glFragData[0] = texelFetch(uSrc0, s, 0);
    glFragData[1] = texelFetch(uSrc1, s, 0);
    glFragData[2] = texelFetch(uSrc2, s, 0);
}
`,cs=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
var uSrc0Sampler : sampler;
var uSrc0 : texture_2d<f32>;
var uSrc1Sampler : sampler;
var uSrc1 : texture_2d<f32>;
var uSrc2Sampler : sampler;
var uSrc2 : texture_2d<f32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    fragmentOutputs.fragData0 = textureLoad(uSrc0, s, 0);
    fragmentOutputs.fragData1 = textureLoad(uSrc1, s, 0);
    fragmentOutputs.fragData2 = textureLoad(uSrc2, s, 0);
}
`,hs=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
var uSrc0Sampler : sampler;
var uSrc0 : texture_2d<f32>;
var uSrc1Sampler : sampler;
var uSrc1 : texture_2d<f32>;
var uSrc2Sampler : sampler;
var uSrc2 : texture_2d<f32>;
var uSrc3Sampler : sampler;
var uSrc3 : texture_2d<f32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
// Region-scoped relayout (hosted compound atlas), both default 0 (standalone square path unchanged).
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    fragmentOutputs.fragData0 = textureLoad(uSrc0, s, 0);
    fragmentOutputs.fragData1 = textureLoad(uSrc1, s, 0);
    fragmentOutputs.fragData2 = textureLoad(uSrc2, s, 0);
    fragmentOutputs.fragData3 = textureLoad(uSrc3, s, 0);
}
`;function De(l){let d=!!l.textureHalfFloatRender;return{cov:d?g.TEXTURETYPE_HALF_FLOAT:g.TEXTURETYPE_FLOAT,color:d?g.TEXTURETYPE_HALF_FLOAT:l.textureFloatRender?g.TEXTURETYPE_FLOAT:g.TEXTURETYPE_UNSIGNED_BYTE,rotation:d?g.TEXTURETYPE_HALF_FLOAT:g.TEXTURETYPE_FLOAT}}var ot=(l)=>l===g.TEXTURETYPE_FLOAT?16:l===g.TEXTURETYPE_HALF_FLOAT?8:4;function lt(l,d,m){let S=De(l);return 16+2*ot(S.cov)+ot(S.color)+d*16+(m?3*ot(S.rotation):0)}class Re{get supportsAsyncCentersReadback(){let l=this._scene.getEngine();if(l.isWebGPU)return!0;let d=l;return!!d._gl&&typeof d._readPixelsAsync==="function"&&(d.webGLVersion??0)>=2}get textureSize(){return this._textureSize}get textures(){return this._mrt.textures}get shTextures(){return this._shMrts.map((l)=>l.textures[0])}get rotationTextures(){return this._rotMrt?this._rotMrt.textures:[]}constructor(l,d,m,S,y){if(this._copyMaterial=null,this._relayoutMapData=null,this._relayoutMapTexture=null,this._backupMrt=null,this._disposed=!1,this._colorsSupportOverUnity=!0,this._readFbo=null,this._shMrts=[],this._ownsShMrts=!1,this._shMaterial=null,this._shCopyMaterial=null,this._backupShMrts=null,this._rotMrt=null,this._ownsRotMrt=!1,this._rotMaterial=null,this._rotCopyMaterial=null,this._backupRotMrt=null,this._scene=l,this._shaderLanguage=l.getEngine().isWebGPU?1:0,this._capacity=Math.max(1,d),m)this._mrt=m.mrt,this._textureSize=m.width,this._baseOffset=m.baseOffset,this._ownsMrt=!1;else this._textureSize=Math.max(1,Math.ceil(Math.sqrt(Math.max(1,d)))),this._baseOffset=0,this._ownsMrt=!0,this._mrt=this._createMrt("gsWorkBuffer",!0);if(S&&S.textureCount>0){if(S.externalMrts)this._shMrts=S.externalMrts.slice(0,S.textureCount),this._ownsShMrts=!1;else{for(let M=0;M<S.textureCount;M++)this._shMrts.push(this._createShMrt(`gsWorkBufferSh${M}`,!0));this._ownsShMrts=!0}this._shMaterial=this._createShMaterial()}if(y){if(y.externalMrt)this._rotMrt=y.externalMrt,this._ownsRotMrt=!1;else this._rotMrt=this._createRotMrt("gsWorkBufferRot",!0),this._ownsRotMrt=!0;this._rotMaterial=this._createRotMaterial()}if(this._material=this._createMaterial(),this._quad=this._createQuad(),this._quad.material=this._material,!this._ownsMrt)this.isRelayoutReady()}rebindAtlas(l){if(!this._ownsMrt)this._mrt=l}rebindShAtlas(l){if(!this._ownsShMrts&&l&&this._shMrts.length)this._shMrts=l.slice(0,this._shMrts.length)}rebindRotAtlas(l){if(!this._ownsRotMrt&&l&&this._rotMrt)this._rotMrt=l}setBaseOffset(l){if(!this._ownsMrt)this._baseOffset=l}get canBackup(){return this._disposed||this._ownsMrt?!1:this.isRelayoutReady()}backupRegion(){if(this._disposed||this._ownsMrt)return;if(!this.isRelayoutReady()){c.Warn("GaussianSplattingWorkBuffer: backup skipped because the copy shaders are not ready; streamed region data may be lost on the atlas rebuild.");return}let l=this._textureSize,d=Math.max(1,Math.floor(this._capacity/l)),m=Math.floor(this._baseOffset/l);if(!this._backupMrt)this._backupMrt=this._createMrt("gsAtlasBackup",!1,l,d);if(this._renderRelayoutPass(this._backupMrt,this._mrt.textures,this._mrt.textures[0],0,l,l,0,-m),this._shMrts.length&&this._shCopyMaterial){if(!this._backupShMrts)this._backupShMrts=this._shMrts.map((S,y)=>this._createShMrt(`gsShAtlasBackup${y}`,!1,l,d));for(let S=0;S<this._shMrts.length;S++)this._renderShCopyPass(this._backupShMrts[S],this._shMrts[S].textures[0],this._mrt.textures[0],0,l,l,0,-m)}if(this._rotMrt&&this._rotCopyMaterial){if(!this._backupRotMrt)this._backupRotMrt=this._createRotMrt("gsRotAtlasBackup",!1,l,d);this._renderRotCopyPass(this._backupRotMrt,this._rotMrt.textures,this._mrt.textures[0],0,l,l,0,-m)}this._quad.material=this._material}restoreRegion(){if(this._disposed||this._ownsMrt||!this._backupMrt||!this._copyMaterial)return;let l=this._textureSize,d=Math.max(1,Math.floor(this._capacity/l)),m=Math.floor(this._baseOffset/l),S=this._scene.getEngine();S.enableScissor(0,m,l,d);try{if(this._renderRelayoutPass(this._mrt,this._backupMrt.textures,this._backupMrt.textures[0],0,l,l,0,m),this._backupShMrts&&this._shMrts.length&&this._shCopyMaterial)for(let y=0;y<this._shMrts.length&&y<this._backupShMrts.length;y++)this._renderShCopyPass(this._shMrts[y],this._backupShMrts[y].textures[0],this._mrt.textures[0],0,l,l,0,m);if(this._backupRotMrt&&this._rotMrt&&this._rotCopyMaterial)this._renderRotCopyPass(this._rotMrt,this._backupRotMrt.textures,this._mrt.textures[0],0,l,l,0,m)}finally{S.disableScissor(),this._quad.material=this._material}if(this._backupMrt.dispose(),this._backupMrt=null,this._backupShMrts){for(let y of this._backupShMrts)y.dispose();this._backupShMrts=null}this._backupRotMrt?.dispose(),this._backupRotMrt=null}_createMrt(l,d,m=this._textureSize,S=this._textureSize){let y=this._scene.getEngine()._caps,M=De(y),{cov:b,color:w}=M;this._colorsSupportOverUnity=w!==g.TEXTURETYPE_UNSIGNED_BYTE;let D=new Er(l,{width:m,height:S},4,this._scene,{types:[g.TEXTURETYPE_FLOAT,b,b,w],samplingModes:[g.TEXTURE_NEAREST_SAMPLINGMODE,g.TEXTURE_NEAREST_SAMPLINGMODE,g.TEXTURE_NEAREST_SAMPLINGMODE,g.TEXTURE_NEAREST_SAMPLINGMODE],formats:[g.TEXTUREFORMAT_RGBA,g.TEXTUREFORMAT_RGBA,g.TEXTUREFORMAT_RGBA,g.TEXTUREFORMAT_RGBA],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[`${l}Centers`,`${l}CovA`,`${l}CovB`,`${l}Colors`]);if(D.clearColor=new x(0,0,0,0),D.renderList=[],d)D.onClearObservable.add(()=>{});return D}_createShMrt(l,d,m=this._textureSize,S=this._textureSize){let y=new Er(l,{width:m,height:S},1,this._scene,{types:[g.TEXTURETYPE_UNSIGNED_INTEGER],formats:[g.TEXTUREFORMAT_RGBA_INTEGER],samplingModes:[g.TEXTURE_NEAREST_SAMPLINGMODE],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[l]);if(y.clearColor=new x(0,0,0,0),y.renderList=[],d)y.onClearObservable.add(()=>{});return y}_createRotMrt(l,d,m=this._textureSize,S=this._textureSize){let y=De(this._scene.getEngine()._caps).rotation,M=new Er(l,{width:m,height:S},3,this._scene,{types:[y,y,y],formats:[g.TEXTUREFORMAT_RGBA,g.TEXTUREFORMAT_RGBA,g.TEXTUREFORMAT_RGBA],samplingModes:[g.TEXTURE_NEAREST_SAMPLINGMODE,g.TEXTURE_NEAREST_SAMPLINGMODE,g.TEXTURE_NEAREST_SAMPLINGMODE],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[`${l}A`,`${l}B`,`${l}Scale`]);if(M.clearColor=new x(0,0,0,0),M.renderList=[],d)M.onClearObservable.add(()=>{});return M}_colorTargetSupportsOverUnity(){let l=this._mrt.textures[3]?.getInternalTexture()?.type;return l===void 0?this._colorsSupportOverUnity:l===g.TEXTURETYPE_HALF_FLOAT||l===g.TEXTURETYPE_FLOAT}async decodeAsync(l,d,m,S){if(this._disposed)return;if(l.version>=3&&!this._colorTargetSupportsOverUnity())throw Error("SOG version 3 requires a half-float or float renderable color target, which this device does not support.");let y=m??0,M=S??l.splatCount-y;if(m!==void 0||S!==void 0){if(!Number.isSafeInteger(l.splatCount)||l.splatCount<0||!Number.isSafeInteger(y)||y<0||!Number.isSafeInteger(M)||M<0||y+M>l.splatCount||!Number.isSafeInteger(d)||d<0||d+M>this._capacity)throw RangeError("GaussianSplattingWorkBuffer: invalid source or destination decode range.");if(M===0)return}this._applyPack(l,y,M);let b=this._shMaterial!==null&&this._shMrts.length>0;if(b)this._applyShPack(l,y,M);let w=this._rotMaterial!==null&&this._rotMrt!==null;if(w)this._applyRotPack(l,y,M);await new Promise((D)=>{let R=()=>{if(this._disposed){D();return}if(!this._material.isReady(this._quad)||b&&!this._shMaterial.isReady(this._quad)||w&&!this._rotMaterial.isReady(this._quad)){this._scene.onBeforeRenderObservable.addOnce(R);return}let T=this._textureSize,A=this._baseOffset+d;if(this._material.setInt("uOffset",A),b)this._shMaterial.setInt("uOffset",A);if(w)this._rotMaterial.setInt("uOffset",A);let E=Math.floor(A/T),O=Math.max(1,Math.ceil((A+M)/T)-E),F=this._scene.getEngine();F.enableScissor(0,E,T,O);try{if(this._quad.material=this._material,this._mrt.renderList=[this._quad],this._mrt.render(),b){for(let V=0;V<this._shMrts.length;V++)this._shMaterial.setInt("uShTextureIndex",V),this._quad.material=this._shMaterial,this._shMrts[V].renderList=[this._quad],this._shMrts[V].render();this._quad.material=this._material}if(w)this._quad.material=this._rotMaterial,this._rotMrt.renderList=[this._quad],this._rotMrt.render(),this._quad.material=this._material}finally{F.disableScissor()}D()};this._scene.onBeforeRenderObservable.addOnce(R)})}isRelayoutReady(){if(this._disposed)return!1;if(!this._copyMaterial)this._copyMaterial=this._createCopyMaterial();if(this._shMrts.length&&!this._shCopyMaterial)this._shCopyMaterial=this._createShCopyMaterial();if(this._rotMrt&&!this._rotCopyMaterial)this._rotCopyMaterial=this._createRotCopyMaterial();this._bindCopyMaterialsToAtlas();let l=this._shMrts.length===0||this._shCopyMaterial!==null&&this._shCopyMaterial.isReady(this._quad),d=!this._rotMrt||this._rotCopyMaterial!==null&&this._rotCopyMaterial.isReady(this._quad);return this._copyMaterial.isReady(this._quad)&&l&&d}_bindCopyMaterialsToAtlas(){let l=this._mrt.textures;if(this._copyMaterial)this._copyMaterial.setTexture("uMapTex",l[0]),this._copyMaterial.setTexture("uSrc0",l[0]),this._copyMaterial.setTexture("uSrc1",l[1]),this._copyMaterial.setTexture("uSrc2",l[2]),this._copyMaterial.setTexture("uSrc3",l[3]);if(this._shCopyMaterial&&this._shMrts.length)this._shCopyMaterial.setTexture("uMapTex",l[0]),this._shCopyMaterial.setTexture("uSrcSh",this._shMrts[0].textures[0]);if(this._rotCopyMaterial&&this._rotMrt){let d=this._rotMrt.textures;this._rotCopyMaterial.setTexture("uMapTex",l[0]),this._rotCopyMaterial.setTexture("uSrc0",d[0]),this._rotCopyMaterial.setTexture("uSrc1",d[1]),this._rotCopyMaterial.setTexture("uSrc2",d[2])}}relayoutSync(l){if(this._disposed||!this._copyMaterial)return;let d=this._textureSize,m=d,S=this._ownsMrt?d:Math.max(1,Math.floor(this._capacity/d));if(!this._relayoutMapData)this._relayoutMapData=new Float32Array(m*S);let y=this._relayoutMapData;if(y.fill(-1),y.set(l.subarray(0,Math.min(l.length,y.length))),!this._relayoutMapTexture)this._relayoutMapTexture=new he(y,m,S,g.TEXTUREFORMAT_R,this._scene,!1,!1,g.TEXTURE_NEAREST_SAMPLINGMODE,g.TEXTURETYPE_FLOAT,g.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY);else this._relayoutMapTexture.update(y);let M=this._relayoutMapTexture;if(this._ownsMrt){let E=this._createMrt("gsRelayoutTemp",!1);try{this._renderRelayoutPass(E,this._mrt.textures,M,1),this._renderRelayoutPass(this._mrt,E.textures,M,0)}finally{E.dispose()}if(this._shMrts.length&&this._shCopyMaterial)for(let O=0;O<this._shMrts.length;O++){let F=this._createShMrt("gsShRelayoutTemp",!1);try{this._renderShCopyPass(F,this._shMrts[O].textures[0],M,1),this._renderShCopyPass(this._shMrts[O],F.textures[0],M,0)}finally{F.dispose()}}if(this._rotMrt&&this._rotCopyMaterial){let O=this._createRotMrt("gsRotRelayoutTemp",!1);try{this._renderRotCopyPass(O,this._rotMrt.textures,M,1),this._renderRotCopyPass(this._rotMrt,O.textures,M,0)}finally{O.dispose()}}this._quad.material=this._material;return}let b=Math.floor(this._baseOffset/d),w=S,D=this._scene.getEngine(),R=this._createMrt("gsRelayoutTemp",!1,d,w),T=this._shMrts.length&&this._shCopyMaterial?this._shMrts.map((E,O)=>this._createShMrt(`gsShRelayoutTemp${O}`,!1,d,w)):[],A=this._rotMrt&&this._rotCopyMaterial?this._createRotMrt("gsRotRelayoutTemp",!1,d,w):null;try{this._renderRelayoutPass(R,this._mrt.textures,M,1,d,d,this._baseOffset,0);for(let E=0;E<T.length;E++)this._renderShCopyPass(T[E],this._shMrts[E].textures[0],M,1,d,d,this._baseOffset,0);if(A)this._renderRotCopyPass(A,this._rotMrt.textures,M,1,d,d,this._baseOffset,0);D.enableScissor(0,b,d,w);try{this._renderRelayoutPass(this._mrt,R.textures,M,0,d,d,0,b);for(let E=0;E<T.length;E++)this._renderShCopyPass(this._shMrts[E],T[E].textures[0],M,0,d,d,0,b);if(A)this._renderRotCopyPass(this._rotMrt,A.textures,M,0,d,d,0,b)}finally{D.disableScissor()}}finally{R.dispose();for(let E of T)E.dispose();A?.dispose(),this._quad.material=this._material}}_renderRelayoutPass(l,d,m,S,y=this._textureSize,M=this._textureSize,b=0,w=0){let D=this._copyMaterial;D.setTexture("uMapTex",m),D.setTexture("uSrc0",d[0]),D.setTexture("uSrc1",d[1]),D.setTexture("uSrc2",d[2]),D.setTexture("uSrc3",d[3]),D.setInt("uDstWidth",y),D.setInt("uSrcWidth",M),D.setInt("uUseMap",S),D.setInt("uSrcBaseOffset",b),D.setInt("uDstBaseRow",w),this._quad.material=D,l.renderList=[this._quad],l.render()}_createCopyMaterial(){let l=this._shaderLanguage===1,d=new pe(ss,this._scene,{vertexSource:l?xe:Se,fragmentSource:l?hs:is},{attributes:["position"],uniforms:["uDstWidth","uSrcWidth","uUseMap","uSrcBaseOffset","uDstBaseRow"],samplers:["uMapTex","uSrc0","uSrc1","uSrc2","uSrc3"],shaderLanguage:this._shaderLanguage});return d.backFaceCulling=!1,d.disableDepthWrite=!0,d}_renderShCopyPass(l,d,m,S,y=this._textureSize,M=this._textureSize,b=0,w=0){let D=this._shCopyMaterial;D.setTexture("uMapTex",m),D.setTexture("uSrcSh",d),D.setInt("uDstWidth",y),D.setInt("uSrcWidth",M),D.setInt("uUseMap",S),D.setInt("uSrcBaseOffset",b),D.setInt("uDstBaseRow",w),this._quad.material=D,l.renderList=[this._quad],l.render()}_createShCopyMaterial(){let l=this._shaderLanguage===1,d=new pe(rs,this._scene,{vertexSource:l?xe:Se,fragmentSource:l?os:as},{attributes:["position"],uniforms:["uDstWidth","uSrcWidth","uUseMap","uSrcBaseOffset","uDstBaseRow"],samplers:["uMapTex","uSrcSh"],shaderLanguage:this._shaderLanguage});return d.backFaceCulling=!1,d.disableDepthWrite=!0,d}_renderRotCopyPass(l,d,m,S,y=this._textureSize,M=this._textureSize,b=0,w=0){let D=this._rotCopyMaterial;D.setTexture("uMapTex",m),D.setTexture("uSrc0",d[0]),D.setTexture("uSrc1",d[1]),D.setTexture("uSrc2",d[2]),D.setInt("uDstWidth",y),D.setInt("uSrcWidth",M),D.setInt("uUseMap",S),D.setInt("uSrcBaseOffset",b),D.setInt("uDstBaseRow",w),this._quad.material=D,l.renderList=[this._quad],l.render()}_createRotCopyMaterial(){let l=this._shaderLanguage===1,d=new pe(ls,this._scene,{vertexSource:l?xe:Se,fragmentSource:l?cs:us},{attributes:["position"],uniforms:["uDstWidth","uSrcWidth","uUseMap","uSrcBaseOffset","uDstBaseRow"],samplers:["uMapTex","uSrc0","uSrc1","uSrc2"],shaderLanguage:this._shaderLanguage});return d.backFaceCulling=!1,d.disableDepthWrite=!0,d}async readCentersRangeAsync(l,d){if(this._disposed||d<=0||!this.supportsAsyncCentersReadback)return null;let m=this._textureSize,S=this._baseOffset+l,y=Math.floor(S/m),b=Math.ceil((S+d)/m)-y,w=(S-y*m)*4,D=w+d*4,R=this._mrt.textures[0],T=this._scene.getEngine();if(T.isWebGPU){let G=await R.readPixels(0,0,null,!0,!0,0,y,m,b);if(this._disposed||!G)return null;let z=G instanceof Float32Array?G:new Float32Array(G.buffer,G.byteOffset,G.byteLength/4);return z.length>=D?z.subarray(w,D):null}let A=T,E=A._gl,O=R.getInternalTexture()?._hardwareTexture?.underlyingResource;if(!O)return null;let F=new Float32Array(m*b*4);if(!this._readFbo)this._readFbo=E.createFramebuffer();let V=A._currentFramebuffer;E.bindFramebuffer(E.FRAMEBUFFER,this._readFbo),E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,O,0),E.readBuffer(E.COLOR_ATTACHMENT0);let H=A._readPixelsAsync(0,y,m,b,E.RGBA,E.FLOAT,F);if(E.bindFramebuffer(E.FRAMEBUFFER,V),!V)E.readBuffer(E.BACK);if(!H)return null;if(await H,this._disposed||F.length<D)return null;return F.subarray(w,D)}dispose(){if(this._disposed=!0,this._readFbo)this._scene.getEngine()._gl?.deleteFramebuffer(this._readFbo),this._readFbo=null;if(this._quad.dispose(),this._material.dispose(!0,!1),this._shMaterial?.dispose(!0,!1),this._rotMaterial?.dispose(!0,!1),this._copyMaterial?.dispose(!0,!1),this._shCopyMaterial?.dispose(!0,!1),this._rotCopyMaterial?.dispose(!0,!1),this._relayoutMapTexture?.dispose(),this._backupMrt?.dispose(),this._backupMrt=null,this._backupShMrts){for(let l of this._backupShMrts)l.dispose();this._backupShMrts=null}if(this._backupRotMrt?.dispose(),this._backupRotMrt=null,this._ownsMrt)this._mrt.dispose();if(this._ownsShMrts)for(let l of this._shMrts)l.dispose();if(this._shMrts=[],this._ownsRotMrt)this._rotMrt?.dispose();this._rotMrt=null}_createQuad(){let l=new p("gsWorkBufferQuad",this._scene),d=new P;return d.positions=[-1,-1,0,3,-1,0,-1,3,0],d.indices=[0,1,2],d.applyToMesh(l),this._scene.removeMesh(l),l}_createMaterial(){let l=this._shaderLanguage===1,d=new pe("gsSogDecode",this._scene,{vertexSource:l?xe:Se,fragmentSource:l?Yt:Xt},{attributes:["position"],uniforms:["sogMeansMin","sogMeansMax","sogScalesMin","sogScalesMax","sogSh0Min","sogSh0Max","uVersion","uOffset","uSourceOffset","uCount","uDestWidth","uSrcWidth"],samplers:["sogMeansLTex","sogMeansUTex","sogScalesTex","sogQuatsTex","sogSh0Tex","sogCodebookTex"],shaderLanguage:this._shaderLanguage});return d.backFaceCulling=!1,d.disableDepthWrite=!0,d}_applyPack(l,d,m){let S=this._material,y=l.meansTextureL.getSize().width;S.setTexture("sogMeansLTex",l.meansTextureL),S.setTexture("sogMeansUTex",l.meansTextureU),S.setTexture("sogScalesTex",l.scalesTexture),S.setTexture("sogQuatsTex",l.quatsTexture),S.setTexture("sogSh0Tex",l.sh0Texture),S.setTexture("sogCodebookTex",l.codebookTexture??l.sh0Texture),S.setVector3("sogMeansMin",new e(l.meansMin[0],l.meansMin[1],l.meansMin[2])),S.setVector3("sogMeansMax",new e(l.meansMax[0],l.meansMax[1],l.meansMax[2]));let M=l.scalesMin??[0,0,0],b=l.scalesMax??[0,0,0];S.setVector3("sogScalesMin",new e(M[0],M[1],M[2])),S.setVector3("sogScalesMax",new e(b[0],b[1],b[2]));let w=l.sh0Min??[0,0,0,0],D=l.sh0Max??[0,0,0,0];S.setVector4("sogSh0Min",new I(w[0],w[1],w[2],w[3])),S.setVector4("sogSh0Max",new I(D[0],D[1],D[2],D[3])),S.setInt("uVersion",l.version),S.setInt("uSourceOffset",d),S.setInt("uCount",m),S.setInt("uDestWidth",this._textureSize),S.setInt("uSrcWidth",y)}_createShMaterial(){let l=this._shaderLanguage===1,d=new pe(Jt,this._scene,{vertexSource:l?xe:Se,fragmentSource:l?ts:es},{attributes:["position"],uniforms:["sogShnMin","sogShnMax","uVersion","uOffset","uSourceOffset","uCount","uDestWidth","uSrcWidth","uCoeffs","uShTextureIndex"],samplers:["sogShLabelsTex","sogShCentroidsTex","sogCodebookTex"],shaderLanguage:this._shaderLanguage});return d.backFaceCulling=!1,d.disableDepthWrite=!0,d}_applyShPack(l,d,m){let S=this._shMaterial,y=!!l.shLabelsTexture&&!!l.shCentroidsTexture,M=l.shLabelsTexture??l.sh0Texture,b=l.shCentroidsTexture??l.sh0Texture;S.setTexture("sogShLabelsTex",M),S.setTexture("sogShCentroidsTex",b),S.setTexture("sogCodebookTex",l.codebookTexture??M),S.setFloat("sogShnMin",l.shnMin??0),S.setFloat("sogShnMax",l.shnMax??0),S.setInt("uVersion",l.version),S.setInt("uSourceOffset",d),S.setInt("uCount",m),S.setInt("uDestWidth",this._textureSize),S.setInt("uSrcWidth",M.getSize().width),S.setInt("uCoeffs",y?l.shCoeffCount:0)}_createRotMaterial(){let l=this._shaderLanguage===1,d=new pe($t,this._scene,{vertexSource:l?xe:Se,fragmentSource:l?Kt:Qt},{attributes:["position"],uniforms:["sogScalesMin","sogScalesMax","uVersion","uOffset","uSourceOffset","uCount","uDestWidth","uSrcWidth"],samplers:["sogScalesTex","sogQuatsTex","sogCodebookTex"],shaderLanguage:this._shaderLanguage});return d.backFaceCulling=!1,d.disableDepthWrite=!0,d}_applyRotPack(l,d,m){let S=this._rotMaterial,y=l.scalesTexture.getSize().width;S.setTexture("sogScalesTex",l.scalesTexture),S.setTexture("sogQuatsTex",l.quatsTexture),S.setTexture("sogCodebookTex",l.codebookTexture??l.scalesTexture);let M=l.scalesMin??[0,0,0],b=l.scalesMax??[0,0,0];S.setVector3("sogScalesMin",new e(M[0],M[1],M[2])),S.setVector3("sogScalesMax",new e(b[0],b[1],b[2])),S.setInt("uVersion",l.version),S.setInt("uSourceOffset",d),S.setInt("uCount",m),S.setInt("uDestWidth",this._textureSize),S.setInt("uSrcWidth",y)}}class ut{constructor(l){this._activeCount=0,this._queue=[],this._pending=new Map,this._groups=new Map,this._disposed=!1,this.maxConcurrent=Math.max(1,l?.maxConcurrent??2),this.maxRetries=Math.max(0,l?.maxRetries??2)}get isIdle(){return this._pending.size===0}async loadFileAsync(l,d){if(this._disposed)throw Error("GaussianSplattingDownloadManager has been disposed.");let m=this._pending.get(l),S=!m;if(!m)m={url:l,consumers:new Set,settled:!1,cancelled:!1,started:!1,slotReleased:!1},this._pending.set(l,m),this._queue.push(m);let y={task:m,groupId:d};if(y.promise=new Promise((M,b)=>{y.resolve=M,y.reject=b}),m.consumers.add(y),d!==void 0){let M=this._groups.get(d);if(!M)M=new Set,this._groups.set(d,M);M.add(y)}if(S)this._pump();return await y.promise}cancel(l){let d=this._pending.get(l);if(!d)return;this._abort(d,Error(`GaussianSplattingDownloadManager: download cancelled (${l}).`))}cancelGroup(l){let d=this._groups.get(l);if(!d)return;for(let m of Array.from(d))this._cancelConsumer(m,Error(`GaussianSplattingDownloadManager: download cancelled (${m.task.url}).`))}dispose(){if(this._disposed)return;this._disposed=!0,this._queue.length=0;for(let l of Array.from(this._pending.values()))this._abort(l,Error("GaussianSplattingDownloadManager has been disposed."))}_abort(l,d){if(l.settled)return;l.cancelled=!0;let m=this._queue.indexOf(l);if(m!==-1)this._queue.splice(m,1);if(l.request?.abort(),l.cancelAttempt?.(d),this._settle(l,(S)=>S.reject(d)),l.started)this._releaseSlot(l)}_cancelConsumer(l,d){let m=l.task;if(!m.consumers.has(l))return;if(this._removeConsumer(l),l.reject(d),m.consumers.size===0)this._abort(m,d)}_removeConsumer(l){if(l.task.consumers.delete(l),l.groupId!==void 0){let d=this._groups.get(l.groupId);if(d?.delete(l),d?.size===0)this._groups.delete(l.groupId)}}_settle(l,d){if(l.settled)return;if(l.settled=!0,this._pending.get(l.url)===l)this._pending.delete(l.url);for(let m of l.consumers)this._removeConsumer(m),d(m)}_releaseSlot(l){if(l.slotReleased)return;l.slotReleased=!0,this._activeCount--,this._pump()}_pump(){while(!this._disposed&&this._activeCount<this.maxConcurrent&&this._queue.length>0){let l=this._queue.shift();if(l.settled)continue;l.started=!0,this._activeCount++,this._runTaskAsync(l).finally(()=>{this._releaseSlot(l)})}}async _runTaskAsync(l){let d;for(let m=0;m<=this.maxRetries;m++){if(this._disposed||l.cancelled)return;try{let S=await this._downloadAttemptAsync(l);this._settle(l,(y)=>y.resolve(S));return}catch(S){if(l.cancelAttempt=void 0,this._disposed||l.cancelled)return;d=S}}this._settle(l,(m)=>m.reject(d))}async _downloadAttemptAsync(l){return await new Promise((d,m)=>{l.cancelAttempt=m,l.request=v.LoadFile(l.url,(S)=>d(S),void 0,void 0,!0,(S,y)=>m(y instanceof Error?y:Error(`GaussianSplattingDownloadManager: failed to load ${l.url}.`)))})}}class fs{constructor(){this._offset=0,this._size=0,this._free=!0,this._prev=null,this._next=null,this._prevFree=null,this._nextFree=null,this._bucket=-1}get offset(){return this._offset}get size(){return this._size}}class ct{constructor(l=0,d=1.1){if(this._headAll=null,this._tailAll=null,this._freeBucketHeads=[],this._pool=[],this._capacity=0,this._usedSize=0,this._freeSize=0,this._freeRegionCount=0,this._growMultiplier=d,l>0){this._capacity=l,this._freeSize=l;let m=this._obtain(0,l,!0);this._headAll=m,this._tailAll=m,this._addToBucket(m)}}get capacity(){return this._capacity}get usedSize(){return this._usedSize}get freeSize(){return this._freeSize}get fragmentation(){return this._freeSize>0?1-1/this._freeRegionCount:0}allocate(l){if(l<=0)return null;let d=this._findFreeBlock(l);if(!d)return null;if(this._usedSize+=l,this._freeSize-=l,d._size===l)return d._free=!1,this._removeFromBucket(d),d;let m=this._obtain(d._offset,l,!1);return d._offset+=l,d._size-=l,this._rebucket(d),this._insertAfterInMainList(m,d._prev),m}free(l){if(!l||l._free)return;l._free=!0,this._usedSize-=l._size,this._freeSize+=l._size;let{_prev:d,_next:m}=l,S=d&&d._free,y=m&&m._free;if(S&&y)d._size+=l._size+m._size,this._removeFromMainList(l),this._removeFromMainList(m),this._removeFromBucket(m),this._release(l),this._release(m),this._rebucket(d);else if(S)d._size+=l._size,this._removeFromMainList(l),this._release(l),this._rebucket(d);else if(y)l._size+=m._size,this._removeFromMainList(m),this._removeFromBucket(m),this._release(m),this._addToBucket(l);else this._addToBucket(l)}grow(l){if(l<=this._capacity)return;let d=l-this._capacity;if(this._capacity=l,this._freeSize+=d,this._tailAll&&this._tailAll._free)this._tailAll._size+=d,this._rebucket(this._tailAll);else{let m=this._obtain(this._capacity-d,d,!0);this._insertAfterInMainList(m,this._tailAll),this._addToBucket(m)}}defrag(l=0,d=new Set){if(d.clear(),this._freeRegionCount===0)return d;if(l===0)this._defragFull(d);else this._defragIncremental(l,d);return d}updateAllocation(l,d){for(let m=0;m<l.length;m++)this.free(l[m]);for(let m=0;m<d.length;m++){let S=d[m],y=this.allocate(S);if(y)d[m]=y;else{let M=S;for(let D=m+1;D<d.length;D++)M+=d[D];let b=this._usedSize+M,w=Math.ceil(b*this._growMultiplier);if(w>this._capacity)this.grow(w);this.defrag(0);for(let D=m;D<d.length;D++)d[D]=this.allocate(d[D]);return!0}}return!1}_bucketFor(l){return 31-Math.clz32(l)}_addToBucket(l){let d=this._bucketFor(l._size);l._bucket=d;while(d>=this._freeBucketHeads.length)this._freeBucketHeads.push(null);if(l._prevFree=null,l._nextFree=this._freeBucketHeads[d],this._freeBucketHeads[d])this._freeBucketHeads[d]._prevFree=l;this._freeBucketHeads[d]=l,this._freeRegionCount++}_removeFromBucket(l){let d=l._bucket;if(l._prevFree)l._prevFree._nextFree=l._nextFree;else this._freeBucketHeads[d]=l._nextFree;if(l._nextFree)l._nextFree._prevFree=l._prevFree;l._prevFree=null,l._nextFree=null,l._bucket=-1,this._freeRegionCount--}_rebucket(l){if(this._bucketFor(l._size)!==l._bucket)this._removeFromBucket(l),this._addToBucket(l)}_obtain(l,d,m){let S=this._pool.length>0?this._pool.pop():new fs;return S._offset=l,S._size=d,S._free=m,S._prev=null,S._next=null,S._prevFree=null,S._nextFree=null,S._bucket=-1,S}_release(l){l._prev=null,l._next=null,l._prevFree=null,l._nextFree=null,l._bucket=-1,this._pool.push(l)}_insertAfterInMainList(l,d){if(d===null){if(l._prev=null,l._next=this._headAll,this._headAll)this._headAll._prev=l;if(this._headAll=l,!this._tailAll)this._tailAll=l}else{if(l._prev=d,l._next=d._next,d._next)d._next._prev=l;if(d._next=l,this._tailAll===d)this._tailAll=l}}_removeFromMainList(l){if(l._prev)l._prev._next=l._next;else this._headAll=l._next;if(l._next)l._next._prev=l._prev;else this._tailAll=l._prev;l._prev=null,l._next=null}_findFreeBlock(l){let d=this._bucketFor(l),m=this._freeBucketHeads.length;if(d<m){let S=null,y=this._freeBucketHeads[d];while(y){if(y._size>=l){if(!S||y._size<S._size){if(S=y,y._size===l)break}}y=y._nextFree}if(S)return S}for(let S=d+1;S<m;S++)if(this._freeBucketHeads[S])return this._freeBucketHeads[S];return null}_defragFull(l){for(let y=0;y<this._freeBucketHeads.length;y++){let M=this._freeBucketHeads[y];while(M){let b=M._nextFree;this._removeFromMainList(M),M._prevFree=null,M._nextFree=null,M._bucket=-1,this._pool.push(M),M=b}this._freeBucketHeads[y]=null}this._freeRegionCount=0;let d=0,m=this._headAll;while(m){if(m._offset!==d)m._offset=d,l.add(m);d+=m._size,m=m._next}let S=this._capacity-d;if(S>0){let y=this._obtain(d,S,!0);this._insertAfterInMainList(y,this._tailAll),this._addToBucket(y)}}_defragIncremental(l,d){let m=Math.ceil(l/2),S=l-m;for(let M=0;M<m;M++){let b=this._tailAll;while(b&&b._free)b=b._prev;if(!b)break;let w=this._findFreeBlock(b._size);if(!w||w._offset>=b._offset)break;this._moveBlock(b,w),d.add(b)}let y=this._headAll;for(let M=0;M<S&&y;){let b=y._next;if(y._free&&b&&!b._free){let w=b,D=y;w._offset=D._offset,D._offset=w._offset+w._size;let R=D._prev,T=w._next;if(w._prev=R,w._next=D,D._prev=w,D._next=T,R)R._next=w;else this._headAll=w;if(T)T._prev=D;else this._tailAll=D;if(D._next&&D._next._free){let A=D._next;D._size+=A._size,this._removeFromMainList(A),this._removeFromBucket(A),this._release(A),this._rebucket(D)}d.add(w),M++,y=D._next}else y=b}}_moveBlock(l,d){let m=l._size,S=d._offset,y=l._prev;this._removeFromMainList(l);let M=this._obtain(l._offset,m,!0);if(this._insertAfterInMainList(M,y),this._addToBucket(M),M._next&&M._next._free){let b=M._next;M._size+=b._size,this._removeFromMainList(b),this._removeFromBucket(b),this._release(b),this._rebucket(M)}if(M._prev&&M._prev._free){let b=M._prev;b._size+=M._size,this._removeFromMainList(M),this._removeFromBucket(M),this._release(M),this._rebucket(b)}if(l._offset=S,d._size===m){let b=d._prev;this._removeFromMainList(d),this._removeFromBucket(d),this._release(d),this._insertAfterInMainList(l,b)}else d._offset+=m,d._size-=m,this._rebucket(d),this._insertAfterInMainList(l,d._prev)}}class ht{constructor(l,d,m){this._blocks=new Map,this._cooldown=new Map,this._pinned=new Set,this._allocator=new ct(l),this._cooldownFrames=Math.max(0,d),this._onEvict=m}get capacity(){return this._allocator.capacity}get residentCount(){return this._blocks.size}get freeSize(){return this._allocator.freeSize}has(l){return this._blocks.has(l)}offset(l){return this._blocks.get(l)?.offset}allocate(l,d){let m=this._blocks.get(l);if(m)return m.offset;let S=this._allocator.allocate(d);if(!S){if(this._evictAllCooled(),S=this._allocator.allocate(d),!S)return null}return this._blocks.set(l,S),S.offset}pin(l,d){let m=this.allocate(l,d);if(m!==null)this._pinned.add(l);return m}free(l){if(this._pinned.has(l))return;let d=this._blocks.get(l);if(!d)return;this._allocator.free(d),this._blocks.delete(l),this._cooldown.delete(l)}compact(){let l=new Map;for(let[m,S]of Array.from(this._blocks))l.set(m,S.offset);this._allocator.defrag(0);let d=[];for(let[m,S]of Array.from(this._blocks)){let y=l.get(m);if(y!==S.offset)d.push({file:m,oldOffset:y,newOffset:S.offset,count:S.size})}return d}getResidentBlocks(){let l=[];for(let[d,m]of Array.from(this._blocks))l.push({file:d,offset:m.offset,count:m.size});return l}scheduleEviction(l){if(this._pinned.has(l)||!this._blocks.has(l))return;this._cooldown.set(l,this._cooldownFrames)}cancelEviction(l){this._cooldown.delete(l)}tick(){if(this._cooldown.size===0)return[];let l=[];for(let[d,m]of Array.from(this._cooldown))if(m<=1)l.push(d);else this._cooldown.set(d,m-1);for(let d of l)this._evict(d);return l}dispose(){this._blocks.clear(),this._cooldown.clear(),this._pinned.clear()}_evictAllCooled(){let l=Array.from(this._cooldown.keys());for(let d of l)this._evict(d)}_evict(l){let d=this._blocks.get(l);if(d)this._allocator.free(d),this._blocks.delete(l);this._cooldown.delete(l),this._onEvict(l)}}var ps="gaussianSplattingDepthPixelShader",Vs=`precision highp float;varying vec2 vPosition;varying vec4 vColor;
#ifdef DEPTH_RENDER
varying float vDepthMetric;
#endif
void main(void) {float A=-dot(vPosition,vPosition);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
float alpha=min(1.0,exp(A)*vColor.a);if (A<-4.)
discard;
#else
if (A<-vColor.a)
discard;
#endif
#ifdef DEPTH_RENDER
float opacity=1.0;
#ifdef ALPHA_BLENDED_DEPTH
opacity=alpha;
#endif
gl_FragColor=vec4(vDepthMetric,0.0,0.0,opacity);
#endif
}`;if(!i.ShadersStore[ps])i.ShadersStore[ps]=Vs;var _s="gaussianSplattingDepthVertexShader",Hs=`#include<__decl__gaussianSplattingVertex>
uniform vec2 invViewport;uniform vec2 dataTextureSize;uniform vec2 focal;uniform float kernelSize;uniform float minPixelSize;uniform float alpha;uniform sampler2D covariancesATexture;uniform sampler2D covariancesBTexture;uniform sampler2D centersTexture;uniform sampler2D colorsTexture;
#if IS_COMPOUND
uniform mat4 partWorld[MAX_PART_COUNT];uniform float partVisibility[MAX_PART_COUNT];uniform sampler2D partIndicesTexture;
#endif
varying vec2 vPosition;varying vec4 vColor;
#include<gaussianSplatting>
#ifdef DEPTH_RENDER
uniform vec2 depthValues;varying float vDepthMetric;
#endif
void main(void) {float splatIndex=getSplatIndex(int(position.z+0.5));Splat splat=readSplat(splatIndex);vec3 covA=splat.covA.xyz;vec3 covB=vec3(splat.covA.w,splat.covB.xy);
#if IS_COMPOUND
mat4 splatWorld=getPartWorld(splat.partIndex);
#else
mat4 splatWorld=world;
#endif
vec4 worldPosGS=splatWorld*vec4(splat.center.xyz,1.0);vPosition=position.xy;vColor=splat.color;vColor.w*=alpha;
#if IS_COMPOUND
vColor.w*=partVisibility[splat.partIndex];
#endif
gl_Position=gaussianSplatting(position.xy,worldPosGS.xyz,vec2(1.,1.),covA,covB,splatWorld,view,projection);
#ifdef DEPTH_RENDER
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetric=((-gl_Position.z+depthValues.x)/(depthValues.y));
#else
vDepthMetric=((gl_Position.z+depthValues.x)/(depthValues.y));
#endif
#endif
}`;if(!i.ShadersStore[_s])i.ShadersStore[_s]=Hs;var Zs=[ua,Rt,cr,rc,ha];for(let l of Zs)if(!i.IncludesShadersStore[l.name])i.IncludesShadersStore[l.name]=l.shader;var ms="gaussianSplattingDepthPixelShader",Xs=`#include<gaussianSplattingFragmentDeclaration>
varying vPosition: vec2f;varying vColor: vec4f;
#ifdef DEPTH_RENDER
varying vDepthMetric: f32;
#endif
fn checkDiscard(inPosition: vec2f,inColor: vec4f)->vec4f {var A : f32=-dot(inPosition,inPosition);var alpha : f32=min(1.0,exp(A)*inColor.a);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
if (A<-4.) {discard;}
#else
if (A<-inColor.a) {discard;}
#endif
#ifdef DEPTH_RENDER
var opacity : f32=1.0;
#ifdef ALPHA_BLENDED_DEPTH
opacity=alpha;
#endif
return vec4f(fragmentInputs.vDepthMetric,0.0,0.0,opacity);
#else
return vec4f(inColor.rgb,alpha);
#endif
}
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=checkDiscard(fragmentInputs.vPosition,fragmentInputs.vColor);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
var alpha : f32=fragmentOutputs.color.a;
#endif
}
`;if(!i.ShadersStoreWGSL[ms])i.ShadersStoreWGSL[ms]=Xs;var Ys=[qe,et,ic];for(let l of Ys)if(!i.IncludesShadersStoreWGSL[l.name])i.IncludesShadersStoreWGSL[l.name]=l.shader;var gs="gaussianSplattingDepthVertexShader",$s=`#include<sceneUboDeclaration>
#include<meshUboDeclaration>
attribute splatIndex0: vec4f;attribute splatIndex1: vec4f;attribute splatIndex2: vec4f;attribute splatIndex3: vec4f;attribute position: vec3f;uniform invViewport: vec2f;uniform dataTextureSize: vec2f;uniform focal: vec2f;uniform kernelSize: f32;uniform minPixelSize: f32;uniform alpha: f32;var covariancesATexture: texture_2d<f32>;var covariancesBTexture: texture_2d<f32>;var centersTexture: texture_2d<f32>;var colorsTexture: texture_2d<f32>;
#if IS_COMPOUND
uniform partWorld: array<mat4x4<f32>,MAX_PART_COUNT>;uniform partVisibility: array<f32,MAX_PART_COUNT>;var partIndicesTexture: texture_2d<f32>;
#endif
varying vPosition: vec2f;varying vColor: vec4f;
#ifdef DEPTH_RENDER
uniform depthValues: vec2f;varying vDepthMetric: f32;
#endif
#include<gaussianSplatting>
@vertex
fn main(input : VertexInputs)->FragmentInputs {let splatIndex: f32=getSplatIndex(i32(vertexInputs.position.z+0.5),vertexInputs.splatIndex0,vertexInputs.splatIndex1,vertexInputs.splatIndex2,vertexInputs.splatIndex3);var splat: Splat=readSplat(splatIndex,uniforms.dataTextureSize);var covA: vec3f=splat.covA.xyz;var covB: vec3f=vec3f(splat.covA.w,splat.covB.xy);
#if IS_COMPOUND
let splatWorld: mat4x4f=getPartWorld(splat.partIndex);
#else
let splatWorld: mat4x4f=mesh.world;
#endif
let worldPos: vec4f=splatWorld*vec4f(splat.center.xyz,1.0);vertexOutputs.vPosition=vertexInputs.position.xy;vertexOutputs.vColor=splat.color;vertexOutputs.vColor.w*=uniforms.alpha;
#if IS_COMPOUND
vertexOutputs.vColor.w*=uniforms.partVisibility[splat.partIndex];
#endif
vertexOutputs.position=gaussianSplatting(vertexInputs.position.xy,worldPos.xyz,vec2f(1.0,1.0),covA,covB,splatWorld,scene.view,scene.projection,uniforms.focal,uniforms.invViewport,uniforms.kernelSize,uniforms.minPixelSize);
#ifdef DEPTH_RENDER
#ifdef USE_REVERSE_DEPTHBUFFER
vertexOutputs.vDepthMetric=((-vertexOutputs.position.z+uniforms.depthValues.x)/(uniforms.depthValues.y));
#else
vertexOutputs.vDepthMetric=((vertexOutputs.position.z+uniforms.depthValues.x)/(uniforms.depthValues.y));
#endif
#endif
}`;if(!i.ShadersStoreWGSL[gs])i.ShadersStoreWGSL[gs]=$s;var Qs=[Tt,$i,Ya,ca];for(let l of Qs)if(!i.IncludesShadersStoreWGSL[l.name])i.IncludesShadersStoreWGSL[l.name]=l.shader;Lm();function xs(l,d,m,S,y){if(!Number.isSafeInteger(S)||S<0||!Number.isSafeInteger(y)||y<S)throw RangeError("Invalid residency page ID range.");let M=new Map,b=new Set,w=[],D=new Set;for(let T of l){if(D.has(T))continue;D.add(T);let A=T.file;if(!Number.isSafeInteger(A)||A<0||A>=S){if(!b.has(A))b.add(A),w.push(A);continue}if(m.has(A))continue;let E=d.get(A);if(E===void 0)continue;if(!Number.isSafeInteger(E)||E<0||!Number.isSafeInteger(T.offset)||T.offset<0||!Number.isSafeInteger(T.count)||T.count<0||T.offset+T.count>E){if(!b.has(A))b.add(A),w.push(A);continue}if(T.count===0)continue;let O=M.get(A);if(!O)O=[],M.set(A,O);O.push(T)}let R=[];for(let[T,A]of M){if(b.has(T))continue;A.sort((O,F)=>O.offset-F.offset||O.count-F.count);let E;for(let O of A)if(E&&O.offset<E.source.offset+E.source.count)E.source={file:T,offset:E.source.offset,count:Math.max(E.source.offset+E.source.count,O.offset+O.count)-E.source.offset},E.entries.push(O);else{let F=y+R.length;if(!Number.isSafeInteger(F))throw RangeError("Residency page ID overflow.");E={id:F,source:{file:T,offset:O.offset,count:O.count},entries:[O]},R.push(E)}}return{pages:R,invalidFiles:w}}var dt=0.1,Te=new WeakMap,Ee=new WeakMap,ft=null,Ks=Math.tan(22.5*Math.PI/180),Js=-2,Ce=-1,ei=32,ti=52,Ae=4,si=5,ii=32,ri=512,ni=256,pt=new a,oi=new e,li=new e,vs=new e,ui=new e(0,0,1),bs=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],ys=bs.length*2,Oe=[new x(1,0.2,0.2,1),new x(1,0.6,0.1,1),new x(1,1,0.2,1),new x(0.3,1,0.3,1),new x(0.2,1,1,1),new x(0.4,0.5,1,1),new x(0.9,0.4,1,1),new x(1,1,1,1)];class se extends ns{static IsLODMetadata(l){if(typeof l!=="object"||l===null)return!1;let d=l;return typeof d.lodLevels==="number"&&Array.isArray(d.filenames)&&typeof d.tree==="object"&&d.tree!==null}constructor(l,d,m,S,y={}){let M=se._NormalizeResidentLimit(y.maxResidentSplats??0,"maxResidentSplats",!0),b=se._NormalizeResidentLimit(y.memoryBudgetMb??0,"memoryBudgetMb",!1);if(y.rangePack&&!y.rangeResidency)throw Error("GaussianSplattingStream: rangePack requires rangeResidency.");super(l,null,S,!1);this._leafNodes=[],this._lod0SplatCount=Object.freeze({status:"pending"}),this._lodBaseDistance=5,this._lodMultiplier=3,this._lodBehindPenalty=1,this._lodRangeMin=0,this._maxDecodesPerFrame=1,this._lodCooldownFrames=10,this._lodUpdateInterval=4,this._lodUpdateDistance=0.5,this._maxDetailLod=0,this._lodPixelThreshold=1,this._hostBudgetAllocation=null,this._frustumCulling=!0,this._frustumPlanes=[new ai(0,0,0,0),new ai(0,0,0,0),new ai(0,0,0,0),new ai(0,0,0,0),new ai(0,0,0,0),new ai(0,0,0,0)],this._cullCameraViewProj=new a,this._cullViewProj=new a,this._frustumScratch=[],this._workBuffer=null,this._streamShDegree=0,this._shTextureCount=0,this._needsRotationScale=!1,this._useGpuPositionReadback=!1,this._readbackCandidate=!1,this._readbackProbed=!1,this._residency=null,this._fileCounts=new Map,this._fileMeta=new Map,this._residencyPages=new Map,this._splitPacks=new Map,this._nextPageId=0,this._rangeSourcePack=null,this._activeRangeSource=null,this._rangeSourcePackLoads=0,this._rangeSourcePackReuses=0,this._rangeSplitPackLoads=0,this._baseFileIds=new Set,this._decodedFiles=new Set,this._loadingFiles=new Set,this._decodeQueue=[],this._fileRefs=new Map,this._cancelledDecodes=new Set,this._evictionEnabled=!1,this._residentBudget=0,this._minimumResidentSplats=0,this._maxResidentSplats=0,this._memoryBudgetMb=0,this._evictionCooldownFrames=100,this._decodeGate=Promise.resolve(),this._relayoutOldOffsets=new Map,this._relayoutSrcIndex=null,this._environmentRange=null,this._environmentFiles=null,this._antialiasingMaterial=null,this._antialiasedFiles=new Set,this._activeFileIds=new Set,this._materialObserver=null,this._materialObserverTarget=null,this._partCountObserver=null,this._staticPartState=0,this._partCountUnsub=null,this._lodObserver=null,this._baseLayerReady=!1,this._metadataReady=!1,this._framesSinceLodUpdate=0,this._lastLodCamPositions=[],this._lastLodSignature="",this._forceLodUpdate=!1,this._boundsMin=new e(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),this._boundsMax=new e(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),this._debugDisplay=!1,this._debugLodSource="optimal",this._debugMesh=null,this._debugObserver=null,this._debugColorData=null,this._debugSignature=0,this._disposed=!1,this._hostCompound=null,this._host=null,this._positionBase=0,this._unsubBeforeRebuild=null,this._unsubAfterRebuild=null,this._hostUnsubRemove=null,this._hostUnsubDispose=null,this._partReleasedByHost=!1,this._positionSnapshot=null,this._partReadyPromise=null,this._partReadyResolve=null,this._partReadyReject=null,this._partReadySettled=!1,this._metadata=y.rangeResidency?se._CloneLodMetadata(d):d,this._nextPageId=d.filenames.length,this._rootUrl=m,this._streamOptions=y,this._hostCompound=y.hostCompound??null,this._decodeSh=y.decodeSh??!0,this._needsRotationScale=y.needsRotationScale??!1;let w=Math.max(0,d.lodLevels-1);if(this._lodRangeMax=w,y.lodBaseDistance!==void 0)this._lodBaseDistance=Math.max(0.1,y.lodBaseDistance);if(y.lodMultiplier!==void 0)this._lodMultiplier=Math.max(1.2,y.lodMultiplier);if(y.lodBehindPenalty!==void 0)this._lodBehindPenalty=Math.max(1,y.lodBehindPenalty);if(y.lodRangeMin!==void 0)this._lodRangeMin=Math.max(0,Math.min(y.lodRangeMin,w));if(y.lodRangeMax!==void 0)this._lodRangeMax=Math.max(this._lodRangeMin,Math.min(y.lodRangeMax,w));if(y.maxDecodesPerFrame!==void 0)this._maxDecodesPerFrame=Math.max(1,y.maxDecodesPerFrame);if(y.lodCooldownFrames!==void 0)this._lodCooldownFrames=Math.max(0,y.lodCooldownFrames);if(y.lodUpdateInterval!==void 0)this._lodUpdateInterval=Math.max(1,y.lodUpdateInterval);if(y.lodUpdateDistance!==void 0)this._lodUpdateDistance=Math.max(0,y.lodUpdateDistance);if(y.maxDetailLod!==void 0)this._maxDetailLod=Math.max(0,Math.floor(y.maxDetailLod));if(this._splatBudget=this._resolveSplatBudget(y.splatBudget),y.frustumCulling!==void 0)this._frustumCulling=y.frustumCulling;if(y.debugLodSource)this._debugLodSource=y.debugLodSource;if(y.evictionCooldownFrames!==void 0)this._evictionCooldownFrames=Math.max(0,Math.floor(y.evictionCooldownFrames));if(this._maxResidentSplats=M,this._memoryBudgetMb=b,this._downloadManager=new ut({maxConcurrent:y.maxConcurrentDownloads,maxRetries:y.maxDownloadRetries}),!this._hostCompound)this.scaling.y*=-1,this.rotation.x=-Math.PI/2;else{this.setEnabled(!1),this.isPickable=!1,this.doNotSerialize=!0,this._partReadyPromise=new Promise((R,T)=>{this._partReadyResolve=R,this._partReadyReject=T}),this._partReadyPromise.catch(()=>{});let D=this._hostCompound.onDisposeObservable.add(()=>{if(!this._disposed)this._partReleasedByHost=!0,this.dispose()});this._hostUnsubDispose=()=>this._hostCompound.onDisposeObservable.remove(D)}if(this._collectLodEntries(this._metadata.tree),y.debugDisplay)this.debugDisplay=!0;this._streamAllAsync().then(()=>{let D=this._partReadySettled;if(this._rejectPartReady("GaussianSplattingStream: stream produced no splats."),!D&&this._hostCompound&&!this._disposed)this._disposeAndReclaim()},(D)=>{if(this._lod0SplatCount=Object.freeze({status:"unavailable"}),c.Error("GaussianSplattingStream: streaming failed: "+(D?.message??D)),this._rejectPartReady("GaussianSplattingStream: streaming failed: "+(D?.message??D)),!this._disposed)this._disposeAndReclaim()})}getClassName(){return"GaussianSplattingStream"}isReady(l=!1){if(this._hostCompound)return!0;return super.isReady(l)}get streamingPartProxy(){return this._host?.proxy??null}async whenPartReadyAsync(){await(this._partReadyPromise??Promise.resolve())}_resolvePartReady(){if(this._partReadySettled)return;this._partReadySettled=!0,this._partReadyResolve?.()}_rejectPartReady(l){if(this._partReadySettled)return;this._partReadySettled=!0,this._partReadyReject?.(Error(l))}async whenSettledAsync(l=3){if(this._disposed)return;this._forceLodUpdate=!0;let d=Math.max(1,l),m=this._scene,S=0,y=()=>{if(this._isLoadingIdle()&&this._sinkIsDepthSortSettled)return++S>=d;return S=0,!1};if(m.getEngine().activeRenderLoops.length>0){await new Promise((w)=>{let D=null;D=m.onAfterRenderObservable.add(()=>{if(this._disposed||y()){if(D)m.onAfterRenderObservable.remove(D),D=null;w()}})});return}let M=m.getEngine(),b=globalThis.requestAnimationFrame;while(!this._disposed){if(M.beginFrame(),m.render(),M.endFrame(),y())return;await new Promise((w)=>{if(typeof b==="function")b(()=>w());else setTimeout(w,16)})}}_isLoadingIdle(){return this._baseLayerReady&&this._metadataReady&&this._decodeQueue.length===0&&this._loadingFiles.size===0&&this._downloadManager.isIdle}get maxDetailLod(){return this._maxDetailLod}set maxDetailLod(l){let d=Math.max(0,Math.floor(l));if(this._maxDetailLod===d)return;this._maxDetailLod=d,this._forceLodUpdate=!0}get splatBudget(){return this._splatBudget}set splatBudget(l){let d=l>0?Math.floor(l):0;if(d===this._splatBudget)return;this._splatBudget=d,this._forceLodUpdate=!0}get effectiveSplatBudget(){return this._effectiveSplatBudget()}get residentSplatBudget(){return this._residentBudget}get minimumResidentSplats(){return this._minimumResidentSplats}get lod0SplatCount(){return this._lod0SplatCount}getSourceRange(l){return this._residencyPages.get(l)??null}isSplitPage(l){return this._splitPacks.has(l)}cancelRangeLoads(l,d=[]){let m=new Set;for(let S of l){let y=this._residencyPages.get(S);if(!y||!this._loadingFiles.has(S))continue;if(this._cancelledDecodes.add(S),this._splitPacks.has(S))this._downloadManager.cancelGroup(S);else m.add(y.file)}if(m.size===0)return;for(let S of d)m.delete(S);for(let S of this._loadingFiles){if(this._cancelledDecodes.has(S)||this._splitPacks.has(S))continue;let y=this._residencyPages.get(S);if(y)m.delete(y.file)}for(let S of m)this._downloadManager.cancelGroup(S)}get rangeResidencyStats(){return{enabled:this._streamOptions.rangeResidency===!0,pages:this._residencyPages.size,sourcePackLoads:this._rangeSourcePackLoads,sourcePackReuses:this._rangeSourcePackReuses,splitPackLoads:this._rangeSplitPackLoads,cachedSourceSplats:this._rangeSourcePack?.pack.splatCount??0}}_resolveSplatBudget(l){if(l===void 0)return 0;if(l==="auto")return this._computeDefaultSplatBudget();return l>0?Math.floor(l):0}_computeDefaultSplatBudget(){if(!this._scene.getEngine().hostInformation?.isMobile)return 2500000;if(typeof navigator<"u"&&navigator.userAgent&&/iPad|iPhone|iPod/.test(navigator.userAgent))return 1500000;return 1e6}_effectiveSplatBudget(){if(this._hostBudgetAllocation!==null){let l=Math.max(1,this._hostBudgetAllocation);return this._residentBudget>0?Math.min(l,this._residentBudget):l}if(this._splatBudget<=0)return 0;return this._residentBudget>0?Math.min(this._splatBudget,this._residentBudget):this._splatBudget}_splatBudgetEnabled(){return this._effectiveSplatBudget()>0}getBudgetDemand(){if(!this._baseLayerReady)return 0;let l=this._environmentSplatCount();for(let d of this._leafNodes){let m=d.optimalLod??d.baseLod;l+=this._countAtLevel(d,this._cappedLevelForNode(d,m))}return l}setBudgetAllocation(l){if(l===null){if(this._hostBudgetAllocation!==null)this._hostBudgetAllocation=null,this._forceLodUpdate=!0;return}let d=this._hostBudgetAllocation;if(this._hostBudgetAllocation=l,d===null||l!==d)this._forceLodUpdate=!0}get maxLodLevel(){return Math.max(0,this._metadata.lodLevels-1)}get frustumCulling(){return this._frustumCulling}set frustumCulling(l){if(this._frustumCulling===l)return;this._frustumCulling=l,this._forceLodUpdate=!0}get debugDisplay(){return this._debugDisplay}set debugDisplay(l){if(this._debugDisplay===l)return;if(this._debugDisplay=l,l)this._refreshDebugDisplay();else this._clearDebugDisplay()}get debugLodSource(){return this._debugLodSource}set debugLodSource(l){if(this._debugLodSource===l)return;if(this._debugLodSource=l,this._debugDisplay)this._refreshDebugDisplay()}dispose(l){if(this._disposed)return;if(this._disposed=!0,this._releaseAntialiasing(),this._rejectPartReady("GaussianSplattingStream: disposed before the part was ready."),this._unsubBeforeRebuild?.(),this._unsubAfterRebuild?.(),this._unsubBeforeRebuild=null,this._unsubAfterRebuild=null,this._hostUnsubRemove?.(),this._hostUnsubDispose?.(),this._hostUnsubRemove=null,this._hostUnsubDispose=null,this._hostCompound&&!this._hostCompound.isDisposed())this._hostCompound.unregisterLodBudgetParticipant(this);if(this._host&&this._hostCompound&&!this._partReleasedByHost&&!this._hostCompound.isDisposed())this._hostCompound.removePart(this._host.partIndex);if(this._host=null,this._lodObserver)this._scene.onBeforeRenderObservable.remove(this._lodObserver),this._lodObserver=null;this._clearDebugDisplay(),this._downloadManager.dispose(),this._disposeRangeSourcePack(),this._splitPacks.clear(),this._residencyPages.clear(),this._residency?.dispose(),this._residency=null,this._workBuffer?.dispose(),this._workBuffer=null,super.dispose(l)}_updateAntialiasing(){if(this._disposed)return;let l=this._hostCompound??this;if(!this._materialObserver&&l.onMaterialChangedObservable)this._materialObserverTarget=l,this._materialObserver=l.onMaterialChangedObservable.add(()=>{this._releaseAntialiasingVote(),this._updateAntialiasing()});if(this._hostCompound&&!this._partCountObserver&&this._hostCompound.onPartCountChangedObservable){let b=this._hostCompound,w=b.onPartCountChangedObservable.add(()=>this._updateAntialiasing());this._partCountObserver=w,this._partCountUnsub=()=>b.onPartCountChangedObservable.remove(w)}this._staticPartState=this._scanVisibleStaticParts();let d=(this._staticPartState&4)!==0,m=(this._staticPartState&1)!==0,S=(this._staticPartState&2)!==0;for(let b of this._activeFileIds){if(d)break;if(this._antialiasedFiles.has(b))S=!0;else m=!0}let y=l.material;if(!y||!("kernelSize"in y)||!("compensation"in y)||!S&&!m){this._releaseAntialiasingVote();return}if(this._antialiasingMaterial&&this._antialiasingMaterial!==y)this._releaseAntialiasingVote();let M=Te.get(y);if(!M)M={votes:new Map,kernel:null,kernelSet:0,compensation:null,compensationSet:!1},Te.set(y,M);M.votes.set(this,{antialiased:S,plain:m,mixedAsAntialiased:this._streamOptions.mixedAntialiasing==="antialiased"}),this._antialiasingMaterial=y,se._EvaluateAntialiasing(y,M)}_reserveHostedPart(l,d){let m=this._hostCompound;ft=m;try{return m.reserveStreamingPart(l,d,this.name+"_part",this._shTextureCount,this._streamShDegree,this._needsRotationScale)}finally{ft=null}}_registerHostedPart(){if(!this._hostCompound)return;let l=Ee.get(this._hostCompound);if(!l)l=[],Ee.set(this._hostCompound,l);if(l.indexOf(this)===-1)l.push(this)}_scanVisibleStaticParts(){let l=this._hostCompound;if(!l||typeof l.getPartVisibility!=="function")return 0;let d=Ee.get(l),m=ft===l?l.partCount-1:l.partCount,S=0;if(this._host&&this._host.partIndex<m&&!(l.getPartVisibility(this._host.partIndex)>0))S|=4;for(let y=0;y<m;y++){let M=!1;if(d){for(let b=0;b<d.length;b++)if(d[b]._host?.partIndex===y){M=!0;break}}if(!M&&l.getPartVisibility(y)>0)S|=l.getPartAntialiased(y)?2:1}return S}_markAntialiased(l){this._antialiasedFiles.add(l),this._updateAntialiasing()}_unmarkAntialiased(l){if(this._antialiasedFiles.delete(l))this._updateAntialiasing()}_releaseAntialiasing(){if(this._materialObserver)this._materialObserverTarget?.onMaterialChangedObservable.remove(this._materialObserver);if(this._materialObserver=null,this._materialObserverTarget=null,this._partCountUnsub?.(),this._partCountUnsub=null,this._partCountObserver=null,this._hostCompound){let l=Ee.get(this._hostCompound),d=l?l.indexOf(this):-1;if(l&&d!==-1)l.splice(d,1)}this._antialiasedFiles.clear(),this._releaseAntialiasingVote()}_releaseAntialiasingVote(){let l=this._antialiasingMaterial;this._antialiasingMaterial=null;let d=l&&Te.get(l);if(!l||!d)return;if(d.votes.delete(this),se._EvaluateAntialiasing(l,d),d.votes.size===0)Te.delete(l)}static _EvaluateAntialiasing(l,d){let m=!1,S=!1,y=!1;for(let D of d.votes.values())m||(m=D.antialiased),S||(S=D.plain),y||(y=D.mixedAsAntialiased);let M=m&&(!S||y)?1:m&&S?2:0,b=M===1?dt:M===2&&(l.kernelSize===dt&&!(d.kernel!==null&&d.kernelSet===dt)||d.kernel!==null&&d.kernelSet===it.KernelSize)?it.KernelSize:null,w=M===1?!0:M===2?!1:null;if(d.kernel!==null&&d.kernelSet!==b){if(l.kernelSize===d.kernelSet)l.kernelSize=d.kernel;d.kernel=null}if(d.compensation!==null&&d.compensationSet!==w){if(l.compensation===d.compensationSet)l.compensation=d.compensation;d.compensation=null}if(b!==null&&d.kernel===null&&l.kernelSize!==b)d.kernel=l.kernelSize,d.kernelSet=b,l.kernelSize=b;if(w!==null&&d.compensation===null&&l.compensation!==w)d.compensation=l.compensation,d.compensationSet=w,l.compensation=w}_disposeAndReclaim(){let l=this._hostCompound,d=!!this._host&&!this._partReleasedByHost;if(this.dispose(),d&&l&&!l.isDisposed())l.compactAtlas()}_getEffectiveWorldMatrix(l){if(this._host)return this._host.proxy.computeWorldMatrix(l);return this.computeWorldMatrix(l)}_getActiveLodCameras(){return((this._scene.activeCameras?.length)?this._scene.activeCameras:this._scene.activeCamera?[this._scene.activeCamera]:[]).filter((d)=>!!d)}evaluateOptimalLods(l=null){let d=l?[l]:this._getActiveLodCameras();if(d.length===0||this._leafNodes.length===0)return;let m=Math.max(0,this._metadata.lodLevels-1),S=this._lodBaseDistance,y=this._lodMultiplier,M=this._lodBehindPenalty,b=this._lodRangeMin,w=this._lodRangeMax,D=this._splatBudgetEnabled(),R=this._scene.getEngine().getRenderHeight()||1,T=this._scene.getEngine();this._getEffectiveWorldMatrix(!1).invertToRef(pt);let A=d.map((E)=>{let O=T.getAspectRatio(E)||1,F=Math.tan(E.fov*0.5);if(E.fovMode===X.FOVMODE_HORIZONTAL_FIXED)F/=O;let V=F*O,H=Math.min(F,V)/Ks,G=R*(E.viewport?E.viewport.height:1),z=e.TransformCoordinatesToRef(E.globalPosition,pt,oi),N={px:z.x,py:z.y,pz:z.z,fwx:0,fwy:0,fwz:0,fovScale:H,tanHalfV:F,pixelHeight:G};if(M>1){E.getDirectionToRef(ui,vs);let k=e.TransformNormalToRef(vs,pt,li);k.normalize(),N.fwx=k.x,N.fwy=k.y,N.fwz=k.z}return N});for(let E of this._leafNodes){let O=E.bound.min,F=E.bound.max,V=(O[0]+F[0])*0.5,H=(O[1]+F[1])*0.5,G=(O[2]+F[2])*0.5,z=F[0]-O[0],N=F[1]-O[1],k=F[2]-O[2],W=0.5*Math.sqrt(z*z+N*N+k*k),q=Number.POSITIVE_INFINITY,Q=0;for(let Y of A){let K=Y.px<O[0]?O[0]:Y.px>F[0]?F[0]:Y.px,J=Y.py<O[1]?O[1]:Y.py>F[1]?F[1]:Y.py,Z=Y.pz<O[2]?O[2]:Y.pz>F[2]?F[2]:Y.pz,ie=K-Y.px,ee=J-Y.py,re=Z-Y.pz,j=Math.sqrt(ie*ie+ee*ee+re*re),te=j;if(M>1&&j>0.01){let le=(Y.fwx*ie+Y.fwy*ee+Y.fwz*re)/j;if(le<0)te=j*(1+-le*(M-1))}let ne=te*Y.fovScale,oe;if(m===0||ne<S)oe=0;else{oe=m;while(oe>1&&ne<S*Math.pow(y,oe-1))oe--}if(oe<q)q=oe;if(D){let le=V-Y.px,ue=H-Y.py,ae=G-Y.pz,ce=Math.sqrt(le*le+ue*ue+ae*ae),me=W*Y.pixelHeight/(Math.max(ce,0.0001)*Y.tanHalfV);if(me>Q)Q=me}}if(q<b)q=b;else if(q>w)q=w;if(this._frustumCulling&&E.inFrustum===!1)q=w;if(E.optimalLod=q,D)E.pixelSize=Q}}_displayedLodLevel(l){if(this._debugLodSource==="optimal")return l.optimalLod??l.activeLod??0;return l.activeLod??0}_refreshDebugDisplay(){if(this._debugLodSource==="optimal")this.evaluateOptimalLods();this._buildDebugMesh();let l=this._debugDisplay;if(l&&!this._debugObserver)this._debugObserver=this._scene.onBeforeRenderObservable.add(()=>this._onDebugFrame());else if(!l&&this._debugObserver)this._scene.onBeforeRenderObservable.remove(this._debugObserver),this._debugObserver=null}_onDebugFrame(){if(this._debugLodSource==="optimal")this.evaluateOptimalLods();if(this._computeDebugSignature()!==this._debugSignature)this._updateDebugColors()}_buildDebugMesh(){if(this._debugMesh)this._debugMesh.dispose(),this._debugMesh=null;this._debugColorData=null;let l=[],d=[];for(let S of this._leafNodes){let y=Oe[this._displayedLodLevel(S)%Oe.length],M=S.bound.min,b=S.bound.max,w=[new e(M[0],M[1],M[2]),new e(b[0],M[1],M[2]),new e(b[0],b[1],M[2]),new e(M[0],b[1],M[2]),new e(M[0],M[1],b[2]),new e(b[0],M[1],b[2]),new e(b[0],b[1],b[2]),new e(M[0],b[1],b[2])];for(let D of bs)l.push([w[D[0]],w[D[1]]]),d.push([y,y])}if(this._debugSignature=this._computeDebugSignature(),l.length===0)return;let m=xn(this.name+"_lodDebug",{lines:l,colors:d,updatable:!0,useVertexAlpha:!1},this._scene);m.parent=this,m.isPickable=!1,m.doNotSerialize=!0,m.reservedDataStore={hidden:!0},this._debugMesh=m,this._debugColorData=new Float32Array(this._leafNodes.length*ys*4)}_updateDebugColors(){if(!this._debugMesh||!this._debugColorData)return;let l=this._debugColorData,d=0;for(let m of this._leafNodes){let S=Oe[this._displayedLodLevel(m)%Oe.length];for(let y=0;y<ys;y++)l[d++]=S.r,l[d++]=S.g,l[d++]=S.b,l[d++]=S.a}this._debugMesh.updateVerticesData(n.ColorKind,l),this._debugSignature=this._computeDebugSignature()}_computeDebugSignature(){let l=0;for(let d of this._leafNodes)l=l*31+this._displayedLodLevel(d)|0;return l}_clearDebugDisplay(){if(this._debugObserver)this._scene.onBeforeRenderObservable.remove(this._debugObserver),this._debugObserver=null;if(this._debugMesh)this._debugMesh.dispose(),this._debugMesh=null;this._debugColorData=null,this._debugSignature=0}_collectLodEntries(l){if(l.children){for(let E of l.children)this._collectLodEntries(E);return}if(!l.lods)return;let d=l.bound?.min,m=l.bound?.max;if(!d||!m||d.length<3||m.length<3||!d.every((E)=>Number.isFinite(E))||!m.every((E)=>Number.isFinite(E)))return;let S=m[0]-d[0],y=m[1]-d[1],M=m[2]-d[2],b=Math.sqrt(S*S+y*y+M*M);if(!Number.isFinite(b)||b<=0)return;let w=Math.floor(Number(this._metadata.lodLevels)),D=Number.isFinite(w)&&w>0?w-1:0,R=[];for(let E of Object.keys(l.lods)){let O=Number(E),F=l.lods[E],V=F?Math.floor(Number(F.count)):NaN;if(Number.isInteger(O)&&String(O)===E&&O>=0&&O<=D&&F&&Number.isFinite(V)&&V>0){if(this._streamOptions.rangeResidency&&(!Number.isSafeInteger(F.file)||F.file<0||F.file>=this._metadata.filenames.length)){c.Warn(`GaussianSplattingStream: invalid LOD file index ${F.file}; skipping level ${O}.`);continue}F.count=V,R.push(O)}}if(R.length===0)return;R.sort((E,O)=>E-O);let T=[],A=1/0;for(let E of R){let O=l.lods[String(E)].count;if(O<=A)T.push(E),A=O}l.availableLevels=T,l.baseLod=T[T.length-1],l.activeLod=void 0,l.lodCooldown=0,l.inFrustum=!0,l.cullBounds=new jt(e.FromArray(d),e.FromArray(m)),this._leafNodes.push(l)}async _streamAllAsync(){let l=this._collectAllFileIds(),d=this._collectBaseFileIds();this._baseFileIds.clear();for(let D of d)this._baseFileIds.add(D);if(this._leafNodes.length>0&&d.length===0)throw Error("GaussianSplattingStream: no valid coarse source files were referenced.");let m=l.length>ii&&d.length<l.length;if(m&&this._decodeSh)this._streamShDegree=Ae,this._shTextureCount=si;let S=m?d:l,y=await this._gatherCountsAsync(S);if(this._disposed)return;for(let D of d){let R=this._fileCounts.get(D);if(!this._fileMeta.has(D)||R===void 0||R<=0)throw Error(`GaussianSplattingStream: required coarse metadata for file ${D} is unavailable or invalid.`)}if(this._resolveMinimumResidentSplats(d,y),!m)this._resolveLod0SplatCount(),this._metadataReady=!0;let M=null;if(!m){M=1+y;for(let D of l){let R=this._fileCounts.get(D);if(R!==void 0&&R>0)M=se._SafeAddCounts(M,R,"stream capacity")}}if(this._minimumResidentSplats<=1)throw Error("GaussianSplattingStream: stream produced no splats.");let b=0;for(let D of d)b=Math.max(b,this._fileCounts.get(D));let w=this._resolveResidentBudget(M,b);if(this._evictionEnabled=m||M!==null&&w<M,this._residency=new ht(w,this._evictionCooldownFrames,(D)=>this._onFileEvicted(D)),this._residency.pin(Js,1),y>0){let D=this._residency.allocate(Ce,y);if(D!==null)this._environmentRange={offset:D,count:y};else c.Warn("GaussianSplattingStream: environment does not fit the memory budget; skipping it."),this._environmentFiles=null}if(this._hostCompound){let D=a.Compose(new e(1,-1,1),f.RotationYawPitchRoll(0,-Math.PI/2,0),e.ZeroReadOnly),R=this._reserveHostedPart(w,D);this._host=R,this._registerHostedPart(),this._positionBase=R.base,this._hostCompound.registerLodBudgetParticipant(this);let T=this._hostCompound,A=T.onPartRemovedObservable.add((V)=>{if(!this._disposed&&this._host&&V===this._host.partIndex)this._partReleasedByHost=!0,this.dispose()});this._hostUnsubRemove=()=>T.onPartRemovedObservable.remove(A);let E=this._shTextureCount>0&&R.shMrtAtlas?{textureCount:this._shTextureCount,externalMrts:R.shMrtAtlas}:void 0,O=this._needsRotationScale&&R.rotMrtAtlas?{externalMrt:R.rotMrtAtlas}:void 0;this._workBuffer=new Re(this._scene,R.capacity,{mrt:R.mrtAtlas,width:R.atlasWidth,baseOffset:R.base},E,O),this._readbackCandidate=this._workBuffer.supportsAsyncCentersReadback,this._splatPositions=R.splatPositions,this._vertexCount=w;let F=this._workBuffer;this._unsubBeforeRebuild=R.onBeforeAtlasRebuild(()=>{F.backupRegion(),this._positionSnapshot=this._splatPositions?this._splatPositions.slice(this._positionBase*4,(this._positionBase+this._vertexCount)*4):null}),this._unsubAfterRebuild=R.onAfterAtlasRebuild(()=>{if(R.mrtAtlas)F.rebindAtlas(R.mrtAtlas);if(F.rebindShAtlas(R.shMrtAtlas),F.rebindRotAtlas(R.rotMrtAtlas),this._positionBase=R.base,F.setBaseOffset(R.base),F.restoreRegion(),this._splatPositions=R.splatPositions,this._positionSnapshot&&this._splatPositions)this._splatPositions.set(this._positionSnapshot,this._positionBase*4),this._positionSnapshot=null}),R.setActiveRanges([])}else{let D=this._shTextureCount>0?{textureCount:this._shTextureCount}:void 0,R=this._needsRotationScale?{}:void 0;this._workBuffer=new Re(this._scene,w,void 0,D,R),this._readbackCandidate=this._workBuffer.supportsAsyncCentersReadback;let T=new Float32Array(w*4),A=this._workBuffer.textures,E=D?this._workBuffer.shTextures:void 0,O=R?this._workBuffer.rotationTextures:void 0;this._setExternalWorkBuffer(A[0],A[1],A[2],A[3],T,w,E,this._streamShDegree,O),this.setSplatIndexRanges([]),this.setEnabled(!0)}if(this._host&&this._workBuffer){if(await this._waitForCanBackupAsync(this._workBuffer),this._disposed)return}if(this._environmentRange&&this._environmentFiles)await this._decodeEnvironmentAsync();this._environmentFiles=null;for(let D of d){if(this._disposed)return;if(!await this._decodeFileAsync(D))throw Error(`GaussianSplattingStream: required coarse file ${D} failed to decode.`)}if(this._disposed)return;for(let D of this._leafNodes)if(D.activeLod!==D.baseLod||D.activeFile===void 0)throw Error("GaussianSplattingStream: the complete coarse layer could not be activated.");if(this._baseLayerReady=!0,this._resolvePartReady(),m){let D=l.filter((R)=>!this._baseFileIds.has(R));if(await this._gatherCountsAsync(D,!1),this._resolveLod0SplatCount(),this._metadataReady=!0,this._disposed)return}if(!this._lodObserver)this._lodObserver=this._scene.onBeforeRenderObservable.add(()=>this._onLodFrame())}async _waitForCanBackupAsync(l){for(let d=0;d<600&&!this._disposed;d++){if(l.canBackup)return;await new Promise((m)=>this._scene.onBeforeRenderObservable.addOnce(()=>m()))}if(!this._disposed&&!l.canBackup)c.Warn("GaussianSplattingStream: backup/restore copy shaders did not compile in time; a grow/compaction before they are ready may drop streamed data.")}_resolveResidentBudget(l=null,d=0){let m=this._maxResidentSplats>0||this._memoryBudgetMb>0,S=this._maxResidentSplats>0?this._maxResidentSplats:Number.POSITIVE_INFINITY,y=this._bytesPerResidentSplat();if(this._memoryBudgetMb>0){let M=Math.floor(this._memoryBudgetMb*1024*1024/y);S=Math.min(S,M)}if(!m&&l!==null)S=l;else if(!m){let M=this._scene.getEngine().hostInformation?.isMobile?ni:ri,b=Math.floor(M*1024*1024/y),w=Math.max(0,Math.floor(d)),D=se._SafeAddCounts(this._minimumResidentSplats,w,"automatic resident capacity");S=Math.max(b,D)}else if(S<this._minimumResidentSplats)c.Warn(`GaussianSplattingStream: the requested initial residency (${S} splats) is below the complete coarse minimum (${this._minimumResidentSplats}); using the minimum.`);if(S=Math.max(this._minimumResidentSplats,Math.floor(S)),l!==null)S=Math.min(S,l);if(l!==null||this._minimumResidentSplats>0){let M=Math.floor(this._scene.getEngine().getCaps().maxTextureSize),b=M*M;if(!Number.isSafeInteger(b)||this._minimumResidentSplats>b)throw Error(`GaussianSplattingStream: minimum resident splat count ${this._minimumResidentSplats} exceeds the device texture capacity ${b}.`);if(S>b)S=b;if(S<this._minimumResidentSplats)throw Error(`GaussianSplattingStream: minimum resident splat count ${this._minimumResidentSplats} exceeds the device texture capacity ${b}.`)}if(!Number.isSafeInteger(S)||S<this._minimumResidentSplats||S<1)throw Error("GaussianSplattingStream: resolved resident capacity is invalid.");return this._residentBudget=S,S}_bytesPerResidentSplat(){let l=this._scene.getEngine().getCaps(),d=lt(l,0,!1),m=Math.max(ti,d)+(lt(l,this._shTextureCount,this._needsRotationScale)-d);return ei+m}_collectAllFileIds(){let l=new Set;for(let d of this._leafNodes)for(let m of d.availableLevels){let S=d.lods[String(m)];if(S)l.add(S.file)}return Array.from(l).sort((d,m)=>d-m)}_collectBaseFileIds(){let l=new Set;for(let d of this._leafNodes){let m=d.lods?.[String(d.baseLod)];if(m)l.add(m.file)}return Array.from(l).sort((d,m)=>d-m)}_resolveMinimumResidentSplats(l,d){let m=se._SafeAddCounts(1,Math.max(0,Math.floor(d)),"minimum resident splats");for(let S of l){let y=this._fileCounts.get(S);if(y===void 0||!Number.isSafeInteger(y)||y<=0)throw Error(`GaussianSplattingStream: required coarse metadata for file ${S} is unavailable or invalid.`);m=se._SafeAddCounts(m,y,"minimum resident splats")}this._minimumResidentSplats=m}_resolveLod0SplatCount(){let l=0,d=!1;for(let m of this._leafNodes){if(m.availableLevels?.[0]!==0)continue;let S=m.lods?.["0"];if(!S){this._lod0SplatCount=Object.freeze({status:"unavailable"});return}if(d=!0,!this._fileCounts.has(S.file)||!this._fileMeta.has(S.file)){this._lod0SplatCount=Object.freeze({status:"unavailable"});return}if(l+=S.count,!Number.isSafeInteger(l)){this._lod0SplatCount=Object.freeze({status:"unavailable"});return}}this._lod0SplatCount=d?Object.freeze({status:"available",count:l}):Object.freeze({status:"unavailable"})}async _gatherCountsAsync(l,d=!0){let m=0,S=0,y=0,M=(b)=>{let w=se._GetShInfo(b);if(w.degree>S)S=w.degree;if(w.coeffs>y)y=w.coeffs};if(d&&this._metadata.environment)try{let b=this._rootUrl+this._metadata.environment,w=await this._downloadManager.loadFileAsync(b),D=await this._unzipAsync(new Uint8Array(w)),R=D.get("meta.json");if(R){let T=JSON.parse(new TextDecoder().decode(R));ge(T,_e(T)),m=se._GetSplatCount(T),M(T),this._environmentFiles=D}}catch(b){c.Warn("GaussianSplattingStream: failed to load environment: "+(b?.message??b))}await Promise.all(l.map(async(b)=>{let w=this._metadata.filenames[b];if(!w){c.Warn(`GaussianSplattingStream: missing filename for file index ${b}.`);return}try{let D=this._rootUrl+w,R=D.substring(0,D.lastIndexOf("/")+1),T=await this._downloadManager.loadFileAsync(D),A=JSON.parse(new TextDecoder().decode(new Uint8Array(T)));ge(A,_e(A)),this._fileCounts.set(b,se._GetSplatCount(A)),this._fileMeta.set(b,{sogData:A,subRootUrl:R})}catch(D){c.Warn(`GaussianSplattingStream: failed to load metadata for ${w}: ${D?.message??D}`)}}));for(let{sogData:b}of this._fileMeta.values())M(b);if(this._decodeSh&&S>0&&y>0)this._streamShDegree=Math.max(this._streamShDegree,S),this._shTextureCount=Math.max(this._shTextureCount,Math.ceil(y*3/16));if(this._streamOptions.rangeResidency)this._initializeResidencyPages(l);return m}_initializeResidencyPages(l){let d=new Set(l),m=[];for(let M of this._leafNodes)for(let b of M.availableLevels){let w=M.lods[String(b)];if(d.has(w.file))m.push(w)}let{pages:S,invalidFiles:y}=xs(m,this._fileCounts,this._baseFileIds,this._metadata.filenames.length,this._nextPageId);for(let M of y)c.Warn(`GaussianSplattingStream: invalid LOD interval in file ${M}; keeping it as one resident file.`);for(let M of S){let b=this._fileMeta.get(M.source.file);this._fileMeta.set(M.id,b),this._fileCounts.set(M.id,M.source.count);let w=Object.freeze({...M.source});this._residencyPages.set(M.id,w);let D=this._resolveSplitPack(M.id,w,b.sogData);if(D)this._splitPacks.set(M.id,D);for(let R of M.entries)R.file=M.id,R.offset-=M.source.offset}if(this._nextPageId+=S.length,S.length)this._forceLodUpdate=!0}_resolveSplitPack(l,d,m){let S=this._streamOptions.rangePack;if(!S)return null;try{let y=S(d,m);if(!y)return null;try{ge(y.sogData,_e(y.sogData))}catch(M){return c.Warn(`GaussianSplattingStream: split pack for page ${l} is unusable (${M?.message??M}); using the source pack.`),null}if(se._GetSplatCount(y.sogData)!==d.count)return c.Warn(`GaussianSplattingStream: split pack for page ${l} does not hold ${d.count} splats; using the source pack.`),null;return y}catch(y){return c.Warn(`GaussianSplattingStream: rangePack failed for page ${l}: ${y?.message??y}; using the source pack.`),null}}async _loadPrefetchedPackAsync(l,d){let m=l.sogData,S=new Set([...m.means?.files??[],...m.scales?.files??[],...m.quats?.files??[],...m.sh0?.files??[],...m.shN?.files??[]]),y=new Map;if(await Promise.all(Array.from(S,async(b)=>{y.set(b,new Uint8Array(await this._downloadManager.loadFileAsync(l.subRootUrl+b,d)))})),this._disposed)return null;y.set("meta.json",new TextEncoder().encode(JSON.stringify(m)));let M=(await Me(y,"",this._scene,!this._useGpuPositionReadback)).sogTextures;if(!M)return null;if(this._disposed)return se._DisposePack(M),null;return M}async _getRangeSourcePackAsync(l,d){if(this._rangeSourcePack?.file===l)return this._rangeSourcePackReuses++,this._rangeSourcePack.pack;this._disposeRangeSourcePack();let m=await this._loadPrefetchedPackAsync(d,l);if(!m)return null;if(this._disposed)return se._DisposePack(m),null;return this._rangeSourcePackLoads++,this._rangeSourcePack={file:l,pack:m},m}_disposeRangeSourcePack(){if(this._rangeSourcePack)se._DisposePack(this._rangeSourcePack.pack),this._rangeSourcePack=null}static _CloneLodMetadata(l){return{...l,tree:se._CloneLodNode(l.tree)}}static _CloneLodNode(l){let d={};if(l.bound)d.bound={min:Array.isArray(l.bound.min)?l.bound.min.slice():l.bound.min,max:Array.isArray(l.bound.max)?l.bound.max.slice():l.bound.max};if(Array.isArray(l.children))d.children=l.children.map((m)=>se._CloneLodNode(m));if(l.lods){d.lods={};for(let m of Object.keys(l.lods)){let S=l.lods[m];d.lods[m]=S&&typeof S==="object"?{...S}:S}}return d}_enqueueDecode(l){if(this._decodedFiles.has(l)||this._loadingFiles.has(l)||!this._fileMeta.has(l))return;if(this._decodeQueue.indexOf(l)===-1)this._decodeQueue.push(l)}_pumpDecodeQueue(){let l=0;while(this._decodeQueue.length>0&&l<this._maxDecodesPerFrame){let d=this._decodeQueue.shift();if(this._decodedFiles.has(d)||this._loadingFiles.has(d))continue;l++,this._decodeFileAsync(d).catch((m)=>{c.Warn("GaussianSplattingStream: decode failed: "+(m?.message??m))})}}_applyPositions(l,d,m){this._splatPositions.set(l,(this._positionBase+d)*4),this._updateBounds(l,m),this._sinkPostPositionsRange(d,m)}_sinkSetActiveRanges(l){if(this._host)this._host.setActiveRanges(l);else this.setSplatIndexRanges(l)}_sinkPostPositionsRange(l,d){if(this._host)this._host.postPositionsRange(l,d);else this._postWorkerPositionsRange(l,d)}_sinkNotifyDataChanged(){if(this._host)this._host.notifyDataChanged();else this._notifyWorkerNewData()}get _sinkIsDepthSortSettled(){return this._host?this._host.isDepthSortSettled:this._isDepthSortSettled}async _probeReadbackAsync(l,d,m){if(this._readbackProbed=!0,!this._workBuffer)return;let S=Math.min(d,1024),y=!1;try{let M=await this._workBuffer.readCentersRangeAsync(l,S);if(this._disposed)return;if(M&&M.length>=S*4){y=!0;for(let b=0;b<S&&y;b++)for(let w=0;w<3;w++){let D=M[b*4+w],R=m[b*4+w];if(Math.abs(D-R)>0.01*(1+Math.abs(R))){y=!1;break}}}}catch{y=!1}this._useGpuPositionReadback=y,c.Log(y?"GaussianSplattingStream: GPU position readback validated; streamed LOD positions are read back from the GPU.":"GaussianSplattingStream: GPU position readback unavailable; decoding LOD positions on the CPU.")}async _applyDecodedPositionsAsync(l,d,m,S=0){if(this._useGpuPositionReadback&&this._workBuffer){let M=await this._workBuffer.readCentersRangeAsync(d,m);if(this._disposed)return!1;if(M&&this._splatPositions)return this._applyPositions(M,d,m),!0}let y=l.positions.length>=(S+m)*4?l.positions.subarray(S*4,(S+m)*4):null;if(!y||!this._splatPositions)return!1;if(this._applyPositions(y,d,m),!this._readbackProbed&&this._readbackCandidate)await this._probeReadbackAsync(d,m,y);return!0}async _decodeEnvironmentAsync(){if(!this._environmentRange||!this._environmentFiles||!this._workBuffer)return;let l=this._environmentRange,d=!1;try{let m=await Me(this._environmentFiles,"",this._scene,!this._useGpuPositionReadback,this._downloadManager),S=m.sogTextures;if(!S){c.Warn("GaussianSplattingStream: environment decoding produced no texture data.");return}try{if(this._disposed||!this._workBuffer)return;if(await this._workBuffer.decodeAsync(S,l.offset),this._disposed)return;let y=await this._applyDecodedPositionsAsync(S,l.offset,l.count);if(this._disposed)return;if(!y){c.Warn("GaussianSplattingStream: decoded positions could not be applied for the environment.");return}if(this._residency?.pin(Ce,l.count)!==l.offset)throw Error("GaussianSplattingStream: decoded environment could not be pinned.");if(d=!0,m.trainedWithAntialiasing)this._markAntialiased(Ce);this._refreshActiveRanges()}finally{se._DisposePack(S)}}catch(m){c.Warn("GaussianSplattingStream: failed to decode environment: "+(m?.message??m))}finally{if(!d)this._residency?.free(Ce),this._environmentRange=null}}async _decodeFileAsync(l){if(this._decodedFiles.has(l))return!0;if(this._loadingFiles.has(l)||!this._residency)return!1;let d=this._fileMeta.get(l),m=this._fileCounts.get(l);if(!d||m===void 0)return!1;this._loadingFiles.add(l),this._cancelledDecodes.delete(l);let S=!1,y=this._residencyPages.get(l),M=this._splitPacks.get(l),b=null;try{let w,D=!0;if(M)w=await this._loadPrefetchedPackAsync(M,l);else if(y){if(b=await this._acquireDecodeGateAsync(),this._disposed||this._cancelledDecodes.has(l))return!1;if(w=await this._getRangeSourcePackAsync(y.file,d),D=!1,w)this._activeRangeSource=y.file}else w=(await Me(d.sogData,d.subRootUrl,this._scene,!this._useGpuPositionReadback,this._downloadManager,l)).sogTextures??null;if(!w)return!1;if(M)this._rangeSplitPackLoads++;let R=y&&!M?y.offset:0;b??(b=await this._acquireDecodeGateAsync());try{if(this._disposed||!this._workBuffer||this._cancelledDecodes.has(l))return!1;let T=this._residency;if(!T)return!1;let A=T.allocate(l,m);if(A===null)A=await this._relayoutAndAllocateAsync(l,m);if(A===null){if(!this._cancelledDecodes.has(l))c.Warn(`GaussianSplattingStream: resident memory budget full; skipping LOD file ${l}.`);return!1}if(S=!0,this._disposed||!this._workBuffer||this._cancelledDecodes.has(l))return!1;if(y)await this._workBuffer.decodeAsync(w,A,R,m);else await this._workBuffer.decodeAsync(w,A);if(this._disposed||this._cancelledDecodes.has(l))return!1;let E=await this._applyDecodedPositionsAsync(w,A,m,R);if(this._disposed||this._cancelledDecodes.has(l))return!1;if(!E)return c.Warn(`GaussianSplattingStream: decoded positions could not be applied for LOD file ${l}.`),!1;if(this._baseFileIds.has(l)){if(T.pin(l,m)!==A)throw Error(`GaussianSplattingStream: required coarse file ${l} could not be pinned.`)}if(this._decodedFiles.add(l),(M?.sogData??d.sogData).model==="antialiased")this._markAntialiased(l);if(this._applyDesiredLods())this._refreshActiveRanges();return!0}finally{if(D)se._DisposePack(w)}}catch(w){if(!this._cancelledDecodes.has(l))throw w;return!1}finally{if(y&&!M&&b)this._activeRangeSource=null;if(b?.(),S&&!this._decodedFiles.has(l))this._residency?.free(l);let w=this._cancelledDecodes.has(l);if(this._loadingFiles.delete(l),this._cancelledDecodes.delete(l),w&&!this._disposed&&(this._fileRefs.get(l)??0)>0)this._enqueueDecode(l)}}async _acquireDecodeGateAsync(){let l=this._decodeGate,d;return this._decodeGate=new Promise((m)=>{d=m}),await l,d}async _relayoutAndAllocateAsync(l,d){if(!this._residency||!this._workBuffer)return null;if(this._residency.freeSize<d)return null;return await new Promise((m)=>{let S=()=>{if(this._disposed||!this._residency||!this._workBuffer||this._cancelledDecodes.has(l)){m(null);return}if(!this._workBuffer.isRelayoutReady()){this._scene.onBeforeRenderObservable.addOnce(S);return}this._performRelayout(),m(this._residency.allocate(l,d))};this._scene.onBeforeRenderObservable.addOnce(S)})}_performRelayout(){if(!this._residency||!this._workBuffer||!this._splatPositions)return;let l=this._relayoutOldOffsets;l.clear();for(let w of this._residency.getResidentBlocks())l.set(w.file,w.offset);if(this._residency.compact().length===0)return;let m=this._residency.capacity;if(!this._relayoutSrcIndex||this._relayoutSrcIndex.length!==m)this._relayoutSrcIndex=new Float32Array(m);let S=this._relayoutSrcIndex;S.fill(-1);let y=this._residency.getResidentBlocks();for(let w of y){let D=l.get(w.file);for(let R=0;R<w.count;R++)S[w.offset+R]=D+R}this._workBuffer.relayoutSync(S);let M=this._splatPositions,b=this._positionBase;y.sort((w,D)=>w.offset-D.offset);for(let w of y){let D=l.get(w.file);if(D!==w.offset)M.copyWithin((b+w.offset)*4,(b+D)*4,(b+D+w.count)*4)}if(this._environmentRange){let w=this._residency.offset(Ce);if(w!==void 0)this._environmentRange.offset=w}this._sinkNotifyDataChanged(),this._refreshActiveRanges()}_onFileEvicted(l){this._decodedFiles.delete(l),this._unmarkAntialiased(l)}_cappedLevelForNode(l,d){let m=l.availableLevels,S=this._maxDetailLod,y=-1,M=Number.POSITIVE_INFINITY;for(let b of m){if(b<S)continue;let w=Math.abs(b-d);if(w<M)y=b,M=w}return y<0?l.baseLod:y}_computeTargetLevels(){let l=this._effectiveSplatBudget();if(l<=0){for(let S of this._leafNodes){let y=S.optimalLod??S.baseLod;S.targetLevel=this._cappedLevelForNode(S,y)}return}let d=Math.max(0,l-this._environmentSplatCount());this._convergePixelThreshold(d);let m=this._lodPixelThreshold;for(let S of this._leafNodes)S.targetLevel=this._budgetedLevel(S,m)}_environmentSplatCount(){let l=this._environmentRange?Math.floor(Number(this._environmentRange.count)):0;return Number.isFinite(l)&&l>0?l:0}_budgetedLevel(l,d){let m=l.optimalLod??l.baseLod,S=l.pixelSize??0,y=0;if(S>0&&d>S)y=Math.max(0,Math.round(Math.log(d/S)/Math.log(this._lodMultiplier)));return this._cappedLevelForNode(l,m+y)}_countAtLevel(l,d){let m=l.lods[String(d)];return m?m.count:0}_totalSplatsAtThreshold(l){let d=0;for(let m of this._leafNodes)d+=this._countAtLevel(m,this._budgetedLevel(m,l));return d}_convergePixelThreshold(l){if(this._totalSplatsAtThreshold(1)<=l){this._lodPixelThreshold=1;return}let m=1;for(let w of this._leafNodes)if(w.pixelSize&&w.pixelSize>m)m=w.pixelSize;let S=Math.min(32,Math.max(1,this._metadata.lodLevels)),y=m*Math.pow(this._lodMultiplier,S+1);if(this._totalSplatsAtThreshold(y)>l){this._lodPixelThreshold=y;return}let M=1,b=y;for(let w=0;w<40&&b-M>0.001*b;w++){let D=0.5*(M+b);if(this._totalSplatsAtThreshold(D)<=l)b=D;else M=D}this._lodPixelThreshold=b}_residentLevelAtLeast(l,d){for(let m of l.availableLevels)if(m>=d&&this._decodedFiles.has(l.lods[String(m)].file))return m;return null}_applyDesiredLods(){let l=!1;for(let d of this._leafNodes){let m=d.targetLevel??d.baseLod;if(this._splatBudgetEnabled()&&d.activeLod!==void 0&&d.activeLod<m){let y=this._residentLevelAtLeast(d,m);if(y!==null&&y!==d.activeLod)this._switchActiveFile(d,d.lods[String(y)].file),d.activeLod=y,d.lodCooldown=this._lodCooldownFrames,l=!0}if(d.lodCooldown&&d.lodCooldown>0)continue;let S;if(m!==d.activeLod){let y=d.lods[String(m)];if(y)if(this._decodedFiles.has(y.file))this._switchActiveFile(d,y.file),d.activeLod=m,d.lodCooldown=this._lodCooldownFrames,l=!0;else S=y.file}if(d.pendingFile!==S){if(d.pendingFile!==void 0)this._releaseFileRef(d.pendingFile);if(S!==void 0)this._acquirePendingFile(S);d.pendingFile=S}}return l}_switchActiveFile(l,d){if(l.activeFile===d)return;if(l.activeFile!==void 0)this._releaseFileRef(l.activeFile);this._acquireFileRef(d),l.activeFile=d}_acquireFileRef(l){let d=(this._fileRefs.get(l)??0)+1;if(this._fileRefs.set(l,d),d===1)this._residency?.cancelEviction(l)}_acquirePendingFile(l){this._acquireFileRef(l),this._enqueueDecode(l)}_releaseFileRef(l){let d=(this._fileRefs.get(l)??0)-1;if(d>0){this._fileRefs.set(l,d);return}if(this._fileRefs.delete(l),this._decodedFiles.has(l)){if(this._evictionEnabled)this._residency?.scheduleEviction(l);return}let m=this._decodeQueue.indexOf(l);if(m!==-1)this._decodeQueue.splice(m,1);if(this._loadingFiles.has(l)){let S=this._residencyPages.get(l);if(S){let y=!1;for(let M of this._decodeQueue)if(!this._splitPacks.has(M)&&this._residencyPages.get(M)?.file===S.file){y=!0;break}this.cancelRangeLoads([l],y?[S.file]:[])}else this._cancelledDecodes.add(l),this._downloadManager.cancelGroup(l)}else if(m!==-1){let S=this._residencyPages.get(l);if(S&&!this._splitPacks.has(l)){let y=!1,M=!1;for(let b of this._loadingFiles){if(this._splitPacks.has(b)||this._residencyPages.get(b)?.file!==S.file)continue;if(this._cancelledDecodes.has(b))M=!0;else{y=!0;break}}if(M&&!y){for(let b of this._decodeQueue)if(!this._splitPacks.has(b)&&this._residencyPages.get(b)?.file===S.file){y=!0;break}if(!y)this._downloadManager.cancelGroup(S.file)}}}}_onLodFrame(){if(this._disposed||!this._baseLayerReady)return;if(this._hostCompound&&this._scanVisibleStaticParts()!==this._staticPartState)this._updateAntialiasing();if(this._rangeSourcePack){let S=this._rangeSourcePack.file,y=this._activeRangeSource===S;if(!y){for(let M of this._loadingFiles)if(!this._cancelledDecodes.has(M)&&!this._splitPacks.has(M)&&this._residencyPages.get(M)?.file===S){y=!0;break}}if(!y){for(let M of this._decodeQueue)if(!this._splitPacks.has(M)&&this._residencyPages.get(M)?.file===S){y=!0;break}}if(!y)this._disposeRangeSourcePack()}let l=!1;for(let S of this._leafNodes)if(S.lodCooldown&&S.lodCooldown>0){if(S.lodCooldown--,S.lodCooldown===0&&S.targetLevel!==void 0&&S.targetLevel!==S.activeLod)l=!0}if(this._evictionEnabled)this._residency?.tick();this._pumpDecodeQueue();let d=this._updateNodeFrustum(),m=this._forceLodUpdate||d||l;if(!m&&++this._framesSinceLodUpdate>=this._lodUpdateInterval){let S=this._getActiveLodCameras(),y=this._lodUpdateDistance;if(S.length!==this._lastLodCamPositions.length||this._computeLodSignature(S)!==this._lastLodSignature)m=!0;else for(let M=0;M<S.length;M++)if(e.DistanceSquared(S[M].globalPosition,this._lastLodCamPositions[M])>=y*y){m=!0;break}}if(m){this._forceLodUpdate=!1,this._framesSinceLodUpdate=0;let S=this._getActiveLodCameras();this._lastLodCamPositions.length=0;for(let y of S)this._lastLodCamPositions.push(y.globalPosition.clone());if(this._lastLodSignature=this._computeLodSignature(S),this.evaluateOptimalLods(),this._computeTargetLevels(),this._applyDesiredLods())this._refreshActiveRanges()}}_computeLodSignature(l){let d=this._scene.getEngine(),m=`${d.getRenderWidth()}x${d.getRenderHeight()}#${this._getEffectiveWorldMatrix(!1).updateFlag}`;for(let S of l){let y=S.viewport;m+=`|${S.uniqueId}:${S.fov}:${S.fovMode}:${y.x},${y.y},${y.width},${y.height}`}return m}_updateNodeFrustum(){let l=this._getActiveLodCameras(),d=!1;if(!this._frustumCulling||l.length===0){for(let M of this._leafNodes)if(M.inFrustum===!1)M.inFrustum=!0,d=!0;return d}let m=this._leafNodes,S=this._frustumScratch,y=this._getEffectiveWorldMatrix(!1);for(let M=0;M<m.length;M++)S[M]=!1;for(let M of l){M.getViewMatrix().multiplyToRef(M.getProjectionMatrix(),this._cullCameraViewProj),y.multiplyToRef(this._cullCameraViewProj,this._cullViewProj),ds.GetPlanesToRef(this._cullViewProj,this._frustumPlanes);let b=!0;for(let w of this._frustumPlanes)if(!Number.isFinite(w.normal.x)||!Number.isFinite(w.normal.y)||!Number.isFinite(w.normal.z)||!Number.isFinite(w.d)||w.normal.lengthSquared()===0){b=!1;break}if(!b){for(let w=0;w<m.length;w++)S[w]=!0;continue}for(let w=0;w<m.length;w++)if(!S[w]&&m[w].cullBounds.isInFrustum(this._frustumPlanes))S[w]=!0}for(let M=0;M<m.length;M++)if(S[M]!==m[M].inFrustum)m[M].inFrustum=S[M],d=!0;return d}static _NormalizeResidentLimit(l,d,m){if(!Number.isFinite(l))throw RangeError(`GaussianSplattingStream: ${d} must be finite.`);if(l<=0)return 0;let S=m?Math.max(1,Math.floor(l)):l;if(S>Number.MAX_SAFE_INTEGER)throw RangeError(`GaussianSplattingStream: ${d} is outside the supported range.`);return S}static _SafeAddCounts(l,d,m){let S=l+d;if(!Number.isSafeInteger(l)||l<0||!Number.isSafeInteger(d)||d<0||!Number.isSafeInteger(S))throw Error(`GaussianSplattingStream: ${m} exceeds the supported integer range.`);return S}static _GetSplatCount(l){let d=l.count??(Array.isArray(l.means.shape)?l.means.shape[0]:0),m=Math.floor(Number(d));return Number.isFinite(m)&&m>0?m:0}static _GetShInfo(l){if(!l.shN)return{degree:0,coeffs:0};let d=0,m=l.shN.bands;if(typeof m==="number"&&Number.isFinite(m)&&m>0)d=Math.floor(m);else if(Array.isArray(l.shN.shape)&&Number.isFinite(l.shN.shape[1])&&l.shN.shape[1]>0){let S=Math.floor(l.shN.shape[1]/3);d=S>0?Math.round(Math.sqrt(S+1)-1):0}if(!(d>0))return{degree:0,coeffs:0};if(d>Ae)c.Warn(`GaussianSplattingStream: SH degree ${d} exceeds the maximum supported (${Ae}); clamping.`),d=Ae;return{degree:d,coeffs:(d+1)**2-1}}static _DisposePack(l){l.meansTextureL.dispose(),l.meansTextureU.dispose(),l.scalesTexture.dispose(),l.quatsTexture.dispose(),l.sh0Texture.dispose(),l.shCentroidsTexture?.dispose(),l.shLabelsTexture?.dispose(),l.codebookTexture?.dispose()}_updateBounds(l,d){let m=this._boundsMin,S=this._boundsMax;for(let y=0;y<d;y++){let M=l[y*4+0],b=l[y*4+1],w=l[y*4+2];m.minimizeInPlaceFromFloats(M,b,w),S.maximizeInPlaceFromFloats(M,b,w)}if(this._host)this._host.expandBounds(m,S);else this.setBoundingInfo(new jt(m,S))}_refreshActiveRanges(){let l=[],d=new Set;if(this._environmentRange)l.push({offset:this._environmentRange.offset,count:this._environmentRange.count}),d.add(Ce);for(let m of this._leafNodes){if(m.activeLod===void 0)continue;let S=m.lods[String(m.activeLod)];if(!S)continue;let y=this._residency?.offset(S.file);if(y===void 0)continue;l.push({offset:y+S.offset,count:S.count}),d.add(S.file)}this._sinkSetActiveRanges(se._CoalesceRanges(l)),this._activeFileIds=d,this._updateAntialiasing()}static _CoalesceRanges(l){if(l.length<=1)return l;let d=l.slice().sort((S,y)=>S.offset-y.offset),m=[{offset:d[0].offset,count:d[0].count}];for(let S=1;S<d.length;S++){let y=m[m.length-1],M=d[S],b=y.offset+y.count;if(M.offset<=b){let w=Math.max(b,M.offset+M.count);y.count=w-y.offset}else m.push({offset:M.offset,count:M.count})}return m}async _unzipAsync(l){let d=this._streamOptions.fflate;if(!d){if(typeof window.fflate>"u")await v.LoadScriptAsync(this._streamOptions.deflateURL??"https://unpkg.com/fflate/umd/index.js");d=window.fflate}let m=d.unzipSync(l),S=new Map;for(let[y,M]of Object.entries(m))S.set(y,M);return S}}function Ms(l){if(l&&"kernelSize"in l&&"compensation"in l){let d=l;d.kernelSize=0.1,d.compensation=!0}}class Io{constructor(l={}){this.name=Pe.name,this._assetContainer=null,this.extensions=Pe.extensions,this._loadingOptions={...Io._DefaultLoadingOptions,...l}}createPlugin(l){return new Io(l[Pe.name])}async importMeshAsync(l,d,m,S,y,M){let b=this._tryCreateLODStream(d,m,S);if(b)return{meshes:[b],particleSystems:[],skeletons:[],animationGroups:[],transformNodes:[],geometries:[],lights:[],spriteManagers:[]};return await this._parseAsync(l,d,m,S).then((w)=>({meshes:w,particleSystems:[],skeletons:[],animationGroups:[],transformNodes:[],geometries:[],lights:[],spriteManagers:[]}))}_tryCreateLODStream(l,d,m){if(typeof d!=="string")return null;let S;try{S=JSON.parse(d)}catch{return null}if(!se.IsLODMetadata(S))return null;return l._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let y=new se("GaussianSplattingStream",S,m,l,{deflateURL:this._loadingOptions.deflateURL,fflate:this._loadingOptions.fflate});return y._parentContainer=this._assetContainer,y})}static _BuildPointCloud(l,d,m){if(!d.byteLength)return null;return l._executeWithBlockedEntityCollection(!!m,()=>{let S=new Uint8Array(d),y=new Float32Array(d),M=32,b=S.length/32,w=new Float32Array(b*3),D=new Float32Array(b*4);for(let E=0;E<b;E++)w[E*3+0]=y[8*E+0],w[E*3+1]=y[8*E+1],w[E*3+2]=y[8*E+2],D[E*4+0]=S[32*E+24+0]/255,D[E*4+1]=S[32*E+24+1]/255,D[E*4+2]=S[32*E+24+2]/255,D[E*4+3]=1;let R=new p("PointCloud",l);R._parentContainer=m;let T=new P;T.positions=w,T.colors=D,T.applyToMesh(R),R.geometry._parentContainer=m,m?.geometries.push(R.geometry);let A=new L("point cloud material",l);return A.emissiveColor=u.White(),A.disableLighting=!0,A.pointsCloud=!0,A.pointSize=1,A._parentContainer=m,m?.materials.push(A),R.material=A,R})}static _BuildMesh(l,d){let m=new p("PLYMesh",l),S=new Uint8Array(d.data),y=new Float32Array(d.data),M=32,b=S.length/32,w=[],D=new P;for(let R=0;R<b;R++){let T=y[8*R+0],A=y[8*R+1],E=y[8*R+2];w.push(T,A,E)}if(d.hasVertexColors){let R=new Float32Array(b*4);for(let T=0;T<b;T++){let A=S[32*T+24+0]/255,E=S[32*T+24+1]/255,O=S[32*T+24+2]/255;R[T*4+0]=A,R[T*4+1]=E,R[T*4+2]=O,R[T*4+3]=1}D.colors=R}return D.positions=w,D.indices=d.faces,D.applyToMesh(m),m}async _unzipWithFFlateAsync(l){let d=this._loadingOptions.fflate;if(!d){if(typeof window.fflate>"u")await v.LoadScriptAsync(this._loadingOptions.deflateURL??"https://unpkg.com/fflate/umd/index.js");d=window.fflate}let{unzipSync:m}=d,S=m(l),y=new Map;for(let[M,b]of Object.entries(S))y.set(M,b);return y}_parseAsync(l,d,m,S){let y=[],M=(G)=>{d._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let z=this._loadingOptions.gaussianSplattingMesh??new ns("GaussianSplatting",null,d,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);if(z._parentContainer=this._assetContainer,y.push(z),G.trainedWithAntialiasing)Ms(z.material);if(G.sogTextures)z.setSogTextureData(G.sogTextures);else z.updateData(G.data,G.sh,{flipY:!1,opacityScale:G.opacityScale},void 0,G.shDegree);z.opacityScale=G.opacityScale??1,z.scaling.y*=-1,z.computeWorldMatrix(!0),z.safeOrbitCameraLimits=Io._ExtractSafeOrbitLimits(G)})},b=d.getEngine(),w=this._loadingOptions.useSogTextures;if(w&&!b.isWebGPU&&b.version<2)c.Warn("SPLATFileLoader: useSogTextures requires WebGL2 or WebGPU. Falling back to CPU path."),w=!1;let D=w?Me:Zt;if(typeof m==="string"){let G=JSON.parse(m);if(G&&G.means&&G.scales&&G.quats&&G.sh0)return new Promise((z,N)=>{D(G,S,d).then((k)=>{M(k),z(y)}).catch((k)=>{N(Error("Failed to parse SOG data.",{cause:k}))})})}let R=m instanceof ArrayBuffer?new Uint8Array(m):m;if(R[0]===80&&R[1]===75)return new Promise((G,z)=>{this._unzipWithFFlateAsync(R).then((N)=>{D(N,S,d).then((k)=>{M(k),G(y)}).catch((k)=>{z(Error("Failed to parse SOG zip data.",{cause:k}))})})});let T=(G)=>{Io._ConvertPLYToSplat(m).then((z)=>{switch(z.mode){case 0:d._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let N=this._loadingOptions.gaussianSplattingMesh??new ns("GaussianSplatting",null,d,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);if(N._parentContainer=this._assetContainer,y.push(N),N.updateData(z.data,z.sh,{flipY:!1},void 0,z.shDegree),N.scaling.y*=-1,z.chirality==="RightHanded")N.scaling.y*=-1;switch(z.upAxis){case"X":N.rotation=new e(0,0,Math.PI/2);break;case"Y":N.rotation=new e(0,0,Math.PI);break;case"Z":N.rotation=new e(-Math.PI/2,Math.PI,0);break}N.computeWorldMatrix(!0),N.safeOrbitCameraLimits=Io._ExtractSafeOrbitLimits(z)});break;case 1:{let N=Io._BuildPointCloud(d,z.data,this._assetContainer);if(N)y.push(N);break}case 2:d._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{if(z.faces)y.push(Io._BuildMesh(d,z));else throw Error("PLY mesh doesn't contain face informations.")});break;default:throw Error("Unsupported Splat mode")}this.applyAutoCameraLimits(Io._ExtractSafeOrbitLimits(z),d),G(y)})},A=R[0]===31&&R[1]===139,E=R[0]===78&&R[1]===71&&R[2]===83&&R[3]===80;if(!A&&!E)return new Promise((G)=>{T(G)});let O=(G,z)=>{d._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let N=this._loadingOptions.gaussianSplattingMesh??new ns("GaussianSplatting",null,d,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);if(G.trainedWithAntialiasing)Ms(N.material);if(N._parentContainer=this._assetContainer,y.push(N),N.updateData(G.data,G.sh,{flipY:!1},void 0,G.shDegree),!this._loadingOptions.flipY)N.scaling.y*=-1,N.computeWorldMatrix(!0);let k=Io._ExtractSafeOrbitLimits(G);N.safeOrbitCameraLimits=k,this.applyAutoCameraLimits(k,d)}),z(y)};if(this._loadingOptions.spzLibraryUrl)return vf(this._loadingOptions.spzLibraryUrl).then((G)=>{let z=G.loadSpzFromBuffer(new Uint8Array(m),{to:G.CoordinateSystem.RUB});return bf(z,d).then((N)=>new Promise((k)=>{O(N,k)}))});if(E)return Promise.reject(Error("SPZ V4+ files (NGSP format) are not supported by the native fallback loader. Please provide a valid 'spzLibraryUrl' in the loading options to use the WASM-based SPZ library, or ensure WebAssembly is available in your environment."));let F=new ReadableStream({start(G){G.enqueue(new Uint8Array(m)),G.close()}}),V=new DecompressionStream("gzip"),H=F.pipeThrough(V);return new Promise((G)=>{new Response(H).arrayBuffer().then((z)=>{xf(z,d,this._loadingOptions).then((N)=>{O(N,G)})}).catch(()=>{T(G)})})}static _ExtractSafeOrbitLimits(l){if(l.safeOrbitCameraRadiusMin===void 0&&l.safeOrbitCameraElevationMinMax===void 0)return null;return{radiusMin:l.safeOrbitCameraRadiusMin,elevationMinMax:l.safeOrbitCameraElevationMinMax}}applyAutoCameraLimits(l,d){if(this._loadingOptions.disableAutoCameraLimits||!l)return;if(d.activeCamera?.getClassName()==="ArcRotateCamera"){let m=d.activeCamera;if(l.elevationMinMax)m.lowerBetaLimit=Math.PI*0.5-l.elevationMinMax[1],m.upperBetaLimit=Math.PI*0.5-l.elevationMinMax[0];if(l.radiusMin)m.lowerRadiusLimit=l.radiusMin}}loadAssetContainerAsync(l,d,m){let S=new Nr(l);return this._assetContainer=S,this.importMeshAsync(null,l,d,m).then((y)=>{for(let M of y.meshes)S.meshes.push(M);return this._assetContainer=null,S}).catch((y)=>{throw this._assetContainer=null,y})}loadAsync(l,d,m){return this.importMeshAsync(null,l,d,m).then(()=>{})}static _ConvertPLYToSplat(l){let d=new Uint8Array(l),m=new TextDecoder().decode(d.slice(0,10240)),S=`end_header
`,y=m.indexOf(`end_header
`);if(y<0||!m)return new Promise((W)=>{W({mode:0,data:l,rawSplat:!0})});let M=parseInt(/element vertex (\d+)\n/.exec(m)[1]),b=/element face (\d+)\n/.exec(m),w=0;if(b)w=parseInt(b[1]);let D=/element chunk (\d+)\n/.exec(m),R=0;if(D)R=parseInt(D[1]);let T=0,A=0,E={double:8,int:4,uint:4,float:4,short:2,ushort:2,uint16:2,uchar:1,list:0},O={Vertex:0,Chunk:1,SH:2,Float_Tuple:3,Float:4,Uchar:5},F=O.Chunk,V=[],H=[],G=m.slice(0,y).split(`
`),z={};for(let W of G)if(W.startsWith("property ")){let[,q,Q]=W.split(" ");if(F==O.Chunk)H.push({name:Q,type:q,offset:A}),A+=E[q];else if(F==O.Vertex)V.push({name:Q,type:q,offset:T}),T+=E[q];else if(F==O.SH)V.push({name:Q,type:q,offset:T});else if(F==O.Float_Tuple){let Y=new DataView(l,A,E.float*2);z.safeOrbitCameraElevationMinMax=[Y.getFloat32(0,!0),Y.getFloat32(4,!0)]}else if(F==O.Float){let Y=new DataView(l,A,E.float);z.safeOrbitCameraRadiusMin=Y.getFloat32(0,!0)}else if(F==O.Uchar){let Y=new DataView(l,A,E.uchar);if(Q=="up_axis")z.upAxis=Y.getUint8(0)==0?"X":Y.getUint8(0)==1?"Y":"Z";else if(Q=="chirality")z.chirality=Y.getUint8(0)==0?"LeftHanded":"RightHanded"}if(!E[q])c.Warn(`Unsupported property type: ${q}.`)}else if(W.startsWith("element ")){let[,q]=W.split(" ");if(q=="chunk")F=O.Chunk;else if(q=="vertex")F=O.Vertex;else if(q=="sh")F=O.SH;else if(q=="safe_orbit_camera_elevation_min_max_radians")F=O.Float_Tuple;else if(q=="safe_orbit_camera_radius_min")F=O.Float;else if(q=="up_axis"||q=="chirality")F=O.Uchar}let N=T,k=A;return ns.ConvertPLYWithSHToSplatAsync(l).then(async(W)=>{let q=new DataView(l,y+11),Q=k*R+N*M,Y=[];if(w)for(let j=0;j<w;j++){let te=q.getUint8(Q);if(te!=3)continue;Q+=1;for(let ne=0;ne<te;ne++){let oe=q.getUint32(Q+(2-ne)*4,!0);Y.push(oe)}Q+=12}if(R)return await new Promise((j)=>{j({mode:0,data:W.buffer,sh:W.sh,shDegree:W.shDegree,faces:Y,hasVertexColors:!1,compressed:!0,rawSplat:!1})});let K=0,J=0,Z=["x","y","z","scale_0","scale_1","scale_2","opacity","rot_0","rot_1","rot_2","rot_3"],ie=["red","green","blue","f_dc_0","f_dc_1","f_dc_2"];for(let j=0;j<V.length;j++){let te=V[j];if(Z.includes(te.name))K++;if(ie.includes(te.name))J++}let ee=K==Z.length&&J>=3,re=w?2:ee?0:1;return await new Promise((j)=>{j({...z,mode:re,data:W.buffer,sh:W.sh,shDegree:W.shDegree,faces:Y,hasVertexColors:!!J,compressed:!1,rawSplat:!1})})})}}Io._DefaultLoadingOptions={keepInRam:!1,flipY:!1,needsRotationScaleTextures:!1,spzLibraryUrl:typeof WebAssembly==="object"?gf:void 0};var Cs=!1;function Fb(){if(Cs)return;Cs=!0,Yr(new Io)}
export{Pb,Mb,xn,Jr,rf,KP,Ob,Np,jO,QO,Bp,qO,sf,Db,nf,Lb,of,Nb,Da,Bb,af,Fp,kp,ZO,KO,JO,e2,t2,i2,r2,s2,Io,Fb};

//# debugId=6B9F5F66C54019A164756E2164756E21
//# sourceMappingURL=site-emkrpyz3.js.map
