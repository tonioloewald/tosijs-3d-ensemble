import{z}from"./site-hta5vw5e.js";import{X,W}from"./site-gbh1c6be.js";var t="MSFT_minecraftMesh";class E1{constructor(r){this.name=t,this._loader=r,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(r,s,e){return z.LoadExtraAsync(r,s,this.name,async(n,o)=>{if(o){if(!this._loader._pbrMaterialImpls.get("pbr"))throw Error(`${n}: Material type not supported`);let p=this._loader.loadMaterialPropertiesAsync(r,s,e);if(e.needAlphaBlending())e.forceDepthWrite=!0,e.separateCullingPass=!0;return e.backFaceCulling=e.forceDepthWrite,e.twoSidedLighting=!0,await p}})}}var i=!1;function Fb(){if(i)return;i=!0,W(t),X(t,!0,(r)=>new E1(r))}
export{E1,Fb};

//# debugId=5B076FE047AB3FB464756E2164756E21
//# sourceMappingURL=site-wcnhm1y9.js.map
