import{z}from"./site-5yehs8cp.js";import{X,W}from"./site-gbh1c6be.js";var i="KHR_materials_emissive_strength";class Z1{constructor(e){this.name=i,this.order=170,this._loader=e,this.enabled=this._loader.isExtensionUsed(i)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,s,t){return z.LoadExtensionAsync(e,s,this.name,async(r,o)=>(await this._loader.loadMaterialPropertiesAsync(e,s,t),this._loadEmissiveProperties(r,o,t),await Promise.resolve()))}_loadEmissiveProperties(e,s,t){if(s.emissiveStrength!==void 0){let r=this._loader._getOrCreateMaterialAdapter(t);r.emissionLuminance=s.emissiveStrength}}}var n=!1;function mS(){if(n)return;n=!0,W(i),X(i,!0,(e)=>new Z1(e))}
export{Z1,mS};

//# debugId=DBF698DA20D7799064756E2164756E21
//# sourceMappingURL=site-cs42w7c6.js.map
