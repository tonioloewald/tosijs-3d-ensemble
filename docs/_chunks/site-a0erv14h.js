import{q,Y}from"./site-p0ad4mhz.js";var e="KHR_xmp_json_ld";class tR{constructor(t){this.name=e,this.order=100,this._loader=t,this.enabled=this._loader.isExtensionUsed(e)}dispose(){this._loader=null}onLoading(){if(this._loader.rootBabylonMesh===null)return;let t=this._loader.gltf.extensions?.KHR_xmp_json_ld,s=this._loader.gltf.asset?.extensions?.KHR_xmp_json_ld;if(t&&s){let o=+s.packet;if(t.packets&&o<t.packets.length)this._loader.rootBabylonMesh.metadata=this._loader.rootBabylonMesh.metadata||{},this._loader.rootBabylonMesh.metadata.xmp=t.packets[o]}}}var n=!1;function dy(){if(n)return;n=!0,Y(e),q(e,!0,(t)=>new tR(t))}
export{tR,dy};

//# debugId=D8F5ED86F0539F6B64756E2164756E21
//# sourceMappingURL=site-a0erv14h.js.map
