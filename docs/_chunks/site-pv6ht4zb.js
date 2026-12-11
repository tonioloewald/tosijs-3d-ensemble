import{oe,z}from"./site-vf5jb95c.js";import{Y,W}from"./site-8p5wa24k.js";var s="EXT_texture_webp";class sE{constructor(e){this.name=s,this._loader=e,this.enabled=e.isExtensionUsed(s)}dispose(){this._loader=null}_loadTextureAsync(e,r,n){return z.LoadExtensionAsync(e,r,this.name,async(a,o)=>{let i=r.sampler==null?z.DefaultSampler:oe.Get(`${e}/sampler`,this._loader.gltf.samplers,r.sampler),l=oe.Get(`${a}/source`,this._loader.gltf.images,o.source);return await this._loader._createTextureAsync(e,i,l,(d)=>{n(d)},void 0,!r._textureInfo.nonColorData,r)})}}var t=!1;function yS(){if(t)return;t=!0,W(s),Y(s,!0,(e)=>new sE(e))}
export{sE,yS};

//# debugId=F1F6C9D075352E7A64756E2164756E21
//# sourceMappingURL=site-pv6ht4zb.js.map
