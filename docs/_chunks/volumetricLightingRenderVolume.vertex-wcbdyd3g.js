import{an}from"./site-7wj4p51y.js";import{At}from"./site-5fxhqekr.js";import{Cp}from"../hydrate-4np1rmbw.js";import{hr}from"./site-7rm2e32d.js";import{i}from"./site-1yf4ncc8.js";var o="volumetricLightingRenderVolumeVertexShader",r=`#include<__decl__sceneVertex>
#include<__decl__meshVertex>
attribute vec3 position;varying vec4 vWorldPos;void main(void) {vec4 worldPos=world*vec4(position,1.0);vWorldPos=worldPos;gl_Position=viewProjection*worldPos;}
`;if(!i.ShadersStore[o])i.ShadersStore[o]=r;var t=[an,At,Cp,hr];for(let e of t)if(!i.IncludesShadersStore[e.name])i.IncludesShadersStore[e.name]=e.shader;var l={name:o,shader:r};export{l as volumetricLightingRenderVolumeVertexShader};

//# debugId=93594704F9FE721064756E2164756E21
//# sourceMappingURL=volumetricLightingRenderVolume.vertex-wcbdyd3g.js.map
