import{ce,U}from"./site-5cjyr235.js";import{q,Y}from"./site-p0ad4mhz.js";var r="KHR_texture_basisu";class JE{constructor(e){this.name=r,this._loader=e,this.enabled=e.isExtensionUsed(r)}dispose(){this._loader=null}_loadTextureAsync(e,s,n){return U.LoadExtensionAsync(e,s,this.name,async(a,o)=>{let i=s.sampler==null?U.DefaultSampler:ce.Get(`${e}/sampler`,this._loader.gltf.samplers,s.sampler),l=ce.Get(`${a}/source`,this._loader.gltf.images,o.source);return await this._loader._createTextureAsync(e,i,l,(u)=>{n(u)},s._textureInfo.nonColorData?{useRGBAIfASTCBC7NotAvailableWhenUASTC:!0}:void 0,!s._textureInfo.nonColorData,s)})}}var t=!1;function hy(){if(t)return;t=!0,Y(r),q(r,!0,(e)=>new JE(e))}
export{JE,hy};

//# debugId=4466B3E0FD9E96C164756E2164756E21
//# sourceMappingURL=site-98tn9gr5.js.map
