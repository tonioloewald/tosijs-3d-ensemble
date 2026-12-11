import{an}from"./site-pkswxg9j.js";import{wt}from"./site-969swdre.js";import{Ip}from"../hydrate-96jrrcg8.js";import{hr}from"./site-7rm2e32d.js";import{i}from"./site-1yf4ncc8.js";var o="volumetricLightingRenderVolumeVertexShader",r=`#include<__decl__sceneVertex>
#include<__decl__meshVertex>
attribute vec3 position;varying vec4 vWorldPos;void main(void) {vec4 worldPos=world*vec4(position,1.0);vWorldPos=worldPos;gl_Position=viewProjection*worldPos;}
`;if(!i.ShadersStore[o])i.ShadersStore[o]=r;var t=[an,wt,Ip,hr];for(let e of t)if(!i.IncludesShadersStore[e.name])i.IncludesShadersStore[e.name]=e.shader;var l={name:o,shader:r};export{l as volumetricLightingRenderVolumeVertexShader};

//# debugId=E1ACC784C8A6893164756E2164756E21
//# sourceMappingURL=volumetricLightingRenderVolume.vertex-rtpgjd9h.js.map
