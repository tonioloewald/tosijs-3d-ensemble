import{z}from"./site-hta5vw5e.js";import{X,W}from"./site-gbh1c6be.js";var t="MSFT_sRGBFactors";class R1{constructor(e){this.name=t,this._loader=e,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,o,s){return z.LoadExtraAsync(e,o,this.name,async(l,n)=>{if(n){let r=this._loader._getOrCreateMaterialAdapter(s),c=this._loader.loadMaterialPropertiesAsync(e,o,s),a=s.getScene().getEngine().useExactSrgbConversions;if(!r.baseColorTexture)r.baseColor.toLinearSpaceToRef(r.baseColor,a);if(!r.specularColorTexture)r.specularColor.toLinearSpaceToRef(r.specularColor,a);return await c}})}}var i=!1;function kb(){if(i)return;i=!0,W(t),X(t,!0,(e)=>new R1(e))}
export{R1,kb};

//# debugId=22D8A8052C20870F64756E2164756E21
//# sourceMappingURL=site-d9jej0bk.js.map
