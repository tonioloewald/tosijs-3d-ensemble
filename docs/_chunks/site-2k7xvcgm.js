import{U}from"./site-5cjyr235.js";import{q,Y}from"./site-p0ad4mhz.js";import{m}from"./site-xw4kv40q.js";var e="KHR_texture_transform";class eR{constructor(s){this.name=e,this._loader=s,this.enabled=this._loader.isExtensionUsed(e)}dispose(){this._loader=null}loadTextureInfoAsync(s,o,i){return U.LoadExtensionAsync(s,o,this.name,async(a,t)=>await this._loader.loadTextureInfoAsync(s,o,(r)=>{if(!(r instanceof m))throw Error(`${a}: Texture type not supported`);if(t.offset)r.uOffset=t.offset[0],r.vOffset=t.offset[1];if(r.uRotationCenter=0,r.vRotationCenter=0,t.rotation)r.wAng=-t.rotation;if(t.scale)r.uScale=t.scale[0],r.vScale=t.scale[1];if(t.texCoord!=null)r.coordinatesIndex=t.texCoord;i(r)}))}}var f=!1;function fy(){if(f)return;f=!0,Y(e),q(e,!0,(s)=>new eR(s))}
export{eR,fy};

//# debugId=BCCD4B42523A42E864756E2164756E21
//# sourceMappingURL=site-2k7xvcgm.js.map
