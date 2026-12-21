import{z}from"./site-4xa4s43a.js";import{j,H}from"./site-h6ww7rmg.js";var o="KHR_materials_dispersion";class q1{constructor(e){this.name=o,this.order=174,this._loader=e,this.enabled=this._loader.isExtensionUsed(o)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,r,i){return z.LoadExtensionAsync(e,r,this.name,async(t,s)=>{let n=[];return n.push(this._loader.loadMaterialPropertiesAsync(e,r,i)),n.push(this._loadDispersionPropertiesAsync(t,r,i,s)),await Promise.all(n).then(()=>{})})}_loadDispersionPropertiesAsync(e,r,i,t){let s=this._loader._getOrCreateMaterialAdapter(i);if(s.transmissionWeight==0||!t.dispersion)return Promise.resolve();return s.transmissionDispersionAbbeNumber=20,s.transmissionDispersionScale=t.dispersion,Promise.resolve()}}var a=!1;function _S(){if(a)return;a=!0,H(o),j(o,!0,(e)=>new q1(e))}
export{q1,_S};

//# debugId=B03163F1BB3117A964756E2164756E21
//# sourceMappingURL=site-m74ahqsa.js.map
