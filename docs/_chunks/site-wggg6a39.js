import{z}from"./site-n0j4emvf.js";import{j,H}from"./site-kb5h0md1.js";var o="KHR_materials_dispersion";class q1{constructor(e){this.name=o,this.order=174,this._loader=e,this.enabled=this._loader.isExtensionUsed(o)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,r,i){return z.LoadExtensionAsync(e,r,this.name,async(t,s)=>{let n=[];return n.push(this._loader.loadMaterialPropertiesAsync(e,r,i)),n.push(this._loadDispersionPropertiesAsync(t,r,i,s)),await Promise.all(n).then(()=>{})})}_loadDispersionPropertiesAsync(e,r,i,t){let s=this._loader._getOrCreateMaterialAdapter(i);if(s.transmissionWeight==0||!t.dispersion)return Promise.resolve();return s.transmissionDispersionAbbeNumber=20,s.transmissionDispersionScale=t.dispersion,Promise.resolve()}}var a=!1;function gS(){if(a)return;a=!0,H(o),j(o,!0,(e)=>new q1(e))}
export{q1,gS};

//# debugId=6AFA60D268ADA61E64756E2164756E21
//# sourceMappingURL=site-wggg6a39.js.map
