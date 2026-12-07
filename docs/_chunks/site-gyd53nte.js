import{z}from"./site-gk5p2d0f.js";import{Y,W}from"./site-8p5wa24k.js";var t="MSFT_minecraftMesh";class PC{constructor(r){this.name=t,this._loader=r,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(r,s,e){return z.LoadExtraAsync(r,s,this.name,async(n,o)=>{if(o){if(!this._loader._pbrMaterialImpls.get("pbr"))throw Error(`${n}: Material type not supported`);let p=this._loader.loadMaterialPropertiesAsync(r,s,e);if(e.needAlphaBlending())e.forceDepthWrite=!0,e.separateCullingPass=!0;return e.backFaceCulling=e.forceDepthWrite,e.twoSidedLighting=!0,await p}})}}var i=!1;function Wb(){if(i)return;i=!0,W(t),Y(t,!0,(r)=>new PC(r))}
export{PC,Wb};

//# debugId=55D085AA5883B33464756E2164756E21
//# sourceMappingURL=site-gyd53nte.js.map
