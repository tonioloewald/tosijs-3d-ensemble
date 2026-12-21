import{z}from"./site-4xa4s43a.js";import{j,H}from"./site-h6ww7rmg.js";var i="KHR_materials_emissive_strength";class Z1{constructor(e){this.name=i,this.order=170,this._loader=e,this.enabled=this._loader.isExtensionUsed(i)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,s,t){return z.LoadExtensionAsync(e,s,this.name,async(r,o)=>(await this._loader.loadMaterialPropertiesAsync(e,s,t),this._loadEmissiveProperties(r,o,t),await Promise.resolve()))}_loadEmissiveProperties(e,s,t){if(s.emissiveStrength!==void 0){let r=this._loader._getOrCreateMaterialAdapter(t);r.emissionLuminance=s.emissiveStrength}}}var n=!1;function xS(){if(n)return;n=!0,H(i),j(i,!0,(e)=>new Z1(e))}
export{Z1,xS};

//# debugId=02B180CF7A53EB6A64756E2164756E21
//# sourceMappingURL=site-km7s1p89.js.map
