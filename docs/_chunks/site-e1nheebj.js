import{z}from"./site-4xa4s43a.js";import{j,H}from"./site-h6ww7rmg.js";var t="MSFT_minecraftMesh";class E1{constructor(r){this.name=t,this._loader=r,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(r,s,e){return z.LoadExtraAsync(r,s,this.name,async(n,o)=>{if(o){if(!this._loader._pbrMaterialImpls.get("pbr"))throw Error(`${n}: Material type not supported`);let p=this._loader.loadMaterialPropertiesAsync(r,s,e);if(e.needAlphaBlending())e.forceDepthWrite=!0,e.separateCullingPass=!0;return e.backFaceCulling=e.forceDepthWrite,e.twoSidedLighting=!0,await p}})}}var i=!1;function zb(){if(i)return;i=!0,H(t),j(t,!0,(r)=>new E1(r))}
export{E1,zb};

//# debugId=770358A1919D8C6164756E2164756E21
//# sourceMappingURL=site-e1nheebj.js.map
