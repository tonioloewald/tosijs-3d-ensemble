import{ae,z}from"./site-4xa4s43a.js";import{j,H}from"./site-h6ww7rmg.js";var s="EXT_texture_avif";class bE{constructor(e){this.name=s,this._loader=e,this.enabled=e.isExtensionUsed(s)}dispose(){this._loader=null}_loadTextureAsync(e,r,n){return z.LoadExtensionAsync(e,r,this.name,async(a,i)=>{let o=r.sampler==null?z.DefaultSampler:ae.Get(`${e}/sampler`,this._loader.gltf.samplers,r.sampler),l=ae.Get(`${a}/source`,this._loader.gltf.images,i.source);return await this._loader._createTextureAsync(e,o,l,(d)=>{n(d)},void 0,!r._textureInfo.nonColorData,r)})}}var t=!1;function ey(){if(t)return;t=!0,H(s),j(s,!0,(e)=>new bE(e))}
export{bE,ey};

//# debugId=95345F4204F9FE2764756E2164756E21
//# sourceMappingURL=site-zmwhsb4y.js.map
