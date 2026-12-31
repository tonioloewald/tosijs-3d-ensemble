import{i}from"./site-1yf4ncc8.js";var e="logDepthVertex",t=`#ifdef LOGARITHMICDEPTH
vFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;
#endif
`;if(!i.IncludesShadersStore[e])i.IncludesShadersStore[e]=t;var ht={name:e,shader:t};
export{ht};

//# debugId=CDE1DA4F3AC8E9B164756E2164756E21
//# sourceMappingURL=site-jj62fhvp.js.map
