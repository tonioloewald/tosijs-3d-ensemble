import{oe,z}from"./site-vf5jb95c.js";import{Y,W}from"./site-8p5wa24k.js";var r="KHR_texture_basisu";class zC{constructor(e){this.name=r,this._loader=e,this.enabled=e.isExtensionUsed(r)}dispose(){this._loader=null}_loadTextureAsync(e,s,n){return z.LoadExtensionAsync(e,s,this.name,async(a,o)=>{let i=s.sampler==null?z.DefaultSampler:oe.Get(`${e}/sampler`,this._loader.gltf.samplers,s.sampler),l=oe.Get(`${a}/source`,this._loader.gltf.images,o.source);return await this._loader._createTextureAsync(e,i,l,(u)=>{n(u)},s._textureInfo.nonColorData?{useRGBAIfASTCBC7NotAvailableWhenUASTC:!0}:void 0,!s._textureInfo.nonColorData,s)})}}var t=!1;function Kb(){if(t)return;t=!0,W(r),Y(r,!0,(e)=>new zC(e))}
export{zC,Kb};

//# debugId=57C7224709A8C02864756E2164756E21
//# sourceMappingURL=site-q7bd1dnx.js.map
