import{un}from"./site-5fk1nwz0.js";import{Rt}from"./site-sdr5y55w.js";import{wp}from"../hydrate-jhkkxjb2.js";import{cr}from"./site-xq0hmgcb.js";import{i}from"./site-1yf4ncc8.js";var o="volumetricLightingRenderVolumeVertexShader",r=`#include<__decl__sceneVertex>
#include<__decl__meshVertex>
attribute vec3 position;varying vec4 vWorldPos;void main(void) {vec4 worldPos=world*vec4(position,1.0);vWorldPos=worldPos;gl_Position=viewProjection*worldPos;}
`;if(!i.ShadersStore[o])i.ShadersStore[o]=r;var t=[un,Rt,wp,cr];for(let e of t)if(!i.IncludesShadersStore[e.name])i.IncludesShadersStore[e.name]=e.shader;var l={name:o,shader:r};export{l as volumetricLightingRenderVolumeVertexShader};

//# debugId=4B9BD5BCA382610464756E2164756E21
//# sourceMappingURL=volumetricLightingRenderVolume.vertex-2nkkjmfq.js.map
