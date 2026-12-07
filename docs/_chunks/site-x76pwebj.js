import{Y,W}from"./site-8p5wa24k.js";var e="KHR_xmp_json_ld";class UC{constructor(t){this.name=e,this.order=100,this._loader=t,this.enabled=this._loader.isExtensionUsed(e)}dispose(){this._loader=null}onLoading(){if(this._loader.rootBabylonMesh===null)return;let t=this._loader.gltf.extensions?.KHR_xmp_json_ld,s=this._loader.gltf.asset?.extensions?.KHR_xmp_json_ld;if(t&&s){let o=+s.packet;if(t.packets&&o<t.packets.length)this._loader.rootBabylonMesh.metadata=this._loader.rootBabylonMesh.metadata||{},this._loader.rootBabylonMesh.metadata.xmp=t.packets[o]}}}var n=!1;function eS(){if(n)return;n=!0,W(e),Y(e,!0,(t)=>new UC(t))}
export{UC,eS};

//# debugId=597DCAB66752BAF064756E2164756E21
//# sourceMappingURL=site-x76pwebj.js.map
