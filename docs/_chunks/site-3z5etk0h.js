import{oe,z}from"./site-4e8azy9c.js";import{X,W}from"./site-gbh1c6be.js";var s="EXT_texture_avif";class bE{constructor(e){this.name=s,this._loader=e,this.enabled=e.isExtensionUsed(s)}dispose(){this._loader=null}_loadTextureAsync(e,r,n){return z.LoadExtensionAsync(e,r,this.name,async(a,i)=>{let o=r.sampler==null?z.DefaultSampler:oe.Get(`${e}/sampler`,this._loader.gltf.samplers,r.sampler),l=oe.Get(`${a}/source`,this._loader.gltf.images,i.source);return await this._loader._createTextureAsync(e,o,l,(d)=>{n(d)},void 0,!r._textureInfo.nonColorData,r)})}}var t=!1;function ZS(){if(t)return;t=!0,W(s),X(s,!0,(e)=>new bE(e))}
export{bE,ZS};

//# debugId=72041C7A6A08F4D964756E2164756E21
//# sourceMappingURL=site-3z5etk0h.js.map
