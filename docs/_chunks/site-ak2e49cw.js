import{U}from"./site-5cjyr235.js";import{q,Y}from"./site-p0ad4mhz.js";var o="KHR_materials_dispersion";class gR{constructor(e){this.name=o,this.order=174,this._loader=e,this.enabled=this._loader.isExtensionUsed(o)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,r,i){return U.LoadExtensionAsync(e,r,this.name,async(t,s)=>{let n=[];return n.push(this._loader.loadMaterialPropertiesAsync(e,r,i)),n.push(this._loadDispersionPropertiesAsync(t,r,i,s)),await Promise.all(n).then(()=>{})})}_loadDispersionPropertiesAsync(e,r,i,t){let s=this._loader._getOrCreateMaterialAdapter(i);if(s.transmissionWeight==0||!t.dispersion)return Promise.resolve();return s.transmissionDispersionAbbeNumber=20,s.transmissionDispersionScale=t.dispersion,Promise.resolve()}}var a=!1;function By(){if(a)return;a=!0,Y(o),q(o,!0,(e)=>new gR(e))}
export{gR,By};

//# debugId=4C1D84D6E433F04164756E2164756E21
//# sourceMappingURL=site-ak2e49cw.js.map
