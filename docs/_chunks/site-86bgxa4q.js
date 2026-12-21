import{j,H}from"./site-kb5h0md1.js";var e="KHR_xmp_json_ld";class B1{constructor(t){this.name=e,this.order=100,this._loader=t,this.enabled=this._loader.isExtensionUsed(e)}dispose(){this._loader=null}onLoading(){if(this._loader.rootBabylonMesh===null)return;let t=this._loader.gltf.extensions?.KHR_xmp_json_ld,s=this._loader.gltf.asset?.extensions?.KHR_xmp_json_ld;if(t&&s){let o=+s.packet;if(t.packets&&o<t.packets.length)this._loader.rootBabylonMesh.metadata=this._loader.rootBabylonMesh.metadata||{},this._loader.rootBabylonMesh.metadata.xmp=t.packets[o]}}}var n=!1;function Zb(){if(n)return;n=!0,H(e),j(e,!0,(t)=>new B1(t))}
export{B1,Zb};

//# debugId=AD1EF4477209E37264756E2164756E21
//# sourceMappingURL=site-86bgxa4q.js.map
