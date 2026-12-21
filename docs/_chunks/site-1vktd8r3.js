import{z}from"./site-4xa4s43a.js";import{j,H}from"./site-h6ww7rmg.js";import{m}from"./site-rjh7d2ee.js";var e="KHR_texture_transform";class N1{constructor(s){this.name=e,this._loader=s,this.enabled=this._loader.isExtensionUsed(e)}dispose(){this._loader=null}loadTextureInfoAsync(s,o,i){return z.LoadExtensionAsync(s,o,this.name,async(a,t)=>await this._loader.loadTextureInfoAsync(s,o,(r)=>{if(!(r instanceof m))throw Error(`${a}: Texture type not supported`);if(t.offset)r.uOffset=t.offset[0],r.vOffset=t.offset[1];if(r.uRotationCenter=0,r.vRotationCenter=0,t.rotation)r.wAng=-t.rotation;if(t.scale)r.uScale=t.scale[0],r.vScale=t.scale[1];if(t.texCoord!=null)r.coordinatesIndex=t.texCoord;i(r)}))}}var f=!1;function qb(){if(f)return;f=!0,H(e),j(e,!0,(s)=>new N1(s))}
export{N1,qb};

//# debugId=863FF7EC63E039C864756E2164756E21
//# sourceMappingURL=site-1vktd8r3.js.map
