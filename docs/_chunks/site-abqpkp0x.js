import{i}from"./site-1yf4ncc8.js";var o="gaussianSplattingFragmentDeclaration",e=`fn gaussianColor(inColor: vec4f,inPosition: vec2f)->vec4f
{var A : f32=-dot(inPosition,inPosition);if (A>-4.0)
{var B: f32=min(1.0,exp(A)*inColor.a);
#include<logDepthFragment>
var color: vec4f=vec4f(inColor.rgb,B);
#ifdef FOG
#include<fogFragment>
#endif
return color;} else {return vec4f(0.0);}}
`;if(!i.IncludesShadersStoreWGSL[o])i.IncludesShadersStoreWGSL[o]=e;var ic={name:o,shader:e};
export{ic};

//# debugId=9874E061423782CC64756E2164756E21
//# sourceMappingURL=site-abqpkp0x.js.map
