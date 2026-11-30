import{oe,z}from"./site-hta5vw5e.js";import{X,W}from"./site-gbh1c6be.js";var r="KHR_texture_basisu";class L1{constructor(e){this.name=r,this._loader=e,this.enabled=e.isExtensionUsed(r)}dispose(){this._loader=null}_loadTextureAsync(e,s,n){return z.LoadExtensionAsync(e,s,this.name,async(a,o)=>{let i=s.sampler==null?z.DefaultSampler:oe.Get(`${e}/sampler`,this._loader.gltf.samplers,s.sampler),l=oe.Get(`${a}/source`,this._loader.gltf.images,o.source);return await this._loader._createTextureAsync(e,i,l,(u)=>{n(u)},s._textureInfo.nonColorData?{useRGBAIfASTCBC7NotAvailableWhenUASTC:!0}:void 0,!s._textureInfo.nonColorData,s)})}}var t=!1;function $b(){if(t)return;t=!0,W(r),X(r,!0,(e)=>new L1(e))}
export{L1,$b};

//# debugId=843766AA49AD7E4664756E2164756E21
//# sourceMappingURL=site-fqwbsd6e.js.map
