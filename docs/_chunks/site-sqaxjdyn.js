import{U}from"./site-5cjyr235.js";import{q,Y}from"./site-p0ad4mhz.js";var i="KHR_materials_emissive_strength";class rR{constructor(e){this.name=i,this.order=170,this._loader=e,this.enabled=this._loader.isExtensionUsed(i)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,s,t){return U.LoadExtensionAsync(e,s,this.name,async(r,o)=>(await this._loader.loadMaterialPropertiesAsync(e,s,t),this._loadEmissiveProperties(r,o,t),await Promise.resolve()))}_loadEmissiveProperties(e,s,t){if(s.emissiveStrength!==void 0){let r=this._loader._getOrCreateMaterialAdapter(t);r.emissionLuminance=s.emissiveStrength}}}var n=!1;function gy(){if(n)return;n=!0,Y(i),q(i,!0,(e)=>new rR(e))}
export{rR,gy};

//# debugId=DF020D3FB8E5A0E364756E2164756E21
//# sourceMappingURL=site-sqaxjdyn.js.map
