import{ae,z}from"./site-n0j4emvf.js";import{j,H}from"./site-kb5h0md1.js";var s="EXT_texture_webp";class K1{constructor(e){this.name=s,this._loader=e,this.enabled=e.isExtensionUsed(s)}dispose(){this._loader=null}_loadTextureAsync(e,r,n){return z.LoadExtensionAsync(e,r,this.name,async(a,o)=>{let i=r.sampler==null?z.DefaultSampler:ae.Get(`${e}/sampler`,this._loader.gltf.samplers,r.sampler),l=ae.Get(`${a}/source`,this._loader.gltf.images,o.source);return await this._loader._createTextureAsync(e,i,l,(d)=>{n(d)},void 0,!r._textureInfo.nonColorData,r)})}}var t=!1;function vS(){if(t)return;t=!0,H(s),j(s,!0,(e)=>new K1(e))}
export{K1,vS};

//# debugId=177D9DC15160392964756E2164756E21
//# sourceMappingURL=site-9sm8fj7t.js.map
