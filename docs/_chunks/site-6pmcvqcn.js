import{i}from"./site-1yf4ncc8.js";var o="fogFragment",r=`#ifdef FOG
var fog: f32=CalcFogFactor();
#ifdef PBR
fog=toLinearSpace(fog);
#endif
color= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);
#endif
`;if(!i.IncludesShadersStoreWGSL[o])i.IncludesShadersStoreWGSL[o]=r;var et={name:o,shader:r};
export{et};

//# debugId=08F5C5405A91B61C64756E2164756E21
//# sourceMappingURL=site-6pmcvqcn.js.map
