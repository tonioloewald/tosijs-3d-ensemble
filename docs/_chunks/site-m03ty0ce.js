import{U}from"./site-5cjyr235.js";import{q,Y}from"./site-p0ad4mhz.js";var t="MSFT_sRGBFactors";class $E{constructor(e){this.name=t,this._loader=e,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,o,s){return U.LoadExtraAsync(e,o,this.name,async(l,n)=>{if(n){let r=this._loader._getOrCreateMaterialAdapter(s),c=this._loader.loadMaterialPropertiesAsync(e,o,s),a=s.getScene().getEngine().useExactSrgbConversions;if(!r.baseColorTexture)r.baseColor.toLinearSpaceToRef(r.baseColor,a);if(!r.specularColorTexture)r.specularColor.toLinearSpaceToRef(r.specularColor,a);return await c}})}}var i=!1;function ry(){if(i)return;i=!0,Y(t),q(t,!0,(e)=>new $E(e))}
export{$E,ry};

//# debugId=AB1D600C04B77EA464756E2164756E21
//# sourceMappingURL=site-m03ty0ce.js.map
