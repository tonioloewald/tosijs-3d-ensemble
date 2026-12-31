import{i}from"./site-1yf4ncc8.js";var o="fogFragment",r=`#ifdef FOG
var fog: f32=CalcFogFactor();
#ifdef PBR
fog=toLinearSpace(fog);
#endif
color= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);
#endif
`;if(!i.IncludesShadersStoreWGSL[o])i.IncludesShadersStoreWGSL[o]=r;var st={name:o,shader:r};
export{st};

//# debugId=0D9B8AE58C2AC17A64756E2164756E21
//# sourceMappingURL=site-5ykp9d8j.js.map
