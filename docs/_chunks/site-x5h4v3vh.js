import{ce,U}from"./site-5cjyr235.js";import{q,Y}from"./site-p0ad4mhz.js";var s="EXT_texture_avif";class xR{constructor(e){this.name=s,this._loader=e,this.enabled=e.isExtensionUsed(s)}dispose(){this._loader=null}_loadTextureAsync(e,r,n){return U.LoadExtensionAsync(e,r,this.name,async(a,i)=>{let o=r.sampler==null?U.DefaultSampler:ce.Get(`${e}/sampler`,this._loader.gltf.samplers,r.sampler),l=ce.Get(`${a}/source`,this._loader.gltf.images,i.source);return await this._loader._createTextureAsync(e,o,l,(d)=>{n(d)},void 0,!r._textureInfo.nonColorData,r)})}}var t=!1;function Fy(){if(t)return;t=!0,Y(s),q(s,!0,(e)=>new xR(e))}
export{xR,Fy};

//# debugId=FB2816D2B100335B64756E2164756E21
//# sourceMappingURL=site-x5h4v3vh.js.map
