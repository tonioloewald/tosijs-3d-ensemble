import{U}from"./site-5cjyr235.js";import{q,Y}from"./site-p0ad4mhz.js";var t="MSFT_minecraftMesh";class XE{constructor(r){this.name=t,this._loader=r,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(r,s,e){return U.LoadExtraAsync(r,s,this.name,async(n,o)=>{if(o){if(!this._loader._pbrMaterialImpls.get("pbr"))throw Error(`${n}: Material type not supported`);let p=this._loader.loadMaterialPropertiesAsync(r,s,e);if(e.needAlphaBlending())e.forceDepthWrite=!0,e.separateCullingPass=!0;return e.backFaceCulling=e.forceDepthWrite,e.twoSidedLighting=!0,await p}})}}var i=!1;function iy(){if(i)return;i=!0,Y(t),q(t,!0,(r)=>new XE(r))}
export{XE,iy};

//# debugId=8684F4F32E7C375664756E2164756E21
//# sourceMappingURL=site-ggja8gyy.js.map
