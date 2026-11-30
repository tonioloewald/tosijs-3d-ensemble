import{oe,z}from"./site-hta5vw5e.js";import{X,W}from"./site-gbh1c6be.js";var s="EXT_texture_webp";class K1{constructor(e){this.name=s,this._loader=e,this.enabled=e.isExtensionUsed(s)}dispose(){this._loader=null}_loadTextureAsync(e,r,n){return z.LoadExtensionAsync(e,r,this.name,async(a,o)=>{let i=r.sampler==null?z.DefaultSampler:oe.Get(`${e}/sampler`,this._loader.gltf.samplers,r.sampler),l=oe.Get(`${a}/source`,this._loader.gltf.images,o.source);return await this._loader._createTextureAsync(e,i,l,(d)=>{n(d)},void 0,!r._textureInfo.nonColorData,r)})}}var t=!1;function _S(){if(t)return;t=!0,W(s),X(s,!0,(e)=>new K1(e))}
export{K1,_S};

//# debugId=68BAEC546D10880864756E2164756E21
//# sourceMappingURL=site-89xxaw20.js.map
