import{oe,z}from"./site-vf5jb95c.js";import{Y,W}from"./site-8p5wa24k.js";var s="EXT_texture_avif";class AE{constructor(e){this.name=s,this._loader=e,this.enabled=e.isExtensionUsed(s)}dispose(){this._loader=null}_loadTextureAsync(e,r,n){return z.LoadExtensionAsync(e,r,this.name,async(a,i)=>{let o=r.sampler==null?z.DefaultSampler:oe.Get(`${e}/sampler`,this._loader.gltf.samplers,r.sampler),l=oe.Get(`${a}/source`,this._loader.gltf.images,i.source);return await this._loader._createTextureAsync(e,o,l,(d)=>{n(d)},void 0,!r._textureInfo.nonColorData,r)})}}var t=!1;function ry(){if(t)return;t=!0,W(s),Y(s,!0,(e)=>new AE(e))}
export{AE,ry};

//# debugId=3820F61CD52D66B864756E2164756E21
//# sourceMappingURL=site-kgy9wh12.js.map
