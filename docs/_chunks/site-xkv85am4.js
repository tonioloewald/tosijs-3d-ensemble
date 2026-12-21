import{ae,z}from"./site-4xa4s43a.js";import{j,H}from"./site-h6ww7rmg.js";var r="KHR_texture_basisu";class L1{constructor(e){this.name=r,this._loader=e,this.enabled=e.isExtensionUsed(r)}dispose(){this._loader=null}_loadTextureAsync(e,s,n){return z.LoadExtensionAsync(e,s,this.name,async(a,o)=>{let i=s.sampler==null?z.DefaultSampler:ae.Get(`${e}/sampler`,this._loader.gltf.samplers,s.sampler),l=ae.Get(`${a}/source`,this._loader.gltf.images,o.source);return await this._loader._createTextureAsync(e,i,l,(u)=>{n(u)},s._textureInfo.nonColorData?{useRGBAIfASTCBC7NotAvailableWhenUASTC:!0}:void 0,!s._textureInfo.nonColorData,s)})}}var t=!1;function Qb(){if(t)return;t=!0,H(r),j(r,!0,(e)=>new L1(e))}
export{L1,Qb};

//# debugId=88F17A52C2BBB0EF64756E2164756E21
//# sourceMappingURL=site-xkv85am4.js.map
