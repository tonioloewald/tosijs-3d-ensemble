import{i}from"./site-1yf4ncc8.js";var o="gaussianSplattingFragmentDeclaration",e=`fn gaussianColor(inColor: vec4f,inPosition: vec2f)->vec4f
{var A : f32=-dot(inPosition,inPosition);if (A>-4.0)
{var B: f32=min(1.0,exp(A)*inColor.a);
#include<logDepthFragment>
var color: vec4f=vec4f(inColor.rgb,B);
#ifdef FOG
#include<fogFragment>
#endif
return color;} else {return vec4f(0.0);}}
`;if(!i.IncludesShadersStoreWGSL[o])i.IncludesShadersStoreWGSL[o]=e;var Yc={name:o,shader:e};
export{Yc};

//# debugId=93A5667CAB72066264756E2164756E21
//# sourceMappingURL=site-grc6jpsp.js.map
