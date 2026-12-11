import{z}from"./site-vf5jb95c.js";import{Y,W}from"./site-8p5wa24k.js";var i="KHR_materials_emissive_strength";class rE{constructor(e){this.name=i,this.order=170,this._loader=e,this.enabled=this._loader.isExtensionUsed(i)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,s,t){return z.LoadExtensionAsync(e,s,this.name,async(r,o)=>(await this._loader.loadMaterialPropertiesAsync(e,s,t),this._loadEmissiveProperties(r,o,t),await Promise.resolve()))}_loadEmissiveProperties(e,s,t){if(s.emissiveStrength!==void 0){let r=this._loader._getOrCreateMaterialAdapter(t);r.emissionLuminance=s.emissiveStrength}}}var n=!1;function SS(){if(n)return;n=!0,W(i),Y(i,!0,(e)=>new rE(e))}
export{rE,SS};

//# debugId=6456A5084C1E5F6664756E2164756E21
//# sourceMappingURL=site-gqewns7f.js.map
