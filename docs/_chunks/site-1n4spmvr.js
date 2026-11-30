import{z}from"./site-hta5vw5e.js";import{X,W}from"./site-gbh1c6be.js";var t="KHR_materials_ior";class kp{constructor(e){this.name=t,this.order=180,this._loader=e,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,r,s){return z.LoadExtensionAsync(e,r,this.name,async(o,i)=>{let n=[];return n.push(this._loader.loadMaterialPropertiesAsync(e,r,s)),n.push(this._loadIorPropertiesAsync(o,i,s)),await Promise.all(n).then(()=>{})})}_loadIorPropertiesAsync(e,r,s){let o=this._loader._getOrCreateMaterialAdapter(s),i=r.ior!==void 0?r.ior:kp._DEFAULT_IOR;return o.specularIor=i,Promise.resolve()}}kp._DEFAULT_IOR=1.5;var a=!1;function Kb(){if(a)return;a=!0,W(t),X(t,!0,(e)=>new kp(e))}
export{kp,Kb};

//# debugId=34731009B6901A0D64756E2164756E21
//# sourceMappingURL=site-1n4spmvr.js.map
