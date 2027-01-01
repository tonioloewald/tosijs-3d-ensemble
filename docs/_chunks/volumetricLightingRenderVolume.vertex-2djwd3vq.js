import{Dn}from"./site-1j0er6wk.js";import{Pt}from"./site-nc27cwdf.js";import{Fm}from"../hydrate-yctedq7c.js";import{br}from"./site-9sfwxvq3.js";import{i}from"./site-1yf4ncc8.js";var o="volumetricLightingRenderVolumeVertexShader",r=`#include<__decl__sceneVertex>
#include<__decl__meshVertex>
attribute vec3 position;varying vec4 vWorldPos;void main(void) {vec4 worldPos=world*vec4(position,1.0);vWorldPos=worldPos;gl_Position=viewProjection*worldPos;}
`;if(!i.ShadersStore[o])i.ShadersStore[o]=r;var t=[Dn,Pt,Fm,br];for(let e of t)if(!i.IncludesShadersStore[e.name])i.IncludesShadersStore[e.name]=e.shader;var l={name:o,shader:r};export{l as volumetricLightingRenderVolumeVertexShader};

//# debugId=8187C6738AA7CF8464756E2164756E21
//# sourceMappingURL=volumetricLightingRenderVolume.vertex-2djwd3vq.js.map
