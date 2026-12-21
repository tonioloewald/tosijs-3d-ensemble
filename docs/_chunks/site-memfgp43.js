import{z}from"./site-n0j4emvf.js";import{j,H}from"./site-kb5h0md1.js";var t="MSFT_sRGBFactors";class R1{constructor(e){this.name=t,this._loader=e,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,o,s){return z.LoadExtraAsync(e,o,this.name,async(l,n)=>{if(n){let r=this._loader._getOrCreateMaterialAdapter(s),c=this._loader.loadMaterialPropertiesAsync(e,o,s),a=s.getScene().getEngine().useExactSrgbConversions;if(!r.baseColorTexture)r.baseColor.toLinearSpaceToRef(r.baseColor,a);if(!r.specularColorTexture)r.specularColor.toLinearSpaceToRef(r.specularColor,a);return await c}})}}var i=!1;function Gb(){if(i)return;i=!0,H(t),j(t,!0,(e)=>new R1(e))}
export{R1,Gb};

//# debugId=5150BBF2004EE06364756E2164756E21
//# sourceMappingURL=site-memfgp43.js.map
